import { Footer, Header, SourceNotice } from "../../components/SiteChrome.jsx";

export const metadata = {
  title: "Sobre este site",
  description:
    "Quem mantém a leitura em português do FrontierRSI: Gerenciamento Cloud, site independente, contato e aviso de não afiliação.",
  alternates: { canonical: "/sobre/" },
  openGraph: { url: "https://rsi.gerenciamento.ai/sobre/" },
};

export default function AboutPage() {
  return (
    <>
      <SourceNotice />
      <Header current="/sobre" />
      <main id="conteudo" className="wrap">
        <h1 className="page-title">Sobre</h1>
        <section className="panel">
          <h2>Quem mantém</h2>
          <p>
            Este site é mantido pela Gerenciamento Cloud, prestadora de
            infraestrutura de TI e IA no Brasil. O site institucional é{" "}
            <a href="https://www.gerenciamento.com.br" rel="noopener noreferrer">
              www.gerenciamento.com.br
            </a>
            .
          </p>
          <p>
            A empresa acompanha firewall, servidores, backup, cloud e o uso
            prático de modelos de IA. Esta página existe para leitores no
            Brasil que querem o placar FrontierRSI em português, com método
            explicado e fonte à vista.
          </p>
        </section>

        <section className="panel">
          <h2>Independência</h2>
          <p>
            Dados do ranking: FrontierRSI, por Abundant AI (
            <a href="https://frontier-rsi.org" rel="noopener noreferrer">
              frontier-rsi.org
            </a>
            ). Site independente, sem afiliação com a Abundant AI.
          </p>
          <p>
            O site original não publica uma licença que autorize cópia ou
            tradução. Por isso este projeto não clona layout, estilo, marcas,
            imagens nem textos. Os textos daqui foram escritos para explicar e
            comentar. Números, nomes de modelos, harness, esforço, notas e
            datas podem ser citados, sempre com atribuição.
          </p>
        </section>

        <section className="panel">
          <h2>Privacidade</h2>
          <p>
            Não há cadastro, formulário, anúncio nem rastreador de terceiros.
            O site não pede dado pessoal para mostrar o ranking.
          </p>
        </section>

        <section className="panel">
          <h2>Contato</h2>
          <p>
            E-mail:{" "}
            <a href="mailto:contato@gerenciamento.com.br">contato@gerenciamento.com.br</a>
            <br />
            Telefone:{" "}
            <a href="tel:+5579999232505">(79) 99923-2505</a>
            <br />
            Endereço: Rua Ananias Azevedo, 184, Sala 62, Treze de Julho,
            Aracaju/SE, CEP 49020-535.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
