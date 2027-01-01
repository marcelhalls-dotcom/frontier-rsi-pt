import { Footer, Header, SourceNotice } from "../components/SiteChrome.jsx";
import RankingBoard from "../components/RankingBoard.jsx";
import { getRankingForPage } from "../lib/page.mjs";

export const metadata = {
  title: "Ranking FrontierRSI em português",
  description:
    "Tabela e gráfico do ranking FrontierRSI em português do Brasil, com filtro por categoria, fonte e data da última coleta.",
  alternates: { canonical: "/" },
  openGraph: { url: "https://rsi.gerenciamento.ai/" },
};

export default async function HomePage() {
  const ranking = await getRankingForPage();
  return (
    <>
      <SourceNotice />
      <Header current="/" />
      <main id="conteudo" className="wrap">
        <RankingBoard initial={ranking} />
        <section className="grid-3">
          <article className="card">
            <h2>O que este site faz</h2>
            <p>
              Explica o benchmark com palavras próprias e mostra o placar público.
              Modelos novos entram na tabela quando o coletor encontra números novos.
            </p>
          </article>
          <article className="card">
            <h2>O que ele não faz</h2>
            <p>
              Não reproduz o site original, não traduz os textos deles e não se
              apresenta como canal oficial da Abundant AI.
            </p>
          </article>
          <article className="card">
            <h2>Como ler a nota</h2>
            <p>
              A escala vai de 0 a 150. Cem pontos equivalem ao nível de referência
              congelado. O detalhe do cálculo está em Como funciona.
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
