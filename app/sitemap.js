const site = "https://rsi.gerenciamento.ai";

export const dynamic = "force-static";

export default function sitemap() {
  const lastModified = new Date("2027-01-01T12:00:00.000Z");
  return [
    { url: `${site}/`, lastModified, changeFrequency: "daily", priority: 1 },
    { url: `${site}/como-funciona/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/novidades/`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site}/sobre/`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
