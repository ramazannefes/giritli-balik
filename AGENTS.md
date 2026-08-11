# Giritli Balık Restaurant — Agent Guide

Modern, butik bir deniz restoranı sitesi. Aydınlık/zarif tema, çift dilli (TR/EN).

## Ortam

- **Çalışma klasörü (repo kökü):** `giritli-balik/`
- **Stack:** Vite 5 · React 18 (TS) · Tailwind 3 · framer-motion · lucide-react
- **Repo:** `ramazannefes/giritli-balik` · branch `main` · push ile Vercel redeploy olur

## Komutlar

```bash
npm run dev        # dev server
npm run typecheck  # tsc --noEmit (değişiklik sonrası her zaman çalıştır)
npm run build      # node node_modules/vite/bin/vite.js build
```

## Mimari

- `src/data/site.ts` — tüm site verisi: `SITE`, `NAV_LINKS`, `MENU` (kategoriler/ürünler, TR/EN çiftli), görseller
- `src/components/` — `Hero`, `Story`, `Experience`, `MenuSection`, `Gallery`, `Reservation`, `Location`, `Footer`, `Navbar`, `Reveal`, `Logo`, `Loader`, `ReservationModal`
- `src/context/` — `LangContext` (TR/EN), `ModalContext` (rezervasyon modalını açmak için `useModal().openReserve()`)
- `src/hooks/` — `useOpenStatus`, `useIstanbulClock`, `useNavbarHide` (scroll durumu)
- `src/lib/media.tsx` — `SmartImg` (Unsplash fallback zinciri)
- `App.tsx` — section sırası: Hero → Story → Experience → MenuSection → Gallery → Reservation → Location → Footer

## Tasarım dili

- Lacivert tipografi, kırık beyaz/ivory zeminler; "ateş/kömür" koyu tema KULLANMA (6 Parmak'ın teması)
- Renk token'ları: `deep #0a1d33` · `navy #17385f` · `navy3 #2e5b93` · `terra #bc6a41` · `terra2 #d3915f` · `ivory #f7f2e8` · `ivory2 #efe7d4` · `sand3 #b1a183` · `body #45402f` · `mist #b9c6d4`
- Tipografi: başlıklar `font-display` (Cormorant Garamond), gövde Onest; başlıklarda italik `text-terra` vurgu
- Shadow'lar: `shadow-card`, `shadow-chip`, `shadow-navy`, `shadow-terra`; butonlar `btn btn--terra` / `btn--navy` / `btn--line`
- Görseller Unsplash placeholder (`MENU_POOLS`/`menuImage`), logo `public/images/logo/new_logo.png`, hero video `public/videos/giritli-hero.mp4` (yüklenmezse görsele düşer)

## Dikkat edilecekler

- TS tek tırnaklı string içine düz apostrof (`Ege'nin`, `Bursa'nın`) koyma — build'i bozar. Kıvırcık `’` kullan.
- Metinler TR/EN çift: `{ tr: '...', en: '...' }` ve `useLang()` ile `L(obj)` çağır.
- Menü verisi resmi menüden gelir; fiyat/formülasyon değişikliklerinde `site.ts` güncellenir.
- `Navbar` üstte transparent/ivory — hero aydınlık olduğundan navbar okunurluğu dikkatli yönetilir.
- Kategori barı sticky + yatay scroll (`overflow-x-auto`, gizli scrollbar, fare tekerleği + touch destekli) — davranışını bozma.
- Commit stili: kısa İngilizce, `feat:`/`fix:` prefix (örn. `feat: redesign hero with edge-to-edge hero video`).
