// QR Code Model 2, version 1, level L, byte mode, fixed mask 0.
// Capacity: 17 UTF-8 bytes. Shared encoding math only; each system renders its own UI.
export function encodeQrV1(text: string): boolean[][] {
  const input = new TextEncoder().encode(text);
  if (input.length > 17) throw new Error('Version 1-L byte mode supports at most 17 UTF-8 bytes.');
  const bits: number[] = [];
  const push = (value: number, count: number) => { for (let i = count - 1; i >= 0; i--) bits.push((value >>> i) & 1); };
  push(4, 4); push(input.length, 8); input.forEach(byte => push(byte, 8));
  for (let i = 0, count = Math.min(4, 152 - bits.length); i < count; i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
  while (data.length < 19) data.push(data.length % 2 === (Math.ceil(bits.length / 8) % 2) ? 0xec : 0x11);
  const multiply = (a: number, b: number) => { let value = 0; for (let i = 7; i >= 0; i--) { value = (value << 1) ^ ((value >>> 7) * 0x11d); value ^= ((b >>> i) & 1) * a; } return value; };
  const divisor = new Array<number>(7).fill(0); divisor[6] = 1;
  let root = 1;
  for (let i = 0; i < 7; i++) { for (let j = 0; j < 7; j++) { divisor[j] = multiply(divisor[j], root); if (j + 1 < 7) divisor[j] ^= divisor[j + 1]; } root = multiply(root, 2); }
  const ecc = new Array<number>(7).fill(0);
  for (const byte of data) { const factor = byte ^ ecc.shift()!; ecc.push(0); for (let i = 0; i < 7; i++) ecc[i] ^= multiply(divisor[i], factor); }
  const modules = Array.from({ length: 21 }, () => new Array<boolean>(21).fill(false));
  const reserved = Array.from({ length: 21 }, () => new Array<boolean>(21).fill(false));
  const set = (x: number, y: number, dark: boolean) => { if (x >= 0 && x < 21 && y >= 0 && y < 21) { modules[y][x] = dark; reserved[y][x] = true; } };
  for (const [cx, cy] of [[3, 3], [17, 3], [3, 17]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const distance = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, distance !== 2 && distance !== 4); }
  for (let i = 8; i < 13; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }
  const format = 0x77c4; // L correction, mask 0; includes BCH and XOR mask.
  const bit = (n: number) => ((format >>> n) & 1) !== 0;
  for (let i = 0; i <= 5; i++) set(8, i, bit(i));
  set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) set(20 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) set(8, 21 - 15 + i, bit(i));
  set(8, 13, true);
  const stream = [...data, ...ecc].flatMap(byte => Array.from({ length: 8 }, (_, i) => (byte >>> (7 - i)) & 1));
  let index = 0;
  for (let right = 20; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vertical = 0; vertical < 21; vertical++) for (let j = 0; j < 2; j++) { const x = right - j, y = ((right + 1) & 2) === 0 ? 20 - vertical : vertical; if (!reserved[y][x]) { modules[y][x] = ((stream[index++] ?? 0) !== 0) !== ((x + y) % 2 === 0); } }
  }
  return modules;
}
