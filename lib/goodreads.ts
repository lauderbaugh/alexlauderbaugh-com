import "server-only";

// The count comes from Goodreads' Reading Challenge widget: a public script
// meant for embedding on personal sites, so it needs no login. It only covers
// years where Alex has joined the challenge.

const USER_ID = "69418981";
const WIDGET_URL = `https://www.goodreads.com/user_challenges/widget/${USER_ID}`;

// Pulls the year and count out of "2026 Reading Challenge … 127 of 85 (100%)".
function parseWidget(js: string): { year: number; count: number } | null {
  const year = js.match(/>\s*(\d{4}) Reading Challenge\s*</);
  const count = js.match(/>\s*([\d,]+) of [\d,]+ \(\d+%\)\s*</);
  if (!year || !count) return null;
  return { year: Number(year[1]), count: Number(count[1].replace(/,/g, "")) };
}

async function fetchWidget(): Promise<{ year: number; count: number }> {
  const res = await fetch(WIDGET_URL, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(10_000),
  });
  // Exactly 200: Goodreads serves bot challenges as an empty 202.
  if (res.status !== 200) throw new Error(`Goodreads widget returned HTTP ${res.status}`);
  const parsed = parseWidget(await res.text());
  if (!parsed) throw new Error("Goodreads widget: couldn't find the reading count");
  return parsed;
}

// Returns the number of books read on Goodreads in `year`, or null when the
// challenge is for another year (e.g. the new one hasn't been joined yet).
// Callers should hide the counter on null.
//
// On failure this throws at runtime, so ISR keeps serving the last good page.
// During a build there is no previous page, so it returns null instead of
// failing the deploy; the next revalidation fills the count in.
export async function getBooksReadInYear(year: number): Promise<number | null> {
  try {
    const challenge = await fetchWidget();
    return challenge.year === year ? challenge.count : null;
  } catch (err) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
    console.warn("Building without the Goodreads count:", err);
    return null;
  }
}
