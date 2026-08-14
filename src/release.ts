/**
 * Yayin (release) bilgisinin TEK kaynagi.
 *
 * Sitede gosterilen sÃ¼rÃ¼m, dosya adi, indirme baglantisi, SHA-256 ve yayin
 * tarihi SADECE burada tutulur. Sayfa bilesenleri bu degerleri okur; hicbir
 * yerde elle tekrar yazilmaz.
 *
 * --------------------------------------------------------------------------
 * DEGERLER NEREDEN DOLDURULUR
 * --------------------------------------------------------------------------
 * version
 *   frontend/package.json -> "version"
 *   (su an 0.1.0). Masaustu paketinin sÃ¼rÃ¼mÃ¼ degistiginde burasi da elle
 *   guncellenmelidir; apps/web bilincli olarak frontend/package.json'a
 *   bagimli degildir (bagimsiz, tek basina build alinabilen bir uygulamadir).
 *
 * installerFileName
 *   frontend/package.json -> build.win.artifactName
 *   deseni: "Glowopt-Setup-${version}.${ext}"  (ext = exe, target = nsis/x64)
 *   Bu dosyada desen buildInstallerFileName() ile uygulanir; elle yazilmaz.
 *
 * downloadUrl
 *   BILINMIYOR. PLAN.md "Faz 3 â€” Dagitim": installer public bir GitHub
 *   Releases sayfasindan sunulacak. Release yayinlandiktan sonra asset'in
 *   dogrudan indirme baglantisi buraya yazilir, orn:
 *     https://github.com/<org>/<public-release-repo>/releases/download/v0.1.0/Glowopt-Setup-0.1.0.exe
 *
 * sha256
 *   BILINMIYOR. Paket uretildikten sonra olculur:
 *     Get-FileHash .\Glowopt-Setup-0.1.0.exe -Algorithm SHA256
 *   Cikan 64 karakterlik hex deger (kucuk harf) buraya yazilir.
 *
 * releaseDate
 *   BILINMIYOR. Release'in gercekten yayinlandigi gun, ISO 8601 (YYYY-AA-GG).
 *
 * published
 *   Yukaridaki uc alan (downloadUrl / sha256 / releaseDate) gercek degerlerle
 *   doldurulana kadar false kalir. false iken site indirme butonunu aktif
 *   ETMEZ ve "henuz yayinlanmadi" durumunu durustce gosterir. Sahte bir
 *   baglanti veya sahte bir hash asla yayinlanmaz.
 *
 * codeSigned
 *   frontend/package.json -> build.win.signAndEditExecutable === false
 *   ve PLAN.md "PRODUCTION READY â€” engeller" madde 7: kod imzalama YOK.
 *   Gercek bir imzalama sertifikasi hatta baglandiginda true yapilir ve
 *   sitedeki SmartScreen uyarisi otomatik olarak kaybolur.
 */

export const PLACEHOLDER = "DOLDURULACAK" as const;

/** frontend/package.json -> "version" */
export const version = "0.1.0";

/** frontend/package.json -> build.win.artifactName: "Glowopt-Setup-${version}.${ext}" */
export const artifactNamePattern = "Glowopt-Setup-${version}.${ext}";

function buildInstallerFileName(v: string, ext: string): string {
  return artifactNamePattern.replace("${version}", v).replace("${ext}", ext);
}

export interface ReleaseInfo {
  /** Masaustu paketinin sÃ¼rÃ¼mÃ¼ (frontend/package.json). */
  version: string;
  /** artifactName deseninden uretilen installer dosya adi. */
  installerFileName: string;
  /** Installer'in dogrudan indirme baglantisi. Bilinmiyorsa PLACEHOLDER. */
  downloadUrl: string;
  /** Installer'in SHA-256 ozeti (64 hex). Bilinmiyorsa PLACEHOLDER. */
  sha256: string;
  /** Yayin tarihi, ISO 8601 (YYYY-AA-GG). Bilinmiyorsa PLACEHOLDER. */
  releaseDate: string;
  /** Installer dosya boyutu, insan okunur (orn "148 MB"). Bilinmiyorsa PLACEHOLDER. */
  fileSize: string;
  /** Uc kritik alan gercek degerlerle doldurulunca true yapilir. */
  published: boolean;
  /** Paket Authenticode ile imzali mi? Su an degil. */
  codeSigned: boolean;
  /** Hedef platform: frontend/package.json -> build.win.target (nsis, x64). */
  platform: string;
  /** Kurulum hedefi: build.win.target[0].target */
  installerType: string;
}

export const release: ReleaseInfo = {
  version,
  installerFileName: buildInstallerFileName(version, "exe"),
  // v0.1.0 yayini: 2026-08-14. Asset anonim indirilebilir (giris gerekmez),
  // indirilip hash'i diskteki dosyayla karsilastirilarak dogrulandi; GitHub'in
  // kendi hesapladigi digest de ayni.
  downloadUrl:
    "https://github.com/noob-ui/glowopt-releases/releases/download/v0.1.0/Glowopt-Setup-0.1.0.exe",
  sha256: "11e47547d1e80cab048ac454c193e7478ad93028bb9a1e7f5cd88a8e7fa81ad2",
  releaseDate: "2026-08-14",
  fileSize: "164,7 MB",
  published: true,
  codeSigned: false,
  platform: "Windows x64",
  installerType: "NSIS",
};

/** Bir alanin hala placeholder olup olmadigini soyler. */
export function isPlaceholder(value: string): boolean {
  return value === PLACEHOLDER || value.trim().length === 0;
}

/** Site genelinde kullanilan sabit bilgiler. */
export const site = {
  domain: "glowopt.com",
  url: "https://glowopt.com/",
  productName: "Glowopt",
  /** frontend/package.json -> "description" */
  tagline: "FMCWO motoruyla calisan masaustu AI workflow komut istemcisi.",
} as const;
