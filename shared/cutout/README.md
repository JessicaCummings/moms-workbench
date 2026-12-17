# Cutout helper (used by Picture Changer)

Takes away the background by finding the main thing in a picture. Everything runs in the browser on mom's computer. Nothing is uploaded.

- `model.onnx`: IS-Net "general use" (Apache 2.0, from the DIS project via rembg), shrunk to 8-bit so it is about 45 MB. The browser downloads it once, the first time she uses it.
- `ort.wasm.min.js`, `ort-wasm-simd-threaded.*`: ONNX Runtime Web 1.22.0 (MIT, Microsoft).
- `worker.js`: runs the model in the background so the page does not freeze.

You never need to edit these files.
