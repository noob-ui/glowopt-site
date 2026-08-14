import { release, isPlaceholder } from "./release";

/**
 * İndirme bölümü.
 *
 * Gösterilen her değer src/release.ts'ten gelir. Burada elle yazılmış sürüm,
 * dosya adı, hash veya bağlantı yoktur.
 *
 * release.published false olduğu sürece indirme düğmesi ETKİN DEĞİLDİR:
 * sahte bir bağlantı ya da sahte bir SHA-256 göstermektense, dosyanın henüz
 * yayımlanmadığını söylemek doğrudur.
 */
export default function Download() {
  const ready = release.published && !isPlaceholder(release.downloadUrl);

  return (
    <section id="indir" className="section-alt">
      <div className="wrap">
        <p className="eyebrow">İndir</p>
        <h2>Glowopt masaüstü uygulaması</h2>
        <p className="section-intro">
          Kurulumdan önce aşağıdaki kod imzası notunu okuyun. İndirdiğiniz
          dosyanın SHA-256 özetini burada yazan değerle karşılaştırmanız
          önerilir.
        </p>

        <div className="download-card">
          <div className="dl-head">
            <p className="dl-title">{release.installerFileName}</p>
            <span className="dl-version">sürüm {release.version}</span>
          </div>

          <dl className="dl-fields">
            <Field label="Platform" value={release.platform} />
            <Field
              label="Kurulum biçimi"
              value={`${release.installerType} sihirbazı`}
            />
            <Field label="Dosya boyutu" value={release.fileSize} />
            <Field label="Yayın tarihi" value={release.releaseDate} />
            <Field label="SHA-256" value={release.sha256} mono />
            <Field
              label="Kod imzası"
              value={
                release.codeSigned
                  ? "İmzalı"
                  : "İmzasız — aşağıdaki nota bakın"
              }
            />
          </dl>

          {ready ? (
            <a className="btn btn-primary" href={release.downloadUrl} download>
              {release.installerFileName} indir
            </a>
          ) : (
            <>
              <span className="btn btn-primary" aria-disabled="true" role="link">
                Henüz indirilemiyor
              </span>
              <p
                className="pending"
                style={{ marginTop: "14px", marginBottom: 0, fontSize: "0.9rem" }}
              >
                Paket henüz yayımlanmadı. Yayımlandığında bu bölümdeki indirme
                bağlantısı, dosya boyutu, SHA-256 özeti ve yayın tarihi gerçek
                değerlerle dolacaktır. Doğrulanmamış bir bağlantı ya da
                uydurulmuş bir hash göstermiyoruz.
              </p>
            </>
          )}
        </div>

        <SmartScreenNotice />

        <VerifyHashNotice />
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  const pending = isPlaceholder(value);
  return (
    <div className="dl-field">
      <dt>{label}</dt>
      <dd className={[pending ? "pending" : "", mono ? "mono" : ""].join(" ").trim()}>
        {pending ? "yayınla birlikte açıklanacak" : value}
      </dd>
    </div>
  );
}

function SmartScreenNotice() {
  if (release.codeSigned) {
    return null;
  }

  return (
    <div className="notice">
      <h3>Bu paket kod imzalı değil — Windows sizi uyaracak</h3>
      <p>
        Glowopt kurulum dosyası şu anda bir Authenticode sertifikasıyla
        imzalanmamıştır (paketleme yapılandırmasında{" "}
        <code>signAndEditExecutable: false</code>). Bunu saklamak yerine ne
        göreceğinizi baştan yazıyoruz.
      </p>

      <p>
        <strong>Ne göreceksiniz:</strong> Kurulumu çalıştırdığınızda Windows
        SmartScreen mavi bir pencere açar ve şunu der:{" "}
        <em>"Windows bilgisayarınızı korudu"</em> — altında{" "}
        <em>"Bilinmeyen bir yayımcıdan"</em> ya da{" "}
        <em>"Yayımcı: Bilinmiyor"</em> yazar. İlk bakışta tek görünen düğme{" "}
        <em>"Çalıştırma"</em>dır. Ayrıca bazı tarayıcılar indirme sırasında
        "bu dosya yaygın olarak indirilmiyor" uyarısı verebilir.
      </p>

      <p>
        <strong>Ne yapmalısınız:</strong>
      </p>
      <ol>
        <li>
          Dosyayı kurmadan önce SHA-256 özetini doğrulayın (aşağıdaki komut).
          Özet bu sayfadakiyle aynı değilse dosyayı silin, kurmayın.
        </li>
        <li>
          Özet uyuyorsa SmartScreen penceresindeki{" "}
          <em>"Ek bilgi"</em> bağlantısına tıklayın.
        </li>
        <li>
          Açılan alanda beliren <em>"Yine de çalıştır"</em> düğmesine basın.
        </li>
      </ol>

      <p>
        <strong>Bu uyarı ne anlama gelir, ne anlama gelmez:</strong> SmartScreen
        dosyada zararlı bir şey bulduğu için değil, yayımcının kimliğini
        doğrulayamadığı için uyarır. Ancak bu, "güvenli" demenin de yolu
        değildir — imzasız bir paketin kaynağını yalnızca hash karşılaştırmasıyla
        doğrulayabilirsiniz. Kendinizi rahat hissetmiyorsanız kurmamak makul bir
        karardır. Kod imzalama sertifikası edinildiğinde bu uyarı ortadan
        kalkacak ve bu not sayfadan kaldırılacaktır.
      </p>
    </div>
  );
}

function VerifyHashNotice() {
  return (
    <div className="card" style={{ marginTop: "20px" }}>
      <h3>SHA-256 nasıl doğrulanır</h3>
      <p>PowerShell'de, indirdiğiniz dosyanın bulunduğu klasörde:</p>
      <pre
        style={{
          overflowX: "auto",
          background: "var(--bg-code)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "12px 14px",
          marginTop: "10px",
          marginBottom: "10px",
        }}
      >
        <code>{`Get-FileHash .\\${release.installerFileName} -Algorithm SHA256`}</code>
      </pre>
      <p>
        Çıkan <code>Hash</code> değeri yukarıdaki SHA-256 alanıyla harfi harfine
        aynı olmalıdır (büyük/küçük harf farkı önemsizdir). Farklıysa dosya
        eksik inmiş ya da değiştirilmiş demektir — kurmayın.
      </p>
    </div>
  );
}
