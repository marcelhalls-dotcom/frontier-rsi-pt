import { GLOSSARY, GLOSSARY_ORDER } from "../lib/glossary.mjs";

export default function Glossary() {
  return (
    <section className="panel glossary" aria-labelledby="glossario-title">
      <h2 id="glossario-title">Palavras da tabela</h2>
      <dl>
        {GLOSSARY_ORDER.map((term) => (
          <div key={term} id={`termo-${term}`}>
            <dt>{term}</dt>
            <dd>{GLOSSARY[term]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
