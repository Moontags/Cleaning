"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import BeforeAfterSlider from "./BeforeAfterSlider";
import SeasonGreeting from "./SeasonGreeting";

const quoteHref = "/order?service=machine_floor_cleaning";

export function FloorCleaningHero() {
  const { t } = useLanguage();
  return (
    <section className="floor-campaign-hero" aria-labelledby="floor-campaign-title">
      <div className="section-container floor-campaign-hero-grid">
        <div className="floor-campaign-copy">
          <p className="floor-campaign-eyebrow">{t("campaign.hero.eyebrow")}</p>
          <h1 id="floor-campaign-title">{t("campaign.hero.title")}<br /><span>{t("campaign.hero.titleAccent")}</span></h1>
          <p className="floor-campaign-lead">{t("campaign.hero.description")}</p>
          <div className="floor-campaign-actions">
            <Link href={quoteHref} className="btn-primary floor-campaign-button floor-campaign-button-ghost">{t("campaign.quote")}</Link>
          </div>
          <div className="floor-campaign-price">
            <strong>{t("campaign.hero.price")}</strong>
            <span>{t("pricing.floor.consumer")} · {t("pricing.floor.minimum")}</span>
          </div>
          <p className="floor-campaign-location">{t("campaign.region")}</p>
          <SeasonGreeting className="floor-campaign-greeting" text={t("campaign.hero.greeting")} />
        </div>
      </div>
    </section>
  );
}

export function FloorCleaningResults() {
  const { t } = useLanguage();
  return (
    <section id="tyon-jalki" className="section-container floor-campaign-section" aria-labelledby="floor-results-title">
      <div className="floor-campaign-section-heading">
        <div><p className="floor-campaign-eyebrow">{t("campaign.results.eyebrow")}</p><h2 id="floor-results-title">{t("campaign.results.title")}</h2></div>
        <p>{t("campaign.results.description")}</p>
      </div>
      <div className="floor-campaign-comparison">
        <figure>
          <BeforeAfterSlider
            before="/images/konepesu-ennen.jpeg"
            after="/images/konepesu-jalkeen.png"
            beforeAlt={t("campaign.results.beforeAlt")}
            afterAlt={t("campaign.results.afterAlt")}
            beforeLabel={t("campaign.results.before")}
            afterLabel={t("campaign.results.after")}
            sliderLabel={t("campaign.results.corridor.sliderLabel")}
            position="center 65%"
          />
          <figcaption>{t("campaign.results.pairCaption")}</figcaption>
        </figure>
        <figure id="kaytava-vertailu">
          <BeforeAfterSlider
            before="/images/kaytava-ennen.jpg"
            after="/images/kaytava-jalkeen.jpg"
            beforeAlt={t("campaign.results.corridor.beforeAlt")}
            afterAlt={t("campaign.results.corridor.afterAlt")}
            beforeLabel={t("campaign.results.before")}
            afterLabel={t("campaign.results.after")}
            sliderLabel={t("campaign.results.corridor.sliderLabel")}
            position="center 62%"
            delay={900}
          />
          <figcaption>{t("campaign.results.corridor.title")}.</figcaption>
        </figure>
      </div>
      <div className="floor-campaign-results-footer"><p>{t("campaign.results.note")}</p></div>
    </section>
  );
}

export function FloorCleaningProcess() {
  const { t } = useLanguage();
  const steps = ["assessment", "wash", "finish"];
  return (
    <section className="floor-campaign-process" aria-labelledby="floor-process-title">
      <div className="section-container floor-campaign-process-inner">
        <div className="floor-campaign-process-heading"><p className="floor-campaign-eyebrow">{t("campaign.process.eyebrow")}</p><h2 id="floor-process-title">{t("campaign.process.title")}</h2><p>{t("campaign.process.description")}</p><Link href="/services/machine-floor-cleaning" className="floor-campaign-text-link">{t("home.floor.explore")}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <ol className="floor-campaign-steps">{steps.map((key, index) => <li key={key}><div><span className="floor-campaign-step-number">0{index + 1}</span><h3>{t(`campaign.process.${key}.title`)}</h3><p>{t(`campaign.process.${key}.description`)}</p></div></li>)}</ol>
      </div>
    </section>
  );
}

export function FloorCleaningGallery() {
  const { t } = useLanguage();
  const photos = [{src:"/images/siivous-tyovaihe-2.jpg",key:"preparation"}, {src:"/images/puhdas-lattia-2.jpg",key:"kitchen"}, {src:"/images/kirkas-kaytava-2.jpg",key:"finish"}, {src:"/images/toimiston-lattia-2.jpg",key:"office"}];
  return (
    <section className="section-container floor-campaign-section floor-campaign-gallery" aria-labelledby="floor-gallery-title">
      <div className="floor-campaign-section-heading"><div><h2 id="floor-gallery-title">{t("campaign.gallery.title")}</h2></div><p>{t("campaign.gallery.description")}</p></div>
      <div className="floor-campaign-gallery-grid">{photos.map(({src,key})=><figure key={key}><div className="floor-campaign-gallery-image"><Image src={src} alt={t(`campaign.gallery.${key}.alt`)} fill sizes="(max-width: 767px) 50vw, 25vw" className="floor-campaign-cover" /></div><figcaption><span>{t(`campaign.gallery.${key}.label`)}</span><h3>{t(`campaign.gallery.${key}.title`)}</h3></figcaption></figure>)}</div>
    </section>
  );
}

// Mobiilissa tarjousnappi näytetään etusivun lopussa, footerin yläpuolella.
export function FloorCleaningMobileCta() {
  const { t } = useLanguage();
  return (
    <div className="section-container floor-campaign-mobile-cta">
      <Link href={quoteHref} className="btn-primary floor-campaign-button floor-campaign-button-ghost">{t("campaign.quote")}</Link>
    </div>
  );
}
