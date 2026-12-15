# AppSaúde — funcionamento do sistema

> Documento de referência criado a partir da página `/appsaude`, removida do site em dezembro de 2026.
> As capturas de tela e o código da página continuam no histórico do git (branch `main`, commit `2fe7ca2` em diante): `app/appsaude/page.tsx` e `public/prints/`.

## Em uma frase

Plataforma para clínicas de saúde integrativa acompanharem os pacientes **entre uma consulta e outra**, com protocolos estruturados que transformam relatos subjetivos em dados clínicos organizados.

## Problema

Entre duas consultas, o que o paciente vive (humor, ansiedade, sono, hábitos) chega ao profissional como relato subjetivo, reconstruído de memória no dia da consulta seguinte.

## Como funciona

1. **A clínica define os protocolos.** São questionários personalizados para acompanhar humor, ansiedade, sono, hábitos e outros indicadores escolhidos pela clínica.
2. **O paciente faz um check-in diário pelo celular.** O registro é rápido e cria um histórico contínuo, que o próprio paciente também consegue ver.
3. **O sistema organiza os dados automaticamente.** Os registros são agrupados por paciente e por período.
4. **O profissional analisa antes da consulta.** No painel, ele vê tendências e a evolução de cada paciente em gráficos.

```
App do paciente  →  Registros por clínica  →  Painel do profissional  ┄→  Resumo por IA
(check-in diário)   (protocolos + respostas)  (gráficos de evolução)      (planejado)
```

## Perfis e telas

### Aplicativo do paciente

| Tela | O que faz | Arquivo original |
|---|---|---|
| Tela inicial | Visão rápida do acompanhamento e acesso ao check-in diário | `prints/paciente-inicio.jpg` |
| Check-in diário | Registro rápido de humor, ansiedade, sono e outros indicadores definidos pela clínica | `prints/paciente-checkin.jpg` |
| Histórico | O paciente vê a própria evolução ao longo do tempo | `prints/paciente-historico.jpg` |

### Painel do profissional

| Tela | O que faz | Arquivo original |
|---|---|---|
| Painel clínico | Visão geral dos pacientes e dos indicadores importantes | `prints/profissional-painel.jpg` |
| Análises e gráficos | Evolução dos pacientes em gráficos | `prints/profissional-analises.jpg` |
| Gestão de pacientes | Lista de pacientes e acompanhamento individual | `prints/profissional-pacientes.jpg` |
| Protocolos clínicos | Configuração das perguntas e dos protocolos | `prints/profissional-protocolos.jpg` |

Também existiam `prints/login.jpg` (tela de login, que não aparecia na página) e `prints/logo.png`.

> Observação: as capturas mostram o nome **"MindTrack"** na interface e dados de exemplo, como "Dra. Camila Rodrigues".

## Funcionalidade planejada: resumo por IA

Na página, esta funcionalidade aparecia como futura ("a plataforma **poderá** utilizar IA…").

- **Processamento de registros:** a IA analisaria os check-ins, as respostas aos protocolos e os demais registros do paciente no período escolhido.
- **Resumo clínico estruturado:** um resumo claro da evolução do paciente entre duas consultas.
- **Identificação de padrões:** tendências ligadas a humor, sono, ansiedade ou hábitos.

Exemplo ilustrativo de resumo que a página mostrava (período de 01/04 a 15/04):

- *Evolução geral:* humor com estabilidade moderada, ansiedade levemente maior na segunda semana e sono melhorando aos poucos depois de uma mudança de rotina relatada no dia 12.
- *Padrões:* oscilações de energia nas noites com menos de 6 h de sono, ansiedade maior nos dias de mais trabalho e humor melhorando depois dos ajustes na rotina.

Aviso que acompanhava o exemplo: *o resumo é gerado automaticamente para ajudar a organizar as informações registradas pelo paciente. A ferramenta não faz diagnóstico nem substitui a avaliação profissional.*

## Stack da página de apresentação

Next.js (App Router), Tailwind CSS, componentes `Card` (shadcn/ui), `next/image` e `yet-another-react-lightbox` com zoom para ampliar as telas. A página citava "Elaborado por EverApps". A stack do sistema em si não estava descrita na página.
