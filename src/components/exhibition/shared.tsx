import Link from "next/link";
import Image from "next/image";
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`text-link ${className}`}>
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function Eyebrow({
  children,
  index,
}: {
  children: React.ReactNode;
  index?: string;
}) {
  return (
    <div className="eyebrow">
      {index && <span>{index} /</span>}
      {children}
    </div>
  );
}
export function Footer() {
  const socials = [
    ["GitHub", "https://github.com/lmwmason"],
    ["LinkedIn", "https://www.linkedin.com/in/lee-muwon/"],
    ["Velog", "https://velog.io/@lmwmason/"],
    ["ORCID", "https://orcid.org/0009-0007-9707-6384"],
    ["Google Scholar", "https://scholar.google.com/citations?user=kRgGfhIAAAAJ&hl=ko"],
  ];
  return (
    <footer className="site-footer wrap">
      <div className="inner-contact-name">
        <Image src="/identity/portrait.jpg" alt="Muwon Lee" width={80} height={80} />
        <Link href="/about">MUWON LEE</Link>
      </div>
      <div className="inner-footer-columns">
        <div><p>Email</p><a href="mailto:contact@just-grassy.com">contact@just-grassy.com</a><p>Location</p><span>South Korea</span></div>
        <div className="inner-socials"><p>Social</p>{socials.map(([label,href])=><a key={label} href={href}>{label}<span aria-hidden="true">↗</span></a>)}</div>
        <div><p>Research & engineering<br />by <Link href="/about">Muwon Lee</Link></p><span>© {new Date().getFullYear()}</span><nav aria-label="Explore"><Link href="/research">Research</Link><Link href="/engineering">Engineering</Link><Link href="/writing">Writing</Link><Link href="/about">About</Link></nav></div>
      </div>
    </footer>
  );
}
export function BookFeature() {
  return (
    <section className="book-feature wrap">
      <div className="book-display">
        <Image
          src="/mcu-register-book.jpg"
          alt="Actual cover of 레지스터부터 시작하는 MCU 개발 by 이무원"
          width={583}
          height={827}
          sizes="(max-width: 700px) 220px, 280px"
        />
        <span className="mono book-caption">
          FROM THE WORKBENCH TO THE PAGE.
        </span>
      </div>
      <div className="book-copy">
        <Eyebrow index="05">IN PRINT</Eyebrow>
        <h2 lang="ko">
          레지스터부터
          <br />
          시작하는 MCU 개발
        </h2>
        <p className="book-translation">
          MCU development, starting from the registers.
        </p>
        <p>
          Understanding the hardware beneath the abstraction. A guide from
          memory maps and GPIO to clocks and interrupts.
        </p>
        <dl className="book-facts">
          <div>
            <dt>AUTHOR</dt>
            <dd>이무원 · Muwon Lee</dd>
          </div>
          <div>
            <dt>EDITION</dt>
            <dd>Available on BOOKK</dd>
          </div>
        </dl>
        <div className="link-row">
          <ArrowLink href="/writing/register-level-mcu-development">
            Explore the book
          </ArrowLink>
          <ArrowLink href="https://bookk.co.kr/bookStore/6ae49f317492140f131e6cbd">
            Preview & purchase
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
