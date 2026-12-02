type AuthHeaderProps = {
  title: string;
};

export const AuthHeader = ({ title }: AuthHeaderProps) => (
  <header className="flex min-h-44.5 flex-col items-start justify-center gap-4 rounded-2xl bg-brand-navy px-8 py-8 text-left sm:px-10">
    <div className="flex items-center gap-3">
      <div
        aria-hidden="true"
        className="size-9.5 shrink-0 rounded-[10px] bg-brand-accent"
      />
      <span className="text-[17px] font-semibold text-white">
        File Transform
      </span>
    </div>
    <p className="mt-6.5 text-[22px] font-semibold text-white">{title}</p>
  </header>
);
