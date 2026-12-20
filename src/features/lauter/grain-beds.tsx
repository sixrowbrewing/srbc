export function GrainBeds() {
  return (
    <figure className="rounded-2xl border bg-white px-2 py-5 text-center text-foreground sm:p-6">
      <h3 className="mb-5 text-left text-xl font-semibold">Effect of grain bed depth</h3>
      <div className="grid grid-cols-3 gap-2">
        {["Low loading", "Example target", "High loading"].map((label, i) => (
          <div key={label}>
            <svg viewBox="0 0 132 220" className="mx-auto w-full max-w-56" aria-hidden="true">
              <defs>
                <pattern id={`kernels-${i}`} width="26" height="18" patternUnits="userSpaceOnUse">
                  {[0,1,2,3].map(n => {
                    const x = 5 + n%2*13 + (n>1 ? 2 : 0);
                    const y = n>1 ? 13 : 4;
                    return <ellipse key={n} cx={x} cy={y} rx="4.6" ry="2.1" fill="#855f36" opacity=".6" transform={`rotate(${n%3 ? 24 : -24} ${x} ${y})`}/>;
                  })}
                </pattern>
              </defs>
              <rect x="10" y="12" width="112" height="166" fill="#fbf3e1"/>
              <g transform={`translate(10 ${139-i*48})`}>
                <rect width="112" height={39+i*48} fill={["#ecd49e","#d8b77a","#b99455"][i]}/>
                <rect width="112" height={39+i*48} fill={`url(#kernels-${i})`}/>
              </g>
              <path d="M40 21v13m-5 -5 5 5 5 -5M92 21v13m-5 -5 5 5 5 -5" stroke="#bd8420" strokeWidth="1.5" fill="none"/>
              <g stroke="#1b1e21" fill="none" strokeWidth="2.6">
                <path d="M10 3V191H122V3M66 191v21m-7 -7 7 7 7 -7"/>
                <path d="M10 178h112" strokeDasharray="6 3" strokeWidth="4"/>
              </g>
            </svg>
            <p className="text-xs font-semibold sm:text-base">{label}</p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{100+i*75} kg/m²<br/>{["Shallow bed","Intermediate bed","Higher resistance"][i]}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 text-left text-sm text-muted-foreground">Illustrative depths at the same diameter and similar packing. The best loading depends on your grist, screen and operating conditions.</figcaption>
    </figure>
  );
}
