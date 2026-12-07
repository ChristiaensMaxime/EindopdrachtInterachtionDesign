// ESLint flat config (ESLint 10: .eslintrc werkt niet meer).
import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  // Gegenereerde mappen niet linten.
  globalIgnores(['build', '.react-router', 'node_modules']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended, // basisregels van JavaScript
      tseslint.configs.recommended, // TypeScript-regels
      reactHooks.configs.flat.recommended, // Rules of Hooks + React Compiler-regels
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
