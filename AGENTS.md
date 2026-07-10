# AGENTS.md - Coding Guidelines for Rentiva

## Build Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint

# Create index exports (auto-run on pre-commit)
npm run create-index
```

## Tech Stack

- **Framework**: Remix v2 with Vite
- **Language**: TypeScript (strict mode)
- **UI Components**: HeroUI (formerly NextUI)
- **Styling**: Tailwind CSS v3
- **State Management**: Zustand
- **GraphQL**: Apollo Client
- **Icons**: @iconify/react
- **Forms**: react-hook-form
- **Animation**: framer-motion

## Code Style Guidelines

### TypeScript

- Enable strict mode - all code must be type-safe
- Use explicit return types on exported functions
- Prefer `interface` over `type` for object shapes
- Use `type` for unions and mapped types
- Path aliases: `~/*` maps to `./app/*`, `@/*` maps to `./app/lib/*`
- Type-only imports: `import type { Foo } from "..."`

### Naming Conventions

- **Components**: PascalCase (e.g., `UserCard.tsx`)
- **Props interfaces**: `ComponentNameProps` (e.g., `UserCardProps`)
- **Files**: PascalCase for components, camelCase for utilities
- **Variables/functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **Store files**: PascalCase with `Store` suffix (e.g., `UserStore.ts`)

### Component Structure (Atomic Design)

```
app/lib/atomic/
  atoms/      - AtButton, AtInput (single element)
  molecules/  - MlSearchBar, MlTable (combinations)
  organisms/  - OrForm (complex components)
  templates/  - TmDashboard (page layouts)
```

### Import Order

1. React/Remix imports
2. Third-party libraries
3. Absolute imports (`~/` and `@/`)
4. Relative imports
5. Type-only imports last

### Component Pattern

```tsx
// Props interface first
export interface CardProps {
  title: string;
  children: React.ReactNode;
}

// Default export for components
const Card = ({ title, children }: CardProps) => {
  return <div>{children}</div>;
};

export default Card;
```

### Styling Guidelines

- Use Tailwind classes exclusively
- Custom colors from `tailwind.config.ts` theme
- Dark mode: `dark:` prefix
- Component-specific colors via HeroUI theme
- Hover states: `hover:bg-light-neutral8`

### State Management (Zustand)

```ts
import { create } from "zustand";

interface StoreState {
  data: string;
  setData: (data: string) => void;
}

export const useStore = create<StoreState>((set) => ({
  data: "",
  setData: (data) => set({ data }),
}));
```

### Error Handling

- Use Remix error boundaries for route errors
- Apollo Client handles GraphQL errors
- Zustand stores should have error states
- Toast notifications via `@heroui/toast`

### Route Files

- Located in `app/routes/`
- Follow Remix flat routes convention
- Dynamic segments: `users.$id.tsx`
- Index routes: `_index.tsx`
- Layout routes: `_layout.tsx`

### Export Conventions

- Components: default export
- Types: named exports with `type` prefix
- Utilities: named exports
- Barrel files: `index.ts` in each folder

### Git Workflow

- Husky pre-commit runs `npm run create-index`
- Auto-generates barrel exports in `app/lib/`
- Deploys to Vercel on push to `main`

### Testing

This project does not currently have test infrastructure configured.

## VSCode Settings

Recommended extensions:
- ESLint
- Tailwind CSS IntelliSense
- TypeScript Importer

## Environment Requirements

- Node.js >= 20.0.0
- npm (via .npmrc configuration)
