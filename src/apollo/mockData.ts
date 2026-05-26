/**
 * Mock photo library, anchored to the current wall-clock time.
 *
 * Photos are spread across the last ~365 days so the candidate sees
 * multiple distinct months in the grid. IDs are stable across runs;
 * timestamps shift with the clock so the data always feels "recent"
 * relative to the interview date.
 */

export interface MockPhoto {
  id: string;
  url: string;
  thumbnailUrl: string;
  capturedAt: string; // ISO
}

// Anchor timestamps to the current wall-clock time so "recent" photos
// stay recent relative to whenever the interview happens.
const NOW = new Date();

function daysAgo(days: number, hours = 0, minutes = 0): string {
  const d = new Date(NOW);
  d.setUTCDate(d.getUTCDate() - days);
  d.setUTCHours(d.getUTCHours() - hours);
  d.setUTCMinutes(d.getUTCMinutes() - minutes);
  return d.toISOString();
}

const TOTAL_PHOTOS = 10_000;

function generatePhotos(): MockPhoto[] {
  const photos: MockPhoto[] = [];

  for (let i = 1; i <= TOTAL_PHOTOS; i++) {
    // Spread photos across ~365 days, with bursts so some months are denser
    // than others. Deterministic so the dataset is stable across runs.
    const daysBack = Math.floor((i * 365) / TOTAL_PHOTOS) + ((i * 13) % 5);
    const hoursBack = (i * 7) % 24;
    const minutesBack = (i * 11) % 60;

    photos.push({
      id: `photo-${i}`,
      url: `https://picsum.photos/seed/${i}/1200/800`,
      thumbnailUrl: `https://picsum.photos/seed/${i}/300/200`,
      capturedAt: daysAgo(daysBack, hoursBack, minutesBack),
    });
  }

  // Sort newest-first
  photos.sort((a, b) => b.capturedAt.localeCompare(a.capturedAt));
  return photos;
}

export const mockPhotos = generatePhotos();
