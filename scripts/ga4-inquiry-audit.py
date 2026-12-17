"""Trace one synthetic GA4 test event without sending a real inquiry."""
import time
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright

MEASUREMENT_ID = "G-CM4FE769SL"


def fields(request):
    query = parse_qs(urlsplit(request.url).query)
    if request.post_data:
        for key, values in parse_qs(request.post_data).items():
            query.setdefault(key, values)
    return {key: values[-1] for key, values in query.items()}


def main():
    hits, failures, statuses, scripts, intercepted = [], [], [], [], []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        page = browser.new_page()

        def is_collect(request):
            url = urlsplit(request.url)
            return url.hostname is not None and (
                url.hostname == "google-analytics.com" or url.hostname.endswith(".google-analytics.com")
            ) and url.path.endswith("/g/collect")

        def on_request(request):
            if "googletagmanager.com/gtag/js" in request.url:
                scripts.append("requested")
            if is_collect(request):
                data = fields(request)
                hits.append({"event": data.get("en"), "measurement": data.get("tid"),
                             "debug": data.get("_dbg") or data.get("ep.debug_mode")})

        def on_response(response):
            if is_collect(response.request):
                statuses.append({"event": fields(response.request).get("en"), "status": response.status})

        def on_failed(request):
            if is_collect(request):
                failures.append({"event": fields(request).get("en"), "failure": request.failure})

        def mock_intake(route):
            intercepted.append(route.request.method)
            route.fulfill(status=200, content_type="application/json",
                          headers={"Access-Control-Allow-Origin": "https://deanondeck.com",
                                   "Access-Control-Allow-Methods": "POST, OPTIONS",
                                   "Access-Control-Allow-Headers": "content-type"},
                          body='{"ok":true,"id":"synthetic","emailed":true}')

        page.on("request", on_request)
        page.on("response", on_response)
        page.on("requestfailed", on_failed)
        page.route("**/api/forms*", mock_intake)
        page.goto("https://deanondeck.com/plan/", wait_until="domcontentloaded")
        page.locator("#p-name").fill("INTERNAL TEST GA4 TRANSPORT")
        page.locator("#p-email").fill("qa@example.com")
        page.locator("#p-phone").fill("+12025550147")
        page.locator("#p-line").select_option("Not sure yet")
        page.locator("#p-sailing").fill("Synthetic analytics transport test")
        page.get_by_role("button", name="Send Dean my cruise ideas").click()
        page.get_by_text("Your inquiry was submitted successfully.", exact=False).wait_for(timeout=15000)
        deadline = time.monotonic() + 30
        while time.monotonic() < deadline:
            page.wait_for_timeout(500)
            if any(s["event"] == "inquiry_test" for s in statuses):
                break
        print("Tag script requested:", bool(scripts))
        print("Intake intercepted:", intercepted)
        print("Collection requests:", hits)
        print("Collection responses:", statuses)
        print("Collection failures:", failures)
        browser.close()
    assert "POST" in intercepted, "Synthetic intake was not intercepted"
    assert not any(h["event"] == "generate_lead" for h in hits), "Unexpected genuine lead event"
    assert any(h["event"] == "inquiry_test" and h["measurement"] == MEASUREMENT_ID for h in hits), "Test collection request missing"
    assert any(s["event"] == "inquiry_test" and 200 <= s["status"] < 300 for s in statuses), "Test collection response missing"


if __name__ == "__main__":
    main()
