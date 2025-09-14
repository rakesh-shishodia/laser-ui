

"use client";
import { useEffect, useMemo, useState } from "react";
import { getLS, setLS } from "@/lib/storage";
import { materials, mockPrice, type PartLine } from "@/lib/mock";
import { useRouter } from "next/navigation";

type UIFile = { filename: string; sizeKB: number };

export default function QuotePage() {
  const router = useRouter();
  const [rows, setRows] = useState<PartLine[]>([]);
  const [calc, setCalc] = useState<{ total: number; breakdown: { material: number; machine: number; handling: number } } | null>(null);

  useEffect(() => {
    const files = getLS<UIFile[]>("ui.uploadFiles", []);
    const initial: PartLine[] = files.map((f) => ({ filename: f.filename, sizeKB: f.sizeKB, material: "MS", thickness: 3, qty: 1 }));
    setRows(initial);
  }, []);

  const matOptions = useMemo(() => materials, []);
  const thicknesses = (code: string) => matOptions.find((m) => m.code === code)?.thicknesses ?? [];

  return (
    <main className="min-h-screen bg-neutral-50">
      <nav className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center gap-4">
          <a href="/" className="text-sm">← Upload</a>
          <b>Quote</b>
          <span className="flex-1" />
          <a href="/operator" className="text-sm text-gray-700 hover:underline">Operator</a>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-6 py-8 grid md:grid-cols-[2fr,1fr] gap-6">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="text-lg font-semibold mb-4">Parts</h2>
          {rows.length === 0 && <p className="text-sm text-gray-600">No files yet. Go back and upload.</p>}
          {rows.length > 0 && (
            <table className="w-full text-sm">
              <thead className="text-gray-500">
                <tr>
                  <th className="text-left">File</th>
                  <th>Material</th>
                  <th>Thickness</th>
                  <th>Qty</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={`${r.filename}-${i}`} className="border-t">
                    <td className="py-2 pr-2">{r.filename}</td>
                    <td className="py-2 text-center">
                      <select
                        value={r.material}
                        onChange={(e) => {
                          const v = e.target.value as PartLine["material"];
                          setRows((prev) => {
                            const cp = [...prev];
                            cp[i] = { ...cp[i], material: v, thickness: thicknesses(v)[0] ?? cp[i].thickness };
                            return cp;
                          });
                        }}
                        className="rounded border px-2 py-1"
                      >
                        {matOptions.map((m) => (
                          <option key={m.code} value={m.code}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 text-center">
                      <select
                        value={r.thickness}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setRows((prev) => {
                            const cp = [...prev];
                            cp[i] = { ...cp[i], thickness: v };
                            return cp;
                          });
                        }}
                        className="rounded border px-2 py-1"
                      >
                        {thicknesses(r.material).map((t) => (
                          <option key={t} value={t}>
                            {t} mm
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 text-center">
                      <input
                        type="number"
                        min={1}
                        value={r.qty}
                        onChange={(e) => {
                          const v = Math.max(1, Number(e.target.value || 1));
                          setRows((prev) => {
                            const cp = [...prev];
                            cp[i] = { ...cp[i], qty: v };
                            return cp;
                          });
                        }}
                        className="w-20 rounded border px-2 py-1 text-center"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => {
                const res = mockPrice(rows);
                setCalc(res);
                setLS("ui.quoteSummary", { parts: rows, pricing: res });
              }}
              className="rounded-lg bg-black px-4 py-2 text-white hover:bg-neutral-800"
            >
              Get Price
            </button>
            <button
              disabled={!calc}
              onClick={() => router.push("/checkout")}
              className="rounded-lg border px-4 py-2 disabled:opacity-50"
            >
              Checkout →
            </button>
          </div>
        </div>

        <aside className="rounded-2xl border bg-white p-6">
          <h3 className="font-semibold mb-3">Order Summary</h3>
          {!calc && <p className="text-sm text-gray-600">Click “Get Price” to see a breakdown.</p>}
          {calc && (
            <div className="text-sm space-y-2">
              <div className="flex justify-between"><span>Material</span><b>₹{calc.breakdown.material}</b></div>
              <div className="flex justify-between"><span>Machine</span><b>₹{calc.breakdown.machine}</b></div>
              <div className="flex justify-between"><span>Handling</span><b>₹{calc.breakdown.handling}</b></div>
              <hr />
              <div className="flex justify-between text-base"><span>Total</span><b>₹{calc.total}</b></div>
            </div>
          )}
        </aside>
      </section>
    </main>
  );
}