import Link from "next/link";
import { Profile } from "./profile-data";

const TILE_SIZE = 256;

export const fallbackLocations = [
  { lat: 55.6699, lng: 37.5541 },
  { lat: 55.7754, lng: 37.5111 },
  { lat: 55.7416, lng: 37.5237 },
  { lat: 55.8557, lng: 37.6538 },
  { lat: 55.7539, lng: 37.5638 },
  { lat: 55.7811, lng: 37.5369 },
  { lat: 55.6631, lng: 37.5145 },
  { lat: 55.8044, lng: 37.5153 },
  { lat: 55.7638, lng: 37.5627 },
  { lat: 55.7687, lng: 37.6206 },
  { lat: 55.7337, lng: 37.6676 },
  { lat: 55.7908, lng: 37.6796 }
];

function project(location: { lat: number; lng: number }, zoom: number) {
  const scale = TILE_SIZE * 2 ** zoom;
  const sinLat = Math.sin((location.lat * Math.PI) / 180);

  return {
    x: ((location.lng + 180) / 360) * scale,
    y: (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale
  };
}

export function getProfileLocation(profile: Profile, index: number) {
  return profile.location || fallbackLocations[index % fallbackLocations.length];
}

function getMapCenter(profiles: Profile[], focusedProfileId?: string) {
  const focusedIndex = profiles.findIndex((profile) => profile.id === focusedProfileId);

  if (focusedIndex >= 0) {
    return getProfileLocation(profiles[focusedIndex], focusedIndex);
  }

  const locations = profiles.map((profile, index) => getProfileLocation(profile, index));

  if (!locations.length) {
    return { lat: 55.7558, lng: 37.6173 };
  }

  return {
    lat: locations.reduce((sum, location) => sum + location.lat, 0) / locations.length,
    lng: locations.reduce((sum, location) => sum + location.lng, 0) / locations.length
  };
}

export function OpenStreetProfileMap({
  profiles,
  focusedProfileId,
  zoom = 11,
  className = "",
  showLabels = true
}: {
  profiles: Profile[];
  focusedProfileId?: string;
  zoom?: number;
  className?: string;
  showLabels?: boolean;
}) {
  const center = getMapCenter(profiles, focusedProfileId);
  const centerPoint = project(center, zoom);
  const centerTileX = Math.floor(centerPoint.x / TILE_SIZE);
  const centerTileY = Math.floor(centerPoint.y / TILE_SIZE);
  const tiles = [];

  for (let xOffset = -4; xOffset <= 4; xOffset += 1) {
    for (let yOffset = -3; yOffset <= 3; yOffset += 1) {
      const tileX = centerTileX + xOffset;
      const tileY = centerTileY + yOffset;

      tiles.push({
        key: `${zoom}-${tileX}-${tileY}`,
        src: `https://tile.openstreetmap.org/${zoom}/${tileX}/${tileY}.png`,
        left: tileX * TILE_SIZE - centerPoint.x,
        top: tileY * TILE_SIZE - centerPoint.y
      });
    }
  }

  return (
    <div className={`relative overflow-hidden rounded-lg border border-white/10 bg-[#0d0b13] ${className}`}>
      <div className="absolute inset-0">
        {tiles.map((tile) => (
          <img
            key={tile.key}
            src={tile.src}
            alt=""
            className="absolute h-64 w-64 max-w-none select-none object-cover opacity-90 [filter:brightness(0.48)_saturate(0.85)_hue-rotate(220deg)]"
            draggable={false}
            style={{
              left: `calc(50% + ${tile.left}px)`,
              top: `calc(50% + ${tile.top}px)`
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[#160a2b]/35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(16,11,31,0.14)_48%,rgba(16,11,31,0.62)_100%)]" />

      {profiles.map((profile, index) => {
        const location = getProfileLocation(profile, index);
        const point = project(location, zoom);
        const isFocused = focusedProfileId === profile.id;

        return (
          <Link
            key={`${profile.id}-osm-marker`}
            href={`/profiles/${profile.id}`}
            className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6aa2] ${
              isFocused ? "z-20" : ""
            }`}
            style={{
              left: `calc(50% + ${point.x - centerPoint.x}px)`,
              top: `calc(50% + ${point.y - centerPoint.y}px)`
            }}
            aria-label={`${profile.name}, ${profile.district}`}
          >
            <span
              className={`grid place-items-center rounded-full border-2 border-[#ff6aa2] bg-[#100b1f] p-0.5 shadow-[0_12px_30px_rgba(255,95,152,0.35)] transition group-hover:scale-110 ${
                isFocused ? "h-16 w-16" : "h-12 w-12 md:h-14 md:w-14"
              }`}
            >
              <img src={profile.photo} alt="" className="h-full w-full rounded-full object-cover" />
            </span>
            {showLabels && (
              <span className="absolute left-1/2 top-full mt-1 hidden max-w-[132px] -translate-x-1/2 rounded bg-[#100b1f]/92 px-2 py-1 text-center shadow-lg ring-1 ring-white/10 sm:block">
                <span className="block truncate text-[11px] font-black leading-tight text-white">{profile.name}</span>
                <span className="block truncate text-[10px] font-bold leading-tight text-[#ff91ba]">{profile.district}</span>
              </span>
            )}
          </Link>
        );
      })}

      <div className="absolute bottom-2 right-2 rounded bg-[#100b1f]/90 px-2 py-1 text-[10px] font-bold text-[#71b7ff] ring-1 ring-white/10">
        © OpenStreetMap contributors
      </div>
    </div>
  );
}
