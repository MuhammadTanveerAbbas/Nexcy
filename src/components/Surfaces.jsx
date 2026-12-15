import { surfaces } from "../constants";

const Row = ({ hidden = false }) => (
  <div
    aria-hidden={hidden || undefined}
    className="flex shrink-0 items-center gap-7 pr-7 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
  >
    {surfaces.map((surface) => (
      <span key={surface} className="flex items-center gap-7 whitespace-nowrap">
        <span className="transition-colors hover:text-ink">{surface}</span>
        <span aria-hidden="true" className="text-accent-ink">
          /
        </span>
      </span>
    ))}
  </div>
);

const Surfaces = () => (
  <section
    aria-label="Surfaces the fleet monitors"
    className="border-b border-line bg-panel/50"
  >
    <div className="flex items-stretch">
      <div className="hidden shrink-0 items-center gap-2.5 border-r border-line px-5 py-4 font-mono text-[9px] uppercase tracking-[0.18em] text-faint sm:flex lg:px-10">
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
        surface_index
      </div>
      <div className="marquee relative flex flex-1 overflow-hidden py-4">
        <div className="marquee-track flex min-w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
      <div className="hidden shrink-0 items-center border-l border-line px-5 font-mono text-[9px] uppercase tracking-[0.18em] text-faint md:flex lg:px-10">
        180+ indexed
      </div>
    </div>
  </section>
);

export default Surfaces;
