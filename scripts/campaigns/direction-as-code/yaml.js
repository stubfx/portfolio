// A small YAML reader, enough for a direction file: maps, lists (of scalars or of maps), quoted and plain scalars,
// plain scalars that run on over indented lines, folded blocks (>-), and comments. It also keeps, for every line of
// the source, the key path it belongs to, so the film can tell which line of the file is passing the tracker bar.
// No dependency: the piano reads the file itself.
function readYaml(src) {
  const raw = src.replace(/\r/g, '').split('\n');
  const strip = (s) => {
    let q = null;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (q) { if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") q = ch;
      else if (ch === '#' && (i === 0 || /\s/.test(s[i - 1]))) return s.slice(0, i).replace(/\s+$/, '');
    }
    return s.replace(/\s+$/, '');
  };
  const lines = raw.map((text, i) => ({ i, text, body: strip(text), ind: text.search(/\S|$/) }));
  const owner = new Array(raw.length).fill(null); // line index -> key path ('palette.red', 'checks.1' …)
  const scalar = (s) => {
    s = s.trim();
    if (/^".*"$/.test(s) || /^'.*'$/.test(s)) return s.slice(1, -1);
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    if (/^\[.*\]$/.test(s)) return s.slice(1, -1).split(',').map((x) => scalar(x)).filter((x) => x !== '');
    return s;
  };
  let k = 0;
  const next = () => { while (k < lines.length && !lines[k].body.trim()) k++; return lines[k]; };

  // a value that may continue on more-indented lines (plain run-on, or a folded block)
  function runOn(first, ind, path, start) {
    if (first === '>-' || first === '>' || first === '|') {
      const parts = [];
      while (next() && lines[k].ind > ind) { owner[lines[k].i] = path; parts.push(lines[k].body.trim()); k++; }
      return first === '|' ? parts.join('\n') : parts.join(' ');
    }
    const parts = [first];
    while (next() && lines[k].ind > ind && !/^-\s|^[\w-]+:(\s|$)/.test(lines[k].body.trim())) {
      owner[lines[k].i] = path; parts.push(lines[k].body.trim()); k++;
    }
    owner[start] = path;
    return scalar(parts.join(' '));
  }

  function block(ind, path) {
    const first = next();
    if (!first || first.ind < ind) return null;
    if (first.body.trim().startsWith('- ')) {
      const out = [];
      while (next() && lines[k].ind === first.ind && lines[k].body.trim().startsWith('- ')) {
        const L = lines[k], item = L.body.trim().slice(2), p = `${path}.${out.length}`;
        owner[L.i] = p; k++;
        const m = /^([\w-]+):\s*(.*)$/.exec(item);
        if (m) { // a map inside a list: the first key sits on the dash line
          const obj = {};
          obj[m[1]] = m[2] ? runOn(m[2], L.ind + 2, `${p}.${m[1]}`, L.i) : block(L.ind + 3, `${p}.${m[1]}`);
          const rest = block(L.ind + 2, p);
          out.push(Object.assign(obj, rest || {}));
        } else out.push(runOn(item, L.ind, p, L.i));
      }
      return out;
    }
    const out = {};
    while (next() && lines[k].ind === first.ind) {
      const L = lines[k], m = /^([\w-]+):\s*(.*)$/.exec(L.body.trim());
      if (!m) throw new Error(`yaml: line ${L.i + 1}: ${L.text}`);
      const p = path ? `${path}.${m[1]}` : m[1];
      owner[L.i] = p; k++;
      out[m[1]] = m[2] ? runOn(m[2], L.ind, p, L.i) : block(L.ind + 1, p);
    }
    return out;
  }
  const data = block(0, '') || {};
  return { data, lines: raw, owner };
}
if (typeof module !== 'undefined') module.exports = { readYaml };
