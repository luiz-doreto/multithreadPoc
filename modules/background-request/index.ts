// Reexport the native module. On web, it will be resolved to BackgroundRequestModule.web.ts
// and on native platforms to BackgroundRequestModule.ts
export { default } from './src/BackgroundRequestModule';
export * from './src/BackgroundRequest.types';
