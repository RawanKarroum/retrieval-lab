<script setup lang="ts">
import ApiStatus from './components/ApiStatus.vue'

/** Update this when the public repository URL is ready. */
const GITHUB_URL = 'https://github.com/RawanKarroum/retrieval-lab'

const capabilities = [
  {
    title: 'Side-by-side RAG comparison',
    detail: 'Run Standard and Agentic retrieval pipelines against the same document set.',
  },
  {
    title: 'Retrieval & citation metrics',
    detail: 'Measure retrieval accuracy and citation quality with consistent evaluation criteria.',
  },
  {
    title: 'Latency, tokens & cost',
    detail: 'Track response time, token usage, and estimated cost for each pipeline run.',
  },
  {
    title: 'Experiment dashboard',
    detail: 'Review runs, compare results, and inspect trade-offs across configurations.',
  },
]

</script>

<template>
  <div class="page">
    <header class="topbar">
      <a class="brand-mark" href="#top">RetrievalLab</a>
      <div class="topbar-actions">
        <ApiStatus />
        <a
          class="btn btn-ghost"
          :href="GITHUB_URL"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" class="icon">
            <path
              fill="currentColor"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
            />
          </svg>
          GitHub
        </a>
      </div>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-copy">
          <p class="badge" aria-label="Project status">In active development</p>
          <p class="brand">RetrievalLab</p>
          <h1>Standard vs. Agentic RAG, measured.</h1>
          <p class="lede">
            RetrievalLab compares retrieval accuracy, citation quality, latency,
            token usage, and cost across RAG pipelines — so you can see which
            approach earns its complexity.
          </p>
          <div class="cta-row">
            <a
              class="btn btn-primary"
              :href="GITHUB_URL"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" class="icon">
                <path
                  fill="currentColor"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                />
              </svg>
              View on GitHub
            </a>
            <a class="btn btn-ghost" href="#how-it-works">How it works</a>
          </div>
        </div>

        <aside class="flow" aria-label="Planned evaluation flow">
          <p class="flow-label">Planned evaluation flow</p>
          <ol class="flow-steps">
            <li class="flow-step">
              <span class="step-index">01</span>
              <div>
                <strong>OneDrive documents</strong>
                <span>Ingest source files from shared storage</span>
              </div>
            </li>
            <li class="flow-arrow" aria-hidden="true">
              <span></span>
            </li>
            <li class="flow-step flow-step-split">
              <span class="step-index">02</span>
              <div>
                <strong>Standard &amp; Agentic RAG</strong>
                <div class="split">
                  <span>Standard RAG</span>
                  <span>Agentic RAG</span>
                </div>
              </div>
            </li>
            <li class="flow-arrow" aria-hidden="true">
              <span></span>
            </li>
            <li class="flow-step">
              <span class="step-index">03</span>
              <div>
                <strong>Evaluation results</strong>
                <span>Accuracy, citations, latency, tokens, cost</span>
              </div>
            </li>
          </ol>
        </aside>
      </section>

      <section id="about" class="section">
        <div class="section-head section-head-wide">
          <p class="eyebrow">What this project is</p>
          <h2>A controlled comparison of two RAG strategies</h2>
          <p>
            RetrievalLab is an experiment platform for measuring whether a more
            complex retrieval approach is worth the overhead. It will take the
            same document corpus and the same set of questions, run them through
            both a <strong>standard RAG</strong> pipeline and an
            <strong>agentic RAG</strong> pipeline, then score the results side by
            side.
          </p>
          <p>
            The comparison focuses on practical trade-offs recruiters and
            engineers care about: retrieval accuracy, citation validity, latency,
            token usage, and estimated cost. Instead of assuming agentic systems
            are better, RetrievalLab aims to show - with evidence - where each
            approach wins and where it does not.
          </p>
          <p>
            This preview ships the Vue + FastAPI foundation and landing page.
            Document ingestion, both RAG pipelines, and the evaluation dashboard
            are still under active development.
          </p>
        </div>
      </section>

      <section id="how-it-works" class="section">
        <div class="section-head section-head-wide">
          <p class="eyebrow">System design</p>
          <h2>How RetrievalLab works</h2>
          <p>
            Documents enter from OneDrive, get processed into chunks, then feed
            two independent retrieval pipelines. Both pipelines answer the same
            questions. An evaluation engine scores the outputs and surfaces the
            results on a comparison dashboard.
          </p>
        </div>

        <figure class="architecture">
          <figcaption id="arch-caption">Planned architecture</figcaption>
          <p id="arch-desc" class="sr-only">
            Planned architecture flow: OneDrive documents go to document
            processing and chunking. From there the flow splits into two
            branches — standard RAG and agentic RAG — which both feed into an
            evaluation engine, then a comparison dashboard.
          </p>

          <ol class="arch-diagram" aria-labelledby="arch-caption" aria-describedby="arch-desc">
            <li class="arch-node">
              <span class="arch-step">01</span>
              <strong>OneDrive documents</strong>
              <span>Shared files as the source corpus</span>
            </li>

            <li class="arch-connector" aria-hidden="true"><span></span></li>

            <li class="arch-node">
              <span class="arch-step">02</span>
              <strong>Document processing &amp; chunking</strong>
              <span>Normalize, split, and prepare text for retrieval</span>
            </li>

            <li class="arch-connector arch-connector-fork" aria-hidden="true">
              <span class="stem"></span>
              <span class="bar"></span>
              <span class="left-drop"></span>
              <span class="right-drop"></span>
            </li>

            <li class="arch-branch" aria-label="Retrieval pipeline branches">
              <div class="arch-node arch-node-branch">
                <span class="arch-step">03a</span>
                <strong>Standard RAG</strong>
                <span>Single-pass retrieve-then-generate baseline</span>
              </div>
              <div class="arch-node arch-node-branch">
                <span class="arch-step">03b</span>
                <strong>Agentic RAG</strong>
                <span>Multi-step retrieval with tool-driven reasoning</span>
              </div>
            </li>

            <li class="arch-connector arch-connector-join" aria-hidden="true">
              <span class="left-rise"></span>
              <span class="right-rise"></span>
              <span class="bar"></span>
              <span class="stem"></span>
            </li>

            <li class="arch-node">
              <span class="arch-step">04</span>
              <strong>Evaluation engine</strong>
              <span>Score accuracy, citations, latency, tokens, and cost</span>
            </li>

            <li class="arch-connector" aria-hidden="true"><span></span></li>

            <li class="arch-node arch-node-end">
              <span class="arch-step">05</span>
              <strong>Comparison dashboard</strong>
              <span>Review side-by-side results and trade-offs</span>
            </li>
          </ol>
        </figure>
      </section>

      <section id="capabilities" class="section">
        <div class="section-head">
          <p class="eyebrow">Roadmap</p>
          <h2>Planned capabilities</h2>
          <p>
            The foundation is in place. These capabilities are planned for the
            full experiment experience - not available in this preview yet.
          </p>
        </div>
        <ul class="capability-list">
          <li v-for="item in capabilities" :key="item.title">
            <h3>{{ item.title }}</h3>
            <p>{{ item.detail }}</p>
          </li>
        </ul>
      </section>

      <section class="coming-soon">
        <p class="coming-kicker">Status</p>
        <h2>The pipelines are cooking.</h2>
        <p>Come back soon for the full experiment dashboard.</p>
      </section>
    </main>

    <footer class="footer">
      <p>RetrievalLab - comparing RAG approaches with measurable evidence.</p>
      <a :href="GITHUB_URL" target="_blank" rel="noopener noreferrer">GitHub</a>
    </footer>
  </div>
</template>

<style scoped>
.page {
  width: min(var(--max), calc(100% - 2rem));
  margin: 0 auto;
  padding: 1.25rem 0 3rem;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2.5rem;
  animation: rise 0.7s ease both;
}

.brand-mark {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.03em;
  color: var(--ink);
  text-decoration: none;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.6rem;
  padding: 0.55rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.btn-primary {
  background: var(--ink);
  color: #f7fbfa;
}

.btn-primary:hover {
  background: var(--accent-deep);
}

.btn-ghost {
  background: var(--bg-elevated);
  border-color: var(--border);
  color: var(--ink);
  backdrop-filter: blur(8px);
}

.btn-ghost:hover {
  border-color: var(--border-strong);
  background: var(--surface);
}

.icon {
  width: 1.05rem;
  height: 1.05rem;
  flex-shrink: 0;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 2.5rem;
  align-items: center;
  min-height: min(68vh, 560px);
  padding-bottom: 3.5rem;
}

.hero-copy {
  animation: rise 0.8s ease 0.08s both;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 1.1rem;
  padding: 0.35rem 0.7rem;
  border: 1px solid #e6d7a2;
  border-radius: var(--radius-sm);
  background: var(--warn-soft);
  color: var(--warn);
  font-family: var(--mono);
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.02em;
}

.badge::before {
  content: '';
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 1px;
  background: currentColor;
  animation: pulse 2.2s ease-in-out infinite;
}

.brand {
  margin: 0 0 0.65rem;
  font-family: var(--display);
  font-size: clamp(2.4rem, 5vw, 3.6rem);
  font-weight: 800;
  letter-spacing: -0.045em;
  line-height: 0.95;
  color: var(--ink);
}

.hero h1 {
  max-width: 14ch;
  font-size: clamp(1.65rem, 3.4vw, 2.35rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.035em;
}

.lede {
  max-width: 38rem;
  margin-top: 1rem;
  color: var(--text);
  font-size: 1.08rem;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.75rem;
}

.flow {
  padding: 1.35rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.9), rgba(233, 246, 243, 0.75));
  box-shadow: var(--shadow-soft);
  animation: rise 0.9s ease 0.18s both;
}

.flow-label {
  margin-bottom: 1rem;
  font-family: var(--mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.flow-steps {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.flow-step {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem;
  align-items: start;
  padding: 0.85rem 0.9rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.78);
}

.flow-step strong {
  display: block;
  color: var(--ink);
  font-size: 0.98rem;
  font-weight: 700;
}

.flow-step span,
.flow-step .split {
  display: block;
  margin-top: 0.2rem;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.step-index {
  font-family: var(--mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent);
  line-height: 1.6;
}

.split {
  display: grid !important;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem;
  margin-top: 0.55rem !important;
}

.split span {
  margin: 0 !important;
  padding: 0.4rem 0.5rem;
  border: 1px dashed var(--border-strong);
  border-radius: 4px;
  text-align: center;
  font-size: 0.8rem !important;
  color: var(--ink) !important;
  background: rgba(217, 243, 239, 0.45);
}

.flow-arrow {
  display: flex;
  justify-content: center;
  height: 1.1rem;
}

.flow-arrow span {
  width: 1px;
  height: 100%;
  background: linear-gradient(var(--accent-line), transparent);
  position: relative;
  animation: flowPulse 1.8s ease-in-out infinite;
}

.flow-arrow span::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -2px;
  width: 6px;
  height: 6px;
  border-right: 1.5px solid var(--accent-line);
  border-bottom: 1.5px solid var(--accent-line);
  transform: translateX(-50%) rotate(45deg);
}

.section {
  padding: 3rem 0 1rem;
  border-top: 1px solid var(--border);
  animation: rise 0.8s ease 0.28s both;
}

.section-head {
  max-width: 38rem;
  margin-bottom: 1.75rem;
}

.section-head-wide {
  max-width: 46rem;
}

.section-head-wide p + p {
  margin-top: 0.85rem;
}

.section-head-wide strong {
  color: var(--ink);
  font-weight: 600;
}

.eyebrow {
  margin-bottom: 0.45rem;
  font-family: var(--mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-deep);
}

.section-head h2 {
  font-size: clamp(1.55rem, 2.8vw, 1.9rem);
  margin-bottom: 0.55rem;
}

.section-head p {
  color: var(--text);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.architecture {
  margin: 0;
  padding: 1.35rem 1.25rem 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background:
    linear-gradient(165deg, rgba(255, 255, 255, 0.92), rgba(233, 246, 243, 0.55));
  box-shadow: var(--shadow-soft);
}

.architecture figcaption {
  margin-bottom: 1.25rem;
  font-family: var(--mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--warn);
}

.architecture figcaption::before {
  content: '';
  display: inline-block;
  width: 0.45rem;
  height: 0.45rem;
  margin-right: 0.45rem;
  border-radius: 1px;
  background: currentColor;
  vertical-align: 0.05em;
}

.arch-diagram {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  max-width: 42rem;
  margin: 0 auto;
  list-style: none;
  padding: 0;
}

.arch-node {
  display: grid;
  grid-template-columns: auto 1fr;
  grid-template-rows: auto auto;
  column-gap: 0.85rem;
  row-gap: 0.15rem;
  padding: 0.95rem 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.88);
}

.arch-node .arch-step {
  grid-row: 1 / span 2;
  align-self: start;
  padding-top: 0.15rem;
  font-family: var(--mono);
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--accent);
  line-height: 1.4;
}

.arch-node strong {
  color: var(--ink);
  font-size: 0.98rem;
  font-weight: 700;
}

.arch-node > span:last-child {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.arch-node-end {
  border-color: rgba(15, 118, 110, 0.35);
  background: linear-gradient(135deg, rgba(217, 243, 239, 0.65), rgba(255, 255, 255, 0.9));
}

.arch-node-branch {
  width: 100%;
  border-style: dashed;
  border-color: var(--border-strong);
  background: rgba(217, 243, 239, 0.35);
}

.arch-branch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.arch-connector {
  display: flex;
  justify-content: center;
  height: 1.25rem;
}

.arch-connector > span:only-child {
  position: relative;
  width: 1px;
  height: 100%;
  background: var(--accent-line);
}

.arch-connector > span:only-child::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -1px;
  width: 6px;
  height: 6px;
  border-right: 1.5px solid var(--accent-line);
  border-bottom: 1.5px solid var(--accent-line);
  transform: translateX(-50%) rotate(45deg);
}

.arch-connector-fork,
.arch-connector-join {
  position: relative;
  height: 1.6rem;
  display: block;
}

.arch-connector-fork .stem,
.arch-connector-join .stem {
  position: absolute;
  left: 50%;
  width: 1px;
  background: var(--accent-line);
  transform: translateX(-50%);
}

.arch-connector-fork .stem {
  top: 0;
  height: 0.55rem;
}

.arch-connector-join .stem {
  bottom: 0;
  height: 0.55rem;
}

.arch-connector-fork .bar,
.arch-connector-join .bar {
  position: absolute;
  top: 0.55rem;
  left: 25%;
  right: 25%;
  height: 1px;
  background: var(--accent-line);
}

.arch-connector-fork .left-drop,
.arch-connector-fork .right-drop,
.arch-connector-join .left-rise,
.arch-connector-join .right-rise {
  position: absolute;
  width: 1px;
  height: 0.55rem;
  background: var(--accent-line);
}

.arch-connector-fork .left-drop,
.arch-connector-join .left-rise {
  left: 25%;
}

.arch-connector-fork .right-drop,
.arch-connector-join .right-rise {
  right: 25%;
  left: auto;
}

.arch-connector-fork .left-drop,
.arch-connector-fork .right-drop {
  top: 0.55rem;
}

.arch-connector-join .left-rise,
.arch-connector-join .right-rise {
  top: 0;
}

.arch-connector-fork .left-drop::after,
.arch-connector-fork .right-drop::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -1px;
  width: 5px;
  height: 5px;
  border-right: 1.5px solid var(--accent-line);
  border-bottom: 1.5px solid var(--accent-line);
  transform: translateX(-50%) rotate(45deg);
}

.arch-connector-join .stem::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: -1px;
  width: 5px;
  height: 5px;
  border-right: 1.5px solid var(--accent-line);
  border-bottom: 1.5px solid var(--accent-line);
  transform: translateX(-50%) rotate(45deg);
}

.capability-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.5rem;
}

.capability-list li {
  padding: 0.25rem 0;
  border-top: 1px solid var(--border);
  padding-top: 1rem;
}

.capability-list h3 {
  margin-bottom: 0.35rem;
  font-size: 1.05rem;
  font-weight: 700;
}

.capability-list p {
  color: var(--text-muted);
  font-size: 0.98rem;
}

.coming-soon {
  margin-top: 2.5rem;
  padding: 2.25rem 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background:
    linear-gradient(135deg, rgba(15, 118, 110, 0.08), transparent 55%),
    rgba(255, 255, 255, 0.65);
  text-align: center;
  animation: rise 0.8s ease 0.36s both;
}

.coming-kicker {
  margin-bottom: 0.5rem;
  font-family: var(--mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent-deep);
}

.coming-soon h2 {
  font-size: clamp(1.45rem, 3vw, 1.9rem);
  margin-bottom: 0.45rem;
}

.coming-soon p:last-child {
  color: var(--text);
}

.footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 2.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.92rem;
}

.footer a {
  color: var(--ink);
  font-weight: 600;
  text-decoration: none;
}

.footer a:hover {
  color: var(--accent-deep);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

@keyframes flowPulse {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 1;
  }
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: 0;
    gap: 1.75rem;
    padding-bottom: 2.5rem;
  }

  .brand {
    font-size: clamp(2.15rem, 10vw, 3rem);
  }

  .hero h1 {
    max-width: none;
  }

  .capability-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .page {
    width: min(var(--max), calc(100% - 1.25rem));
    padding-top: 1rem;
  }

  .topbar {
    margin-bottom: 1.75rem;
  }

  .topbar-actions .btn-ghost {
    display: none;
  }

  .cta-row {
    flex-direction: column;
    align-items: stretch;
  }

  .split {
    grid-template-columns: 1fr;
  }

  .arch-branch {
    grid-template-columns: 1fr;
  }

  .arch-connector-fork .bar,
  .arch-connector-join .bar {
    display: none;
  }

  .arch-connector-fork .left-drop,
  .arch-connector-fork .right-drop,
  .arch-connector-join .left-rise,
  .arch-connector-join .right-rise {
    display: none;
  }

  .arch-connector-fork,
  .arch-connector-join {
    display: flex;
    justify-content: center;
    height: 1.25rem;
  }

  .arch-connector-fork .stem,
  .arch-connector-join .stem {
    position: relative;
    left: auto;
    top: auto;
    bottom: auto;
    transform: none;
    height: 100%;
  }

  .arch-connector-fork .stem::after,
  .arch-connector-join .stem::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: -1px;
    width: 6px;
    height: 6px;
    border-right: 1.5px solid var(--accent-line);
    border-bottom: 1.5px solid var(--accent-line);
    transform: translateX(-50%) rotate(45deg);
  }

  .architecture {
    padding: 1.1rem 0.9rem 1.25rem;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
