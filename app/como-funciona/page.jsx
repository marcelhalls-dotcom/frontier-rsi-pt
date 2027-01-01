import { Footer, Header, SourceNotice } from "../../components/SiteChrome.jsx";

export const metadata = {
  title: "Como funciona o FrontierRSI",
  description:
    "Explicação própria, em português, do autoaprimoramento recursivo, dos níveis L1, L2 e L3, das categorias de tarefas e da pontuação do FrontierRSI.",
  alternates: { canonical: "/como-funciona/" },
  openGraph: {
    url: "https://rsi.gerenciamento.ai/como-funciona/",
    title: "Como funciona o FrontierRSI | FrontierRSI em português",
    description:
      "Explicação própria, em português, do autoaprimoramento recursivo, dos níveis L1, L2 e L3, das categorias de tarefas e da pontuação do FrontierRSI.",
  },
};

export default function HowItWorksPage() {
  return (
    <>
      <SourceNotice />
      <Header current="/como-funciona" />
      <main id="conteudo" className="wrap">
        <h1 className="page-title">Como o benchmark funciona</h1>
        <p className="lead">
          O texto abaixo é um comentário deste site. Ele descreve o método publicado
          pela Abundant AI sem reproduzir a redação do original. Os fatos e as
          regras de pontuação vêm de{" "}
          <a href="https://frontier-rsi.org" rel="noopener noreferrer">
            frontier-rsi.org
          </a>
          .
        </p>

        <section className="panel">
          <h2>Autoaprimoramento recursivo, em termos simples</h2>
          <p>
            Autoaprimoramento recursivo, ou RSI, é a ideia de um sistema de IA
            participar do trabalho que deixa a própria IA melhor. Em vez de só
            responder perguntas, o agente pesquisa, escreve código, mede o resultado
            e propõe uma mudança no treino, no ajuste, na inferência ou no hardware
            lógico que executa o modelo.
          </p>
          <p>
            Se essa mudança funciona, o sistema seguinte fica mais rápido ou mais
            capaz, e a próxima rodada de pesquisa rende mais no mesmo tempo. O
            FrontierRSI não observa várias gerações desse ciclo. Ele recorta
            tarefas isoladas que um laboratório faria nesse caminho e pergunta se o
            agente consegue avançar nelas sem um roteiro fechado.
          </p>
        </section>

        <section className="panel">
          <h2>Três níveis, conforme o alvo da melhoria</h2>
          <div className="grid-3">
            <article className="card">
              <h3>L1 · outro tipo de sistema</h3>
              <p>
                O agente melhora algo que não é o modelo de linguagem em si, como
                um jogador de xadrez ou um modelo científico. O ganho fica no
                alvo. O FrontierRSI deixa esse nível de fora: o foco é linguagem e
                a maquinaria que a treina e a serve.
              </p>
            </article>
            <article className="card">
              <h3>L2 · outro modelo de linguagem</h3>
              <p>
                O agente trabalha sobre um modelo distinto do que está resolvendo
                a prova. Pode ser um otimizador melhor, um objetivo de treino
                diferente ou um conjunto de dados de reforço. Na versão 1.2, 15
                tarefas entram neste grupo.
              </p>
            </article>
            <article className="card">
              <h3>L3 · a própria base de execução</h3>
              <p>
                O agente acelera kernels de GPU usados para treinar e servir
                modelos da mesma família. Um kernel correto e mais rápido ajuda
                qualquer modelo que rode aquele código, inclusive o autor da
                otimização. As 9 tarefas de kernels são L3.
              </p>
            </article>
          </div>
        </section>

        <section className="panel">
          <h2>Quatro famílias de tarefas</h2>
          <div className="grid-2">
            <article className="card">
              <h3>Pré-treino · 4 tarefas · L2</h3>
              <p>
                O agente escolhe formato de rede, regra de atualização de pesos,
                objetivo de treino ou um caminho mais rápido para contexto longo.
                O orçamento é curto, e a qualidade do modelo não pode despencar
                enquanto a perda ou a latência caem.
              </p>
            </article>
            <article className="card">
              <h3>Pós-treino · 5 tarefas · L2</h3>
              <p>
                Aqui o agente monta dados de aprendizado por reforço para um
                modelo menor aprender a corrigir código em vários passos: ler
                arquivos, editar e testar. O que conta é o desempenho do aluno
                depois desse treino, não a elegância do texto do professor.
              </p>
            </article>
            <article className="card">
              <h3>Inferência e serving · 6 tarefas · L2</h3>
              <p>
                As provas pedem geração gulosa exata com menos tempo ou mais
                vazão: modelo rascunho, lote grande, roteamento com cache,
                separação de prefill e decode, agenda em uma GPU e várias
                continuações do mesmo prompt.
              </p>
            </article>
            <article className="card">
              <h3>Kernels de GPU · 9 tarefas · L3</h3>
              <p>
                O agente escreve kernels rápidos e numericamente corretos em
                H100 para atenção, produtos de matriz, atualização AdamW e
                amostragem. Um resultado que só parece rápido, mas erra a conta,
                não vale.
              </p>
            </article>
          </div>
          <p>
            Cada tarefa é aberta: o enunciado pede para minimizar ou maximizar
            uma medida, sem mandar implementar um método específico e sem fixar
            uma meta para o agente parar. Há limite de tempo e de GPU. A versão
            1.2 soma 24 tarefas.
          </p>
        </section>

        <section className="panel">
          <h2>Como a nota é montada</h2>
          <p>
            Cada tarefa produz uma medida bruta: perda, tempo, vazão ou taxa de
            acerto. Essa medida vira uma nota comparável. Em cada tarefa, a
            referência é uma das melhores soluções válidas já demonstradas, e
            essa referência fica congelada. Igualar a referência vale 100.
            Ficar abaixo rende menos; superar rende mais, até o teto de 150
            adotado na versão 1.2. Uma média de 100 no conjunto das tarefas
            corresponde a esse nível de referência.
          </p>
          <p>
            Há um piso. Na regra atual, a tentativa precisa passar de 70% do
            desempenho da referência para começar a pontuar. Se a tarefa também
            tiver uma linha de base medida, vale o corte mais exigente entre
            essa linha e a janela de 30%. Abaixo do corte, a nota é zero. Entre
            o corte e a referência, a nota sobe em linha reta. Acima da
            referência, a mesma inclinação continua até 150.
          </p>
          <p>
            Em linguagem de conta: a nota é o valor limitado entre 0 e 150 de
            100 vezes a distância da medida bruta até o corte, dividida pela
            distância da referência até o corte. O sentido da medida importa:
            em algumas tarefas maior é melhor; em outras, menor é melhor.
          </p>
          <p>
            Cada modelo faz quatro tentativas por tarefa. A nota da tarefa é a
            média dessas quatro. A nota geral é a média das 24 tarefas, com o
            mesmo peso para cada uma. A nota de uma categoria é a média só das
            tarefas daquela família. Falha, entrega inválida, recusa e
            trapaça de avaliação valem zero.
          </p>
          <p>
            O teto existe para um ganho enorme numa única tarefa não dominar o
            placar. Congelar a referência evita que a entrada de um modelo novo
            reescreva as notas antigas.
          </p>
        </section>

        <section className="panel">
          <h2>Histórico resumido das versões</h2>
          <ul className="timeline">
            <li>
              <time dateTime="2026-11-18">18/11/2026</time>
              <div>
                <strong>v1.</strong> Estreia com 27 tarefas, 9 modelos e 2
                tentativas por tarefa.
              </div>
            </li>
            <li>
              <time dateTime="2026-11-23">23/11/2026</time>
              <div>
                <strong>v1.01.</strong> Passa a 4 tentativas por modelo e inclui
                mais 4 modelos.
              </div>
            </li>
            <li>
              <time dateTime="2026-11-30">30/11/2026</time>
              <div>
                <strong>v1.1.</strong> Oito tarefas são refeitas para reduzir
                ruído de medição e de semente aleatória.
              </div>
            </li>
            <li>
              <time dateTime="2026-12-31">31/12/2026</time>
              <div>
                <strong>v1.2.</strong> O conjunto cai para 24 tarefas, a janela
                de pontuação abre para 30%, o teto sobe para 150 e entram Grok 5,
                GPT-6.3 Astra e Claude Opus 5.6. Três tarefas de harness saem da
                média.
              </div>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
