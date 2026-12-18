"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { LAATUTAKUU_URL } from "./LaatutakuuBadge";

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();

  if (pathname === "/pricing" || pathname === "/contact") return null;
  const currentYear = new Date().getFullYear();

  const headingClass =
    "text-[11px] font-medium text-[#425e50] uppercase tracking-[0.8px]";
  const linkClass =
    "text-xs text-[#364f43] hover:text-primary-dark transition-colors duration-200 inline-block";

  return (
    <footer className="bg-[#fafcf9] border-t border-[#dbe7de] text-[#364f43]">
      <div className="section-container" style={{ paddingTop: '2rem', paddingBottom: '1.5rem' }}>
        {/* Mobiilissa vain tiivis rivi: yhteystiedot ja tärkeimmät linkit. */}
        <div className="md:hidden flex flex-col text-xs text-[#364f43]" style={{ gap: '0.5rem' }}>
          <div className="flex flex-wrap" style={{ gap: '0.25rem 1rem' }}>
            <a href="tel:+358402183270" className={linkClass}>+358 40 218 3270</a>
            <a href="mailto:info@siivousote.fi" className={linkClass}>info@siivousote.fi</a>
          </div>
          <div className="flex flex-wrap" style={{ gap: '0.25rem 1rem' }}>
            <Link href="/terms" className={linkClass}>{t('nav.terms')}</Link>
            <Link href="/contact" className={linkClass}>{t('nav.contact')}</Link>
            <span>Y-tunnus 2166541-5</span>
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-4" style={{ gap: '2.5rem' }}>
          {/* Service Areas */}
          <div>
            <h4 className={headingClass} style={{ marginBottom: '0.75rem' }}>
              {t('footer.service_areas')}
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.riihimaki')}
                </span>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.hyvinkaa')}
                </span>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.nurmijärvi')}
                </span>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.jarvenpaa')}
                </span>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.tuusula')}
                </span>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.hameenlinna')}
                </span>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  {t('footer.area.kanta_hame')}
                </span>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className={headingClass} style={{ marginBottom: '0.75rem' }}>
              {t('footer.company')}
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              <li>
                <Link href="/about" className={linkClass}>
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className={linkClass}>
                  {t('nav.pricing')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className={linkClass}>
                  {t('nav.terms')}
                </Link>
              </li>
              <li>
                <Link href="/vastuu" className={linkClass}>
                  {t('nav.responsibility')}
                </Link>
              </li>
              {/* Footerissa ketjujäsenyys on pelkkä tekstilinkki muiden
                  linkkien joukossa - logopilleri veti täällä liikaa huomiota.
                  Näkyvä teksti on lyhyt, joten koko nimi jää title-attribuuttiin. */}
              <li>
                <a
                  href={LAATUTAKUU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t('laatutakuu.alt')}
                  className={linkClass}
                >
                  Laatutakuu
                </a>
              </li>
              <li>
                <span className="text-xs text-[#364f43]">
                  Y-tunnus: 2166541-5
                </span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={headingClass} style={{ marginBottom: '0.75rem' }}>
              {t('footer.services')}
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              <li>
                <Link href="/services/machine-floor-cleaning" className={linkClass}>
                  {t("services.floor.title")}
                </Link>
              </li>
              <li>
                <Link href="/services/office-cleaning" className={linkClass}>
                  {t('services.office.title')}
                </Link>
              </li>
              <li>
                <Link href="/services/commercial-cleaning" className={linkClass}>
                  {t("services.business.title")}
                </Link>
              </li>
              <li>
                <Link href="/services/industrial-cleaning" className={linkClass}>
                  {t("services.industrial.title")}
                </Link>
              </li>
              <li>
                <Link href="/services/post-construction-cleaning" className={linkClass}>
                  {t('services.construction_end.title')}
                </Link>
              </li>
              <li>
                <Link href="/services/home-cleaning" className={linkClass}>
                  {t("services.home_cleaning.title")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className={headingClass} style={{ marginBottom: '0.75rem' }}>
              {t('footer.contact.title')}
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <li className="flex items-center" style={{ gap: '0.5rem' }}>
                <a href="mailto:info@siivousote.fi" className={linkClass}>
                  info@siivousote.fi
                </a>
              </li>
              <li className="flex items-center" style={{ gap: '0.5rem' }}>
                <a href="tel:+358402183270" className={linkClass}>
                  +358 40 218 3270
                </a>
              </li>
              <li className="flex items-start" style={{ gap: '0.5rem' }}>
                <span className="text-xs text-[#364f43]">
                  Petsamonkatu
                  <br />
                  11120 Riihimäki
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="border-t border-[#dbe7de] flex justify-between text-[11px] text-[#425e50] mt-4 md:mt-8"
          style={{ paddingTop: '0.875rem' }}
        >
          <span>© {currentYear} Siivousote</span>
          <span>{t('footer.rights')}</span>
        </div>
      </div>
    </footer>
  );
}
