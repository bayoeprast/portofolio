import { useState } from 'react';

const gates = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];
const truthRows = [
  [false, false],
  [false, true],
  [true, false],
  [true, true],
];

function getOutput(gate, a, b) {
  switch (gate) {
    case 'AND':
      return a && b;
    case 'OR':
      return a || b;
    case 'NAND':
      return !(a && b);
    case 'NOR':
      return !(a || b);
    case 'XOR':
      return a !== b;
    case 'XNOR':
      return a === b;
    default:
      return false;
  }
}

function LogicGate() {
  const [inputA, setInputA] = useState(true);
  const [inputB, setInputB] = useState(false);
  const [gate, setGate] = useState('XOR');
  const output = getOutput(gate, inputA, inputB);

  return (
    <section aria-labelledby="logic-gate-title" className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7">
      <h2 id="logic-gate-title" className="text-xl font-semibold tracking-[-0.03em] text-[var(--ink)]">
        Gerbang logika
      </h2>
      <div className="mt-5 grid gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(260px,0.95fr)] lg:items-center">
        <div className="min-w-0">
          <div className="flex gap-3">
            {[
              ['A', inputA, setInputA],
              ['B', inputB, setInputB],
            ].map(([label, value, setValue]) => (
              <button
                key={label}
                type="button"
                role="switch"
                aria-label={`Saklar ${label}`}
                aria-checked={value}
                onClick={() => setValue((current) => !current)}
                className="flex min-h-14 flex-1 items-center justify-between gap-3 rounded-xl border border-[var(--line)] px-4 text-left text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <span>Saklar {label}</span>
                <span className="flex items-center gap-2 font-mono text-sm">
                  {value ? '1' : '0'}
                  <span className={`h-5 w-5 rounded-full border ${value ? 'border-[var(--ink)] bg-[var(--signal)]' : 'border-[var(--muted)] bg-transparent'}`} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5">
            <p className="mb-2 text-sm text-[var(--muted)]">Pilih gerbang</p>
            <div role="group" aria-label="Pilih gerbang logika" className="flex flex-wrap gap-2">
              {gates.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={gate === item}
                  onClick={() => setGate(item)}
                  className={`min-h-10 rounded-xl border px-3 font-mono text-sm transition-colors ${gate === item ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]' : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4 border-t border-[var(--line)] pt-5">
            <span className="text-sm font-medium text-[var(--muted)]">Keluaran Y</span>
            <span className="flex items-center gap-2 font-mono text-lg font-medium text-[var(--ink)]">
              <span className={`h-7 w-7 rounded-full border-2 ${output ? 'border-[var(--ink)] bg-[var(--signal)]' : 'border-[var(--muted)] bg-transparent'}`} aria-hidden="true" />
              {output ? '1' : '0'}
            </span>
          </div>
          <p className="sr-only" aria-live="polite">Y bernilai {output ? '1' : '0'}</p>
        </div>

        <div className="min-w-0 overflow-x-auto">
          <table className="w-full border-collapse text-left font-mono text-sm">
            <caption className="mb-2 text-left font-sans text-sm font-medium text-[var(--muted)]">
              Tabel kebenaran {gate}
            </caption>
            <thead>
              <tr className="border-b border-[var(--line)] text-[var(--muted)]">
                <th scope="col" className="px-3 py-2 font-medium">A</th>
                <th scope="col" className="px-3 py-2 font-medium">B</th>
                <th scope="col" className="px-3 py-2 font-medium">Y</th>
              </tr>
            </thead>
            <tbody>
              {truthRows.map(([a, b]) => {
                const active = a === inputA && b === inputB;
                return (
                  <tr key={`${Number(a)}-${Number(b)}`} className={active ? 'bg-[var(--signal)] text-[var(--ink)]' : 'border-b border-[var(--line)] text-[var(--muted)]'}>
                    <td className="px-3 py-2">{Number(a)}</td>
                    <td className="px-3 py-2">{Number(b)}</td>
                    <td className="px-3 py-2">{Number(getOutput(gate, a, b))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default LogicGate;
