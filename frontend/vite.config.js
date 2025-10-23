// Minimal CommonJS Vite config
// Avoid importing ESM-only plugins here to prevent require() errors in some Node setups.
module.exports = {
  server: { port: 3000 }
}
