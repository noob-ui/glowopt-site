# apps/web — glowopt.com ürün + indirme sitesi

`glowopt.com` üzerinde yayınlanacak statik ürün ve indirme sitesi.
Vite + React + TypeScript. Cloudflare Pages'e deploy edilmek üzere statik
`dist/` üretir.

Bu dizin **bağımsız bir uygulamadır**: kendi `package.json`'ı vardır, kök
depodaki `frontend/` ile bir workspace/bağımlılık ilişkisi yoktur.

> ### Hangi kopya asıl? (sapmayı önlemek için oku)
>
> Bu klasör (`apps/web`, private monorepo içinde) **ASIL KAYNAKTIR.**
> Cloudflare Pages ise public `noob-ui/glowopt-site` deposundan build alır;
> o depo bir **deploy aynasıdır**, orada doğrudan düzenleme yapılmaz.
>
> Değişiklik akışı her zaman tek yönlüdür:
> `apps/web` (burada düzenle) → `glowopt-site` (aynala) → Cloudflare Pages.
>
> Aynanın private motor kaynağını taşımaması bilinçlidir: Cloudflare'in
> GitHub uygulaması yalnızca bu siteyi görür, `fmcwo/` kaynağını görmez.

> Not: bu klasör daha önce Next.js için bir placeholder README taşıyordu.
> Site statik bir ürün/indirme sayfası olduğu için SSR'a ihtiyaç yok ve
> depoda zaten kullanılan yığında (Vite + React) kalındı.

---

## Çalıştırma

```powershell
# depo kokunden
cd apps/web
npm install
npm run dev
```

Dev sunucusu: <http://localhost:5180>

## Build

```powershell
npm run build
```

`npm run build` önce `tsc --noEmit` ile tip kontrolü yapar, sonra Vite ile
`dist/` üretir. Çıktı:

```text
dist/index.html
dist/robots.txt
dist/sitemap.xml
dist/favicon.svg
dist/assets/index-*.js
dist/assets/index-*.css
```

## Build çıktısını yerelde önizleme

```powershell
npm run preview
```

Önizleme sunucusu: <http://localhost:4180>

---

## Cloudflare Pages ayarları

Pages projesi oluştururken:

Pages, **`noob-ui/glowopt-site`** deposuna bağlanır (bu monorepo'ya değil).

| Ayar | Değer |
| --- | --- |
| Repo | `noob-ui/glowopt-site` |
| Framework preset | `Vite` (ya da `None`) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | **boş bırak** (deponun kökü) |
| Node version | 20 veya üstü (`NODE_VERSION` ortam değişkeni) |
| Install command | `npm ci` (varsayılan `npm install` da çalışır) |

DİKKAT: `Root directory` alanına `apps/web` YAZMAYIN. O yol bu monorepo
içindeki konumdur; ayna deposunda site zaten kökte durur ve `package.json`
kökte bulunur. `apps/web` yazılırsa build "dizin yok" diye başarısız olur.

Site tek sayfadır ve client-side router kullanmaz (gezinme aynı sayfa
içindeki `#` bağlantılarıyla yapılır), bu yüzden SPA fallback / `_redirects`
kuralına gerek yoktur.

**Deploy bu depodan otomatik yapılmaz.** Yayınlama, PLAN.md "Faz 3 —
Dağıtım" kapsamındadır ve ayrı onay ister.

---

## Yayın (release) bilgisini güncelleme

Sürüm, installer dosya adı, indirme bağlantısı, SHA-256 ve yayın tarihi
**tek bir dosyada** tutulur:

```text
src/release.ts
```

Sayfa bileşenleri (`src/Download.tsx`) bu değerleri okur; hiçbir yerde elle
tekrar yazılmaz. Yeni bir sürüm yayınlarken **yalnızca `src/release.ts`
düzenlenir.**

Doldurulacak alanlar:

| Alan | Nereden gelir |
| --- | --- |
| `version` | `frontend/package.json` → `"version"` (şu an `0.1.0`) |
| `installerFileName` | Otomatik üretilir — `frontend/package.json` → `build.win.artifactName` deseni: `Glowopt-Setup-${version}.${ext}` |
| `downloadUrl` | GitHub Releases asset'inin doğrudan indirme bağlantısı |
| `sha256` | `Get-FileHash .\Glowopt-Setup-<sürüm>.exe -Algorithm SHA256` |
| `releaseDate` | Yayın günü, ISO 8601 (`YYYY-AA-GG`) |
| `fileSize` | Installer dosya boyutu, insan okunur (örn. `148 MB`) |
| `published` | Yukarıdaki alanlar gerçek değerlerle dolunca `true` |
| `codeSigned` | Paket Authenticode ile imzalandığında `true` |

### `published` bayrağının davranışı

`published: false` iken indirme düğmesi **etkin değildir** ve sayfa
"paket henüz yayımlanmadı" der. Amaç kasıtlıdır: uydurulmuş bir bağlantı
veya uydurulmuş bir hash yayınlamaktansa, dosyanın henüz hazır olmadığını
söylemek doğrudur.

### `codeSigned` bayrağının davranışı

`codeSigned: false` iken sayfada SmartScreen "bilinmeyen yayımcı" uyarısını
açıklayan not gösterilir. Gerçek bir kod imzalama sertifikası hatta
bağlandığında bu alan `true` yapılır; not otomatik olarak kaybolur.

---

## İçerik kuralı (bu site için bağlayıcı)

Depo, ne hesaplandığı ile neyin skorlama katmanı olduğu arasındaki ayrımı
kaynak göstererek koruyor (`README.md` → "What The Engine Actually
Computes"). **Bu site o çizgiyi aşmaz.**

- Sitede yazılan her teknik iddia depoda doğrulanabilir olmalıdır; kart ve
  madde altlarındaki `kaynak:` satırları bunun içindir.
- "AI-powered learning", "self-improving", "enterprise-grade security" gibi
  kanıtlanmamış pazarlama ifadeleri kullanılmaz.
- Özellikle: `fmcwo/learning` içinde gerçek öğrenme yoktur, endpoint'lerde
  auth yoktur, paket kod imzalı değildir. Bu üçü sitede açıkça yazılıdır ve
  kod değişmeden kaldırılmamalıdır.

Bir iddia kodla uyuşmaz hale gelirse site metni **düzeltilir**, yumuşatılmaz.

---

## Teknik notlar

- **Harici CDN yoktur.** Font olarak sistem font yığını kullanılır; uzak
  script, uzak stil, analitik veya izleme yoktur. Sayfa hiçbir üçüncü taraf
  isteği yapmaz.
- **Tema:** karanlık/aydınlık. Varsayılan olarak sistem tercihini
  (`prefers-color-scheme`) izler; kullanıcı başlıktaki düğmeyle seçim
  yaparsa tercih `localStorage` (`glowopt-theme`) içinde saklanır ve
  `<html data-theme="...">` ile uygulanır. Tema, yanıp sönmeyi önlemek için
  `index.html` içindeki küçük satır içi script'le ilk boyamadan önce
  ayarlanır.
- **SEO:** `<title>`, meta description, canonical, Open Graph ve Twitter
  etiketleri `index.html` içindedir. `public/robots.txt` ve
  `public/sitemap.xml` build sırasında `dist/` köküne kopyalanır.

## Dosya düzeni

```text
apps/web/
  index.html          # SEO meta etiketleri + tema önyükleme script'i
  vite.config.ts      # statik build, outDir: dist
  tsconfig.json
  public/
    robots.txt
    sitemap.xml
    favicon.svg
  src/
    main.tsx
    App.tsx           # hero, ne yaptığı, sınırlar, gizlilik, gereksinimler, SSS
    Download.tsx      # indirme bölümü + SmartScreen notu + hash doğrulama
    ThemeToggle.tsx   # karanlık/aydınlık tema düğmesi
    release.ts        # >>> sürüm/dosya adı/URL/SHA-256'nın TEK kaynağı <<<
    styles.css
```
