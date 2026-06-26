import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import eslintPluginAstro from "eslint-plugin-astro";
import eslintPluginJsxA11y from "eslint-plugin-jsx-a11y";
import eslintPluginReact from "eslint-plugin-react";
import eslintPluginReactHooks from "eslint-plugin-react-hooks";

export default [
  // Configuración para archivos Astro
  ...eslintPluginAstro.configs.recommended,

  // Configuración para archivos TypeScript/JavaScript/React
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
        project: "./tsconfig.json",
        tsconfigRootDir: process.cwd(),
      },
      globals: {
        browser: true,
        es2021: true,
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
      react: eslintPluginReact,
      "react-hooks": eslintPluginReactHooks,
      "jsx-a11y": eslintPluginJsxA11y,
    },
    rules: {
      // Reglas generales
      "comma-dangle": "off", // Desactivamos para usar la versión de TypeScript
      "@typescript-eslint/comma-dangle": ["error", "always-multiline"],
      "no-console": "warn",
      "no-unused-vars": "off", // Desactivamos para usar la versión de TypeScript
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      semi: ["error", "always"],

      // Reglas de React
      "react/react-in-jsx-scope": "off", // No necesario en React 17+
      "react/prop-types": "off", // Usamos TypeScript
      "react/jsx-uses-react": "error",
      "react/jsx-uses-vars": "error",

      // Reglas de React Hooks
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // Reglas de accesibilidad
      "jsx-a11y/alt-text": "warn",
      "jsx-a11y/anchor-has-content": "warn",
      "jsx-a11y/anchor-is-valid": "warn",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },

  // Configuración específica para archivos Astro
  {
    files: ["**/*.astro"],
    rules: {
      "astro/no-confusing-astro-in-markdown": "off",
    },
  },

  // Archivos a ignorar
  {
    ignores: ["**/node_modules/**", "**/dist/**", "**/*.min.js", "**/public/**"],
  },
];
