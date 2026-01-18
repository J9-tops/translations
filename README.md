# Translations Project

A modern landing page built with React, Vite, and [Intlayer](https://intlayer.org/) for seamless internationalization.

## 🚀 Features

- **Multi-language Support**: Switch between English and French instantly.
- **Type-safe Translations**: Content is defined in TypeScript files with full type safety.
- **Visual Editor**: Edit content directly on the page using the Intlayer Visual Editor.
- **Auto-translation**: AI-powered translation generation.

## 🛠️ Stack

- **Framework**: React + Vite
- **Language**: TypeScript
- **i18n**: Intlayer (`react-intlayer`, `vite-intlayer`)
- **Package Manager**: pnpm

## 🏁 Getting Started

1.  **Install dependencies**:

    ```bash
    pnpm install
    ```

2.  **Run the development server**:
    ```bash
    pnpm dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view the app.

## 🌍 Internationalization (Intlayer)

This project uses **Intlayer** to manage translations. Content is declared in `*.content.ts` files adjacent to the components or in a dedicated directory.

### Content Declaration

Example content file (`src/landing.content.ts`):

```typescript
import { t, type Dictionary } from "intlayer";

const landingContent = {
  key: "landing-page",
  content: {
    heroSection: {
      title: t({
        en: "Welcome to Our Website",
        fr: "Bienvenue sur notre site Web",
      }),
      // ...
    },
  },
} satisfies Dictionary;

export default landingContent;
```

### 🎨 Visual Editor

To edit translations visually:

1.  Start the application: `pnpm dev`
2.  Start the editor in a separate terminal:
    ```bash
    pnpm intlayer-editor
    ```
3.  Open [http://localhost:8000](http://localhost:8000) to edit content. Changes are saved automatically to your `.content.ts` files.

### 🤖 AI Auto-fill

To automatically generate missing translations using AI:

1.  Ensure you have an AI provider configured in `intlayer.config.ts`.
2.  Run the fill command:
    ```bash
    pnpm intlayer fill
    ```
    Or to regenerate/audit existing translations:
    ```bash
    pnpm intlayer fill --mode review
    ```

## 📂 Project Structure

- `intlayer.config.ts`: Main configuration for Intlayer (locales, editor settings).
- `src/landing.content.ts`: Content dictionary for the landing page.
- `src/components/LanguageSwitcher.tsx`: Component to toggle locales.
- `src/App.tsx`: Main application component consuming the translations.

## 📜 Scripts

- `pnpm dev`: Start Vite dev server.
- `pnpm build`: Build for production.
- `pnpm lint`: Run ESLint.
- `pnpm intlayer-editor`: Start the Intlayer visual editor.
