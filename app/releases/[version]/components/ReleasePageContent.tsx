"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { Inter } from "next/font/google";
import Navbar from "../../../components/Navbar";
import ButtonTheme from "../../components/ButtonTheme";

const inter = Inter({ subsets: ["latin"], display: "swap" });

/* -------------------------------------------------------------------------- */
/*  CONTENT                                                                   */
/*                                                                            */
/*  To add a new version post, add ONE entry to `posts` below.                */
/*  The key must match the `slug` used in releases/page.tsx.                     */
/*  Blocks: p (paragraph), h3 (sub heading), list, quote, image.              */
/* -------------------------------------------------------------------------- */

type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

type Section = { heading: string; blocks: Block[] };

type Post = {
  version: string;
  order: number;
  title: string;
  description: string;
  date: string;
  readTime: string;
  image: string;
  sections: Section[];
  cta?: { label: string; href: string };
};

const posts: Record<string, Post> = {
  /* ------------------------------------------------------------------ 1.0.0 */
  "1.0.0": {
    version: "1.0.0",
    order: 1,
    title: "LykosJS 1.0.0: The first stable release",
    description:
      "A lightweight, modular backend framework for Bun and TypeScript. This article walks through what LykosJS is, how it is designed and what ships in its first stable version.",
    date: "2026",
    readTime: "10 min read",
    image: "/images/blog/laptopv1.png",
    sections: [
      {
        heading: "What LykosJS is",
        blocks: [
          {
            type: "p",
            text: "LykosJS is a TypeScript-first backend framework. It combines a lightweight HTTP core, explicit routing, a modular application architecture, middleware pipelines, validation and dependency injection in one coherent package, and it runs on Bun.",
          },
          {
            type: "p",
            text: "Many backend frameworks grow in one of two directions. Some stay minimal and leave every structural decision to the team, which works well until the codebase gets large. Others arrive with a heavy layer of conventions that is hard to see through when something goes wrong. LykosJS tries to sit between the two: a small core that is easy to read, and an optional structure that scales when the project does.",
          },
          {
            type: "quote",
            text: "Keep the surface of an application easy to understand, while giving larger codebases room to grow.",
          },
          {
            type: "p",
            text: "That sentence is the closest thing the framework has to a mission statement, and most design decisions in the first release follow from it. Routes are registered in code. Dependencies are declared, not guessed. Errors are explicit values and exceptions rather than silent failures. Nothing important happens in a place you cannot find by reading the application.",
          },
        ],
      },
      {
        heading: "A foundation built on web standards",
        blocks: [
          {
            type: "p",
            text: "The HTTP layer is built on the Request and Response primitives that every modern JavaScript runtime already understands. A route handler receives a request context and a reply helper, and it must return a standard Response object. There is no custom response type to learn and no hidden serialization step. If you know how fetch works, you already know what a handler returns.",
          },
          {
            type: "p",
            text: "The server itself uses Bun's native server, so there is no adapter layer between the framework and the runtime. The application object owns its router, its middleware registry, its dependency container and its module loader, and it exposes a small set of methods to register routes, add middleware, load modules and start listening.",
          },
          {
            type: "p",
            text: "The contract is strict on purpose. A handler that returns nothing, or returns a plain object instead of a Response, produces a clear server error instead of an ambiguous half-response. That single rule removes a whole class of bugs that appear in frameworks where returning and sending are two different things.",
          },
        ],
      },
      {
        heading: "Routing and route groups",
        blocks: [
          {
            type: "p",
            text: "Routing in LykosJS is explicit. You register a method, a path and a handler on the application, and the router stores them by method and normalized path. Registering the same method and path twice is an error, not a silent override, so conflicts show up at startup instead of in production.",
          },
          {
            type: "p",
            text: "The router supports static paths and dynamic paths with named parameters. Static routes are matched first, so a fixed path such as a current-user endpoint always wins over a parameterized route registered for the same position. Dynamic routes are ordered by how specific they are, and parameter values are decoded before they reach your handler. Query strings are available separately as a standard URLSearchParams object.",
          },
          {
            type: "p",
            text: "Route groups let related endpoints share a prefix and middleware. Groups can be nested, and middleware flows downward: a nested group inherits what its parent declared and then adds its own, in order. This makes it natural to describe a public section, an authenticated section and an administrative section of the same API without repeating the same configuration on every route.",
          },
          {
            type: "p",
            text: "The router is deliberately small. It does not offer wildcard routes, optional parameters or regular-expression constraints in this release, and the documentation says so plainly rather than leaving developers to discover it.",
          },
        ],
      },
      {
        heading: "Request context and replies",
        blocks: [
          {
            type: "p",
            text: "Every handler receives a context object that describes the incoming request. It exposes the original Request, the method, the parsed URL and path, the route parameters, the query string and the headers. It also carries two optional fields, the authenticated user and the authentication token, which are filled in by authentication middleware.",
          },
          {
            type: "p",
            text: "Reading a body is explicit and typed. The context offers one method for JSON, one for plain text and one for form data, including file uploads. Because a body is a stream, it can only be consumed once. Requests above an internal size limit are rejected with a content-too-large response before your code sees them, and invalid JSON or a missing content type is rejected with a bad request.",
          },
          {
            type: "p",
            text: "On the way out, the reply object gives you named helpers for the status codes you actually use. Success, redirect, client error and server error responses each have a method, with sensible default bodies, and you can attach headers or choose a status before sending JSON or text. Every helper returns a real Response, which is why the handler contract stays simple.",
          },
          {
            type: "p",
            text: "One honest detail: informational 1xx helpers are declared but cannot be produced through the Fetch Response constructor, so they are not usable in this release. The documentation marks them as such.",
          },
        ],
      },
      {
        heading: "Middleware",
        blocks: [
          {
            type: "p",
            text: "Middleware in LykosJS follows the onion model. Each middleware receives the context, the reply helper and a function that continues the chain. Code before the continuation runs on the way in, code after it runs on the way out, and a middleware can stop the chain at any time by returning a response of its own. Calling the continuation twice is detected and reported as an error.",
          },
          {
            type: "p",
            text: "Middleware can be registered globally, on a group or on a single route, and the order is predictable: global first, then group, then route. One rule is worth remembering: global middleware is captured when a route is registered, so it should be added before the routes it is meant to cover.",
          },
          {
            type: "h3",
            text: "Built-in middleware",
          },
          {
            type: "p",
            text: "Three pieces ship with the framework. The CORS middleware controls allowed origins, credentials, methods, headers and preflight caching, and it refuses the unsafe combination of a wildcard origin with credentials at creation time. The logger middleware prints the method, path, status and duration of each request. The authentication middleware extracts a token from a cookie, from a Bearer header or from both, hands it to a verifier you provide, and attaches the verified user to the context.",
          },
          {
            type: "p",
            text: "Authentication is intentionally a seam rather than a product. The framework handles extraction, failure responses and context population, while your application decides what a valid token means. That keeps the framework neutral about how users and sessions are stored.",
          },
        ],
      },
      {
        heading: "Modules and dependency injection",
        blocks: [
          {
            type: "p",
            text: "The architectural center of LykosJS is the module. A feature module declares which providers, controllers and routers belong to it, which other modules it imports and which of its providers it exports. When the module is loaded, the framework builds an isolated container for it and wires everything together.",
          },
          {
            type: "p",
            text: "Constructor dependencies are described with a small helper that lists the tokens a class needs, in order. TypeScript checks the types, the count and the order at compile time, so a mismatch is a compile error rather than a runtime surprise. Classes with no dependencies can be registered directly, and a second helper registers a class itself as an injectable value, which is how ORM models are typically provided.",
          },
          {
            type: "p",
            text: "Scopes are real. A module can see its own providers, the providers exported by the modules it imports and whatever its parent container offers. Importing a module does not expose everything inside it, only what it chose to export. Providers are created lazily the first time they are resolved and then cached for that scope.",
          },
          {
            type: "p",
            text: "The container also reports its own mistakes in readable terms. A missing provider, a duplicate registration, an invalid export, a circular dependency and a circular module import each have their own error, and the messages include the chain of classes involved. For a system that is easy to misconfigure, clear failures matter as much as the features.",
          },
          {
            type: "p",
            text: "Authentication integrates with the same system. A module can declare an authentication mode and a verifier class, and the framework resolves that verifier from the module's own scope, so verification code can use injected services like any other class.",
          },
        ],
      },
      {
        heading: "Validation that follows your types",
        blocks: [
          {
            type: "p",
            text: "Untrusted input is validated with a fluent builder. You describe each field once, choosing its type and its rules, and the same description gives you both runtime checks and a TypeScript type for the validated result. There is no second interface to keep in sync.",
          },
          {
            type: "p",
            text: "Every field must state how it relates to absence: required, nullable or optional. This is enforced by the type system, so a schema that forgets to decide does not compile. The builder only offers rules that make sense for the current field, which means string length rules are not offered on numbers and a rule that was already applied is not offered twice.",
          },
          {
            type: "p",
            text: "The supported field types cover the common cases: strings and free text, finite numbers, booleans, arrays, fixed sets of string values, dates and nested objects. Dates are strict. They accept real Date values and ISO 8601 strings, and date-times without an explicit time zone are rejected so that the same input cannot mean different moments on different servers.",
          },
          {
            type: "p",
            text: "Validation returns a result instead of throwing. On failure you receive messages grouped by field path, including nested paths, which map cleanly to form fields. On success you receive normalized data, with trimming and lowercasing already applied. Schemas are compiled once and cached, so reusing a schema across requests is cheap.",
          },
          {
            type: "p",
            text: "The limits are stated openly. Array validation checks the array and its length but not the type of each element, and the validator does not convert types, so a numeric string is not silently turned into a number.",
          },
        ],
      },
      {
        heading: "Errors and exceptions",
        blocks: [
          {
            type: "p",
            text: "LykosJS offers two ways to represent a failed request. A basic HTTP error carries a status and a message. A structured HTTP exception adds a machine-readable code, a custom payload, rules about what may be exposed to the client, and an optional cause for server-side diagnostics. Predefined exceptions exist for the common statuses, from bad request and unauthorized to not found, conflict and service unavailable.",
          },
          {
            type: "p",
            text: "Exposure is decided by status. Client errors in the 4xx range expose their message and payload, while server errors serialize to a generic message so internal details stay on the server. A dedicated serialization method produces that safe representation, and the raw payload is documented as something not to send to clients directly.",
          },
          {
            type: "p",
            text: "There is one known limitation in this release, and it is fixed in 1.0.5: the central error handler recognized only the basic HTTP error, so structured exceptions were reported as generic server errors. If you rely on structured exceptions, upgrade to the latest version. The details are in the 1.0.5 article.",
          },
        ],
      },
      {
        heading: "Starter templates and the CLI",
        blocks: [
          {
            type: "p",
            text: "A new project starts with one command, and an interactive prompt asks whether you want a REST or a GraphQL application. Both templates share the same module-based organization and the same dependency injection, and both listen on port 4000 by default.",
          },
          {
            type: "p",
            text: "The REST template generates a feature with a controller, a router, a service, validation rules, a schema file for your ORM and basic tests. The router separates public routes from protected ones, and the module wires authentication. The generated methods are placeholders, which is a deliberate choice: the structure is provided and the behavior is yours to write.",
          },
          {
            type: "p",
            text: "The GraphQL template is schema-first. Each feature keeps its own schema file next to its resolver and service. A small runtime discovers those files, merges the root query and mutation fields from different modules into one schema, binds resolver methods by name and rejects duplicate fields and duplicate resolver names. One entry point handles requests.",
          },
          {
            type: "p",
            text: "A generator adds new feature modules to an existing project. It detects whether the project is REST or GraphQL from its package file and produces the matching structure. It refuses to overwrite existing files and cleans up after itself if something fails halfway, which makes it safe to run on a project with real work in it.",
          },
          {
            type: "image",
            src: "/images/blog/1.0.0-structure.webp",
            alt: "Structure of a generated LykosJS project",
            caption: "The module-based structure generated by the CLI.",
          },
        ],
      },
      {
        heading: "Real-time communication",
        blocks: [
          {
            type: "p",
            text: "Real-time features are supported through Socket.IO, running on Bun's native engine and bound to the same server as your HTTP routes. The Socket.IO server is created once per application and made available through dependency injection, so a notifications service can receive it in its constructor like any other dependency.",
          },
          {
            type: "p",
            text: "There is one ordering rule. If your modules depend on the Socket.IO server, initialize it before loading the modules, or pass an existing instance explicitly when loading them.",
          },
        ],
      },
      {
        heading: "The ecosystem packages",
        blocks: [
          {
            type: "p",
            text: "The core stays small, and common needs are covered by optional packages that follow the same philosophy: explicit configuration, secure defaults and clear errors.",
          },
          {
            type: "list",
            items: [
              "JWT: issues and verifies access and refresh tokens with separate secrets, a pinned signing algorithm, optional issuer and audience checks and typed payloads. Verification never accepts a refresh token as an access token.",
              "Cookies: reads and writes cookies with secure defaults, signs values with HMAC-SHA256, supports secret rotation, validates attributes and protects against oversized incoming headers.",
              "Cloudinary: manages image, file and video uploads. It checks the real content of a file instead of trusting the declared type, limits sizes, runs batch uploads with bounded concurrency and cleans up partial batches when one upload fails.",
              "OpenAPI: generates an OpenAPI 3.1 document from your registered routes and your validation schemas, serves a locally hosted Swagger UI and fails early when documentation and routes disagree.",
            ],
          },
          {
            type: "p",
            text: "Database access is not bundled. The documentation shows how to connect Sequelize, Drizzle or Mongoose through dependency injection, and how to add caching with an in-memory or Redis store, so the choice of persistence stays with the application.",
          },
        ],
      },
      {
        heading: "Requirements and getting started",
        blocks: [
          {
            type: "p",
            text: "LykosJS runs on Bun, and the project README specifies Bun 1.4 or newer. The fastest way to begin is the official scaffolder, which creates a ready-to-run application, and the installation guide in the documentation walks through the same steps with more detail.",
          },
          {
            type: "p",
            text: "The first stable release is a foundation rather than a finish line. It defines the structure of an application, the way dependencies are declared, how requests are validated and how failures are reported. Later versions build on that foundation, and the next article in this series covers the first fix to land on top of it.",
          },
        ],
      },
    ],
    cta: { label: "Read the documentation", href: "/docs/v1.0.0/installation" },
  },

  /* ------------------------------------------------------------------ 1.0.5 */
  "1.0.5": {
    version: "1.0.5",
    order: 2,
    title: "LykosJS 1.0.5: Client errors are no longer 500s",
    description:
      "The error handler now fully supports HTTP exceptions, so every error reaches the client with the correct status code and message.",
    date: "December 2026",
    readTime: "3 min read",
    image: "/images/blog/laptopv1.0.5.png",
    sections: [
      {
        heading: "Summary",
        blocks: [
          {
            type: "p",
            text: "LykosJS 1.0.5 fixes a bug in the framework's error handler. Exceptions from the structured HTTP exception family, such as not found or unprocessable entity, were converted into a generic 500 Internal Server Error instead of being returned with their own status code and message.",
          },
          {
            type: "quote",
            text: "Fixed: LykosJS was converting 4xx client errors into 500 responses. The error handler now fully supports HTTP exceptions.",
          },
        ],
      },
      {
        heading: "The problem",
        blocks: [
          {
            type: "p",
            text: "The central error handler recognized one error class only, the basic HTTP error. Every other value, including all predefined exceptions that extend the structured exception class, followed the unexpected-error branch. That branch logs the error on the server and returns a generic 500 response.",
          },
          {
            type: "p",
            text: "The result was that a service could throw a not found exception, a validation exception or a conflict exception, and the client would still receive a 500 with a generic message. The original status code and the message were lost before they left the server.",
          },
        ],
      },
      {
        heading: "Why it mattered",
        blocks: [
          {
            type: "list",
            items: [
              "Clients could not tell invalid input from a real server fault.",
              "Validation and conflict messages never reached the frontend.",
              "Expected client errors appeared as server errors in logs and monitoring.",
              "Behavior contradicted the documented exception API.",
            ],
          },
        ],
      },
      {
        heading: "The fix",
        blocks: [
          {
            type: "p",
            text: "The error handler now recognizes structured HTTP exceptions in addition to the basic HTTP error. It uses the exception's own status code and its serialized payload, so the behavior of the exception classes is respected from the place where they are thrown to the response the client receives.",
          },
          {
            type: "p",
            text: "Behavior for the basic HTTP error is unchanged, and unknown errors are still logged on the server and returned as a generic 500.",
          },
        ],
      },
      {
        heading: "Upgrading",
        blocks: [
          {
            type: "p",
            text: "Update the lykosjs package to the latest version. After upgrading, any structured exception thrown in your application is returned with its own status code. If your frontend or tests relied on those cases returning 500, update them to expect the intended status.",
          },
        ],
      },
    ],
    cta: { label: "Read about error handling", href: "/docs/v1.0.0/errors" },
  },

  /* ------------------------------------------------------------------ 2.0.0 */
  "2.0.0": {
    version: "2.0.0",
    order: 3,
    title: "LykosJS 2.0.0: AI Friendly",
    description:
      "A restructured framework focused on performance, flexibility and a development experience built around AI agents.",
    date: "Coming soon",
    readTime: "4 min read",
    image: "/images/blog/laptopv2.png",
    sections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "p",
            text: "LykosJS 2 is a major release that restructures the framework with a stronger focus on performance, flexibility and integration with AI agents. The goal is not only to add features. It is to change how developers and AI agents work with LykosJS, so that building intelligent applications becomes easier and better organized.",
          },
          {
            type: "quote",
            text: "This release is still in early development. Names, APIs and scope described here may change before it ships.",
          },
        ],
      },
      {
        heading: "What is planned",
        blocks: [
          {
            type: "list",
            items: [
              "Memory optimization and a redesigned validation system with new rules.",
              "A new package, @lykosjs/ai, for integrating models such as Gemini, Claude and ChatGPT.",
              "A new package, @lykosjs/mcp, with Model Context Protocol support for building agents that use your application's tools.",
              "Improved type safety, with accurate types inferred automatically instead of declared by hand.",
              "A .agents folder in project templates, with SKILL.md files that describe the project to AI tools.",
              "API refinements, starting with the rename of AuthMiddleware to AuthGuard.",
            ],
          },
        ],
      },
      {
        heading: "AI integration",
        blocks: [
          {
            type: "p",
            text: "The AI package is meant to remove the need to rebuild provider integration in every project. The MCP package supports building agents that can interact with the tools of an application and carry out the tasks they are assigned, for example searching a database for a freelancer that matches a given specification without needing user input at every step.",
          },
          {
            type: "p",
            text: "Project templates will include skills that help AI tools understand the structure of the project, the framework APIs and how to use them correctly.",
          },
        ],
      },
      {
        heading: "Application configuration",
        blocks: [
          {
            type: "p",
            text: "LykosJS 2 will introduce additional application-level options to give developers more control over how their applications handle security, networking and routing.",
          },
          {
            type: "list",
            items: [
              'csrf: Enable CSRF protection with csrf: true or configure it with a custom secret using csrf: { secret: "..." }.',
              "trustProxy: Configure trusted proxies to handle forwarded request headers correctly.",
              "prefix: Define a global route prefix, such as /api, to automatically apply it to registered routes.",
            ],
          },
        ],
      },
      {
        heading: "Direction",
        blocks: [
          {
            type: "p",
            text: "LykosJS 2 aims to be more than a framework for writing a backend. It should make building applications that use AI agents a natural part of development: developers integrate agents, give them the right tools and permissions, and define which tasks they may perform inside the application, in an organized and safe way.",
          },
        ],
      },
    ],
  },
};

const sortedPosts = Object.values(posts).sort((a, b) => b.order - a.order);

/* -------------------------------------------------------------------------- */
/*  Renderers                                                                 */
/* -------------------------------------------------------------------------- */

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-[17px] leading-[1.85] text-neutral-600 dark:text-neutral-400">
          {block.text}
        </p>
      );

    case "h3":
      return (
        <h3 className="pt-2 text-lg font-semibold tracking-[-0.01em] text-neutral-950 dark:text-neutral-50">
          {block.text}
        </h3>
      );

    case "list":
      return (
        <ul className="space-y-3 text-[17px] leading-[1.8] text-neutral-600 dark:text-neutral-400">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4">
              <span
                aria-hidden="true"
                className="mt-[13px] h-px w-3 shrink-0 bg-neutral-400 dark:bg-neutral-600"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote className="border-l-2 border-neutral-900 bg-neutral-50 px-6 py-6 text-lg leading-8 text-neutral-800 dark:border-neutral-100 dark:bg-neutral-900 dark:text-neutral-200">
          {block.text}
        </blockquote>
      );

    case "image":
      return <InlineImage {...block} />;
  }
}

function InlineImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);

  // Hide the figure completely when the file does not exist.
  if (failed) return null;

  return (
    <figure className="py-4">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 672px, 100vw"
          onError={() => setFailed(true)}
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Cover({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1152px) 1088px, 100vw"
          onError={() => setFailed(true)}
          className="object-cover"
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function ReleasePageContent() {
  const { version } = useParams<{ version: string }>();
  const post = posts[version] as Post | undefined;

  if (!post) notFound();

  const index = sortedPosts.findIndex((p) => p.version === post.version);
  const newer = sortedPosts[index - 1];
  const older = sortedPosts[index + 1];

  return (
    <main
      className={`${inter.className} min-h-screen bg-white text-neutral-950 antialiased selection:bg-neutral-900 selection:text-white dark:bg-neutral-950 dark:text-neutral-50 dark:selection:bg-white dark:selection:text-neutral-950`}
    >
      <Navbar />

      <div className="fixed right-6 top-24 z-50">
        <ButtonTheme />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-32 sm:pt-40">
        {/* HEADER */}
        <header className="max-w-3xl">
          <Link
            href="/releases"
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-950 dark:hover:text-neutral-50"
          >
            ← All releases
          </Link>

          <h1 className="mt-8 text-balance text-3xl leading-[1.15] font-semibold tracking-[-0.025em] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-neutral-500">
            {post.description}
          </p>

          <div className="mt-5 flex items-center gap-3 text-xs text-neutral-500">
            <span>{post.date}</span>
            <span
              aria-hidden="true"
              className="h-3 w-px bg-neutral-300 dark:bg-neutral-700"
            />
            <span>{post.readTime}</span>
          </div>
        </header>

        {/* COVER */}
        <div className="mt-12">
          <Cover src={post.image} alt={`${post.title} cover`} />
        </div>

        {/* ARTICLE */}
        <article className="mx-auto max-w-2xl pt-16 pb-24">
          <div className="space-y-16">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">
                  {section.heading}
                </h2>

                <div className="mt-6 space-y-6">
                  {section.blocks.map((block, i) => (
                    <BlockView key={i} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {post.cta && (
            <div className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800">
              <Link
                href={post.cta.href}
                className="text-[15px] font-medium underline underline-offset-4 decoration-neutral-400 transition-colors hover:decoration-neutral-950 dark:decoration-neutral-600 dark:hover:decoration-neutral-50"
              >
                {post.cta.label} →
              </Link>
            </div>
          )}
        </article>
      </div>

      {/* NEWER / OLDER */}
      <nav aria-label="Other releases" className="px-6 pb-32">
        <div className="mx-auto grid max-w-6xl border-t border-neutral-200 sm:grid-cols-2 dark:border-neutral-800">
          {older ? (
            <Link
              href={`/releases/${older.version}`}
              className="group py-8 pr-6"
            >
              <span className="text-xs text-neutral-500">Older</span>
              <span className="mt-2 block text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-neutral-500">
                {older.title}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {newer ? (
            <Link
              href={`/releases/${newer.version}`}
              className="group py-8 sm:border-l sm:border-neutral-200 sm:pl-6 sm:text-right dark:sm:border-neutral-800"
            >
              <span className="text-xs text-neutral-500">Newer</span>
              <span className="mt-2 block text-lg font-semibold tracking-[-0.01em] transition-colors group-hover:text-neutral-500">
                {newer.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </main>
  );
}
