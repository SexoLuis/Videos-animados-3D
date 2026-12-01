const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const money = (n: number) => usd.format(n);
export const miles = (n: number) => `${n.toFixed(1)} mi`;
export const minutes = (n: number) => `${Math.round(n)} min`;
export function dateTime(ts: number) {
  return new Date(ts).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}
export function initials(name: string) {
  return name.replace(/\(.*?\)/g, '').split(/\s+/).filter((w) => /^\p{L}/u.test(w)).slice(0, 2).map((p) => p[0]!.toUpperCase()).join('') || '?';
}
