// Edit these once: used on the Contact, Credits, Terms, Privacy and Cookies pages
export const SITE = {
  name: "Arcana",
  tagline: "Shuffle a real deck, choose your cards and read what they say.",
  email: "jenishbuilds@gmail.com", // TODO: replace with your real email
  updated: "December 2026",
  web3formsKey: "c6567027-c123-4d90-8e7e-362ca99c8eec",
};

// DEMO prices. No payment is taken: the buttons only add credits on this device.
// Replace these and connect a payment provider (for example Stripe) before you launch.
export const PRICING = {
  plan: { name: "Monthly plan", credits: 60, price: "US$9.99", period: "per month" },
  packs: [
    { credits: 10, price: "US$4.99" },
    { credits: 25, price: "US$9.99", pick: true },
    { credits: 60, price: "US$19.99" },
  ],
};
