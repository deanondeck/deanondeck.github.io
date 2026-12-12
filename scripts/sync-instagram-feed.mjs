import { mkdir, mkdtemp, readdir, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const token = process.env.INSTAGRAM_ACCESS_TOKEN;

if (!token) {
  console.log("Instagram sync skipped: INSTAGRAM_ACCESS_TOKEN is not configured.");
  process.exit(0);
}

const graphBase = "https://graph.facebook.com/v27.0";
const targetUsername = (process.env.INSTAGRAM_USERNAME || "dean__on__deck").toLowerCase();
const fields = [
  "id",
  "caption",
  "media_type",
  "media_url",
  "thumbnail_url",
  "permalink",
  "timestamp",
  "children{media_type,media_url,thumbnail_url}",
].join(",");

async function graphGet(path, params = {}) {
  const endpoint = new URL(`${graphBase}/${path}`);
  for (const [key, value] of Object.entries(params)) {
    endpoint.searchParams.set(key, value);
  }

  const response = await fetch(endpoint, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    signal: AbortSignal.timeout(30000),
  });

  const text = await response.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    throw new Error(`Meta Graph API returned HTTP ${response.status} with a non-JSON response.`);
  }

  if (!response.ok || body.error) {
    const apiError = body.error || {};
    const detail = String(apiError.message || "Request failed")
      .replaceAll(token, "[redacted]")
      .slice(0, 240);
    throw new Error(`Meta Graph API returned HTTP ${response.status}: ${detail}`);
  }

  return body;
}

// Unified Login uses graph.facebook.com. Resolve the professional Instagram
// account assigned to this business token before requesting its media.
const assignedAccounts = await graphGet("me/assigned_instagram_accounts", {
  fields: "id,username",
  limit: "100",
});
const account = (Array.isArray(assignedAccounts.data) ? assignedAccounts.data : [])
  .find((item) => String(item.username || "").toLowerCase() === targetUsername);

if (!account?.id) {
  const visibleAccounts = (Array.isArray(assignedAccounts.data) ? assignedAccounts.data : [])
    .map((item) => item.username || item.id)
    .filter(Boolean)
    .join(", ");
  throw new Error(`Meta token has no assigned Instagram account matching ${targetUsername}. Accounts returned: ${visibleAccounts || "none"}.`);
}

const apiBody = await graphGet(`${encodeURIComponent(account.id)}/media`, {
  fields,
  limit: "12",
});
const sourceFor = (post) => {
  if (post.media_type === "CAROUSEL_ALBUM") {
    const children = Array.isArray(post.children?.data) ? post.children.data : [];
    const firstImage = children.find((child) => child.media_type === "IMAGE" && child.media_url);
    const firstVideo = children.find((child) => child.media_type === "VIDEO" && child.thumbnail_url);
    return firstImage || firstVideo || post;
  }
  return post;
};

const posts = (Array.isArray(apiBody.data) ? apiBody.data : [])
  .filter((post) => post.permalink && post.timestamp)
  .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
  .slice(0, 3);

if (posts.length < 3) {
  throw new Error(`Instagram API returned only ${posts.length} usable posts; expected 3.`);
}

const extensionByType = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

const staged = [];
let totalBytes = 0;
const stageDir = await mkdtemp(path.join(os.tmpdir(), "dean-instagram-sync-"));

try {
  for (const [index, post] of posts.entries()) {
    const source = sourceFor(post);
    const mediaUrl = source.media_type === "VIDEO"
      ? source.thumbnail_url
      : (source.media_url || source.thumbnail_url);
    if (!mediaUrl) {
      throw new Error(`Instagram post ${index + 1} did not include a usable image or video thumbnail.`);
    }

    const mediaResponse = await fetch(mediaUrl, {
      headers: { Accept: "image/avif,image/webp,image/png,image/jpeg" },
      signal: AbortSignal.timeout(30000),
    });
    if (!mediaResponse.ok) {
      throw new Error(`Instagram media download returned HTTP ${mediaResponse.status} for post ${index + 1}.`);
    }

    const mimeType = (mediaResponse.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    const extension = extensionByType.get(mimeType);
    if (!extension) {
      throw new Error(`Instagram media for post ${index + 1} used unsupported image type ${mimeType || "unknown"}.`);
    }

    const bytes = Buffer.from(await mediaResponse.arrayBuffer());
    if (bytes.length > 15 * 1024 * 1024) {
      throw new Error(`Instagram image for post ${index + 1} exceeds the 15 MB per-image limit.`);
    }
    totalBytes += bytes.length;
    if (totalBytes > 45 * 1024 * 1024) {
      throw new Error("The three Instagram images exceed the 45 MB total limit.");
    }

    const fileName = `auto-${index + 1}.${extension}`;
    const stagedPath = path.join(stageDir, fileName);
    await writeFile(stagedPath, bytes);
    const caption = String(post.caption || "").replace(/\s+/g, " ").trim();
    const postDate = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(post.timestamp));

    staged.push({
      id: String(post.id),
      stagedPath,
      fileName,
      feedItem: {
        id: String(post.id),
        image: `instagram/${fileName}`,
        alt: caption ? caption.slice(0, 160) : `Instagram post from ${postDate}`,
        href: post.permalink,
        label: `${postDate} Instagram post`,
      },
    });
  }

  const destinationDir = path.join(process.cwd(), "public", "img", "instagram");
  await mkdir(destinationDir, { recursive: true });
  for (const file of await readdir(destinationDir)) {
    if (/^auto-\d+\.(jpg|png|webp)$/.test(file)) {
      await rm(path.join(destinationDir, file), { force: true });
    }
  }
  for (const item of staged) {
    await rename(item.stagedPath, path.join(destinationDir, item.fileName));
  }

  const feedPath = path.join(process.cwd(), "src", "data", "instagram-feed.json");
  const feed = { posts: staged.map((item) => item.feedItem) };
  await writeFile(feedPath, `${JSON.stringify(feed, null, 2)}\n`, "utf8");
  console.log(`Instagram sync completed: ${staged.length} posts, ${totalBytes} bytes of media.`);
} finally {
  await rm(stageDir, { recursive: true, force: true });
}
