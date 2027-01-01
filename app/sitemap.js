export default function sitemap() {
  const lastModified = new Date("2027-01-01T12:00:00.000Z");
  return [
    { url: "/", lastModified, changeFrequency: "daily", priority: 1 },
    { url: "/como-funciona", lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: "/novidades", lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: "/sobre", lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];
}
