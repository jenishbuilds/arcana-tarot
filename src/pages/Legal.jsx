import { Link } from "react-router-dom";
import { SITE } from "../config.js";
import { usePageMeta } from "../lib/meta.js";

function Doc({ title, sections }) {
  usePageMeta(title);
  return (
    <main className="container-page py-14">
      <section aria-labelledby="legal-title" className="mx-auto max-w-3xl text-center">
        <h1 id="legal-title" className="font-title text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-3 text-gold/70" aria-hidden="true">✦ ☾ ✦</p>
        <p className="mt-3 text-xl text-parchment/70">Last updated: {SITE.updated}</p>
        <p role="note" className="mt-6 rounded-xl border border-crimson/60 bg-crimson/10 px-5 py-4 text-left text-lg leading-snug">
          Draft template. Have this text reviewed by a qualified professional for the laws that apply to you and your visitors before you launch.
        </p>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:sticky lg:top-6 lg:block lg:self-start">
          <p className="font-display text-sm uppercase tracking-[.16em] text-gold">On this page</p>
          <ol className="mt-3 space-y-1">
            {sections.map(([h], i) => (
              <li key={h}>
                <a href={`#s${i + 1}`} className="flex gap-3 rounded-md px-3 py-1.5 text-lg leading-snug text-parchment/85 transition hover:bg-gold/10 hover:text-gold">
                  <span className="font-display text-gold/70">{String(i + 1).padStart(2, "0")}</span><span className="min-w-0">{h}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <section aria-label={`${title} text`} className="mx-auto w-full max-w-3xl lg:mx-0">
          {sections.map(([h, t], i) => (
            <div key={h} id={`s${i + 1}`} className="flex scroll-mt-6 gap-4 border-t border-gold/20 py-7 first:border-0 first:pt-0 sm:gap-6">
              <span aria-hidden="true" className="w-9 shrink-0 font-title text-3xl text-gold/70 sm:w-12 sm:text-4xl">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h2 className="font-display text-2xl text-gold">{h}</h2>
                <p className="mt-2 text-xl leading-relaxed text-parchment/90">{t}</p>
              </div>
            </div>
          ))}
        </section>
      </div>

      <nav aria-label="Other legal pages" className="mt-10 flex flex-wrap justify-center gap-3 border-t border-gold/20 pt-8">
        {[["/terms", "Terms"], ["/privacy", "Privacy"], ["/cookies", "Cookies"], ["/contact", "Contact"]].map(([to, l]) => (
          <Link key={to} to={to} className="rounded-full border border-gold/50 px-5 py-2 font-display text-lg text-gold transition hover:border-gold hover:bg-gold/10">{l}</Link>
        ))}
      </nav>
    </main>
  );
}

export const Terms = () => (
  <Doc title="Terms of use" sections={[
    ["Using " + SITE.name, `${SITE.name} offers tarot readings for reflection and entertainment. By using the site you agree to these terms.`],
    ["Not professional advice", "Readings are not medical, legal, financial or psychological advice and are not predictions. Please do not use them to make decisions in those areas, and speak to a qualified professional instead."],
    ["Your responsibility", "You decide what to do with a reading. You agree to use the site lawfully and not to attempt to disrupt it."],
    ["Credits", "Credits are a feature of the site and are stored in your own browser. They have no cash value and can be changed or reset if you clear your browser data."],
    ["Changes", "We may update the site and these terms. Continuing to use the site means you accept the updated terms."],
    ["Content and images", `The text and design of ${SITE.name} belong to the site owner. The card artwork is the classic Rider-Waite-Smith deck first published in 1909. Please do not copy the site's text or design without permission.`],
    ["Limits of liability", "The site is provided as it is, without promises that it will always be available or error-free. To the extent the law allows, we are not responsible for decisions you make based on a reading."],
    ["Governing law", "These terms are governed by the laws of your country or region. [Add the country and courts that apply to you.]"],
    ["Contact", `Questions about these terms: ${SITE.email}.`],
  ]} />
);

export const Privacy = () => (
  <Doc title="Privacy policy" sections={[
    ["What we collect", `${SITE.name} has no accounts and no server database. The questions you type are used only in your browser to build your reading and are not sent to us.`],
    ["What your browser stores", "To work, the site saves a few items on your device: your credit balance, your sound setting, and a short list of recent questions (in simplified form, for up to two weeks) used to warn you if you repeat one. This stays on your device."],
    ["Third parties", "The site loads fonts from Google Fonts, so Google receives your IP address and browser details when a page loads. Our hosting provider may also keep standard server logs. If you add analytics or payments later, update this section."],
    ["Your choices", "You can remove everything the site has stored at any time by clearing this site's data in your browser settings."],
    ["Children", `${SITE.name} is not directed at children under 13.`],
    ["How long data is kept", "Nothing is kept on our servers. Data on your device stays until you delete it. Recent questions are removed from the list after two weeks."],
    ["Visitors from other countries", "If you live in the European Economic Area, the United Kingdom or another region with data protection laws, you have rights to access, correct and delete your data. Because we hold none, there is nothing for us to export or erase."],
    ["Your rights", "You can ask us any question about how the site handles data. We will answer as clearly as we can."],
    ["Contact", `Privacy questions: ${SITE.email}.`],
  ]} />
);

export const Cookies = () => (
  <Doc title="Cookie policy" sections={[
    ["Cookies", `${SITE.name} does not set cookies of its own.`],
    ["Local storage", "Instead, the site uses your browser's local storage to remember your credits, your sound preference and recent questions. It is not sent to a server and you can clear it in your browser settings."],
    ["Third-party requests", "Fonts are loaded from Google Fonts. If you later add analytics, advertising or payment tools, they may set cookies, and you will need a consent banner and an updated policy."],
    ["How to clear stored items", "Open your browser settings, find the site data or storage section, and remove the data for this site. Your credits and recent questions will be cleared."],
    ["Changes to this policy", "If we add analytics, advertising or payment tools, we will update this page and ask for your consent where the law requires it."],
    ["Contact", `Questions: ${SITE.email}.`],
  ]} />
);
