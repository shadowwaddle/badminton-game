// Reads what tools/people/core.py writes: {…meta, arrays: {name: typed array}}. The same file is fetched once.
const kinds = { Int16: Int16Array, Uint16: Uint16Array, Int8: Int8Array, Uint8: Uint8Array, Uint32: Uint32Array, Float32: Float32Array },
  kept = new Map(); // prettier-ignore
export function unpack(bin) {
  const n = new DataView(bin).getUint32(0, true),
    head = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, n)));
  for (const [k, [kind, at, size]] of Object.entries(head.arrays))
    head.arrays[k] = new kinds[kind](bin, 4 + n + at, size);
  return head;
}
export function part(name) {
  if (!kept.has(name)) {
    const got = fetch(`${import.meta.env.BASE_URL}people/${name}.bin`).then(async r => {
      if (!r.ok) throw new Error(`${name}: ${r.status}`);
      return unpack(await r.arrayBuffer());
    });
    got.catch(() => kept.delete(name)); // try again next time
    kept.set(name, got);
  }
  return kept.get(name);
}
