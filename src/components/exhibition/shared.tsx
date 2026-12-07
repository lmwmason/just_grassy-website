"use client";
import { useTranslation } from "@/components/language";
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
  const t = useTranslation();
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
  const t = useTranslation();
  return (
    <div className="eyebrow">
      {index && <span>{index} /</span>}
      {children}
    </div>
  );
}
export function Footer() {
  const t = useTranslation();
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
        <div><p>{t("Email")}</p><a href="mailto:contact@just-grassy.com">contact@just-grassy.com</a><p>{t("Location")}</p><span>{t("South Korea")}</span></div>
        <div className="inner-socials"><p>{t("Social")}</p>{socials.map(([label,href])=><a key={label} href={href}>{label}<span aria-hidden="true">↗</span></a>)}</div>
        <div><p>{t("Research & engineering")}<br />{t("by")} <Link href="/about">Muwon Lee</Link></p><span>© {new Date().getFullYear()}</span><nav aria-label="Explore"><Link href="/research">{t("Research")}</Link><Link href="/engineering">{t("Engineering")}</Link><Link href="/writing">{t("Writing")}</Link><Link href="/about">{t("About")}</Link></nav></div>
      </div>
    </footer>
  );
}
export function BookFeature() {
  const t = useTranslation();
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
          {t("FROM THE WORKBENCH TO THE PAGE.")} </span>
      </div>
      <div className="book-copy">
        <Eyebrow index="05">{t("IN PRINT")}</Eyebrow>
        <h2 lang="ko">
          레지스터부터
          <br />
          시작하는 MCU 개발 </h2>
        <p className="book-translation">
          {t("MCU development, starting from the registers.")} </p>
        <p>
          {t("Understanding the hardware beneath the abstraction. A guide from memory maps and GPIO to clocks and interrupts.")} </p>
        <dl className="book-facts">
          <div>
            <dt>{t("AUTHOR")}</dt>
            <dd>이무원 · Muwon Lee</dd>
          </div>
          <div>
            <dt>{t("EDITION")}</dt>
            <dd>{t("Available on BOOKK")}</dd>
          </div>
        </dl>
        <div className="link-row">
          <ArrowLink href="/writing/register-level-mcu-development">
            {t("Explore the book")} </ArrowLink>
          <ArrowLink href="https://bookk.co.kr/bookStore/6ae49f317492140f131e6cbd">
            {t("Preview & purchase")} </ArrowLink>
        </div>
      </div>
    </section>
  );
}
