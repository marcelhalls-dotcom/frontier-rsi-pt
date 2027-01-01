import { Footer, Header, SourceNotice } from "../components/SiteChrome.jsx";
import Glossary from "../components/Glossary.jsx";
import RankingBoard from "../components/RankingBoard.jsx";
import { getRankingForPage } from "../lib/page.mjs";

const HOME_TITLE = "Qual IA melhora a própria IA? Ranking FrontierRSI em português";
const HOME_DESCRIPTION =
  "Qual IA já consegue melhorar a própria IA? Ranking FrontierRSI em português, com treino, ajuste, inferência e kernels de GPU, fonte e data da última coleta.";

export const metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    url: "https://rsi.gerenciamento.ai/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  twitter: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default async function HomePage() {
  const ranking = await getRankingForPage();
  return (
    <>
      <SourceNotice />
      <Header current="/" />
      <main id="conteudo" className="wrap">
        <RankingBoard initial={ranking} />
        <Glossary />
        <section className="grid-2">
          <article className="card">
            <h2>O que este site faz</h2>
            <p>
              Explica o benchmark com palavras próprias e mostra o placar público.
              Modelos novos entram na tabela quando o coletor encontra números novos.
            </p>
          </article>
          <article className="card">
            <h2>Como ler a nota</h2>
            <p>
              A escala vai de 0 a 150. Em cada tarefa, 100 pontos significam
              igualar uma das melhores soluções válidas já demonstradas, a
              referência congelada. O detalhe do cálculo está em Como funciona.
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
