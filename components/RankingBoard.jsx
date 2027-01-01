"use client";

import { useEffect, useMemo, useState } from "react";
import TermHint from "./TermHint.jsx";
import { GLOSSARY } from "../lib/glossary.mjs";

const CATEGORIES = [
  ["geral", "Todas as tarefas"],
  ["pretreino", "Pré-treino"],
  ["posTreino", "Pós-treino"],
  ["inferencia", "Inferência e serving"],
  ["kernels", "Kernels de GPU"],
];

function formatScore(value) {
  return Number(value).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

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

function scoreFor(row, category) {
  if (category === "geral") return row.nota;
  return row.notasPorCategoria?.[category] ?? 0;
}

export default function RankingBoard({ initial }) {
  const [data, setData] = useState(initial);
  const [category, setCategory] = useState("geral");
  const [openTerm, setOpenTerm] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/ranking.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.ranking?.length) setData(json);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const rows = useMemo(() => {
    const list = [...(data?.ranking ?? [])];
    list.sort((a, b) => scoreFor(b, category) - scoreFor(a, category) || a.modelo.localeCompare(b.modelo, "pt-BR"));
    return list.map((row, index) => ({ ...row, posicaoVista: index + 1, notaVista: scoreFor(row, category) }));
  }, [data, category]);

  const maxScale = data?.escalaMaxima ?? 150;
  const leader = rows[0];
  const overallLeader = useMemo(() => {
    const list = [...(data?.ranking ?? [])];
    list.sort((a, b) => b.nota - a.nota || a.modelo.localeCompare(b.modelo, "pt-BR"));
    return list[0] ?? null;
  }, [data]);
  const anyReachesHundred = (data?.ranking ?? []).some((row) => Number(row.nota) >= 100);
  const taskCount = data?.tarefas;

  return (
    <>
      <section className="hero">
        <div>
          <h1>O ranking FrontierRSI, lido em português</h1>
          <p className="lead">
            Esta página acompanha um benchmark em que agentes de inteligência artificial
            tentam melhorar o treino, o ajuste, a inferência e os kernels de modelos de
            linguagem. Os números abaixo vêm da publicação oficial. O comentário, a
            organização e o visual são deste site.
          </p>
        </div>
        <aside className="stat-card">
          <p>Líder na visão atual</p>
          <strong>{leader ? leader.modelo : "—"}</strong>
          <p>
            {leader ? `${formatScore(leader.notaVista)} de ${maxScale}` : "sem dados"}
            {data?.versao ? ` · ${data.versao}` : ""}
          </p>
          {overallLeader ? (
            <p className="score-note">
              Na média
              {taskCount ? ` das ${taskCount} tarefas` : " geral"}, {overallLeader.modelo}{" "}
              marca {formatScore(overallLeader.nota)}. Em cada tarefa, 100 pontos
              significam igualar uma das melhores soluções válidas já demonstradas, a
              referência congelada.{" "}
              {anyReachesHundred
                ? "Há modelo que chega a 100 nessa média."
                : "Nenhum modelo chega a 100 nessa média."}
            </p>
          ) : null}
        </aside>
      </section>

      <section className="panel why" aria-labelledby="porque-title">
        <h2 id="porque-title">Por que este ranking importa</h2>
        <p>
          Este ranking mede se a IA já consegue fazer a pesquisa e a engenharia
          para melhorar a própria IA: treino, ajuste, inferência e os kernels de
          GPU que rodam os modelos.
        </p>
        <p>
          Um exemplo simples: um modelo que deixa mais rápido o próprio treino.
        </p>
      </section>

      <section className="panel" aria-labelledby="ranking-title">
        <div className="toolbar">
          <div>
            <h2 id="ranking-title">Tabela do ranking</h2>
            <p className="meta">
              Fonte:{" "}
              <a href="https://frontier-rsi.org" rel="noopener noreferrer">
                FrontierRSI, por Abundant AI (frontier-rsi.org)
              </a>
            </p>
            <p className="meta">
              Última coleta: {formatDate(data?.coletadoEm)} (horário de Brasília).
              {data?.ultimaColetaOk === false
                ? " A tentativa mais recente falhou; a tabela mantém os últimos números bons."
                : ""}
            </p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar por categoria">
            {CATEGORIES.map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                onClick={() => setCategory(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {openTerm ? (
          <p id="termo-aberto" className="term-live" role="status">
            <strong>{openTerm}:</strong> {GLOSSARY[openTerm]}
          </p>
        ) : (
          <p id="termo-aberto" className="sr-only">
            Toque em harness ou esforço para ver o significado.
          </p>
        )}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Posição</th>
                <th>Modelo</th>
                <th>
                  <TermHint
                    term="harness"
                    open={openTerm === "harness"}
                    onToggle={(term) => setOpenTerm((current) => (current === term ? null : term))}
                  />
                </th>
                <th>
                  <TermHint
                    term="esforço"
                    open={openTerm === "esforço"}
                    onToggle={(term) => setOpenTerm((current) => (current === term ? null : term))}
                  />
                </th>
                <th className="num">Nota (0 a {maxScale})</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.modelo} className={row.posicaoVista === 1 ? "rank-1" : undefined}>
                  <td>{row.posicaoVista}</td>
                  <td>{row.modelo}</td>
                  <td>{row.harness ?? "—"}</td>
                  <td>{row.esforco ?? "—"}</td>
                  <td className="num">{formatScore(row.notaVista)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel" aria-labelledby="chart-title">
        <h2 id="chart-title">Gráfico das notas</h2>
        <p className="meta">
          Barras deste site, na escala de 0 a {maxScale}. A linha de 100 corresponde ao
          nível de referência congelado em cada tarefa, depois da média.
        </p>
        <div className="chart">
          {rows.map((row) => (
            <div className="bar-row" key={row.modelo}>
              <div className="bar-name">{row.modelo}</div>
              <div className="bar-track" aria-hidden="true">
                <div
                  className="bar-fill"
                  style={{ width: `${Math.max(0, Math.min(100, (row.notaVista / maxScale) * 100))}%` }}
                />
              </div>
              <div className="bar-score">{formatScore(row.notaVista)}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
