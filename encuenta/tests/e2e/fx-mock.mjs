/** Servidor local con tipos de cambio DEMO para pruebas. Nunca se usa en producción. */
import { createServer } from "node:http";
const days = [];
const d = new Date(Date.UTC(2026, 9, 20));
let v = 17_2000;
for (let i = 0; i < 45; i++, d.setUTCDate(d.getUTCDate() + 1)) {
  if (d.getUTCDay() === 0 || d.getUTCDay() === 6) continue;
  v += [37, -52, 18, -9, 61, -33, 12, -71, 44, 5][i % 10]; // DEMO
  days.push([d.toISOString().slice(0, 10), (v / 10000).toFixed(4)]);
}
let tick = 0;
createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.url.startsWith("/price")) {
    tick += 1;
    return res.end(`{"price":"${(17.2051 + (tick % 2 ? 0.0012 : -0.0007)).toFixed(5)}"}`); // DEMO
  }
  if (req.url.includes("latest")) {
    const [date, r] = days[days.length - 1];
    return res.end(`{"amount":1.0,"base":"USD","date":"${date}","rates":{"MXN":${r}}}`);
  }
  res.end(`{"amount":1.0,"base":"USD","rates":{${days.map(([dt, r]) => `"${dt}":{"MXN":${r}}`).join(",")}}}`);
}).listen(4010, () => console.log("DEMO fx en :4010"));
