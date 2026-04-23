# Finans Takip Sistemi

Kişisel gelir ve gider yönetimi için geliştirilmiş modern bir web uygulaması. Animasyonlu istatistikler, pasta grafikleri ve anlık özet kartlarıyla finansal durumunuzu kolayca takip edin.

## Özellikler

- **Gelir / Gider Kaydı** — Kategori ve tarihle birlikte işlem ekleme
- **Özet Kartlar** — Toplam gelir, gider ve net bakiye görünümü
- **Pasta Grafik** — Kategori bazlı harcama dağılımı (Recharts)
- **İşlem Listesi** — Filtrelenebilir, silinebilir işlem geçmişi
- **Animasyonlar** — Framer Motion ile akıcı geçişler
- **Yerel Depolama** — Veriler tarayıcıda kalıcı olarak saklanır

## Teknoloji Yığını

| Araç | Versiyon | Kullanım |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6 | Tip güvenliği |
| Vite | 8 | Build aracı |
| Tailwind CSS | 4 | Layout |
| Framer Motion | 12 | Animasyonlar |
| Recharts | 3 | Grafikler |
| Lucide React | latest | İkonlar |

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build

# Build önizleme
npm run preview
```

## Proje Yapısı

```
src/
├── components/
│   ├── Header.tsx          # Üst bar
│   ├── SummaryCards.tsx    # Gelir/gider/bakiye kartları
│   ├── TransactionForm.tsx # İşlem ekleme formu
│   ├── TransactionList.tsx # İşlem listesi
│   └── PieChartPanel.tsx   # Kategori grafik paneli
├── hooks/
│   └── useTransactions.ts  # İşlem state yönetimi
├── types/
│   └── index.ts            # TypeScript tip tanımları
├── utils/
│   └── formatters.ts       # Para birimi / tarih formatlayıcılar
├── App.tsx
└── main.tsx
```

## Geliştirme

```bash
# Lint kontrolü
npm run lint

# TypeScript tip kontrolü
npx tsc --noEmit
```

## Lisans

MIT
