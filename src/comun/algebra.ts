/** Valores y vectores propios de una matriz simétrica, de mayor a menor, por rotaciones de Jacobi. */
export function propios(S: number[][]): { l: number[]; v: number[][] } {
  const n = S.length, A = S.map((r) => [...r]), V: number[][] = S.map((r, i) => r.map((_, j) => (i === j ? 1 : 0)));
  for (let vuelta = 0; vuelta < 60; vuelta++) {
    let fuera = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) fuera += A[i][j] ** 2;
    if (fuera < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-14) continue;
      const t0 = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = (t0 < 0 ? -1 : 1) / (Math.abs(t0) + Math.sqrt(t0 * t0 + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a - s * b; A[k][q] = s * a + c * b; }
      for (let k = 0; k < n; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a - s * b; A[q][k] = s * a + c * b; }
      for (let k = 0; k < n; k++) { const a = V[k][p], b = V[k][q]; V[k][p] = c * a - s * b; V[k][q] = s * a + c * b; }
    }
  }
  const o = A.map((r, i) => [r[i], i] as const).sort((a, b) => b[0] - a[0]);
  // El signo es libre: se elige el que hace positiva la suma de cada vector.
  return { l: o.map((x) => x[0]), v: o.map(([, j]) => { const w = V.map((r) => r[j]), g = w.reduce((a, b) => a + b, 0) < -1e-12 ? -1 : 1; return w.map((x) => x * g); }) };
}
