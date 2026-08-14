import type { ReactNode } from "react";
import ThemeToggle from "./ThemeToggle";
import Download from "./Download";
import { site } from "./release";

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <a className="brand" href="#top">
            <span className="brand-dot" aria-hidden="true" />
            {site.productName}
          </a>
          <nav className="site-nav" aria-label="Ana gezinme">
            <a href="#fikir">Fikir</a>
            <a href="#ne-yapiyor">Ne yapıyor</a>
            <a href="#gizlilik">Gizlilik</a>
            <a href="#gereksinimler">Gereksinimler</a>
            <a href="#indir">İndir</a>
            <a href="#sss">SSS</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <Hero />
        <ConceptModel />
        <WhatItDoes />
        <NotIncluded />
        <Privacy />
        <Requirements />
        <Download />
        <Faq />
      </main>

      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="eyebrow">Yerel öncelikli masaüstü uygulaması</p>
        <h1>AI workflow'larınız için bir komut istemcisi.</h1>
        <p className="hero-claim">
          Glowopt, AI workflow rotalarını ve agent koordinasyon kararlarını
          skorlayan, değerlendiren ve her adımı operatör onayına bağlayan bir
          masaüstü uygulamasıdır. Arkasında FMCWO motoru çalışır.
        </p>
        <p className="lede">
          Kendi makinenizde çalışır. Varsayılan yapılandırmada hiçbir sağlayıcı
          veya model çağrısı yapılmaz, canlı yürütme kapalıdır ve motor
          127.0.0.1 üzerinde dinler.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#indir">
            İndirme bölümüne git
          </a>
          <a className="btn btn-secondary" href="#ne-yapiyor">
            Gerçekte ne yaptığını oku
          </a>
        </div>

        <div className="badge-row">
          <span className="badge">Windows x64</span>
          <span className="badge">Electron + React + Vite</span>
          <span className="badge">Gömülü FastAPI runtime</span>
          <span className="badge">Alpha — sürüm 0.1.0</span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Kavramsal model.
 *
 * Gorseldeki "WE LEARN" ceyregi tasarim HEDEFINI anlatiyor, bugunku kodu
 * degil: depo README'si `fmcwo/learning` icinde fitting/training/bandit/
 * reward OLMADIGINI acikca soyluyor ve bu site de "yonlendirme ogrenmez"
 * diyor. Gorseli cerceve olmadan koymak siteyi kendi kendisiyle celiskiye
 * dusururdu, o yuzden ayrimi burada aciklikla yaziyoruz.
 */
function ConceptModel() {
  return (
    <section id="fikir">
      <div className="wrap">
        <p className="eyebrow">Fikir</p>
        <h2>Workflow'lar nokta değil, yörüngedir.</h2>
        <p className="section-intro">
          FMCWO, <strong>Flow-Based Multi-Criteria Workflow Optimization</strong>{" "}
          sözcüklerinin kısaltması. Temel fikir şu: bir workflow'u tek bir
          "en iyi sonuç" noktasıyla değil, durum uzayında izlediği yörüngeyle
          değerlendirmek — ve o yörüngeyi belirsizlik altında ideal bir akış
          dağılımına yakın tutmak.
        </p>

        <figure className="board-figure">
          <picture>
            <source
              srcSet="/images/glowopt-chalkboard.webp"
              type="image/webp"
            />
            <img
              src="/images/glowopt-chalkboard.png"
              width={1402}
              height={1122}
              loading="lazy"
              decoding="async"
              alt={
                "Glowopt kavram tahtası: durum uzayında bir workflow yörüngesi, " +
                "belirsiz geçişler, ideal akış dağılımı; çok ölçütlü hedefler " +
                "(başarı, kalite, maliyet, genelleme, yeniden kullanılabilirlik); " +
                "stokastik dinamik, yörünge olasılığı ve hedef fonksiyonu " +
                "formülleri; retrieve, refine, verify, branch, converge döngüsü."
              }
            />
          </picture>
          <figcaption>
            Bu tahta projenin <strong>kavramsal modelidir</strong> — bugün
            paketlenen sürümün özellik listesi değil.
          </figcaption>
        </figure>

        <div className="notice">
          <h3>Tahtadaki "WE LEARN" bölümü henüz kod değil</h3>
          <p>
            Görselin sağ altındaki dört madde (durum temsili, geçiş dinamiği,
            ideal dağılım, yönlendirme politikası) tasarım hedefini anlatıyor.{" "}
            <strong>Bugünkü depoda öğrenme yoktur:</strong>{" "}
            <code>fmcwo/learning</code> içinde fitting, training, bandit veya
            ödül kodu bulunmaz; modül bir kayıt defteridir. Uyarlanabilir
            çekirdeğin tamamı sınırlı bir istatistik formülüdür ve aşağıdaki
            "Gerçekte ne yapıyor" bölümünde kaynağıyla açıklanmıştır.
          </p>
          <p>
            Aynı şekilde tahtadaki hedef fonksiyonu ve risk terimi matematiksel
            çerçeveyi tarif eder; kodda karşılığı olan kısımların hangileri
            olduğu bir sonraki bölümde dosya adı verilerek ayrılmıştır.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function WhatItDoes() {
  return (
    <section id="ne-yapiyor" className="section-alt">
      <div className="wrap">
        <p className="eyebrow">Gerçekte ne yapıyor</p>
        <h2>Neyin gerçek matematik, neyin skorlama olduğu ayrı yazılıdır.</h2>
        <p className="section-intro">
          Bu projenin deposu, hangi modülün gerçek hesap yaptığını ve hangisinin
          bir skorlama/sözleşme katmanı olduğunu kaynak göstererek ayırır. Aynı
          ayrımı burada da koruyoruz — aşağıdaki her maddenin altında hangi
          dosyadan doğrulanabileceği yazılıdır.
        </p>

        <div className="card-grid">
          <article className="card">
            <h3>Sayısal çekirdek: gerçek ve doğru</h3>
            <p>
              numpy tabanlı linear-Gaussian state-space araç seti: linear-Gaussian
              VAR için Fisher bilgi matrisi, sonlu farklarla Christoffel
              sembolleri, Cramér-Rao sınırı ve stokastik bir simülatör.
            </p>
            <span className="source">
              <code>fmcwo/statistics</code>, <code>fmcwo/geometry</code>,{" "}
              <code>fmcwo/estimation</code>, <code>fmcwo/simulation</code>,{" "}
              <code>fmcwo/states</code> — README, "What The Engine Actually
              Computes"
            </span>
          </article>

          <article className="card">
            <h3>Dağılım mesafeleri: bağımlılıksız, ders kitabı doğruluğunda</h3>
            <p>
              KL ve Jensen-Shannon ıraksamaları, CDF farkının integrali olarak
              1 boyutlu Wasserstein-1 mesafesi ve Székely energy distance —
              üçüncü parti bir sayısal kütüphaneye ihtiyaç duymadan.
            </p>
            <p>
              Dosya adlarındaki <code>Proxy</code> eki "yaklaşık" değil,
              "bağımlılıksız" anlamına gelir.
            </p>
            <span className="source">
              <code>fmcwo/math_core/distributional_divergence.py</code>,{" "}
              <code>wasserstein_proxy.py</code>,{" "}
              <code>energy_distance_proxy.py</code>
            </span>
          </article>

          <article className="card">
            <h3>Skorlama katmanı: algoritma değil, ağırlıklı harman</h3>
            <p>
              Yukarıdaki modüllerin dışında kalan skorlamaların çoğu, zaten
              [0, 1] aralığına normalize edilmiş sinyallerin elle seçilmiş
              katsayılarla ağırlıklı ortalamasıdır. Bu katsayılar veriden fit
              edilmemiştir ve yapılandırılabilir değildir.
            </p>
            <p>
              Ölçülen oran: <code>fmcwo/</code> altındaki 1039 Python dosyasının
              71'i numpy kullanır; <code>math_core</code>'un 143 dosyasının
              hiçbiri kullanmaz.
            </p>
            <span className="source">README, "Scoring layers rather than algorithms"</span>
          </article>

          <article className="card">
            <h3>Yönlendirme öğrenmez — istatistik tutar</h3>
            <p>
              <code>fmcwo/learning</code> içinde fitting, training, bandit veya
              ödül kodu yoktur; modül bir kayıt defteridir. Uyarlanabilir
              çekirdeğin tamamı{" "}
              <code>0.35 + 0.25·güven + 0.25·kalite + 0.25·başarı_oranı</code>{" "}
              formülü ve sınırlı bonus/cezalarıdır.
            </p>
            <p>
              Geri besleme döngüsü gerçekten kapanır — saklanan sonuçlar bir
              sonraki kararı etkiler — ama o karar, geçmiş geri bildirim
              üzerinde bir istatistiktir, öğrenilmiş bir politika değildir.
            </p>
            <span className="source">
              <code>fmcwo/routing/routing_memory_context_builder.py:208</code>
            </span>
          </article>

          <article className="card">
            <h3>Operatör kontrol yüzeyi</h3>
            <p>
              Koordinasyon zekâsı, çıktı değerlendirmesi ve güvenilirlik analizi
              tek bir okunabilir kontrol anlık görüntüsünde toplanır; oradan
              markdown rapora ve insan onay kapısına gider.
            </p>
            <span className="source">
              README, "Agent Control Center" ·{" "}
              <code>docs/agent_control_center.md</code>
            </span>
          </article>

          <article className="card">
            <h3>Yürütme sayımı (accounting), yürütmenin kendisi değil</h3>
            <p>
              Onay → runtime görev isteği → adapter dispatch → execution trace →
              değerlendirme sinyali → koordinasyon sonucu zinciri kayıt tutar.
              Bu zincir bugün gerçek yürütme yapmaz; amacı canlı adapter'lardan
              önce güvenli sayım ve governance altyapısını kurmaktır.
            </p>
            <span className="source">
              <code>docs/project_status_report.md</code>, "Runtime pure/core layer"
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function NotIncluded() {
  return (
    <section id="olmayanlar">
      <div className="wrap">
        <p className="eyebrow">Dürüst sınırlar</p>
        <h2>Bu sürümde olmayanlar</h2>
        <p className="section-intro">
          Bir ürün sayfasının en kolay yalanı, eksik olanı hiç yazmamaktır.
          Aşağıdakiler bugün depoda doğrulanmış eksiklerdir; sürüm 0.1.0 bir
          alpha'dır.
        </p>

        <ul className="tick-list no">
          <li>
            <strong>Sağlayıcı SDK'sı yok; yerel model çağrısı var.</strong>{" "}
            <code>fmcwo/</code> altında <code>openai</code>,{" "}
            <code>anthropic</code>, <code>httpx</code>, <code>requests</code>,{" "}
            <code>aiohttp</code>, <code>ollama</code>, <code>litellm</code> veya{" "}
            <code>boto3</code> importu bulunmaz — bulut sağlayıcılarına giden bir
            yol yoktur. Ancak motor <em>hiç</em> model çağırmaz demek yanlış
            olur: <code>GuardedLocalModelRuntimeAdapter</code> standart
            kütüphanedeki <code>urllib</code> ile yerelde çalışan bir modele
            (Ollama) HTTP isteği yapabilir. Bu yol dört ayrı operatör bayrağının
            arkasındadır, varsayılan olarak kapalıdır ve endpoint'in loopback
            adreste olması zorunludur.
          </li>
          <li>
            <strong>Endpoint'lerde kimlik doğrulama/yetkilendirme yok.</strong>{" "}
            <code>create_app</code> yalnızca CORS ekler; <code>fmcwo/api</code>{" "}
            içinde <code>Depends</code>, <code>HTTPBearer</code> veya{" "}
            <code>OAuth2</code> yoktur. <code>/auth/*</code> ve{" "}
            <code>/rbac/*</code> aileleri veri servisidir, kural uygulayıcı
            değil. Bu yüzden motoru dış ağa açmayın.
          </li>
          <li>
            <strong>Paket kod imzalı değil.</strong> Sebebi bir Authenticode
            sertifikasının bulunmamasıdır; sertifika edinilene kadar Windows
            SmartScreen "bilinmeyen yayımcı" uyarısı çıkarır. Uygulama ikonu ve
            sürüm bilgisi ise exe'ye gömülüdür. Ayrıntı için{" "}
            <a href="#indir">indirme bölümündeki nota</a> bakın.
          </li>
          <li>
            <strong>Hesap/üyelik sistemi masaüstü pakete bağlı değil.</strong>{" "}
            Üyelik servisi ayrı bir uygulamadır (<code>apps/membership-api</code>)
            ve masaüstü paketine bağlanması henüz tamamlanmadı.
          </li>
          <li>
            <strong>
              Tenant/workspace kalıcılığı, Postgres şemaları, üretim erişim
              kontrolü, sır yönetimi, üretim gözlemlenebilirliği ve ücretli
              konnektörler için bütçe/oran limiti yok.
            </strong>{" "}
            Bunlar deponun kendi README'sinde "bilinçli olarak eksik" başlığı
            altında listelenir.
          </li>
          <li>
            <strong>Windows dışında bir yapı hedefi tanımlı değil.</strong> macOS
            veya Linux paketi üretilmiyor.
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Privacy() {
  return (
    <section id="gizlilik" className="section-alt">
      <div className="wrap">
        <p className="eyebrow">Yerel öncelikli</p>
        <h2>Veri makineden çıkmıyor.</h2>
        <p className="section-intro">
          "Yerel öncelikli" burada bir pazarlama sıfatı değil, yapılandırmanın
          varsayılan durumudur. Doğrulanabilir maddeler:
        </p>

        <ul className="tick-list yes">
          <li>
            <strong>Motor yalnızca 127.0.0.1'e bağlanır.</strong> Gömülü runtime{" "}
            <code>--host 127.0.0.1 --port 9010</code> ile başlatılır; dışarıya
            açık bir arayüzde dinlemez.
            <br />
            <span className="source">
              <code>packaging/runtime/start-runtime.ps1</code>,{" "}
              <code>runtime.env.example</code>
            </span>
          </li>
          <li>
            <strong>Canlı yürütme varsayılan olarak kapalı.</strong> Paketlenen
            runtime yapılandırması{" "}
            <code>FMCWO_ENABLE_LIVE_EXECUTION=false</code> ile gelir.
            <br />
            <span className="source">
              <code>packaging/runtime/runtime.env.example</code>
            </span>
          </li>
          <li>
            <strong>Sağlayıcı çağrısı varsayılan olarak yapılmaz.</strong> Pure
            ve core sözleşmeler{" "}
            <code>provider_call_performed = false</code>,{" "}
            <code>model_execution_performed = false</code>,{" "}
            <code>live_execution_performed = false</code> bayraklarını açıkça
            taşır.
            <br />
            <span className="source">README, "Safety Boundary"</span>
          </li>
          <li>
            <strong>Tek yürütme yolu dört ayrı kapının arkasında.</strong>{" "}
            Gerçekten bir şey çalıştıran tek modül{" "}
            <code>agents/agent_live_runtime_adapter.py</code>'dir:{" "}
            <code>subprocess</code> çağrısı bağımsız olarak açılması gereken dört
            operatör bayrağı, bir sandbox kök dizini ve{" "}
            <code>python</code> / <code>py</code> / <code>pytest</code> ile
            sınırlı bir komut allowlist'i ardındadır.
            <br />
            <span className="source">README, "No model is ever called"</span>
          </li>
          <li>
            <strong>Arayüz kendiliğinden veri çekmez.</strong> Frontend
            istemcilerin otomatik fetch veya polling yapması sözleşme gereği
            yasaktır; veri çekme operatörün tetiklediği bir eylemdir.
            <br />
            <span className="source">README, "Safety Boundary"</span>
          </li>
          <li>
            <strong>
              Masaüstü kabuğunun içerik güvenlik politikası yerel adrese kilitli.
            </strong>{" "}
            Electron penceresinin <code>connect-src</code> direktifi{" "}
            <code>'self'</code> ve <code>http://127.0.0.1:9010</code> dışına izin
            vermez.
            <br />
            <span className="source">
              <code>frontend/electron/main.cjs</code>
            </span>
          </li>
          <li>
            <strong>Bu web sitesi de dışarıya bağlanmaz.</strong> Harici CDN,
            uzak font, analitik veya izleme scripti yoktur; tüm varlıklar
            sayfayla birlikte gelir.
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Requirements() {
  return (
    <section id="gereksinimler">
      <div className="wrap">
        <p className="eyebrow">Sistem gereksinimleri</p>
        <h2>Windows x64</h2>
        <p className="section-intro">
          Aşağıdaki değerler paketleme yapılandırmasından okunmuştur
          (<code>frontend/package.json</code> → <code>build</code>).
        </p>

        <div className="table-scroll">
          <table>
            <tbody>
              <tr>
                <th>İşletim sistemi</th>
                <td>
                  Windows, x64. Yapı hedefi yalnızca <code>nsis</code> /{" "}
                  <code>x64</code> olarak tanımlıdır; 32-bit veya ARM paketi
                  üretilmez.
                </td>
              </tr>
              <tr>
                <th>Windows sürümü</th>
                <td>
                  Uygulama Electron 42 üzerine kuruludur. Electron'un bu sürümü
                  Windows 10 ve üstünü destekler; daha eski sürümler test
                  edilmemiştir.
                </td>
              </tr>
              <tr>
                <th>Kurulum biçimi</th>
                <td>
                  NSIS sihirbazı. Tek tıklamalı kurulum kapalıdır — kurulum
                  dizinini kendiniz seçebilirsiniz. Masaüstü ve Başlat menüsü
                  kısayolu oluşturulur.
                </td>
              </tr>
              <tr>
                <th>Python kurulumu</th>
                <td>
                  Gerekmez. FMCWO runtime'ı PyInstaller ile derlenmiş tek bir
                  çalıştırılabilir olarak pakete gömülür
                  (<code>resources/runtime</code>).
                </td>
              </tr>
              <tr>
                <th>İnternet bağlantısı</th>
                <td>
                  Çalışması için gerekmez. Motor 127.0.0.1 üzerinde dinler;
                  varsayılan yapılandırmada dış ağa çağrı yapılmaz.
                </td>
              </tr>
              <tr>
                <th>Yönetici hakkı</th>
                <td>
                  Kurulum dizini seçimine bağlıdır. <code>Program Files</code>{" "}
                  altına kurarsanız Windows yükseltme isteyecektir; kullanıcı
                  dizinine kurarsanız istemez.
                </td>
              </tr>
              <tr>
                <th>Disk alanı</th>
                <td>
                  Gömülü runtime tek başına yaklaşık 21 MB'dir; Electron kabuğu
                  ve bağımlılıklarla birlikte toplam kurulum boyutu paket
                  üretildiğinde bu sayfada yayımlanacaktır.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Faq() {
  return (
    <section id="sss">
      <div className="wrap">
        <p className="eyebrow">SSS</p>
        <h2>Sık sorulanlar</h2>

        <FaqItem question="Verilerim buluta gidiyor mu?">
          <p>
            Hayır. Depoda hiçbir LLM veya bulut istemcisi yoktur — motor kodunda{" "}
            <code>openai</code>, <code>anthropic</code>, <code>httpx</code>,{" "}
            <code>requests</code>, <code>aiohttp</code>, <code>ollama</code>,{" "}
            <code>litellm</code> ya da <code>boto3</code> importu bulunmaz.
            Gömülü runtime yalnızca 127.0.0.1'de dinler ve masaüstü kabuğunun
            içerik güvenlik politikası bağlantıları bu adrese kısıtlar.
          </p>
        </FaqItem>

        <FaqItem question="Uygulamanın içinde bir dil modeli var mı?">
          <p>
            Hayır. Glowopt bir model çalıştırmaz ve varsayılan olarak bir modele
            istek de göndermez. Yaptığı iş; workflow rotalarını ve agent
            koordinasyon kararlarını skorlamak, çıktı değerlendirmesi üretmek,
            riskleri yüzeye çıkarmak ve kararı operatörün onayına bağlamaktır.
          </p>
        </FaqItem>

        <FaqItem question="Kullandıkça öğreniyor mu?">
          <p>
            Hayır — ve bu ayrımı önemsiyoruz. Geri besleme döngüsü gerçekten
            kapanır: saklanan sonuçlar bir sonraki kararı etkiler. Ama bu karar
            sabit katsayılı bir formülün çıktısıdır
            (<code>0.35 + 0.25·güven + 0.25·kalite + 0.25·başarı_oranı</code>,{" "}
            <code>routing_memory_context_builder.py:208</code>). Yani geçmiş geri
            bildirim üzerinde bir istatistiktir; eğitilmiş bir model ya da
            öğrenilmiş bir politika değildir. <code>fmcwo/learning</code>{" "}
            modülünde tek bir fit, train, bandit veya ödül fonksiyonu yoktur.
          </p>
        </FaqItem>

        <FaqItem question="Kurulumda &quot;bilinmeyen yayıncı&quot; uyarısı alıyorum, güvenli mi?">
          <p>
            Bu uyarı beklenen bir uyarıdır: paket şu anda kod imzalı değildir,
            çünkü henüz bir Authenticode sertifikası yoktur. Windows, imzasız her
            kuruluma bu uyarıyı gösterir — dosyada bir sorun tespit ettiği için
            değil, yayıncıyı doğrulayamadığı için. Doğru davranış, indirdiğiniz
            dosyanın SHA-256 özetini bu sayfadaki değerle karşılaştırmaktır.
            Değerler tutmuyorsa kurmayın.
          </p>
        </FaqItem>

        <FaqItem question="macOS veya Linux sürümü var mı?">
          <p>
            Hayır. Paketleme yapılandırmasında yalnızca Windows <code>nsis</code>{" "}
            / <code>x64</code> hedefi tanımlıdır. Başka bir platform için yapı
            üretilmemektedir.
          </p>
        </FaqItem>

        <FaqItem question="Motoru bir sunucuya kurabilir miyim?">
          <p>
            Önerilmez. FastAPI endpoint'lerinin hiçbirinde kimlik doğrulama veya
            yetkilendirme yoktur; <code>create_app</code> yalnızca CORS ekler.
            Motor, tek kullanıcılı yerel bir masaüstü senaryosu için
            tasarlanmıştır ve bugün bu haliyle ağa açılmaya uygun değildir.
          </p>
        </FaqItem>

        <FaqItem question="Bu sürüm ne kadar olgun?">
          <p>
            Sürüm 0.1.0 ve bir alpha. Depo kendi durumunu "aktif yerel ürün
            alpha'sı" olarak tanımlar: bitmiş bir SaaS platformu değil,
            varsayılan olarak canlı yürütme yapan bir sistem değil. Tenant
            kalıcılığı, üretim erişim kontrolü, gözlemlenebilirlik ve sır yönetimi
            bilinçli olarak eksiktir.
          </p>
        </FaqItem>

        <FaqItem question="Fiyatı nedir? Lisansı ne?">
          <p>
            Fiyatlandırma ve lisans koşulları henüz belirlenmemiştir; bu konuda
            bir taahhüt yayımlanana kadar burada bir rakam veya lisans adı
            yazmıyoruz.
          </p>
        </FaqItem>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  return (
    <details className="faq-item">
      <summary>{question}</summary>
      <div className="faq-body">{children}</div>
    </details>
  );
}

/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          <strong>{site.productName}</strong> — {site.tagline}
        </p>
        <p>
          Bu sayfadaki teknik iddialar Glowopt/FMCWO deposundaki kaynak koddan ve
          dokümantasyondan doğrulanmıştır. Doğrulanamayan bir iddia bu sayfaya
          yazılmaz; bir madde artık kodla uyuşmuyorsa düzeltilmesi gerekir.
        </p>
        <p>Alpha sürüm. Üretim ortamında kritik iş yükleri için kullanmayın.</p>
      </div>
    </footer>
  );
}
