type OverviewMetricCardProps = {
  title: string;
};

export const OverviewMetricCard = ({ title }: OverviewMetricCardProps) => (
  <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
    <h2 className="text-xs font-medium text-slate-500">{title}</h2>
    <p className="mt-2 text-3xl font-semibold tracking-tight text-brand-navy">
      -
    </p>
    <p className="mt-2 text-[10px] leading-4 text-muted">
      Analytics data is not available yet
    </p>
  </section>
);
