import "./globals.css";

export const metadata = {
  title: {
    default: "FrontierRSI em português | Ranking comentado",
    template: "%s | FrontierRSI em português",
  },
  description:
    "Leitura independente, em português do Brasil, do benchmark FrontierRSI: ranking, método e versões, com dados atribuídos à Abundant AI.",
  openGraph: {
    locale: "pt_BR",
    type: "website",
    siteName: "FrontierRSI em português",
    title: "FrontierRSI em português | Ranking comentado",
    description:
      "Site independente da Gerenciamento Cloud sobre o benchmark FrontierRSI, com ranking público atribuído à Abundant AI.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta property="og:title" content="FrontierRSI em português" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body>
        <a className="skip" href="#conteudo">
          Ir para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
