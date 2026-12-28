import { Link } from "react-router-dom";
import { SITE } from "../config.js";
import { CONTACT_TOPICS } from "../data/guide.js";
import { usePageMeta } from "../lib/meta.js";
import { FoilCard, Lead, Medallion, Title } from "../components/Section.jsx";

const ICONS = ["?", "!", "✧", "@"];

export default function Contact() {
  usePageMeta("Contact", `Get in touch with ${SITE.name}.`);
  return (
    <main className="container-page py-16 text-center">
      <section aria-labelledby="contact-title">
        <h1 id="contact-title" className="font-title text-4xl sm:text-5xl">Contact</h1>
        <p className="mt-3 text-gold/70" aria-hidden="true">✦ ☾ ✦</p>
        <Lead>Questions, feedback or a problem with a reading? Write to us and we will reply as soon as we can.</Lead>
        <a href={`mailto:${SITE.email}`} className="pulse-glow mt-8 inline-block max-w-full break-all rounded-full bg-parchment px-8 py-3 font-display text-lg text-night transition hover:bg-gold">{SITE.email}</a>
      </section>

      <section aria-labelledby="topics-title" className="mt-20">
        <Title id="topics-title">What would you like to tell us?</Title>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_TOPICS.map(([label, subject], i) => (
            <li key={label}>
              <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`} className="block h-full transition-transform hover:-translate-y-1">
                <FoilCard className="h-full" inner="p-5">
                  <div className="flex items-center gap-4 text-left lg:flex-col lg:text-center">
                    <Medallion className="shadow-[0_0_20px_rgba(154,98,232,.5)]">{ICONS[i]}</Medallion>
                    <div className="min-w-0">
                      <span className="block font-display text-xl text-gold">{label}</span>
                      <span className="mt-0.5 block text-lg text-parchment/75">Opens your email, subject filled in</span>
                    </div>
                  </div>
                </FoilCard>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="before-title" className="mt-20">
        <Title id="before-title">Before you write</Title>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {[["/#faq", "Read the FAQ", "Most questions about readings and credits are answered there."], ["/purchases", "Check credits", "See what each reading costs and how credits work."], ["/privacy", "Read about privacy", "Learn what is kept on your device and what is not."]].map(([to, h, t]) => (
            <li key={to}>
              <Link to={to} className="block h-full transition-transform hover:-translate-y-1">
                <FoilCard className="h-full" inner="p-6">
                  <span className="block font-display text-xl text-gold">{h} <span aria-hidden="true">→</span></span>
                  <span className="mt-2 block text-xl leading-snug text-parchment/90">{t}</span>
                </FoilCard>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="include-title" className="mt-20">
        <Title id="include-title">Helpful to include</Title>
        <FoilCard className="mt-8 text-left" corners inner="px-7 py-8">
          <ul className="grid gap-3 text-xl leading-snug sm:grid-cols-2">
            {["Which reading you were using", "What you expected, and what happened instead", "Your device and browser, for example iPhone with Safari", "A screenshot, if something looked wrong"].map((t) => (
              <li key={t} className="flex gap-3"><span aria-hidden="true" className="text-gold">✦</span><span className="min-w-0">{t}</span></li>
            ))}
          </ul>
        </FoilCard>
        <p className="mt-8 text-lg text-parchment/70">Please do not send sensitive personal, medical or financial details by email.</p>
      </section>
    </main>
  );
}
