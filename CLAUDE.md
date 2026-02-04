# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Expo React Native fitness tracker app using file-based routing (expo-router). Supports iOS, Android, and web platforms with React Native new architecture enabled.

## Development Commands

```bash
pnpm install             # Install dependencies
pnpm expo start          # Start dev server (press i/a/w for iOS/Android/web)
pnpm ios                 # Start iOS directly
pnpm android             # Start Android directly
pnpm web                 # Start web directly
pnpm lint                # Run ESLint
pnpm reset-project       # Move app/ to app-example/ and create fresh app/
```

## Architecture

### File-Based Routing (expo-router)

Routes are defined by file structure in `app/`:
- `app/_layout.tsx` - Root layout with ThemeProvider and Stack navigator
- `app/(tabs)/_layout.tsx` - Tab navigator configuration
- `app/(tabs)/index.tsx` - Home tab screen
- `app/(tabs)/explore.tsx` - Explore tab screen
- `app/modal.tsx` - Modal screen (presentation: 'modal')

Group folders like `(tabs)` create nested navigators without affecting URL paths.

### Theming System

Theme-aware components using the `useThemeColor` hook pattern:
- `constants/theme.ts` - Color and font definitions for light/dark modes
- `hooks/use-color-scheme.ts` - Re-exports React Native's useColorScheme (with web override)
- `hooks/use-theme-color.ts` - Returns theme-appropriate colors with prop overrides
- `components/themed-text.tsx` and `themed-view.tsx` - Base themed components

### Path Aliases

TypeScript path alias `@/*` maps to project root (configured in tsconfig.json).

```typescript
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
```

### Key Experimental Features

Enabled in app.json:
- `typedRoutes` - Type-safe routing
- `reactCompiler` - React Compiler optimization
- `newArchEnabled` - React Native new architecture
