import Link from "next/link";

const NOTICE =
  "Dados do ranking: FrontierRSI, por Abundant AI (frontier-rsi.org). Site independente, sem afiliação com a Abundant AI.";

export function SourceNotice() {
  return (
    <p className="notice">
      Dados do ranking: FrontierRSI, por Abundant AI (
      <a href="https://frontier-rsi.org" rel="noopener noreferrer">
        frontier-rsi.org
      </a>
      ). Site independente, sem afiliação com a Abundant AI.
    </p>
  );
}

export function Header({ current }) {
  const items = [
    ["/", "Início"],
    ["/como-funciona", "Como funciona"],
    ["/novidades", "Novidades"],
    ["/sobre", "Sobre"],
  ];
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <strong>FrontierRSI em português</strong>
          <span>Leitura independente da Gerenciamento Cloud</span>
        </Link>
        <nav aria-label="Principal">
          <ul>
            {items.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={
                    current === href || current === `${href}/` || `${current}/` === href
                      ? "page"
                      : undefined
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="notice-inline">
          Dados do ranking: FrontierRSI, por Abundant AI (
          <a href="https://frontier-rsi.org" rel="noopener noreferrer">
            frontier-rsi.org
          </a>
          ). Site independente, sem afiliação com a Abundant AI.
        </p>
        <p>
          Mantido por{" "}
          <a href="https://www.gerenciamento.com.br" rel="noopener noreferrer">
            Gerenciamento Cloud
          </a>
          . Sem cadastro, sem anúncios e sem rastreadores de terceiros.
        </p>
        <p className="footer-cta">
          Quer levar IA agêntica para a sua empresa?{" "}
          <a href="https://gerenciamento.ai/treinamento/" rel="noopener noreferrer">
            Conheça a Formação DNA Agêntico
          </a>
          .
        </p>
        <p className="footer-social">
          Instagram:{" "}
          <a href="https://www.instagram.com/gerenciamentocloud/" rel="noopener noreferrer">
            @gerenciamentocloud
          </a>
        </p>
      </div>
    </footer>
  );
}

export { NOTICE };
