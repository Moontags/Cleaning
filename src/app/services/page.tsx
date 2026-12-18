"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const services = [
  { key: "floor", title: "services.floor.title", route: "machine-floor-cleaning" },
  { key: "office", title: "services.office.title", route: "office-cleaning" },
  { key: "business", title: "services.business.title", route: "commercial-cleaning" },
  { key: "industrial", title: "services.industrial.title", route: "industrial-cleaning" },
  { key: "construction", title: "services.construction_end.title", route: "post-construction-cleaning" },
  { key: "home", title: "services.home_cleaning.title", route: "home-cleaning" },
];

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <section className="service-screen services-overview section-container" aria-labelledby="services-title">
      <div className="services-overview-heading">
        <h1 id="services-title">{t("compact.services.title")}</h1>
        <p className="service-screen-intro">{t("compact.services.intro")}</p>
      </div>
      <div className="services-overview-grid">
        {services.map(({ key, title, route }) => (
          <Link key={key} href={`/services/${route}`} className="services-overview-link">
            <h2>{t(title)}</h2>
            <p>{t(`compact.${key}.intro`)}</p>
            <ArrowUpRight className="services-overview-arrow" size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
