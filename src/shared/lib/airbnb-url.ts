// Pure Airbnb URL parsing — no network access. Validates pasted listing URLs
// and extracts room IDs for the bulk import flow.

export type AirbnbUrlStatus =
  "importable" | "duplicate" | "invalid_url" | "not_airbnb" | "missing_room_id";

export interface AirbnbUrlParseResult {
  originalUrl: string;
  status: AirbnbUrlStatus;
  platform: "airbnb" | null;
  roomId: string | null;
}

// Accepts airbnb.com and its localized variants (airbnb.com.tw, www.airbnb.co.jp, …)
// plus the abnb.me short-link host.
function isAirbnbHost(hostname: string): boolean {
  if (hostname === "abnb.me" || hostname === "www.abnb.me") {
    return true;
  }
  return (
    hostname === "airbnb.com" || hostname.startsWith("airbnb.") || hostname.includes(".airbnb.")
  );
}

const ROOM_ID_PATTERN = /\/rooms\/(?:plus\/)?(\d+)(?:\/|$)/;

export function parseAirbnbUrl(input: string): AirbnbUrlParseResult {
  const originalUrl = input.trim();
  const failure = (status: AirbnbUrlStatus): AirbnbUrlParseResult => ({
    originalUrl,
    status,
    platform: null,
    roomId: null,
  });

  let url: URL;
  try {
    url = new URL(originalUrl);
  } catch {
    return failure("invalid_url");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return failure("invalid_url");
  }

  if (!isAirbnbHost(url.hostname.toLowerCase())) {
    return failure("not_airbnb");
  }

  const match = url.pathname.match(ROOM_ID_PATTERN);
  if (!match) {
    return failure("missing_room_id");
  }

  return { originalUrl, status: "importable", platform: "airbnb", roomId: match[1] };
}

// Splits multi-line input, trims each line, drops empty lines, and preserves the
// original order. Repeated URLs (or repeated room IDs behind different URLs) are
// kept in the list but marked as duplicates.
export function parseBulkAirbnbUrls(input: string): AirbnbUrlParseResult[] {
  const lines = input
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "");

  const seenUrls = new Set<string>();
  const seenRoomIds = new Set<string>();

  return lines.map((line) => {
    const parsed = parseAirbnbUrl(line);
    const isDuplicate =
      seenUrls.has(line) || (parsed.roomId !== null && seenRoomIds.has(parsed.roomId));

    if (isDuplicate) {
      return { ...parsed, status: "duplicate" as const };
    }

    seenUrls.add(line);
    if (parsed.roomId !== null) {
      seenRoomIds.add(parsed.roomId);
    }
    return parsed;
  });
}
