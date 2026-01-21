# True Oriental Webshop

A modern e-commerce webshop built with Next.js, featuring internationalization support and smooth animations.

## Tech Stack

- **[Next.js](https://nextjs.org/)** - React framework for production
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library for React
- **[next-intl](https://next-intl.dev/)** - Internationalization for Next.js

## Features

- 🌐 **Internationalization** - Support for English and Chinese languages
- ✨ **Smooth Animations** - Beautiful page transitions and interactive elements
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS
- 🌙 **Dark Mode Support** - Automatic dark mode detection
- ⚡ **Fast Performance** - Static site generation with Next.js

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/
│   ├── [locale]/        # Locale-based routing
│   │   ├── layout.tsx   # Layout with i18n provider
│   │   └── page.tsx     # Home page with animations
│   ├── globals.css      # Global styles
│   └── layout.tsx       # Root layout
├── components/
│   └── LanguageSwitcher.tsx  # Language toggle component
├── i18n/
│   ├── navigation.ts    # Internationalized navigation
│   ├── request.ts       # i18n configuration
│   └── routing.ts       # Locale routing config
└── proxy.ts             # Locale detection proxy
messages/
├── en.json              # English translations
└── zh.json              # Chinese translations
```

## Internationalization

The app supports multiple languages through next-intl. To add a new language:

1. Create a new translation file in `messages/` (e.g., `ja.json`)
2. Add the locale to `src/i18n/routing.ts`
3. Update the `LanguageSwitcher` component

## License

This project is private.
