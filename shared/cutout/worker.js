// Finds the main thing in a picture. Runs on this computer only; nothing is uploaded.
// Engine: ONNX Runtime Web (MIT). Model: IS-Net general use (Apache 2.0), made smaller (8-bit).
importScripts('ort.wasm.min.js');
const base = self.location.href.replace(/[^/]*$/, '');
ort.env.wasm.wasmPaths = base;
ort.env.wasm.numThreads = 1;
let session = null;
async function ready() {
  if (!session) session = await ort.InferenceSession.create(base + 'model.onnx', { executionProviders: ['wasm'] });
  return session;
}
self.onmessage = async e => {
  try {
    if (e.data.warm) { await ready(); self.postMessage({ warm: true }); return; }
    const s = await ready(), S = 1024, px = e.data.pixels, x = new Float32Array(3 * S * S);
    for (let i = 0; i < S * S; i++) {
      x[i] = px[i * 4] / 255 - 0.5; x[i + S * S] = px[i * 4 + 1] / 255 - 0.5; x[i + 2 * S * S] = px[i * 4 + 2] / 255 - 0.5;
    }
    const out = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, S, S]) });
    const m = out[s.outputNames[0]].data; let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < m.length; i++) { if (m[i] < lo) lo = m[i]; if (m[i] > hi) hi = m[i]; }
    const mask = new Uint8ClampedArray(S * S);
    for (let i = 0; i < m.length; i++) mask[i] = (m[i] - lo) / (hi - lo + 1e-8) * 255;
    self.postMessage({ mask }, [mask.buffer]);
  } catch (err) { self.postMessage({ error: String(err && err.message || err) }); }
};
