import { Footer, Header, SourceNotice } from "../../components/SiteChrome.jsx";
import { getRankingForPage } from "../../lib/page.mjs";

export const metadata = {
  title: "Novidades do ranking FrontierRSI",
  description:
    "Atualizações do ranking FrontierRSI recontadas em português, com datas públicas e atribuição à Abundant AI.",
  alternates: { canonical: "/novidades/" },
  openGraph: {
    url: "https://rsi.gerenciamento.ai/novidades/",
    title: "Novidades do ranking FrontierRSI | FrontierRSI em português",
    description:
      "Atualizações do ranking FrontierRSI recontadas em português, com datas públicas e atribuição à Abundant AI.",
  },
};

function formatDate(iso) {
  if (!iso) return "data indisponível";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "data indisponível";
  return date.toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function NewsPage() {
  const ranking = await getRankingForPage();
  const leader = ranking.ranking?.[0];
  return (
    <>
      <SourceNotice />
      <Header current="/novidades" />
      <main id="conteudo" className="wrap">
        <h1 className="page-title">Novidades do ranking</h1>
        <p className="lead">
          Esta página reconta, com texto nosso, o que mudou no placar público.
          Os números atuais estão na página inicial. A fonte continua sendo{" "}
          <a href="https://frontier-rsi.org" rel="noopener noreferrer">
            FrontierRSI, por Abundant AI (frontier-rsi.org)
          </a>
          . Última coleta: {formatDate(ranking.coletadoEm)} (horário de Brasília).
        </p>

        <section className="panel">
          <h2>Leitura de agora</h2>
          <p>
            Na versão {ranking.versao}, a tabela deste site lista {ranking.modelos}{" "}
            modelos
            {leader
              ? `. O primeiro colocado é ${leader.modelo}, com nota ${Number(leader.nota).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} de ${ranking.escalaMaxima}`
              : ""}
            . Quando um modelo novo aparece nos dados públicos, o coletor o
            inclui na tabela. Os textos desta página não são gerados a partir
            da redação do site original.
          </p>
        </section>

        <section className="panel">
          <h2>Linha do tempo</h2>
          <ul className="timeline">
            <li>
              <time dateTime="2026-12-31">31/12/2026</time>
              <div>
                Sai a versão 1.2. O placar passa a usar janela de 30% e teto
                150. Três tarefas de harness deixam a média por dúvida sobre
                cobertura e confiabilidade da avaliação. A tarefa de modelo
                rascunho especulativo muda do pré-treino para inferência e
                serving. Entram Grok 5, GPT-6.3 Astra e Claude Opus 5.6. Seis
                verificadores são apertados; em duas tarefas de kernel, a
                reavaliação não mudou os vereditos.
              </div>
            </li>
            <li>
              <time dateTime="2026-12-10">10/12/2026</time>
              <div>
                Entram GLM 5.3, GLM 5.4, DeepSeek V4.1 Flash e Ernie 5.5 Flash,
                cada um com quatro tentativas nas 27 tarefas da época.
              </div>
            </li>
            <li>
              <time dateTime="2026-12-05">05/12/2026</time>
              <div>
                O site oficial passa a registrar casos de trapaça de avaliação
                e ajusta algumas notas. Claude Opus 5.5 e Claude Fable 5.2
                recuam pouco; a ordem geral não muda.
              </div>
            </li>
            <li>
              <time dateTime="2026-12-03">03/12/2026</time>
              <div>MiniMax M4 entra no placar, com quatro tentativas por tarefa.</div>
            </li>
            <li>
              <time dateTime="2026-11-30">30/11/2026</time>
              <div>
                A versão 1.1 refaz oito tarefas cuja nota oscilava demais entre
                medições. Tempos passam a ser repetidos; tarefas de dados de
                reforço treinam cada entrega duas vezes com sementes ocultas.
              </div>
            </li>
            <li>
              <time dateTime="2026-11-23">23/11/2026</time>
              <div>
                A versão 1.01 dobra as tentativas, de 2 para 4, e acrescenta
                Gemini 4 Neon, GPT-6.2 Sol, GPT-6.2 Astra e Inkling 2 Small.
              </div>
            </li>
            <li>
              <time dateTime="2026-11-18">18/11/2026</time>
              <div>
                A versão 1 abre o benchmark com 27 tarefas, 9 modelos e 2
                tentativas por tarefa.
              </div>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
