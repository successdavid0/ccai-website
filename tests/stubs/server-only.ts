// Test stub for the `server-only` package. In the app, `server-only` makes an
// accidental client-bundle import a build error; under vitest (plain Node, no
// bundler "react-server" condition) its real entry throws on import, so we alias
// it to this empty module. See vitest.config.ts.
export {};
