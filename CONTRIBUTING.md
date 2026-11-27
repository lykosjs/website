# Contributing to LykosJS Documentation

Thank you for your interest in contributing to the LykosJS documentation!

We welcome contributions that improve clarity, accuracy, completeness, and the overall developer experience.

This guide explains the standards and workflow contributors should follow when adding or modifying documentation.

## Table of Contents

- [Getting Started](#getting-started)
- [Documentation Standards](#documentation-standards)
- [Writing Guidelines](#writing-guidelines)
- [Code Examples](#code-examples)
- [Documentation Structure](#documentation-structure)
- [Versioning](#versioning)
- [Pull Request Guidelines](#pull-request-guidelines)

## Getting Started

Before contributing, make sure you have:

- A basic understanding of LykosJS.
- Familiarity with TypeScript and Bun.
- Node.js installed.
- Git installed.

Clone the repository and install dependencies:

```bash
git clone https://github.com/lykosjs/website.git
cd website
npm install
npm run dev
```

Run the development server and open `http://localhost:3000`.

## Documentation Standards

All documentation contributions must follow these principles:

1. **Accuracy:** Document only features that actually exist in the framework.
2. **Clarity:** Explain concepts in a clear and understandable way.
3. **Consistency:** Follow the existing documentation structure and writing style.
4. **Completeness:** Include relevant explanations, parameters, return values, and examples.
5. **Practicality:** Prefer real-world examples over unnecessary theoretical explanations.
6. **Maintainability:** Keep documentation organized and easy to update.

Do not document planned, experimental, or unsupported features as if they were officially available.

## Writing Guidelines

When writing documentation:

- Use clear and professional English.
- Keep paragraphs concise and focused.
- Use descriptive headings.
- Explain technical terminology when necessary.
- Avoid unnecessary repetition.
- Use consistent terminology across all documentation pages.
- Prefer active voice and direct explanations.

Each documentation page should focus on one feature or related group of concepts.

### Recommended Page Structure

When appropriate, follow this structure:

1. Overview
2. Installation or Requirements
3. Basic Usage
4. Configuration and Options
5. API Reference
6. Advanced Usage
7. Examples
8. Related Documentation

Not every page requires all sections. Use only the sections relevant to the documented feature.

## Code Examples

Code examples are one of the most important parts of LykosJS documentation.

Every example must follow these rules:

- Use TypeScript unless another language is specifically required.
- Use valid and executable code whenever possible.
- Follow the actual public API of LykosJS.
- Use consistent naming conventions.
- Include necessary imports.
- Avoid deprecated APIs unless documenting migration or legacy behavior.
- Do not invent methods, options, decorators, or configuration properties.
- Keep examples focused on the feature being explained.

### Example

```ts
import { Lykos } from 'lykosjs'

const app = new Lykos()

app.GET('/', (ctx, reply) => reply.json({ message: 'Hello from LykosJS!' }))

app.listen(3000)
```

Examples must be verified against the relevant framework version before submission.

## Documentation Structure

Follow the existing project structure when adding documentation.

For versioned documentation, place new content inside the appropriate version directory.

Example:

```text
app/
└── docs/
    ├── lib/
    │   └── navigation.ts
    ├── _shared/
    └── v1.0.0/
        ├── components/
        ├── lib/
        │   └── docs-content.tsx
        ├── [slug]/
        ├── docs.css
        ├── layout.tsx
        └── page.tsx
```

When adding a new documentation page:

1. Identify the correct documentation version.
2. Add the page content in the appropriate location.
3. Follow the existing page and component conventions.
4. Update the navigation configuration when required.
5. Verify that the page is accessible through the documentation website.
6. Check internal links and code examples.

Avoid duplicating existing components or documentation content unnecessarily.

## Localization (English & Arabic)

LykosJS documentation is bilingual. **Every documentation change must be delivered in both English (EN) and Arabic (AR) in the same Pull Request.** A change that exists in only one language is considered incomplete and will not be merged.

This applies to:

- New pages.
- New sections, headings, paragraphs, lists, tables, and notes.
- Edits to existing content.
- Sidebar and navigation titles.
- Page titles, eyebrows, and descriptions.

### Where the files live

| Language | File |
|----------|------|
| English | `app/docs/v1.0.0/lib/docs-content.tsx` |
| Arabic | `app/docs/v1.0.0/lib/docs-content-ar.tsx` |

Both files use the same page slugs. The Arabic sidebar (`sectionsAr`) must stay in sync with the English `sections` list: same slugs, same order, translated titles.

### Translation rules

1. **Parity:** The Arabic page must match the English page one-to-one. Do not add, remove, merge, or reorder sections, notes, list items, or tables.
2. **Code is never translated:** Code blocks must be identical to the English source, including comments, identifiers, strings, and error messages. Wrap them in `<div dir="ltr">`.
3. **Keep technical terms in English** when they are API names or well-known terms, for example `Validator`, `middleware`, `ctx`, `reply`, `DIModule`, `Response`, `Bearer`.
4. **Inline code stays untouched:** Everything inside `<code>` is copied exactly as is.
5. **Keep structure and components:** Use the same `H`, `P`, `List`, `Note` components, the same `Note` types (`info`, `warning`, `tip`), and the same images with the same `src`. Translate only the `alt` text.
6. **Use consistent terminology:** Choose one Arabic term per concept and use it across all pages. Do not mix different translations for the same word.
7. **Links:** Internal links must point to the same slugs in both languages.
8. **Do not use machine translation without review.** Read the Arabic text and confirm that it is accurate and natural before submitting.
9. **Avoid typos:** Check spelling and punctuation in Arabic. Keep `letter-spacing` at `0` for Arabic text.

### Fallback behavior

If an Arabic page is missing, the site falls back to the English page. This is a safety net only, not a way to skip the translation.

### Localization checklist

Before opening a Pull Request, confirm:

- [ ] The English page is updated.
- [ ] The Arabic page is updated with the same structure.
- [ ] Code blocks are identical in both languages.
- [ ] The Arabic sidebar title and slug are updated if needed.
- [ ] Page title, eyebrow, and description are translated.
- [ ] The page renders correctly in RTL, and code blocks stay LTR.
- [ ] Both `/docs/v1.0.0/...` in English and Arabic open without errors.

## Versioning

LykosJS documentation is version-aware.

- Add documentation to the version it describes.
- Do not silently change older documentation to reflect newer API behavior.
- Keep examples compatible with their documented framework version.
- When a feature changes between versions, document the difference clearly.
- Preserve older documentation when adding a newer version.

## Pull Request Guidelines

Before submitting a Pull Request:

1. Review your changes for accuracy and consistency.
2. Verify all code examples.
3. Check links and navigation.
4. Run the project locally.
5. Run the lint command:

```bash
npm run lint
```

6. Ensure the production build succeeds:

```bash
npm run build
```

### Pull Request Description

Your Pull Request should include:

- A clear and descriptive title.
- A summary of the changes.
- The documentation version affected.
- Related issues, if applicable.
- Screenshots when UI changes are involved.

### Commit Messages

Use clear and descriptive commit messages.

Examples:

```text
docs: add middleware documentation
docs: improve validation examples
docs: fix routing documentation
docs: update v1.0.0 API reference
```

## Final Notes

Contributions should make LykosJS easier to understand and use.

Documentation is part of the framework itself. Accuracy matters just as much as implementation.

Thank you for helping improve LykosJS!
