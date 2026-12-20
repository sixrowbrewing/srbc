const panel = "space-y-3 rounded-2xl border bg-[#f6f7f1] p-4 text-[#193e31] sm:p-6";

export function RunoffGraph() {
  return (
    <figure className={panel}>
      <h3 className="font-semibold">Wort velocity during a 550 L collection</h3>
      <svg viewBox="0 0 360 206" role="img" aria-label="A steady ramp from 3.01 to 12.03 millimetres per minute over 64.7 minutes, averaging 7.52." fontSize="12" fill="currentColor">
        <text x="6" y="13">Velocity (mm/min)</text>
        {[0,3,6,9,12].map(v => (
          <g key={v} transform={`translate(32 ${158-v*10})`}>
            <path d="M0 0H300" stroke="#cbd6cc"/>
            <text x="-9" y="4" textAnchor="end">{v}</text>
          </g>
        ))}
        <path d="M32 158V127.9L332 37.7V158Z" fill="#b8dacf" opacity=".6"/>
        <path d="M32 127.9L332 37.7" stroke="#17634d" strokeWidth="3"/>
        <path d="M32 82.8H332" stroke="#974513" strokeDasharray="4 3"/>
        <text x="36" y="76" fill="#974513">Mean 7.52</text>
        <circle cx="32" cy="127.9" r="4"/><circle cx="332" cy="37.7" r="4"/>
        <text x="39" y="115">3.01</text><text x="332" y="27" textAnchor="end">12.03</text>
        {[0,15,30,45,64.7].map(t => <text key={t} x={32+300*t/64.7} y="174" textAnchor="middle">{t}</text>)}
        <text x="182" y="199" textAnchor="middle">Collection time (min)</text>
      </svg>
      <figcaption className="text-sm">Worked example for the 1.2 m tun. The shaded area represents the depth of wort collected across the floor. Time starts when wort goes to the kettle and excludes pauses and recirculation.</figcaption>
    </figure>
  );
}

function GrainSection({ compact }: { compact: boolean }) {
  return (
    <div className="text-center text-sm">
      <strong>{compact ? "Compacted bed" : "Loose bed"}</strong>
      <svg viewBox="0 0 160 146" aria-hidden="true">
        <path d="M6 12H154V117H6Z" fill="#f8e5b9"/>
        {Array.from({length: 6}, (_,row) => (
          <g key={row} transform={`translate(0 ${108-row*(compact?9:15)})`}>
            {Array.from({length: 7},(_,i) =>
              <ellipse key={i} rx="9" ry="4.4" fill={row%2?"#a76a30":"#bf8543"} transform={`translate(${17+i*20+row%2*5} 0) rotate(${compact?0:(i%2?16:-16)})`}/>
            )}
          </g>
        ))}
        <path d="M6 6V118H154V6" fill="none" stroke="currentColor" strokeWidth="3"/>
        <path d="M6 118H154" stroke="#f6f7f1" strokeWidth="4" strokeDasharray="4 10"/>
        {(compact?[80]:[40,80,120]).map(x=><path key={x} d={`M${x} 123v16m-5 -5 5 5 5 -5`} stroke="#17634d" strokeWidth="3" fill="none"/>)}
      </svg>
      {compact ? "Smaller gaps" : "More space for flow"}
    </div>
  );
}

export function Vorlauf() {
  return (
    <>
      <h2>Can a long vorlauf slow runoff?</h2>
      <p>During vorlauf, the brewer returns cloudy first wort to the bed. Pulling viscous wort through the grain too quickly can pack the particles together before collection starts. If clarity stops improving while the pressure difference climbs, check the return rate before extending the recirculation time.</p>
      <figure className={panel}>
        <div className="grid grid-cols-2 gap-3"><GrainSection compact={false}/><GrainSection compact/></div>
        <figcaption className="text-sm">Same grist, different packing. At the same pressure difference, a tighter bed lets less wort through. The arrows show relative flow.</figcaption>
      </figure>
      <h3 className="text-xl font-semibold">How Carakale proposed using the same 45 minutes</h3>
      <figure className={panel}>
        {[[5,10,30],[2,35,8]].map((times,i) => (
          <div key={i}>
            <p className="text-sm font-semibold">{i ? "Proposed trial" : "Original routine"}</p>
            <svg viewBox="0 0 450 26" aria-hidden="true" className="my-2">
              {times.map((t,j)=><rect key={j} x={10*times.slice(0,j).reduce((a,b)=>a+b,0)} width={t*10} height="26" fill={["#955326","#e5c47c","#206253"][j]}/>)}
            </svg>
            <p className="text-sm">Stir {times[0]} min · Rest {times[1]} min · Vorlauf {times[2]} min</p>
          </div>
        ))}
        <figcaption className="text-sm">After mash-in, the proposal moved 25 minutes into the rest. The paper describes a trial plan and gives no before-and-after performance results.</figcaption>
      </figure>
      <p>Mix enough to wet the grist evenly and break up dry clumps. Check conversion before shortening a mash step. During vorlauf, start gently and watch clarity and pressure together. Carakale aimed to return the wort below the false bottom without repeatedly drawing the full mash volume through the bed.</p>
    </>
  );
}

export function PressureGuide() {
  return (
    <>
      <figure className={panel}>
        <h3 className="font-semibold">Reading two open sight glasses</h3>
        <svg viewBox="0 0 350 218" role="img" aria-label="Glass A connects above the bed. Glass B connects below the screen. The vertical distance between liquid surfaces is the head loss." fontSize="13" fill="currentColor">
          <path d="M8 44H143V188H8Z" fill="#f6d190"/>
          <path d="M8 91H143V155H8Z" fill="#ac6934"/>
          <path d="M8 21V188H143V21M8 157H143" stroke="currentColor" strokeWidth="3" fill="none"/>
          <path d="M9 157H142" stroke="#f6d190" strokeWidth="4" strokeDasharray="4 10"/>
          <g textAnchor="middle">
            <text x="76" y="70">Wort</text><text x="76" y="126" fill="white">Grain bed</text>
            <text x="76" y="178">Underfloor</text>
            <text x="196" y="15">A</text><text x="311" y="15">B</text>
            <text x="254" y="80">5 cm</text>
          </g>
          <g stroke="currentColor" fill="none" strokeWidth="15">
            <path d="M143 67H196V22M143 177H311V22"/>
          </g>
          <path d="M143 67H196V22M143 177H311V22" stroke="white" strokeWidth="11" fill="none"/>
          <path d="M143 67H196V44M143 177H311V108" fill="none" stroke="#df9926" strokeWidth="11"/>
          <path d="M196 44H294M214 108H311" stroke="currentColor" strokeDasharray="4 3"/>
          <path d="M254 44V62M249 50L254 44L259 50M254 89V108M249 102L254 108L259 102" stroke="currentColor" fill="none"/>
          <text x="175" y="211" fontSize="12" textAnchor="middle">Compare both levels from the same reference height</text>
        </svg>
        <figcaption className="text-sm">With equal-density wort and both glasses open to atmosphere, the levels should match at rest. During runoff, measure both liquid levels from the same reference height.</figcaption>
        <div className="border-t border-[#cbd6cc] pt-3 text-sm leading-6">
          <h4 className="font-semibold">Example using the false bottom as the reference height</h4>
          <p>Sight glass A reads 35 cm above the false bottom. Sight glass B reads 30 cm above it.</p>
          <p className="mt-1 font-semibold">35 cm − 30 cm = 5 cm of wort head</p>
          <p>This difference represents the pressure drop across the grain bed and screen.</p>
        </div>
      </figure>
      <h3 className="text-xl font-semibold">How one brewery used pressure readings</h3>
      <p>Blackstone’s examples in the Carakale paper (p. 8) use inches of wort. The table below converts them to centimetres of wort. Your equipment supplier’s limits and operating procedure take precedence.</p>
      <dl className="divide-y rounded-2xl border px-4 text-sm leading-6">
        {[
          ["2.5–7.4 cm","Blackstone described this range as normal."],
          ["7.6 cm","The brewer began lowering the rakes."],
          ["25.4 cm","The brewer stopped runoff and considered a deeper rake cut or introducing liquor beneath the bed."]
        ].map(([level,response]) => <div key={level} className="grid grid-cols-[6rem_1fr] gap-3 py-3"><dt className="font-semibold">{level}</dt><dd>{response}</dd></div>)}
      </dl>
      <p>For a pressure conversion, use the density of the liquid in the column. The following chart uses water. Denser wort produces a larger pressure difference for the same height.</p>
    </>
  );
}

export function Troubleshooting() {
  return (
    <>
      <h2>When runoff slows or stops</h2>
      <table className="w-full text-left text-sm leading-6 [&_th]:p-3 [&_td]:p-3 [&_tr]:border-b [&_tr]:align-top">
        <thead className="bg-[#eef3ed]"><tr><th scope="col">What you see</th><th scope="col">What to check first</th></tr></thead>
        <tbody>
          {[
            ["Flow falls as pressure loss rises","The bed may be compacting. Ease the draw and check whether the pressure stabilises before increasing flow."],
            ["Slow flow with little pressure loss","Verify both readings, then check the outlet valve, downstream line and flow meter for restrictions or errors."],
            ["Runoff stops","Stop the draw. Follow the manufacturer’s stuck-bed procedure before using rakes or introducing liquor below the screen."],
            ["Cloudy wort after raking","Check rake depth and return flow. Look for exposed screen or uneven grain coverage, especially on light brews."],
            ["The same recipe runs slower each week","Compare sieve results and husk condition with a good batch. Check screen cleanliness and instrument zero between brews."]
          ].map(([symptom,check])=><tr key={symptom}><th scope="row" className="w-1/3 font-semibold">{symptom}</th><td>{check}</td></tr>)}
        </tbody>
      </table>
    </>
  );
}


