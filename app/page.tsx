const LATTES_URL = "https://busca-cv-lattes.cnpq.br/curriculo/3881278238593382";

const contacts = [
  {
    label: "E-mail",
    value: "everton.efdsilva@gmail.com",
    href: "mailto:everton.efdsilva@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/evertonestevao",
    href: "https://github.com/evertonestevao",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/everton-estevão",
    href: "https://www.linkedin.com/in/everton-estevão-78216292/",
  },
  {
    label: "Lattes",
    value: "Currículo Lattes (CNPq)",
    href: LATTES_URL,
  },
  {
    label: "WhatsApp",
    value: "(14) 99707-5287",
    href: "https://wa.me/5514997075287?text=Ol%C3%A1%20Everton%20vi%20seu%20site",
  },
];

const experiences = [
  {
    group: "Atuação profissional",
    items: [
      {
        period: "2021 — atual",
        role: "Desenvolvedor de Sistemas",
        org: "CGTIC — Centro Paula Souza",
        text: "Desenvolvo sistemas da área financeira: modelagem de dados, implementação de regras de negócio, integrações entre serviços e manutenção evolutiva de aplicações críticas.",
      },
      {
        period: "2020 — 2024",
        role: "Product Owner",
        org: "SRV Cloud",
        text: "Defini a estratégia de produto, priorizei o backlog e alinhei a visão de negócio com a execução técnica.",
      },
    ],
  },
  {
    group: "Docência",
    items: [
      {
        period: "2014 — 2021",
        role: "Docente em Tecnologia da Informação",
        org: "Centro Paula Souza",
        text: "Lecionei disciplinas técnicas nos cursos de Informática e de Redes de Computadores.",
      },
      {
        period: "2014 — 2021",
        role: "Coordenador de Curso",
        org: "Centro Paula Souza",
        text: "Coordenei os cursos técnicos de Tecnologia da Informação: gestão acadêmica, planejamento institucional e articulação entre corpo docente, direção e comunidade escolar.",
      },
    ],
  },
];

const unespCourses = [
  {
    title: "Análise e Projeto de Algoritmos",
    work: { label: "trabalho: simplificação de rotas GPS", href: "#rotas-gps" },
    prof: "Prof. Geraldo Francisco Donegá Zafalon",
    campus: "São José do Rio Preto",
  },
  {
    title: "Arquitetura de Software: Teoria e Prática",
    prof: "Prof. Frank José Affonso",
    campus: "Rio Claro",
  },
  {
    title: "Banco de Dados",
    prof: "Prof. Ronaldo Celso Messias Correia",
    campus: "Presidente Prudente",
  },
  {
    title: "Aprendizado de Máquina",
    prof: "Prof. João Paulo Papa",
    status: "em andamento",
  },
];

function SectionTitle({ id, n, children }: { id: string; n: string; children: React.ReactNode }) {
  return (
    <header className="mb-10 flex items-baseline gap-4 border-b border-[var(--rule)] pb-3">
      <span aria-hidden className="text-sm tabular-nums text-[var(--accent)]">
        {n}
      </span>
      <h2 id={id} className="serif text-2xl font-medium tracking-tight md:text-[1.75rem]">
        {children}
      </h2>
    </header>
  );
}

function CaseRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-4 md:grid-cols-[9rem_1fr] md:gap-6">
      <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)] md:pt-1">
        {label}
      </dt>
      <dd className="leading-relaxed text-[var(--ink-soft)]">{children}</dd>
    </div>
  );
}

const groupLabel =
  "mb-5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]";

export default function Home() {
  return (
    <div className="acad min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:px-3 focus:py-2"
      >
        Pular para o conteúdo
      </a>

      <nav
        aria-label="Seções"
        className="mx-auto flex max-w-3xl items-center justify-between px-6 pt-8 text-sm"
      >
        <span className="serif text-base">E. Estevão</span>
        <ul className="flex gap-5 text-[var(--ink-soft)]">
          <li className="hidden sm:block"><a href="#pesquisa" className="hover:text-[var(--accent)]">Pesquisa</a></li>
          <li><a href="#projetos" className="hover:text-[var(--accent)]">Projetos</a></li>
          <li><a href="#trajetoria" className="hover:text-[var(--accent)]">Trajetória</a></li>
          <li><a href="#contato" className="hover:text-[var(--accent)]">Contato</a></li>
        </ul>
      </nav>

      <main id="conteudo" className="mx-auto max-w-3xl px-6">
        {/* ① Abertura */}
        <section aria-labelledby="nome" className="pb-20 pt-20 md:pb-28 md:pt-28">
          <h1 id="nome" className="serif text-[2.6rem] font-normal leading-[1.05] tracking-tight md:text-6xl">
            Everton Estevão
          </h1>
          <p className="mt-4 text-[var(--ink-faint)]">
            Bacharel em Sistemas de Informação · Unilins · 2013
          </p>

          <p className="serif mt-10 max-w-[38rem] text-[1.35rem] leading-[1.55] md:text-[1.5rem]">
            Sou desenvolvedor full stack e trabalho com sistemas aplicados ao mundo
            real: integração de serviços, monitoramento em tempo real e arquiteturas
            que precisam evoluir sem perder confiabilidade.
          </p>

          <p className="mt-6 max-w-[38rem] leading-relaxed text-[var(--ink-soft)]">
            Desenvolvo sistemas da área financeira no Centro Paula Souza, onde também
            fui docente e coordenador de cursos técnicos de Tecnologia da Informação
            (2014–2021). Quero continuar aprendendo e construindo tecnologia para
            problemas reais, especialmente sistemas conectados e soluções com
            impacto direto na sociedade.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <a
              href={LATTES_URL}
              className="inline-flex items-center border border-[var(--ink)] bg-[var(--ink)] px-4 py-2.5 text-[var(--paper)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]"
            >
              Currículo Lattes
            </a>
            <a
              href="#contato"
              className="inline-flex items-center border border-[var(--ink)] px-4 py-2.5 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Contato
            </a>
          </div>
        </section>

        {/* ② Interesses de pesquisa */}
        <section aria-labelledby="pesquisa" className="pb-24">
          <SectionTitle id="pesquisa" n="01">Interesses de pesquisa</SectionTitle>

          <ol className="space-y-12">
            <li>
              <h3 className="serif text-xl font-medium">
                IoT, trajetórias GPS e monitoramento em tempo real
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--ink-soft)]">
                Integrei um rastreador GPS físico, instalado em um veículo, a uma
                aplicação web de monitoramento urbano e desenvolvi um pipeline para
                limpar e simplificar rotas GPS urbanas. Quero estudar a qualidade e
                o volume dos dados que vêm de dispositivos conectados (ruído,
                redundância, mensagens perdidas ou fora de ordem) e como tratá-los
                sem distorcer o que o usuário vê e analisa.
              </p>
              <p className="mt-3 text-sm text-[var(--ink-faint)]">
                Ligado a: <a href="#rotas-gps" className="link">Simplificação de rotas GPS</a>{" "}
                · <a href="#rastreamento" className="link">Sistema de Rastreamento Urbano</a>
              </p>
            </li>

            <li>
              <h3 className="serif text-xl font-medium">
                Arquitetura de software e sistemas distribuídos
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--ink-soft)]">
                Boa parte do meu trabalho é integrar serviços e manter aplicações que
                continuam evoluindo. Quero investigar como decisões de arquitetura
                (fronteiras entre serviços, comunicação síncrona ou por eventos,
                modelagem de dados) afetam a escalabilidade e a facilidade de
                evolução desses sistemas.
              </p>
              <p className="mt-3 text-sm text-[var(--ink-faint)]">
                Ligado a: <a href="#rastreamento" className="link">Sistema de Rastreamento Urbano</a>{" "}
                · disciplinas de Arquitetura de Software e de Banco de Dados (Unesp)
              </p>
            </li>
          </ol>
        </section>

        {/* ③ Projetos e trabalhos como estudos de caso */}
        <section aria-labelledby="projetos" className="pb-24">
          <SectionTitle id="projetos" n="02">Projetos e trabalhos</SectionTitle>

          <article aria-labelledby="rotas-gps" className="pb-20">
            <h3 id="rotas-gps" className="serif text-2xl font-medium">
              Simplificação de rotas GPS utilizando algoritmos gulosos
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-faint)]">
              Trabalho da disciplina Análise e Projeto de Algoritmos (Unesp, aluno
              especial) · TypeScript · React Native · Supabase/PostgreSQL · OSRM
            </p>

            <figure className="my-8">
              <ol className="flow" aria-label="Pipeline de processamento das rotas GPS, da captura à simplificação">
                <li>Captura<small>app móvel, a cada 5 s</small></li>
                <li>Filtro de precisão<small>descarta &gt; 20 m</small></li>
                <li>Distância mínima<small>remove pontos sobrepostos</small></li>
                <li>Centralização<small>map matching (OSRM)</small></li>
                <li>Simplificação gulosa<small>tolerância angular</small></li>
              </ol>
              <figcaption className="mt-3 text-xs text-[var(--ink-faint)]">
                Fig. 1 — Pipeline de pré-processamento e simplificação; cada etapa depende da anterior.
              </figcaption>
            </figure>

            <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              <CaseRow label="Problema">
                Veículos de rotas urbanas recorrentes (ônibus de linha, coleta de
                resíduos, transporte escolar) geram milhares de pontos GPS por
                trajeto. Boa parte deles é redundante, principalmente nos trechos
                retos, e as oscilações do sinal criam desvios laterais e falsas
                curvas. Tudo isso aumenta o armazenamento, o tráfego de dados e o
                custo de renderização dos mapas.
              </CaseRow>
              <CaseRow label="Solução">
                Construí um sistema de captura (aplicativo em React Native e
                plataforma web) e um pipeline que limpa a rota antes de
                simplificá-la. Primeiro filtra os pontos por precisão e por
                distância mínima. Depois aproxima os pontos do eixo da via com map
                matching. Por fim, um algoritmo guloso decide, a cada três pontos
                consecutivos, se o ponto do meio muda a direção do trajeto o
                suficiente para ser mantido.
              </CaseRow>
              <CaseRow label="Decisões técnicas">
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Critério local: o ângulo entre os vetores AB e BC (produto
                    escalar). O ponto B só é mantido se o ângulo passar da tolerância.
                  </li>
                  <li>
                    Uma única passagem pela rota, O(n). O primeiro e o último ponto
                    são sempre preservados.
                  </li>
                  <li>
                    Pré-processamento antes da simplificação: sem a centralização na
                    via, as oscilações laterais geravam falsas curvas e reduziam a
                    remoção de pontos.
                  </li>
                  <li>Tolerância de 7°, escolhida após testar 3°, 5°, 7° e 10°.</li>
                </ul>
              </CaseRow>
              <CaseRow label="Resultado">
                <p>
                  Em uma rota urbana real de 816 pontos, a configuração de 7° manteve
                  315 pontos (redução de 61,4%), preservando curvas, cruzamentos e
                  mudanças de direção. O tamanho da rota caiu de 106,06 KB para
                  40,89 KB, e o tempo de renderização caiu de 36,6 ms para 8,5 ms.
                </p>
                <table className="mt-4 w-full max-w-sm text-sm tabular-nums">
                  <caption className="mb-2 text-left text-xs text-[var(--ink-faint)]">
                    Efeito da tolerância angular na rota de 816 pontos
                  </caption>
                  <thead>
                    <tr className="border-b border-[var(--ink)] text-left">
                      <th scope="col" className="py-1 pr-4 font-medium">Tolerância</th>
                      <th scope="col" className="py-1 pr-4 text-right font-medium">Pontos</th>
                      <th scope="col" className="py-1 text-right font-medium">Redução</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["3°", 351, "57,0%"],
                      ["5°", 335, "58,9%"],
                      ["7°", 315, "61,4%"],
                      ["10°", 290, "64,5%"],
                    ].map(([t, p, r]) => (
                      <tr
                        key={t}
                        className={`border-b border-[var(--rule)] ${t === "7°" ? "font-medium text-[var(--ink)]" : ""}`}
                      >
                        <td className="py-1 pr-4">{t}{t === "7°" && <span className="ml-2 text-xs text-[var(--accent)]">adotada</span>}</td>
                        <td className="py-1 pr-4 text-right">{p}</td>
                        <td className="py-1 text-right">{r}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4">
                  <a href="/trabalhos/simplificacao-rotas-gps-algoritmos-gulosos.pdf" className="link">
                    Ler o texto completo (PDF, 12 p.)
                  </a>
                </p>
              </CaseRow>
              <CaseRow label="Pergunta em aberto">
                <em className="serif text-[1.05rem] text-[var(--ink)]">
                  Uma tolerância angular adaptativa, que se ajuste às
                  características locais da rota, evitaria perder curvas suaves? E
                  como essa abordagem se compara a Douglas-Peucker e a
                  Visvalingam-Whyatt em redução e fidelidade?
                </em>
              </CaseRow>
            </dl>
          </article>

          <article aria-labelledby="rastreamento">
            <h3 id="rastreamento" className="serif text-2xl font-medium">
              Sistema de Rastreamento Urbano
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-faint)]">
              Projeto pessoal (protótipo) · rastreador GT06 · Traccar · Node.js ·
              WebSocket · Next.js · Leaflet
            </p>

            <figure className="my-8">
              <ol className="flow" aria-label="Arquitetura do sistema de rastreamento, do veículo até a interface">
                <li>Rastreador GT06<small>no veículo, via chip celular</small></li>
                <li>Traccar<small>recebe e registra posições</small></li>
                <li>Backend Node.js<small>API/webhook → WebSocket</small></li>
                <li>Next.js + Leaflet<small>mapa e status em tempo real</small></li>
              </ol>
              <figcaption className="mt-3 text-xs text-[var(--ink-faint)]">
                Fig. 2 — Fluxo dos dados, do dispositivo físico até a interface.
              </figcaption>
            </figure>

            <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              <CaseRow label="Problema">
                Monitorar veículos em tempo real num cenário urbano, com visualização
                geográfica, acompanhamento de rotas e análise operacional. Meu
                objetivo era entender, na prática, o fluxo de comunicação entre um
                dispositivo IoT e o software, e testar a integração, a
                confiabilidade dos dados e a visualização em tempo real.
              </CaseRow>
              <CaseRow label="Solução">
                Um rastreador GPS GT06, instalado em veículo, envia posição e status
                pela rede celular para o Traccar, plataforma open-source de
                rastreamento. Um backend em Node.js recebe esses dados por API ou
                webhook, organiza posição, status e horário e os envia ao front-end.
                No front-end, um mapa em Leaflet mostra os veículos em tempo real,
                com cores por status (ativo, inativo, offline), filtros e histórico
                de rotas.
              </CaseRow>
              <CaseRow label="Decisões técnicas">
                <ul className="list-disc space-y-1 pl-5">
                  <li>
                    Traccar como camada de ingestão: é open-source, sem limitação de
                    licença, e oferece APIs e webhooks para integração. Validei o
                    dispositivo primeiro no Traccar Demo e só depois integrei o backend.
                  </li>
                  <li>
                    WebSocket em vez de consultas periódicas (polling), para que o
                    mapa se atualize com mais fluidez.
                  </li>
                  <li>
                    Dados também disponíveis de forma estruturada, para consultas
                    históricas e filtragens.
                  </li>
                </ul>
              </CaseRow>
              <CaseRow label="Resultado">
                <p>
                  Protótipo funcional, validado ponta a ponta com um rastreador real.
                  Os principais desafios foram o dispositivo que nem sempre aparecia
                  online, o que exigiu ajustes de configuração e atenção à rede, e a
                  diferença de horário entre o servidor e o dispositivo, que precisou
                  ser corrigida para exibir os dados corretamente.
                </p>
                <p className="mt-4">
                  <a href="/trabalhos/rastreamento-veicular-iot-traccar.pdf" className="link">
                    Ler o texto completo (PDF, 5 p.)
                  </a>
                  <span className="mx-2 text-[var(--ink-faint)]">·</span>
                  <a
                    href="https://evertonrastreamento.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    Ver demonstração<span aria-hidden> ↗</span>
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </p>
              </CaseRow>
              <CaseRow label="Pergunta em aberto">
                <em className="serif text-[1.05rem] text-[var(--ink)]">
                  Como tratar posições que chegam atrasadas ou fora de ordem quando o
                  rastreador perde a conexão, sem distorcer o histórico de rotas?
                </em>
              </CaseRow>
            </dl>
          </article>

          <p className="mt-16 text-sm leading-relaxed text-[var(--ink-faint)]">
            <span className="font-medium text-[var(--ink-soft)]">Ferramentas que uso:</span>{" "}
            Next.js, Node.js, TypeScript, MySQL, arquitetura REST, IoT, Docker.
          </p>
        </section>

        {/* ④ Trajetória */}
        <section aria-labelledby="trajetoria" className="pb-24">
          <SectionTitle id="trajetoria" n="03">Trajetória</SectionTitle>

          <div className="space-y-14">
            <div>
              <h3 className={groupLabel}>Formação</h3>
              <ul className="space-y-6">
                <li className="grid gap-1 md:grid-cols-[9rem_1fr] md:gap-6">
                  <p className="text-sm tabular-nums text-[var(--ink-faint)] md:pt-0.5">2013</p>
                  <div>
                    <p className="font-medium">Bacharelado em Sistemas de Informação</p>
                    <p className="text-[var(--ink-soft)]">Unilins — Lins, SP</p>
                  </div>
                </li>
                <li className="grid gap-1 md:grid-cols-[9rem_1fr] md:gap-6">
                  <p className="text-sm text-[var(--ink-faint)] md:pt-0.5">Aluno especial</p>
                  <div>
                    <p className="font-medium">Disciplinas na Unesp</p>
                    <ul className="mt-3 space-y-2 border-l border-[var(--rule)] pl-4 text-[0.95rem]">
                      {unespCourses.map((c) => (
                        <li key={c.title}>
                          {c.title}
                          {c.work && (
                            <a href={c.work.href} className="link ml-2 text-sm">
                              {c.work.label}
                            </a>
                          )}
                          {c.status && (
                            <span className="ml-2 border border-[var(--accent)] px-1.5 py-px text-xs text-[var(--accent)]">
                              {c.status}
                            </span>
                          )}
                          <span className="block text-sm text-[var(--ink-faint)]">
                            {[c.prof, c.campus].filter(Boolean).join(" · ")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>

            {experiences.map((g) => (
              <div key={g.group}>
                <h3 className={groupLabel}>{g.group}</h3>
                <ul className="space-y-6">
                  {g.items.map((e) => (
                    <li key={e.role} className="grid gap-1 md:grid-cols-[9rem_1fr] md:gap-6">
                      <p className="text-sm tabular-nums text-[var(--ink-faint)] md:pt-0.5">{e.period}</p>
                      <div>
                        <p className="font-medium">{e.role} · {e.org}</p>
                        <p className="mt-1 leading-relaxed text-[var(--ink-soft)]">{e.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ⑤ Contato */}
        <section aria-labelledby="contato" className="pb-24">
          <SectionTitle id="contato" n="04">Contato</SectionTitle>
          <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {contacts.map((c) => (
              <div key={c.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-sm text-[var(--ink-faint)]">{c.label}</dt>
                <dd className="break-all">
                  <a href={c.href} className="link">{c.value}</a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="mx-auto max-w-3xl px-6 pb-12 text-sm text-[var(--ink-faint)]">
        © {new Date().getFullYear()} Everton Estevão. Todos os direitos reservados.
      </footer>
    </div>
  );
}
