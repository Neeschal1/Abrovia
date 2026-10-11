// Verified high-quality campus imagery (every URL returns HTTP 200).
// Used wherever server records carry placeholder images.

const IMG = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const MATCH_IMAGES = [
  IMG("photo-1562774053-701939374585"),
  IMG("photo-1541339907198-e08756dedf3f"),
  IMG("photo-1498243691581-b145c3f54a5a"),
  IMG("photo-1523240795612-9a054b0db644"),
  IMG("photo-1481627834876-b7833e8f5570"),
  IMG("photo-1497633762265-9d179a990aa6"),
  IMG("photo-1577896851231-70ef18881754"),
  IMG("photo-1449824913935-59a10b8d2000"),
];

export const FALLBACK_MATCH_IMAGE = MATCH_IMAGES[0];

export const matchImageFor = (index) =>
  MATCH_IMAGES[(Number(index) || 0) % MATCH_IMAGES.length];
