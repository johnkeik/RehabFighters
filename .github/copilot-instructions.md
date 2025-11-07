# Rehab Fighters - AI Coding Assistant Instructions

## Project Overview
Rehab Fighters is an **Angular 17** single-page application for a physiotherapy service targeting martial arts athletes. It uses **standalone components** architecture (not traditional NgModules), **Tailwind CSS** for styling, **ngx-translate** for Greek language content, and **EmailJS** for contact forms. The app is deployed to **Firebase Hosting**.

## Architecture & Key Patterns

### Standalone Components Architecture
- **All components are standalone** (`standalone: true`) - this is Angular 17's modern approach
- Components explicitly declare dependencies via `imports` array (e.g., `CommonModule`, `FormsModule`, child components)
- The root `AppComponent` imports `AppModule` for `TranslateModule` configuration, mixing both patterns
- No feature modules - direct component imports only
- Example from `src/app/components/contact/contact.component.ts`:
  ```typescript
  @Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule, LoaderComponent],
    // ...
  })
  ```

### Routing Configuration
- Routes defined in `src/app/app.routes.ts` with simple component mapping
- Uses `scrollPositionRestoration: 'enabled'` for better UX on navigation
- Bootstrap configured in `src/app/app.config.ts` using `importProvidersFrom(RouterModule.forRoot())`
- All routes are eagerly loaded (no lazy loading)

### Internationalization (i18n)
- **Greek language only** (`gr`) as default and only language
- Translation files in `src/assets/i18n/gr.json` 
- `TranslateModule` configured in `src/app/app.module.ts` with `HttpLoaderFactory`
- Set in `AppComponent` constructor: `translate.setDefaultLang('gr')` and `translate.use('gr')`
- Currently translations are structured but not actively used in templates (hardcoded Greek text)

### Styling System
- **Tailwind CSS 3.3** with custom theme in `tailwind.config.js`
- Custom fonts: `GothamGRBlack` and `GothamGRLight` loaded via `@font-face` in `src/styles.scss`
- Custom color palette: `accent` (#A93A3B red), `background` (black), `primaryTxt` (white)
- Custom breakpoint: `sm: 700px` (non-standard - mobile-first below 700px)
- Global styles in `src/styles.scss` set white text and dark background by default
- Component styles in `.scss` files (configured in `angular.json`)

### Component Organization
- **Feature components** in `src/app/components/` (home, about, blog, contact, common-injuries, faqs)
- **Layout components** in `src/app/core/` (navbar, footer)
- **Sub-components** nested within parent folders (e.g., `home/about-info/`, `home/contact-card/`)
- **Reusable components** like `loader` in `src/app/components/`
- Pattern: Parent components compose child components via standalone imports

### Navbar Behavior
- Custom scroll behavior in `src/app/core/navbar/navbar.component.ts`:
  - On scroll down: navbar hides (above 700px width)
  - On scroll up: navbar shows
  - Below 700px: toggle prevents body scroll when open (`overflow: hidden`)
- Uses `@HostListener('window:scroll')` and `Renderer2` for DOM manipulation

### Contact Form Integration
- EmailJS integration in `src/app/components/contact/contact.component.ts`
- Hardcoded service credentials: `service_ci76d1g`, template `template_zhtwxhy`
- Uses Angular `FormsModule` with template-driven forms (`NgForm`)
- Loading state with `LoaderComponent` during submission
- Success/error messages in Greek

## Development Workflow

### Local Development
```bash
npm start              # Start dev server on http://localhost:4200/
ng serve              # Alternative command
npm run watch         # Build with watch mode
```

### Testing
```bash
npm test              # Run Karma/Jasmine unit tests
```

### Building & Deployment
```bash
npm run build         # Production build to dist/frontend/
```
- Firebase hosting configured to serve from `/dist/frontend/browser`
- SPA routing: all paths rewrite to `/index.html` (see `firebase.json`)

### Code Generation
```bash
ng generate component component-name              # Generate new component
ng generate component parent/child-component      # Generate nested component
```
- **Always use `--standalone` flag** or ensure generated components are standalone
- Default component style: SCSS (configured in `angular.json`)

## Project-Specific Conventions

### File Structure
- Components group all related files: `.ts`, `.html`, `.scss`, `.spec.ts`
- Sub-components live in folders within parent component (e.g., `home/about-info/`)
- Assets organized by type: `assets/images/`, `assets/i18n/`

### Naming & Selectors
- Component selectors use `app-` prefix (e.g., `app-contact`, `app-card`)
- File naming follows Angular CLI conventions: `component-name.component.ts`

### Dependencies & Imports
- **EmailJS** (`@emailjs/browser`) for email functionality - no backend
- **ngx-translate** for i18n infrastructure (currently underutilized)
- Import `CommonModule` in every standalone component that uses `*ngIf`, `*ngFor`, etc.
- Import `FormsModule` for template-driven forms

### Browser Compatibility
- Budget limits in `angular.json`: 1MB max bundle, 4KB max per component style
- Targets modern browsers (no IE support needed)

## Common Tasks

### Adding a New Page
1. Generate component: `ng generate component components/page-name`
2. Add route to `src/app/app.routes.ts`
3. Import component in route definition
4. Add navigation link in `src/app/core/navbar/navbar-content/navbar-content.component.html`

### Working with Forms
- Use `FormsModule` for template-driven forms
- Add to component imports array
- Use `(ngSubmit)` and `#formName="ngForm"` pattern
- See `contact.component.ts` for EmailJS integration pattern

### Modifying Styles
- Global styles: `src/styles.scss`
- Tailwind config: `tailwind.config.js` (custom colors, fonts, breakpoints)
- Component-specific: component `.scss` files
- Remember: custom `sm` breakpoint is 700px, not Tailwind's default 640px

### Adding Translations
- Add keys to `src/assets/i18n/gr.json`
- Use in templates with `{{ 'key.path' | translate }}`
- Import `TranslateModule` in component's imports array

## Known Patterns & Gotchas

- **Mixed architecture**: Project uses standalone components but also imports a traditional `AppModule` for TranslateModule setup
- **Greek-only content**: Despite i18n infrastructure, all content is Greek with no language switcher
- **Mobile-first breakpoint**: Custom 700px breakpoint instead of standard 640px - check `tailwind.config.js`
- **Firebase deployment**: Built output directory is `/dist/frontend/browser` (not just `/dist`)
- **No backend**: App is fully client-side with EmailJS for contact functionality
