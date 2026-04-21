/**
 * Mock photo library, anchored to the current wall-clock time.
 *
 * Photos are generated in recognizable "clusters" (trips, events) across
 * the last ~180 days, plus scattered singles. A candidate who implements
 * any reasonable clustering (by time, by location, or both) should see
 * recognizable moments. A candidate who just sorts by date will see a
 * flat stream.
 *
 * IDs are stable across runs; timestamps shift with the clock so the
 * data always feels "recent" relative to the interview date.
 */

export interface MockPhoto {
  id: string;
  url: string;
  thumbnailUrl: string;
  capturedAt: string; // ISO
  location: { lat: number; lng: number } | null;
  width: number;
  height: number;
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

interface Cluster {
  name: string; // for readability, not exposed
  daysBack: number;
  spanHours: number;
  count: number;
  location: { lat: number; lng: number } | null;
}

const clusters: Cluster[] = [
  // Recent-ish clusters (should appear in "recent" for most reasonable defaults)
  { name: 'Green Lake weekend',    daysBack: 5,   spanHours: 36, count: 22, location: { lat: 43.8522, lng: -88.9623 } },
  { name: 'Daughter birthday',     daysBack: 12,  spanHours: 6,  count: 14, location: { lat: 43.0731, lng: -89.4012 } },
  { name: 'Spring bike race',      daysBack: 18,  spanHours: 8,  count: 18, location: { lat: 42.9234, lng: -89.5403 } },
  { name: 'Downtown dinner',       daysBack: 24,  spanHours: 3,  count: 6,  location: { lat: 43.0747, lng: -89.3837 } },
  { name: 'Ski trip',              daysBack: 45,  spanHours: 60, count: 31, location: { lat: 46.5584, lng: -90.8787 } },
  { name: 'Chicago visit',         daysBack: 72,  spanHours: 48, count: 24, location: { lat: 41.8781, lng: -87.6298 } },

  // Older clusters (shouldn't appear if candidate filters "recent" properly)
  { name: 'Holidays',              daysBack: 115, spanHours: 24, count: 19, location: { lat: 43.0731, lng: -89.4012 } },
  { name: 'Fall camping',          daysBack: 150, spanHours: 48, count: 16, location: { lat: 45.6350, lng: -89.4121 } },
];

const scatteredCount = 20; // random singletons across the last 90 days

function generatePhotos(): MockPhoto[] {
  const photos: MockPhoto[] = [];
  let idCounter = 1;

  // Clustered photos
  for (const cluster of clusters) {
    for (let i = 0; i < cluster.count; i++) {
      const hourOffset = (cluster.spanHours / cluster.count) * i;
      const captured = daysAgo(cluster.daysBack, cluster.spanHours - hourOffset);
      // Jitter location slightly so they're not all identical points
      const location = cluster.location
        ? {
            lat: cluster.location.lat + (Math.sin(idCounter) * 0.002),
            lng: cluster.location.lng + (Math.cos(idCounter) * 0.002),
          }
        : null;

      photos.push({
        id: `photo-${idCounter}`,
        url: `https://picsum.photos/seed/${idCounter}/1200/800`,
        thumbnailUrl: `https://picsum.photos/seed/${idCounter}/300/200`,
        capturedAt: captured,
        location,
        width: 1200,
        height: 800,
      });
      idCounter++;
    }
  }

  // Scattered singletons (deterministic via seeded index)
  for (let i = 0; i < scatteredCount; i++) {
    const daysBack = 3 + (i * 4) + ((i * 17) % 11); // spread across last ~90 days
    photos.push({
      id: `photo-${idCounter}`,
      url: `https://picsum.photos/seed/${idCounter}/1200/800`,
      thumbnailUrl: `https://picsum.photos/seed/${idCounter}/300/200`,
      capturedAt: daysAgo(daysBack, (i * 3) % 24),
      location: null, // some photos have no location — candidate should handle
      width: 1200,
      height: 800,
    });
    idCounter++;
  }

  // Sort newest-first
  photos.sort((a, b) => b.capturedAt.localeCompare(a.capturedAt));
  return photos;
}

export const mockPhotos = generatePhotos();
