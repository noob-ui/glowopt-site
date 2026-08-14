import type { ReactNode } from "react";

import ThemeToggle from "./ThemeToggle";
import { site } from "./release";

/**
 * Site genelinde paylasilan baslik ve altbilgi.
 *
 * Uc HTML girisi (ana sayfa, kurulum, surum notlari) ayni kabugu kullanir.
 * Gezinme baglantilari KOK-GORELI yazilir ("/#indir"), cunku salt hash
 * ("#indir") yalnizca ana sayfadayken dogru calisir; alt sayfalardan
 * tiklanınca o sayfada var olmayan bir bolume gitmeye calisirdi.
 */

export interface NavItem {
  href: string;
  label: string;
}

export const HOME_NAV: NavItem[] = [
  { href: "/#fikir", label: "Fikir" },
  { href: "/#ne-yapiyor", label: "Ne yapıyor" },
  { href: "/#gizlilik", label: "Gizlilik" },
  { href: "/kurulum/", label: "Kurulum" },
  { href: "/surum-notlari/", label: "Sürüm notları" },
  { href: "/#indir", label: "İndir" },
  { href: "/#sss", label: "SSS" },
];

export function SiteHeader({ nav = HOME_NAV }: { nav?: NavItem[] }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="brand" href="/">
          <span className="brand-dot" aria-hidden="true" />
          {site.productName}
        </a>
        <nav className="site-nav" aria-label="Ana gezinme">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function SiteFooter() {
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

/** Alt sayfalarin ortak iskeleti: baslik, icerik, altbilgi. */
export function PageShell({
  children,
  eyebrow,
  title,
  intro,
}: {
  children: ReactNode;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="page-head">
          <div className="wrap">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            {intro ? <p className="section-intro">{intro}</p> : null}
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
