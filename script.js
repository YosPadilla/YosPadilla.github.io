'use strict';
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));
document.querySelector('#print').addEventListener('click', () => window.print());
// Synthetic teaching dataset; no company production information.
const data = [
  {week:48, model:'A', plan:1000, real:920},
  {week:48, model:'B', plan:800, real:840},
  {week:48, model:'C', plan:600, real:510},
  {week:49, model:'A', plan:1100, real:1080},
  {week:49, model:'B', plan:900, real:855},
  {week:49, model:'C', plan:700, real:735}
];
const format = new Intl.NumberFormat('es-MX');
function render() {
  const week = document.querySelector('#week').value;
  const model = document.querySelector('#model').value;
  const selected = data.filter(row => (week === 'all' || String(row.week) === week) && (model === 'all' || row.model === model));
  const plan = selected.reduce((sum, row) => sum + row.plan, 0);
  const real = selected.reduce((sum, row) => sum + row.real, 0);
  const percent = (p, r) => p ? `${(100 * r / p).toFixed(1)}%` : 'Sin plan';
  const signed = n => `${n > 0 ? '+' : ''}${format.format(n)}`;
  document.querySelector('#metrics').innerHTML = [
    ['Plan (unidades)', format.format(plan)], ['Real (unidades)', format.format(real)],
    ['Desviación (unidades)', signed(real - plan)], ['Cumplimiento', percent(plan, real)]
  ].map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join('');
  document.querySelector('#rows').innerHTML = selected.map(row => `<tr><td>${row.week}</td><td>Modelo ${row.model}</td><td>${format.format(row.plan)}</td><td>${format.format(row.real)}</td><td class="${row.real < row.plan ? 'negative' : 'positive'}">${signed(row.real - row.plan)}</td><td>${percent(row.plan, row.real)}</td></tr>`).join('');
}
document.querySelector('#week').addEventListener('change', render);
document.querySelector('#model').addEventListener('change', render);
render();
