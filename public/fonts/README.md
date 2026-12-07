# Self-Hosted Fonts (`public/fonts/`)

## Bundled Open-Source Fonts
- `DepartureMono-Regular.woff2` — Departure Mono v1.500 (SIL OFL 1.1)
- `GeistPixel-Square.woff2`, `GeistPixel-Grid.woff2`, `GeistPixel-Circle.woff2`, `GeistPixel-Triangle.woff2`, `GeistPixel-Line.woff2`, `GeistPixelVF.woff2` — Vercel Geist Pixel (SIL OFL 1.1)

## Optional Commercial Chinese Webfont: Monotype 蒙纳盈黑 (M Ying Hei PRC)
`src/index.css` already binds `M Ying Hei PRC` at calibrated weights `W3 (300)`, `W4 (400)`, `W5 (500)`, and `W6 (600)` via `local()` lookup with automatic optical fallback to `PingFang SC` (macOS/iOS) and `Noto Sans SC` (300–600).

If you hold a Monotype webfont license and want every visitor's browser to download **M Ying Hei** directly, place your licensed `.woff2` files here and uncomment the `url(...)` lines inside `src/index.css`:
- `MYingHeiPRC-W3.woff2` (weight `300` — leads, subtitles, airy Chinese display accents)
- `MYingHeiPRC-W4.woff2` (weight `400` — body prose, archive rows, UI copy)
- `MYingHeiPRC-W5.woff2` (weight `500` — section & project headings)
- `MYingHeiPRC-W6.woff2` (weight `600` — focal emphasis)
