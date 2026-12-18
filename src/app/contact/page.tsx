"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import Hero from "@/components/Hero";

export default function ContactPage() {
  const { t } = useLanguage();

  const contactInfo = [
    {
      title: t("contact.email"),
      value: "info@siivousote.fi",
      link: "mailto:info@siivousote.fi",
    },
    {
      title: t("contact.phone"),
      value: "+358 40 2183270",
      link: "tel:+358402183270",
    },
    {
      title: t("contact.address"),
      value: `${t("contact.address.line1")}, ${t("contact.address.line2")}`,
      link: "https://maps.google.com/?q=Riihimäki",
    },
    {
      title: t("contact.hours"),
      value: t("contact.hours.value"),
      link: null,
    },
  ];

  const quickContact = [
    {
      title: t("contact.phone_card.title"),
      desc: t("contact.phone_card.desc"),
      link: "tel:+358402183270",
      linkText: "+358 40 2183270",
      borderColor: "border-primary",
      buttonBg: "bg-gradient-to-r from-primary-darker to-primary-dark",
    },
    {
      title: t("contact.email_card.title"),
      desc: t("contact.email_card.desc"),
      link: "mailto:info@siivousote.fi",
      linkText: "info@siivousote.fi",
      borderColor: "border-primary",
      buttonBg: "bg-gradient-to-r from-primary-darker to-primary-dark",
    },
    {
      title: t("contact.form_card.title"),
      desc: t("contact.form_card.desc"),
      link: "/order",
      linkText: t("contact.form_card.button"),
      borderColor: "border-primary",
      buttonBg: "bg-gradient-to-r from-primary-darker to-primary-dark",
      isInternal: true,
    },
  ];

  return (
    <div className="contact-page">
      <Hero
        variant="simple"
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        imageSrc="/images/olohuone.png"
        maxWidth="48rem"
        titleClassName="text-4xl md:text-5xl lg:text-6xl font-bold animate-fade-in"
        subtitleClassName="text-xl md:text-2xl text-gray-700 leading-relaxed"
        imageAlt={t("contact.title")}
        pageBackground
      />

      {/* Contact Information Grid - Modernisoidtu */}
      <section
        className="section-container pb-16 md:pb-24"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          style={{ gap: "1.5rem", marginBottom: "4rem" }}
        >
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="group relative bg-transparent rounded-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="relative z-10 p-6">
                <h3
                  className="font-semibold text-[#263d34] text-lg"
                  style={{ marginBottom: "0.5rem" }}
                >
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-gray-700 hover:text-primary-dark transition-colors font-medium"
                    target={info.link.startsWith("http") ? "_blank" : undefined}
                    rel={
                      info.link.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {info.value}
                  </a>
                ) : (
                  <p className="text-gray-700 font-medium">{info.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: "3rem" }}
        >
          {/* Left Column - Contact Methods */}
          <div>
            <h2
              className="heading-2 text-[#263d34]"
              style={{ marginBottom: "2rem" }}
            >
              {t("contact.methods.title")}
            </h2>

            {/* Quick Contact Cards - Valkoiset glassmorphism-kortit */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              {quickContact.map((card, index) => (
                <div
                  key={index}
                  className={`group relative bg-transparent rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1`}
                  style={{ padding: "1.5rem" }}
                >
                  {/* Border accent */}
                  {/* Hover overlay subtle */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/4"></div>

                  <div
                    className="flex items-start relative z-10"
                    style={{ gap: "1rem", marginLeft: "0.5rem" }}
                  >
                    <div>
                      <h3
                        className="font-semibold text-[#263d34]"
                        style={{ marginBottom: "0.5rem" }}
                      >
                        {card.title}
                      </h3>
                      <p
                        className="text-gray-600 leading-relaxed"
                        style={{ marginBottom: "0.75rem" }}
                      >
                        {card.desc}
                      </p>
                      <Link
                        href={card.link}
                        className={`inline-block text-primary-dark bg-white rounded-full border border-white/30 transition-all duration-300 font-semibold`}
                        style={{ padding: "0.5rem 1rem" }}
                      >
                        {card.linkText}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Map */}
          <div>
            <h2
              className="heading-2 text-[#263d34]"
              style={{ marginBottom: "2rem" }}
            >
              {t("contact.map.title")}
            </h2>
            <div className="bg-transparent rounded-2xl overflow-hidden">
              {/* Map Placeholder */}
              <div className="bg-transparent h-[500px] flex items-center justify-center relative overflow-hidden">
                <div className="text-center z-10" style={{ padding: "2rem" }}>
                  <h3
                    className="text-xl font-bold text-[#263d34]"
                    style={{ marginBottom: "0.75rem" }}
                  >
                    {t("contact.map.location")}
                  </h3>
                  <p
                    className="text-gray-600 leading-relaxed"
                    style={{ marginBottom: "1.5rem" }}
                  >
                    {t("contact.map.address1")}
                    <br />
                    {t("contact.map.address2")}
                  </p>
                  <a
                    href="https://maps.google.com/?q=Riihimäki"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-gradient-to-r from-primary-darker to-primary-dark text-white rounded-lg transition-all duration-300 font-semibold"
                    style={{ padding: "0.875rem 1.5rem" }}
                  >
                    {t("contact.map.button")}
                  </a>
                </div>
              </div>

              {/* Business Hours Info */}
              <div
                className="bg-transparent text-gray-800"
                style={{ padding: "1.5rem" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4
                      className="font-semibold"
                      style={{ marginBottom: "0.25rem" }}
                    >
                      {t("contact.map.hours_title")}
                    </h4>
                    <p className="text-gray-700">
                      {t("contact.map.hours_period")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {t("contact.hours.value")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
