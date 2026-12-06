# Anthem Henderson image assets

All photos on this site support Anthem Henderson H1/H2/H3 content — not generic Las Vegas skyline placeholders.

## Structure

```
images/
├── hero/           # Homepage H1 backgrounds
├── agent/          # Dr. Jan Duffy photos
├── neighborhoods/  # Anthem village / section photos (H2–H3)
├── services/       # Anthem-unique realtor service visuals
├── properties/     # Listing photos (MLS / RealScout)
├── testimonials/   # Client headshots
└── logos/          # Brand assets
```

## Live assets (Dec 2026)

| Path                                       | Supports                                   |
| ------------------------------------------ | ------------------------------------------ |
| `hero/anthem-henderson-hero-h1.jpg`        | Homepage H1 — Anthem foothill master plan  |
| `neighborhoods/anthem-listings-h2.jpg`     | H2 — Current Anthem homes for sale         |
| `neighborhoods/anthem-country-club-h2.jpg` | H2 — Why Anthem specialists / Country Club |
| `neighborhoods/anthem-55plus-h3.jpg`       | H3 — Sun City Anthem / Solera amenities    |
| `neighborhoods/anthem-highlands-h3.jpg`    | H3 — Highlands / Coventry / Madeira        |
| `services/anthem-realtor-services-h3.jpg`  | H3 — Anthem-unique realtor services        |
| `agent/dr-jan-duffy.jpg`                   | About + sidebar agent photo                |

## Usage

```tsx
import Image from "next/image";

<Image
  src="/images/hero/anthem-henderson-hero-h1.jpg"
  alt="Anthem Henderson foothill homes with McCullough Range mountain views at golden hour"
  fill
  priority
  sizes="100vw"
/>;
```

## Rules

- Prefer Anthem-specific alt text naming village + geography.
- Fair Housing: describe place/amenities — never protected-class proxies.
- Optimize large heroes (<200KB when practical); Next.js Image handles formats.
