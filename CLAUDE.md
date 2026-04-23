# Finansal Takip — Proje Kuralları

Bu dosya Claude Code'un bu projede nasıl çalışacağını tanımlar.
Otomatik olarak her oturumda yüklenir.

---

## Proje Özeti

React + TypeScript + Vite ile geliştirilmiş kişisel finansal takip uygulaması.
Gelir/gider yönetimi, animasyonlu istatistikler, pasta grafikleri içerir.

**Teknoloji Yığını:**
- React 19 + TypeScript (TSX)
- Framer Motion 12 — animasyonlar
- Lucide React — ikonlar
- Recharts — grafikler
- Vite 8 — derleme aracı
- Tailwind CSS v4 + inline CSS değişkenleri

---

## Kod Standartları

### TypeScript
- `strict: true` — tüm tip kontrolleri aktif, asla `any` kullanma
- `type` keyword'ünü import'larda kullan: `import type { Foo } from '...'`
- Bileşen prop'larını her zaman `interface Props {}` ile tanımla
- `React.FC` kullanma — doğrudan fonksiyon imzasını kullan

### Stil
- Inline CSS önceliklidir (CSS değişkenleri ile birlikte)
- Tasarım token'ları `src/index.css` içindeki `:root {}` bloğundadır
- Renk değişkenleri: `--income`, `--expense`, `--brand`, `--balance` vb.
- Tailwind sınıfları sadece layout için kullan, renk/animasyon için değil

### Bileşenler
- Her bileşen kendi dosyasında: `src/components/NamBileşen.tsx`
- Hooks: `src/hooks/useHookAdi.ts`
- Tipler: `src/types/index.ts`
- Yardımcılar: `src/utils/isimFonksiyon.ts`

### Animasyonlar
- Framer Motion kullan, CSS animation/transition ile karıştırma
- `initial/animate/transition` üçlüsünü her zaman yaz
- Spring animasyonları için: `type: 'spring', stiffness: 260, damping: 22`

---

## Git Kuralları

### Commit Mesajları
Türkçe veya İngilizce, aşağıdaki format:
```
feat: yeni özellik açıklaması
fix: düzeltilen sorun
refactor: yeniden yapılandırma
style: görsel değişiklik
docs: dökümantasyon
chore: yapılandırma/bağımlılık
```

### Branch Stratejisi
- `main` — kararlı, GitHub'a yüklenecek
- `feature/ozellik-adi` — yeni özellikler
- `fix/sorun-adi` — düzeltmeler

### Yasak İşlemler
- `git push --force` main'e asla
- `.env` dosyaları commit'e asla
- `node_modules/` commit'e asla
- `dist/` commit'e asla (CI build'i varsayılır)

---

## GitHub Push Öncesi Kontrol Listesi

Aşağıdakiler **otomatik olarak** `.git/hooks/pre-push` tarafından kontrol edilir.
Hatırlatıcı olarak burada da listelenmiştir:

- [ ] `npx tsc --noEmit` — TypeScript hata yok
- [ ] `npx vite build` — production build başarılı
- [ ] `npm audit --audit-level=high` — kritik açık yok
- [ ] `.env` dosyası stage'de yok
- [ ] 5MB'dan büyük dosya yok
- [ ] `package-lock.json` güncel

---

## Uyumluluk Kuralları

### React 19
- `use()` hook'u Promise/Context için kullanılabilir
- `useTransition` ile concurrent özellikler tercih edilir
- Legacy lifecycle metodları (`componentWillMount` vb.) kullanılmaz
- `act()` test wrapper'larında zorunludur

### Framer Motion 12
- `MotionValue` doğrudan JSX children olarak geçirilebilir
- `animate()` import'u `framer-motion`'dandır, `motion.animate` değil
- `useSpring` + `useMotionValue` + `useTransform` zinciri geçerlidir
- `Variants` interface'indeki `transition.ease` için `as const` kullan

### TypeScript Strict Mode
- `verbatimModuleSyntax: true` — tip import'ları `import type` ile
- `noUncheckedIndexedAccess: true` — array index erişimlerini kontrol et
- `exactOptionalPropertyTypes: true` — `undefined` explicit olmalı

### Vite 8 / Node 20
- Dynamic import ile code splitting aktif
- `import.meta.env` ile environment variables
- ESM modules öncelikli, CommonJS kaçın

---

## Otomatik Kontroller (Claude Code Hooks)

Bu proje iki otomatik hook ile korunmaktadır:

### PostToolUse (Edit/Write sonrası)
- `.ts` veya `.tsx` dosyası değiştirildiğinde tetiklenir
- `npx tsc --noEmit` çalıştırır
- TypeScript hatası varsa terminalde gösterir

### Stop (Claude durduğunda)
- Her oturum sonunda `.claude/check-project.sh` çalışır
- Proje sağlık skoru (0-100%) gösterir
- Sorunları listeler

### Manuel Kontrol
```bash
bash .claude/check-project.sh
```

---

## Hassas Dosyalar — Asla Commit Etme

```
.env
.env.local
.env.*.local
*.key
*.pem
secrets.*
credentials.*
```

Pre-commit hook bunları otomatik tespit eder ve engeller.
