import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Définissez ici les patterns de fichiers à inclure
    // include: ['**/*.{test,spec}.?(c|m)[jt]s?(x)'],
    include: ['__vitest__/**/*.{test,spec}.{js,ts,jsx,tsx}'],
    
    // Ou si vos tests sont dans src avec un suffixe .test.ts
    // include: ['src/**/*.{test,spec}.{js,ts}'],
    
    // Exclusions (optionnel)
    exclude: ['node_modules', 'dist', '.idea', '.git', '.cache']
  }
})