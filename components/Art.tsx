export default function Art({ slug, title }: { slug: string; title: string }) {
  let h = 0; for (const c of slug) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const hi = new Set([`${1 + (h % 3)}-${1 + (h % 6)}`, `${1 + ((h >> 3) % 3)}-${1 + ((h >> 5) % 6)}`, `${1 + ((h >> 7) % 3)}-${1 + ((h >> 2) % 6)}`]);
  const cells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
    const on = hi.has(`${r}-${c}`);
    cells.push(<rect key={`${r}-${c}`} x={c * 80} y={r * 50} width="80" height="50" fill={on ? 'var(--hl)' : r === 0 ? 'var(--grid)' : 'var(--card)'} stroke={on ? 'var(--link)' : 'var(--grid)'} strokeWidth={on ? 3 : 1} />);
  }
  return <figure className="my-6"><svg viewBox="0 0 640 200" className="w-full h-auto" role="img" aria-label={`Spreadsheet grid illustration for the guide: ${title}`}>{cells}</svg><figcaption className="font-ui text-sm text-mute">Illustration: highlighted cells stand in for the data this guide works on.</figcaption></figure>;
}
