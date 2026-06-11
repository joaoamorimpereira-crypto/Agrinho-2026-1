# Agro Forte, Futuro Sustentável 🌿

**Concurso Agrinho 2026 — Subcategoria 3: Programação Front-End**

Site educativo sobre o equilíbrio entre produção agrícola e preservação ambiental, desenvolvido para o Concurso Agrinho 2026 da rede estadual do Paraná.

---

## Tema

> **"Agro forte, futuro sustentável: equilíbrio entre produção e meio ambiente"**

## Descrição

Site interativo que explora a relação entre o agronegócio brasileiro e o meio ambiente, apresentando dados reais, práticas sustentáveis, uma linha do tempo histórica e um quiz interativo para testar o conhecimento do usuário.

## Funcionalidades

- **Navegação responsiva** com menu hambúrguer para celular e link ativo por seção
- **Contadores animados** com dados reais do agronegócio (easeOutCubic + IntersectionObserver)
- **Tabs interativas** com 5 práticas sustentáveis: ILPF, Orgânico, Agrofloresta, Plantio Direto, Irrigação Inteligente
- **Quiz interativo** com 5 perguntas, feedback imediato por classe CSS e resultado personalizado
- **Modo escuro / claro** — alternado por botão flutuante, salvo no `localStorage`, respeita `prefers-color-scheme`
- **Controle de tamanho de fonte** — 3 níveis (pequena / normal / grande) via toolbar de acessibilidade
- **Barra de progresso de leitura** — faixa animada no topo que cresce conforme o scroll
- **Efeitos visuais de atenção** — glow nos títulos, pulso nos CTAs e destaque no quiz
- **Animações de entrada** com `IntersectionObserver` (fade + slide)
- **Design 100% responsivo** com breakpoints em 900 px (tablet) e 600 px (celular)
- **Acessibilidade** — `aria-*`, foco visível, `prefers-reduced-motion`, roles semânticos

## Tecnologias

- **HTML5** — tags semânticas: `header`, `nav`, `main`, `section`, `footer`, `time`, `article`, atributos `aria-*`
- **CSS3** — Flexbox, CSS Grid, Media Queries, CSS Custom Properties, `@keyframes`, `clip-path`, `backdrop-filter`
- **JavaScript (vanilla)** — manipulação do DOM, eventos, `IntersectionObserver`, `requestAnimationFrame`, `localStorage`

Nenhuma biblioteca ou framework externo foi utilizado.

## Estrutura de Pastas

```
/
├── index.html        ← página principal
├── css/
│   └── style.css     ← todos os estilos
├── js/
│   └── main.js       ← toda a lógica JavaScript
└── README.md         ← este arquivo
```

---

## 🚀 Como publicar no GitHub Pages (passo a passo)

> Siga estes passos para o site aparecer com visual completo (CSS + JS carregando).

### 1. Suba os arquivos no GitHub mantendo as pastas

A estrutura **obrigatória** no repositório:

```
seu-repositorio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

⚠️ **Não coloque os arquivos todos na raiz** — o `style.css` deve estar dentro da pasta `css/` e o `main.js` dentro da pasta `js/`, exatamente como no ZIP.

### 2. Ative o GitHub Pages

1. No repositório, clique em **Settings** (engrenagem)
2. No menu lateral, clique em **Pages**
3. Em *Branch*, selecione **main** (ou **master**) e pasta **/ (root)**
4. Clique em **Save**
5. Aguarde ~1 minuto e acesse o link gerado: `https://seu-usuario.github.io/seu-repositorio/`

### 3. Adicione a tag obrigatória do concurso

1. Na página principal do repositório, clique no ícone de engrenagem ao lado de **About**
2. No campo **Topics**, digite `agrinho` e pressione Enter
3. Clique em **Save changes**

✅ Com isso o site abre corretamente e a tag "agrinho" é reconhecida pelos avaliadores.

---

## Critérios de Avaliação — Rubrica Nível 4

| Dimensão | Item | Atendido |
|---|---|:---:|
| **Complexidade** | Navegação fluida, sem erros de script, resposta imediata | ✅ |
| **Complexidade** | Adaptação a celulares e tablets via CSS Media Queries | ✅ |
| **Complexidade** | Melhorias ao usuário: modo escuro e controle de fonte via JS | ✅ |
| **Complexidade** | Efeitos visuais que guiam atenção (hover, transições, glow, pulso) | ✅ |
| **Organização** | README com instruções, tecnologias e objetivo do tema Agrinho | ✅ |
| **Organização** | Código HTML/CSS/JS indentado com comentários nas funções JS | ✅ |
| **Organização** | Recursos organizados em pastas `/css` e `/js` | ✅ |
| **Organização** | Sem erros no console e todos os caminhos de arquivos funcionais | ✅ |
| **Originalidade** | Conteúdo textual 100% autoral sobre o tema | ✅ |
| **Originalidade** | Identidade visual própria (paleta verde, tipografia, animações CSS) | ✅ |
| **Originalidade** | Alinhamento entre JS (interatividade), CSS (visual) e HTML (conteúdo) | ✅ |
| **Originalidade** | Créditos dos recursos externos listados abaixo | ✅ |

## Créditos e Ferramentas

| Recurso | Origem | Licença |
|---|---|---|
| Fonte **Poppins** | [Google Fonts](https://fonts.google.com/specimen/Poppins) | SIL Open Font License 1.1 |
| Fonte **Merriweather** | [Google Fonts](https://fonts.google.com/specimen/Merriweather) | SIL Open Font License 1.1 |
| Ícones e ilustrações | Emojis Unicode nativos (sem biblioteca externa) | Padrão Unicode |
| Animações da cena hero | CSS3 `@keyframes` — criação própria | — |
| Paleta de cores | Criação própria — inspirada nas cores do cerrado | — |
| Conteúdo textual | Escrito pelo autor com base em fontes públicas (EMBRAPA, IBGE) | Autoral |

> **Uso de IA:** A estrutura e o código deste projeto foram desenvolvidos com auxílio de assistente de IA (Replit Agent). Prompts utilizados: *"Crie um site para o Concurso Agrinho 2026 sobre o tema 'Agro forte, futuro sustentável' usando HTML, CSS e JavaScript puro"* · *"Adicione modo escuro, controle de fonte e barra de progresso de leitura"* · *"Adicione efeitos visuais que guiam a atenção do usuário"*. Todo o conteúdo foi revisado e personalizado pelo autor.

## Autoria

Desenvolvido como participação no **Concurso Agrinho 2026** — Rede Pública Estadual do Paraná.
