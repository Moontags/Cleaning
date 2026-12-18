"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Logo } from "./Logo";
import LaatutakuuBadge from "./LaatutakuuBadge";

// Headerin oikean laidan kontrollit saavat korkeutensa näistä vakioista eivätkä
// paddingista - muuten kunkin oma rivikorkeus määräisi korkeuden ja ne olisivat
// eri kokoisia vahingossa, kuten aiemmin (32 / 44 px).
//
// Kielivalitsin on perustaso. Laatutakuu-badge ja tilausnappi ovat 15 %
// korkeampia, jotta ne erottuvat parina; 15 % riittää tekemään eron näkyväksi
// ilman että ne alkavat kilpailla Siivousotteen oman logon kanssa.
const CONTROL_HEIGHT = 40;
const MOBILE_CONTROL_HEIGHT = 52;

const EMPHASIS_SCALE = 1.15;
const EMPHASIS_HEIGHT = Math.round(CONTROL_HEIGHT * EMPHASIS_SCALE);
const MOBILE_EMPHASIS_HEIGHT = Math.round(
  MOBILE_CONTROL_HEIGHT * EMPHASIS_SCALE,
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();

  const navigation = [
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.pricing"), href: "/pricing" },
    { name: t("nav.contact"), href: "/contact" },
  ];

  const services = [
    { name: t("services.title"), href: "/services" },
    { name: t("services.floor.title"), href: "/services/machine-floor-cleaning" },
    { name: t("services.office.title"), href: "/services/office-cleaning" },
    {
      name: t("services.business.title"),
      href: "/services/commercial-cleaning",
    },
    {
      name: t("services.industrial.title"),
      href: "/services/industrial-cleaning",
    },
    {
      name: t("services.construction_end.title"),
      href: "/services/post-construction-cleaning",
    },
    {
      name: t("services.home_cleaning.title"),
      href: "/services/home-cleaning",
    },
  ];

  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className="relative z-50 bg-transparent"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsMenuOpen(false);
          setMobileServicesOpen(false);
          setDesktopServicesOpen(false);
        }
      }}
    >
      <nav className="section-container">
        <div className="flex justify-between items-center h-[var(--site-header-height)]">
          {/* Logo - Modernisoidtu */}
          <Link
            href="/"
            aria-label="Siivousote"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center space-x-3 flex-shrink-0 group"
          >
            <Logo
              color="#263d34"
              className="transition-transform duration-300 max-h-[80px] group-hover:scale-110"
            />
          </Link>

          {/* Desktop Navigation - Centered */}
          <div
            className="hidden lg:flex items-center justify-center flex-1"
            style={{ marginLeft: "2rem", marginRight: "2rem" }}
          >
            <div className="flex items-center" style={{ gap: "2rem" }}>
              {/* Palvelut dropdown (desktop) - KORJATTU */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
              >
                <button
                  onClick={() => setDesktopServicesOpen(!desktopServicesOpen)}
                  aria-haspopup="true"
                  aria-expanded={desktopServicesOpen}
                  className="relative text-base font-medium transition-all duration-300 whitespace-nowrap text-gray-700 hover:text-primary-dark flex items-center gap-1"
                  style={{ paddingBottom: "0.25rem" }}
                >
                  {t("services.title")}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      desktopServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown menu - PARANNETTU */}
                <div
                  className={`absolute left-0 top-full mt-2 w-64 bg-card rounded-2xl shadow-lg ring-1 ring-black/5 transition-all duration-200 ${
                    desktopServicesOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2"
                  }`}
                  style={{ zIndex: 100 }}
                >
                  <div className="py-2">
                    {services.map((svc) => (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-primary-dark transition-all duration-200"
                      >
                        {svc.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-base font-medium transition-colors duration-150 text-gray-700 hover:text-gray-900 px-2 py-1 ${
                    isActive(item.href)
                      ? "text-gray-900 border-b-2 border-gray-700 pb-0.5"
                      : ""
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side: CTA Button + Language Switcher */}
          <div
            className="hidden lg:flex items-center flex-shrink-0"
            style={{ gap: "1.5rem" }}
          >
            {/* Laatutakuu-ketjujäsenyys - näytetään vain kun tilaa riittää */}
            <span className="hidden xl:flex items-center">
              <LaatutakuuBadge height={EMPHASIS_HEIGHT} />
            </span>

            {/* CTA Button */}
            <Link
              href="/order"
              className="bg-primary-dark hover:bg-primary-darker text-white flex items-center justify-center rounded-xl font-medium transition-all duration-300"
              style={{
                height: EMPHASIS_HEIGHT,
                padding: "0 0.875rem",
                fontSize: "0.875rem",
              }}
            >
              {t("nav.order")}
            </Link>

            {/* Language Switcher - Modernisoidtu */}
            <div
              className="flex items-center"
              style={{
                gap: "0.5rem",
                paddingLeft: "1.5rem",
                marginLeft: "0.5rem",
              }}
            >
              <button
                onClick={() => setLanguage("fi")}
                className={`flex items-center rounded-xl transition-all duration-300 ${
                  language === "fi"
                    ? "bg-primary-dark text-white"
                    : "text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
                style={{
                  gap: "0.25rem",
                  height: CONTROL_HEIGHT,
                  padding: "0 0.875rem",
                }}
              >
                <span className="text-lg">🇫🇮</span>
                <span className="text-sm font-medium">FI</span>
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`flex items-center rounded-xl transition-all duration-300 ${
                  language === "en"
                    ? "bg-primary-dark text-white"
                    : "text-gray-700 hover:bg-gray-100 border border-transparent"
                }`}
                style={{
                  gap: "0.25rem",
                  height: CONTROL_HEIGHT,
                  padding: "0 0.875rem",
                }}
              >
                <span className="text-lg">🇬🇧</span>
                <span className="text-sm font-medium">EN</span>
              </button>
            </div>
          </div>

          {/* Mobile menu button - Modernisoidtu */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-gray-100 transition-all duration-300"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-primary" />
            )}
          </button>
        </div>

        {/* Mobile Navigation - Modernisoidtu */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="site-mobile-menu lg:hidden max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl"
            style={{
              paddingTop: "1rem",
              paddingBottom: "1rem",
              marginTop: "0.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <div>
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services"
                  className={`w-full text-left relative text-base font-medium transition-all duration-300 overflow-hidden flex items-center justify-between ${
                    mobileServicesOpen
                      ? "text-primary-dark font-semibold bg-gradient-to-r from-gray-50 to-gray-100"
                      : "text-gray-700 hover:text-primary-dark hover:bg-gray-50"
                  }`}
                  style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem" }}
                >
                  <span>{t("services.title")}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div
                    id="mobile-services"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.25rem",
                      paddingLeft: "0.5rem",
                      marginTop: "0.5rem",
                    }}
                  >
                    {services.map((svc) => (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        onClick={() => {
                          setIsMenuOpen(false);
                          setMobileServicesOpen(false);
                        }}
                        className="block min-h-11 text-gray-700 hover:text-primary-dark px-4 py-2.5 rounded-md hover:bg-gray-50 transition-colors duration-200"
                      >
                        {svc.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative text-base font-medium transition-all duration-300 overflow-hidden ${
                    isActive(item.href)
                      ? "text-primary-dark font-semibold bg-gradient-to-r from-gray-50 to-gray-100"
                      : "text-gray-700 hover:text-primary-dark hover:bg-gray-50"
                  }`}
                  style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem" }}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-dark to-primary-darker rounded-r"></span>
                  )}
                </Link>
              ))}

              {/* Mobile CTA Button - Modernisoidtu */}
              <Link
                href="/order"
                onClick={() => setIsMenuOpen(false)}
                className="bg-primary-dark hover:bg-primary-darker text-white flex items-center justify-center rounded-xl font-medium transition-all duration-300"
                style={{
                  marginTop: "1rem",
                  height: MOBILE_EMPHASIS_HEIGHT,
                  padding: "0 2rem",
                }}
              >
                {t("nav.order")}
              </Link>

              {/* Mobile Language Switcher - Modernisoidtu */}
              <div
                className="flex items-center border-t border-gray-100"
                style={{ gap: "0.5rem", paddingTop: "1rem", marginTop: "1rem" }}
              >
                <button
                  onClick={() => setLanguage("fi")}
                  className={`flex items-center rounded-xl transition-all duration-300 flex-1 justify-center ${
                    language === "fi"
                      ? "bg-primary-dark text-white"
                      : "text-gray-700 hover:bg-gray-50 border border-gray-200"
                  }`}
                  style={{
                    gap: "0.25rem",
                    height: MOBILE_CONTROL_HEIGHT,
                    padding: "0 1rem",
                  }}
                >
                  <span className="text-lg">🇫🇮</span>
                  <span className="text-sm font-medium">FI</span>
                </button>
                <button
                  onClick={() => setLanguage("en")}
                  className={`flex items-center rounded-xl transition-all duration-300 flex-1 justify-center ${
                    language === "en"
                      ? "bg-primary-dark text-white"
                      : "text-gray-700 hover:bg-gray-50 border border-transparent"
                  }`}
                  style={{
                    gap: "0.25rem",
                    height: MOBILE_CONTROL_HEIGHT,
                    padding: "0 1rem",
                  }}
                >
                  <span className="text-lg">🇬🇧</span>
                  <span className="text-sm font-medium">EN</span>
                </button>
              </div>

              {/* Laatutakuu-ketjujäsenyys (mobiili) */}
              <div
                className="flex justify-center"
                style={{ paddingTop: "0.75rem" }}
              >
                <LaatutakuuBadge height={MOBILE_EMPHASIS_HEIGHT} />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
