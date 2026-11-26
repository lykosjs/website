# LykosJS Documentation Website

The official documentation website for **LykosJS** — a modern, high-performance web framework built with Bun and TypeScript.

This repository contains the source code for the LykosJS documentation website, providing developers with the guides, API references, examples, and resources they need to build applications with LykosJS.

## About LykosJS

**LykosJS** is designed to make backend development productive, efficient, and enjoyable. It focuses on developer experience, performance, and practical tools for building modern server-side applications.

- **Framework:** [LykosJS](https://github.com/lykosjs/lykos)
- **Runtime:** Bun
- **Language:** TypeScript
- **Documentation:** This repository

## Tech Stack

The documentation website is built with:

| Technology                                                | Purpose         |
| --------------------------------------------------------- | --------------- |
| [Next.js](https://nextjs.org/)                            | React framework |
| [React](https://react.dev/)                               | User interface  |
| [TypeScript](https://www.typescriptlang.org/)             | Type safety     |
| [Tailwind CSS](https://tailwindcss.com/)                  | Styling         |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons           |
| [ESLint](https://eslint.org/)                             | Code quality    |

## Getting Started

Follow these steps to run the documentation website locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (20.9 or later)
- npm, pnpm, Yarn, or Bun
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/lykosjs/website.git
```

Navigate to the website project directory:

```bash
cd website
```

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The website will automatically reload when you make changes to the source files.

### Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

### Linting

Run ESLint to check the codebase:

```bash
npm run lint
```

## Available Scripts

| Command         | Description                           |
| --------------- | ------------------------------------- |
| `npm run dev`   | Starts the development server         |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server          |
| `npm run lint`  | Runs ESLint                           |

## Project Structure

The website is organized around the Next.js application structure.

```text
website/
├── app/                  # Application routes and layouts
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── next.config.ts        # Next.js configuration
└── README.md             # Project documentation
```

> The structure above is a general overview. Additional components, styles, and documentation modules may exist depending on the project implementation.

## Documentation

The website serves as the documentation hub for LykosJS, helping developers understand the framework and use its features effectively.

For the framework source code and development, visit:

**[LykosJS on GitHub](https://github.com/lykosjs/lykos)**

## Contributing

Contributions to improve the documentation website are welcome.

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes and test them locally.
4. Run the lint command.
5. Submit a Pull Request with a clear description of your changes.

Please keep contributions consistent with the existing code style and project conventions.

## License

The license for this documentation website should follow the license specified by its repository.

---

<div align="center">

**LykosJS Documentation**

Built for developers. Designed for real engineering.

[Framework Repository](https://github.com/lykosjs/lykos)

</div>
