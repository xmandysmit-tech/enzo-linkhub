// Haalt de nieuwste video van het YouTube-kanaal op via de publieke RSS-feed
// (geen API-key nodig). Wordt maximaal 1x per uur opnieuw opgehaald; als het
// misgaat (geen internet, YouTube down) valt de Hero terug op de foto.

const CHANNEL_ID = "UCh8bTHe4T8o7RIU7R5EPX-w";

export async function getLatestVideoId(): Promise<string | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const xml = await res.text();
    const match = xml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}
