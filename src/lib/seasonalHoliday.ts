// Eastern Time: these dates are fixed to the 2026/2027 holiday season.
export const CHRISTMAS_START = Date.parse("2026-12-21T00:00:00-05:00");
export const NEW_YEAR_START = Date.parse("2026-12-26T00:00:00-05:00");
export const SEASON_END = Date.parse("2027-01-02T00:00:00-05:00");

export type HolidayCampaign = {
  id: string;
  source: string;
  label: string;
  expires: number;
};

export function selectHoliday(now: number): HolidayCampaign | null {
  if (now < CHRISTMAS_START || now >= SEASON_END) return null;
  if (now < NEW_YEAR_START) return {
    id: "christmas-2026",
    source: "/video/holiday/christmas-2026-sound.mp4",
    label: "Merry Christmas from Dean On Deck Cruise Travel",
    expires: NEW_YEAR_START,
  };
  return {
    id: "new-year-2027",
    source: "/video/holiday/new-year-2027-sound.mp4",
    label: "Happy New Year from Dean On Deck Cruise Travel",
    expires: SEASON_END,
  };
}

