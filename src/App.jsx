import {
  Navbar,
  Hero,
  Surfaces,
  Problem,
  Platform,
  Coverage,
  Metrics,
  Solutions,
  Narrative,
  Outcomes,
  Deploy,
  Console,
  Casefile,
  Compare,
  Industries,
  Engagements,
  Resources,
  Labs,
  Faq,
  Demo,
  Footer,
} from "./components";

const App = () => {
  return (
    <div id="top" className="min-h-screen bg-canvas font-display text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.14em] focus:text-canvas"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Surfaces />
        <Problem />
        <Platform />
        <Coverage />
        <Metrics />
        <Solutions />
        <Narrative />
        <Outcomes />
        <Deploy />
        <Console />
        <Casefile />
        <Compare />
        <Industries />
        <Engagements />
        <Resources />
        <Labs />
        <Faq />
        <Demo />
      </main>

      <Footer />
    </div>
  );
};

export default App;
