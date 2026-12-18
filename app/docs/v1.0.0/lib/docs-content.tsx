import React from "react";
import Code from "../components/Code";

export type DocSection = {
  title: string;
  items: { title: string; slug: string; description?: string }[];
};

export const sections: DocSection[] = [
  {
    title: "GETTING STARTED",
    items: [
      { title: "Introduction", slug: "introduction" },
      { title: "Installation", slug: "installation" },
      { title: "Project structure", slug: "project-structure" },
      { title: "Quick start", slug: "quick-start" },
    ],
  },
  {
    title: "CORE CONCEPTS",
    items: [
      { title: "Application & server", slug: "application" },
      { title: "Routing & groups", slug: "routing" },
      { title: "Request context & replies", slug: "context-replies" },
      { title: "REST API", slug: "rest" },
      { title: "GraphQL", slug: "graphql" },
      { title: "Validation", slug: "validation" },
      { title: "Error handling", slug: "errors" },
    ],
  },
  {
    title: "MIDDLEWARE",
    items: [
      { title: "Overview", slug: "middleware" },
      { title: "Middleware Pipeline", slug: "middleware-pipeline" },
      { title: "CORS", slug: "cors" },
      { title: "Logger", slug: "logger" },
      { title: "Authentication", slug: "auth-middleware" },
    ],
  },
  {
    title: "ARCHITECTURE",
    items: [
      { title: "Modular architecture", slug: "modular" },
      { title: "Dependency injection", slug: "di" },
      { title: "CLI generators", slug: "cli" },
    ],
  },
  {
    title: "REAL-TIME COMMUNICATION",
    items: [{ title: "WebSockets", slug: "websockets" }],
  },
  {
    title: "DATABASE & CACHING",
    items: [
      { title: "Sequelize", slug: "sequelize" },
      { title: "Drizzle", slug: "drizzle" },
      { title: "Mongoose", slug: "mongoose" },
      { title: "Caching", slug: "caching" },
    ],
  },
  {
    title: "SECURITY",
    items: [
      { title: "JWT", slug: "jwt" },
      { title: "Cookies", slug: "cookies" },
    ],
  },
  {
    title: "INTEGRATIONS",
    items: [
      { title: "Cloudinary", slug: "cloudinary" },
      { title: "OpenAPI & Swagger", slug: "openapi" },
    ],
  },
  {
    title: "PRODUCTION",
    items: [
      { title: "Testing", slug: "testing" },
      { title: "Deployment", slug: "deployment" },
    ],
  },
  {
    title: "DEVELOPER TOOLS",
    items: [
      { title: "Overview", slug: "devtools" },
      { title: "GitHub Actions & CI/CD", slug: "github-actions" },
    ],
  },
  {
    title: "COMMUNITY",
    items: [
      { title: "MIT License", slug: "mit-license" },
      { title: "Code of conduct", slug: "code-of-conduct" },
      { title: "Contributing", slug: "contributing" },
      { title: "Security", slug: "security" },
      { title: "Developer", slug: "developer" },
    ],
  },
];

export const Note = ({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "warning" | "tip";
  title: string;
  children: React.ReactNode;
}) => (
  <aside className={`docs-note ${type}`}>
    <b>{title}</b>
    <div>{children}</div>
  </aside>
);
export const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="docs-h2">{children}</h2>
);
export const P = ({ children }: { children: React.ReactNode }) => (
  <p className="docs-p">{children}</p>
);
export const List = ({ children }: { children: React.ReactNode }) => (
  <ul className="docs-list">{children}</ul>
);

export const docs: Record<
  string,
  { title: string; eyebrow: string; description: string; body: React.ReactNode }
> = {
  introduction: {
    title: "Build with the instinct of a wolf.",
    eyebrow: "WELCOME TO LYKOSJS",
    description:
      "A lightweight, modular backend framework built for speed and developer experience — powered by Bun and TypeScript.",
    body: (
      <>
        <div className="docs-hero-art">
          <img src="/images/image-1.png" alt="LykosJS wolf identity" />
        </div>
        <H>What is LykosJS?</H>
        <P>
          LykosJS is a TypeScript-first backend framework with a lightweight
          HTTP core, explicit routing, modular application architecture,
          middleware pipelines, validation, and dependency injection. It is
          designed to keep the application surface understandable while giving
          larger codebases room to grow.
        </P>
        <div className="docs-feature-grid">
          <article>
            <b>01 / Fast foundation</b>
            <p>Bun runtime and Web-standard Request / Response primitives.</p>
          </article>
          <article>
            <b>02 / Modular by design</b>
            <p>
              Group controllers, routers, providers and services into focused
              modules.
            </p>
          </article>
          <article>
            <b>03 / Type-aware DX</b>
            <p>Typed context, fluent validation and predictable APIs.</p>
          </article>
        </div>
        <H>What ships in v1.0.0?</H>
        <List>
          <li>
            HTTP application and router with static and parameterized paths.
          </li>
          <li>
            REST and GraphQL starter templates from the official scaffolder.
          </li>
          <li>Middleware pipeline, CORS, logger and token authentication.</li>
          <li>
            Dependency injection modules, providers, controllers and routers.
          </li>
          <li>
            Fluent validation, structured HTTP errors and response helpers.
          </li>
          <li>
            Optional ecosystem packages for JWT, cookies, Cloudinary and
            OpenAPI.
          </li>
        </List>
        <Note title="Runtime requirement" type="info">
          The framework{" "}
          <a href="https://github.com/lykosjs/lykos/blob/main/README.md">
            README
          </a>{" "}
          specifies Bun 1.4 or newer. Use a compatible Bun release before
          creating or running a project.
        </Note>
        <H>Choose your path</H>
        <p className="docs-p">
          Start with <a href="/docs/v1.0.0/installation">installation</a>, then
          follow the REST or GraphQL guide depending on the template you
          selected.
        </p>
      </>
    ),
  },

  installation: {
    title: "Installation",
    eyebrow: "GETTING STARTED",
    description:
      "Create a new LykosJS application using the official CLI, choose between REST and GraphQL, and get your backend project running in minutes.",
    body: (
      <>
        <H>Prerequisites</H>
        <P>
          Before creating a LykosJS application, make sure you have Bun
          installed on your machine. LykosJS uses Bun as its runtime and package
          manager.
        </P>
        <Code lang="bash">{`bun --version`}</Code>
        <Note title="Bun is required" type="info">
          LykosJS applications are designed to run on Bun. Make sure Bun is
          installed and available in your terminal before continuing.
        </Note>

        <H>Create a new project</H>
        <P>
          The recommended way to get started is through the official
          <code> create-lykosjs </code> CLI. It scaffolds a ready-to-use
          application with a modular project structure.
        </P>
        <Code lang="bash">{`bun create lykosjs my-app`}</Code>
        <P>
          Replace <code>my-app</code> with your preferred project name. The CLI
          will ask you to choose the API style for your application.
        </P>

        <div className="docs-terminal">
          <div>
            <i />
            <i />
            <i />
            <span>Terminal · create-lykosjs</span>
          </div>
          <pre>{`🐺 LykosJS — Built for Speed. Designed for Scale.

? Which API are you ready to build with LykosJS? 🐺

  ❯ REST API — controllers, routes & validation rules
    GraphQL — schema-first with resolvers

  ↑/↓ to move · enter to select`}</pre>
        </div>

        <P>
          Select an API style using the arrow keys and press Enter. The CLI
          generates the corresponding project template.
        </P>

        <H>Choose an API template</H>
        <P>
          LykosJS provides two independent project templates. Choose the one
          that best fits your application's architecture.
        </P>

        <H>REST API</H>
        <P>
          The REST template provides a modular structure for building HTTP APIs,
          with controllers, routes, services, validation rules, schemas, and
          tests.
        </P>
        <Code lang="bash">{`bun create lykosjs my-app --template rest`}</Code>

        <H>GraphQL API</H>
        <P>
          The GraphQL template includes a schema-first setup with resolvers, a
          GraphQL executor, a request handler, and module-based organization.
        </P>
        <Code lang="bash">{`bun create lykosjs my-app --template graphql`}</Code>

        <P>You can also use the shorthand flags:</P>
        <Code lang="bash">{`# Create a REST application
bun create lykosjs my-app --rest

# Create a GraphQL application
bun create lykosjs my-app --graphql`}</Code>

        <H>Project structure</H>
        <P>
          The CLI generates a modular application structure. The exact files
          depend on the selected template.
        </P>
        <img
          className="docs-inline-image"
          src="/images/image-6.png"
          alt="LykosJS REST GraphQL project structure"
        />
        <H>REST project</H>
        <Code lang="text">{`my-app/
├── src/
│   ├── launch.ts
│   ├── modules.ts
│   └── modules/
│       └── users/
│           ├── users.controller.ts
│           ├── users.module.ts
│           ├── users.route.ts
│           ├── users.service.ts
│           ├── rules/
│           │   ├── create.ts
│           │   └── update.ts
│           ├── schemas/
│           │   └── user.schema.ts
│           └── tests/
│               ├── users.controller.test.ts
│               └── users.service.test.ts
├── package.json
├── tsconfig.json
├── .prettierrc
└── .gitignore`}</Code>

        <H>GraphQL project</H>
        <Code lang="text">{`my-app/
├── src/
│   ├── launch.ts
│   ├── modules.ts
│   ├── graphql/
│   │   ├── graphql.executor.ts
│   │   ├── graphql.handler.ts
│   │   ├── graphql.resolvers.ts
│   │   └── graphql.schema.ts
│   └── modules/
│       └── users/
│           ├── users.module.ts
│           ├── users.resolver.ts
│           ├── users.service.ts
│           ├── graphql-schema/
│           │   └── users.graphql
│           └── tests/
│               ├── users.resolver.test.ts
│               └── users.service.test.ts
└── package.json`}</Code>

        <H>Install dependencies</H>
        <P>
          Navigate to your newly created project directory and install its
          dependencies.
        </P>
        <Code lang="bash">{`cd my-app
bun install`}</Code>

        <H>Run the application</H>
        <P>
          Start your development server using the script provided by the
          generated project.
        </P>
        <Code lang="bash">{`bun run dev`}</Code>

        <P>
          The generated application listens on port <code>4000</code>. Open your
          browser or API client and visit:
        </P>
        <Code lang="text">{`http://localhost:4000`}</Code>

        <Note title="GraphQL endpoint" type="info">
          The GraphQL template registers its endpoint at
          <code> POST /graphql </code> and listens on port
          <code> 4000 </code> by default.
        </Note>

        <H>Install LykosJS in an existing project</H>
        <P>
          If you already have a Bun project, you can install the framework
          package directly instead of using the CLI.
        </P>
        <Code lang="bash">{`bun init
bun add lykosjs`}</Code>

        <P>
          Import the <code>Lykos</code> class from the
          <code> lykosjs </code> package to create your application.
        </P>
        <Code lang="typescript">{`import { Lykos } from "lykosjs";

const app = new Lykos();

app.GET("/", async (ctx, reply) => {
  return reply.send("Welcome to LykosJS 🐺");
});

app.listen(4000, () => {
  console.log("LykosJS is running at http://localhost:4000");
});`}</Code>
      </>
    ),
  },

  "project-structure": {
    title: "Project Structure",
    eyebrow: "GETTING STARTED",
    description:
      "Explore the REST and GraphQL project architectures generated by the LykosJS CLI, understand the purpose of each file, and see how modules, dependency injection, and request handling fit together.",
    body: (
      <>
        <P>
          LykosJS provides two starter templates: REST and GraphQL. Both follow
          a modular architecture, allowing you to organize application features
          independently while keeping the application entry point simple.
        </P>

        <H>REST architecture</H>
        <P>
          The REST template organizes each feature into a module. A typical
          feature contains a controller, router, service, validation rules,
          schemas, and tests.
        </P>

        <img
          className="docs-inline-image"
          src="/images/image-2.png"
          alt="LykosJS REST project structure"
        />

        <H>Directory structure</H>
        <Code lang="text">{`src/
├── launch.ts
├── modules.ts
└── modules/
    └── users/
        ├── users.controller.ts
        ├── users.module.ts
        ├── users.route.ts
        ├── users.service.ts
        ├── rules/
        │   ├── create.ts
        │   └── update.ts
        ├── schemas/
        │   └── user.schema.ts
        └── tests/
            ├── users.controller.test.ts
            └── users.service.test.ts`}</Code>

        <H>Application entry point</H>
        <P>
          The <code>launch.ts</code> file is the application entry point. It
          creates the LykosJS instance, registers the application modules,
          defines the root route, and starts the HTTP server.
        </P>
        <Code lang="typescript">{`import { Lykos } from 'lykosjs'
import { Modules } from './modules'

async function launch() {
  const app = new Lykos()

  app.GET('/', async (ctx, reply) => reply.send('Welcome to LykosJS 🐺'))

  app.modules(Modules)

  app.listen(4000, () => console.log('🐺 LykosJS is running at http://localhost:4000'))
}

launch().catch((error: unknown) => {
  console.error('🐺 [LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>

        <H>Module registration</H>
        <P>
          The <code>modules.ts</code> file provides a central registry for
          application modules. Add each feature module to the exported array so
          it can be registered with the application.
        </P>
        <Code lang="typescript">{`import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>

        <H>Feature module</H>
        <P>
          Each feature module extends <code>DIModule</code> and declares its
          providers, controllers, routers, and authentication configuration.
        </P>
        <P>
          The <code>bind()</code> function connects classes with their
          constructor dependencies, while <code>defineAuth()</code>
          defines the module's authentication configuration.
        </P>
        <Code lang="typescript">{`import {
  AuthMiddleware,
  bind,
  defineAuth,
  Lykos,
  DIModule,
} from 'lykosjs'

import { UsersService } from './users.service'
import { UsersController } from './users.controller'
import { UsersRouter } from './users.route'

export class UsersModule extends DIModule {
  override imports = []

  override providers = [UsersService]

  override controllers = [
    bind(UsersController, UsersService),
  ]

  override routers = [
    bind(UsersRouter, Lykos, UsersController, AuthMiddleware),
  ]

  override auth = defineAuth({
    verifier: UsersController,
    mode: 'bearer',
  })
}`}</Code>

        <H>Controller</H>
        <P>
          Controllers contain the request handlers for a feature. They receive
          their dependencies through constructor injection and delegate
          application operations to services.
        </P>
        <P>
          The REST starter uses <code>ContextHandler</code> to type its route
          handlers.
        </P>
        <Code lang="typescript">{`import type { ContextHandler } from 'lykosjs'
import type { UsersService } from './users.service'

export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  readonly create: ContextHandler = async (ctx, reply) => {
    // TODO: Implement creation logic.
    const result = await this.usersService.create()
  }

  readonly findAll: ContextHandler = async (ctx, reply) => {
    // TODO: Implement fetching all records.
    const result = await this.usersService.findAll()
  }

  readonly findOne: ContextHandler = async (ctx, reply) => {
    // TODO: Implement fetching a record by ID.
    const result = await this.usersService.findOne()
  }

  readonly update: ContextHandler = async (ctx, reply) => {
    // TODO: Implement updating a record.
    const result = await this.usersService.update()
  }

  readonly delete: ContextHandler = async (ctx, reply) => {
    // TODO: Implement deleting a record.
    const result = await this.usersService.delete()
  }

  verifyToken(token: string) {
    // TODO: Implement token verification.
    return null
  }
}`}</Code>
        <Note title="Starter implementation" type="info">
          The generated controller methods are placeholders. Implement the
          request handling, input extraction, and response handling required by
          your application. The <code>verifyToken()</code> method must also be
          implemented before it can verify authentication tokens.
        </Note>

        <H>Router</H>
        <P>
          The router registers HTTP endpoints and connects them to controller
          handlers. It also demonstrates how to organize public and protected
          routes using route groups and authentication middleware.
        </P>
        <Code lang="typescript">{`import type { Lykos } from 'lykosjs'
import { AuthMiddleware } from 'lykosjs'
import { UsersController } from './users.controller'

export class UsersRouter {
  constructor(
    private readonly app: Lykos,
    private readonly controller: UsersController,
    private readonly authMiddleware: AuthMiddleware,
  ) {}

  register(): void {
    // Public routes
    this.app.group('/api/users', (guest) => {
      guest.GET('/', this.controller.findAll)
      guest.GET('/:id', this.controller.findOne)
    })

    // Protected routes
    this.app.group(
      '/api/users',
      (auth) => {
        auth.POST('/', this.controller.create)
        auth.PUT('/:id', this.controller.update)
        auth.DELETE('/:id', this.controller.delete)
      },
      this.authMiddleware.middleware,
    )
  }
}`}</Code>

        <H>Service</H>
        <P>
          Services contain the application's business operations. The controller
          delegates its work to the service instead of embedding application
          logic inside request handlers.
        </P>
        <Code lang="typescript">{`export class UsersService {
  constructor() {}

  async create() {
    // TODO: Implement creation logic.
  }

  async findAll() {
    // TODO: Implement fetching all records.
  }

  async findOne() {
    // TODO: Implement fetching a record by ID.
  }

  async update() {
    // TODO: Implement updating a record.
  }

  async delete() {
    // TODO: Implement deleting a record.
  }
}`}</Code>

        <H>Validation rules</H>
        <P>
          The <code>rules/</code> directory contains validation definitions for
          feature inputs. The REST template demonstrates the framework's{" "}
          <code>defineSchema()</code>
          and <code>Validator</code> APIs.
        </P>
        <P>
          For example, <code>create.ts</code> defines the creation rule, while{" "}
          <code>update.ts</code> reuses that definition.
        </P>
        <Code lang="typescript">{`// rules/create.ts
import { defineSchema, Validator } from 'lykosjs'

export const CreateUserRule = defineSchema({
  // name: Validator.string(3, 50).required(),
  // email: Validator.string(3, 255).email().required(),
  // password: Validator.string(8, 40).required().confirmed(),
})`}</Code>
        <Code lang="typescript">{`// rules/update.ts
import { CreateUserRule } from './create'

export const UpdateUserRule = CreateUserRule`}</Code>
        <Note title="Customize your validation rules" type="info">
          The generated validation fields are commented out. Add the rules
          required by your application's input before using these schemas for
          validation.
        </Note>

        <H>Data schema</H>
        <P>
          The <code>schemas/</code> directory is dedicated to defining database
          schemas for each feature, which are used with the ORM to organize the
          data structure and specify fields and their types. The template
          currently includes a <code>UserSchema</code> class for defining the
          user schema.
        </P>
        <Code lang="typescript">{`// schemas/user.schema.ts
export class UserSchema {}`}</Code>

        <H>Tests</H>
        <P>
          The REST template includes separate tests for the controller and
          service, using Bun's test runner. The generated tests verify that the
          classes can be instantiated and expose their expected methods.
        </P>
        <Code lang="typescript">{`// tests/users.service.test.ts
import { describe, expect, test } from 'bun:test'
import { UsersService } from '../users.service'

describe('UsersService', () => {
  const usersService = new UsersService()

  test('should be defined', () => {
    expect(usersService).toBeDefined()
  })

  test('should expose all service methods', () => {
    expect(typeof usersService.create).toBe('function')
    expect(typeof usersService.findAll).toBe('function')
    expect(typeof usersService.findOne).toBe('function')
    expect(typeof usersService.update).toBe('function')
    expect(typeof usersService.delete).toBe('function')
  })
})`}</Code>

        <H>GraphQL architecture</H>
        <P>
          The GraphQL template follows the same feature-oriented organization
          but uses resolvers instead of REST controllers and routers.
        </P>
        <P>
          It also includes a GraphQL execution layer that collects module
          resolvers, builds a unified schema from GraphQL files, and handles
          incoming GraphQL requests.
        </P>

        <img
          className="docs-inline-image"
          src="/images/image-3.png"
          alt="LykosJS GraphQL project structure"
        />

        <H>Directory structure</H>
        <Code lang="text">{`src/
├── launch.ts
├── modules.ts
├── graphql/
│   ├── graphql.executor.ts
│   ├── graphql.handler.ts
│   ├── graphql.resolvers.ts
│   └── graphql.schema.ts
└── modules/
    └── users/
        ├── users.module.ts
        ├── users.resolver.ts
        ├── users.service.ts
        ├── graphql-schema/
        │   └── users.graphql
        └── tests/
            ├── users.resolver.test.ts
            └── users.service.test.ts`}</Code>

        <H>Application entry point</H>
        <P>
          The GraphQL entry point initializes the application modules, creates
          the resolver instances through dependency injection, builds the
          GraphQL schema, and registers the <code>POST /graphql</code> endpoint.
        </P>
        <Code lang="typescript">{`import { Lykos } from 'lykosjs'
import { Modules } from './modules'
import { GraphQLExecutor } from './graphql/graphql.executor'
import {
  GraphQLHandler,
  type GraphQLBody,
} from './graphql/graphql.handler'
import { createResolvers } from './graphql/graphql.resolvers'

async function launch() {
  const app = new Lykos()

  app.modules(Modules)

  // Resolvers are created through DI.
  const executor = new GraphQLExecutor(createResolvers(app))

  // Build the schema from module GraphQL files.
  await executor.initialize()

  const graphqlHandler = new GraphQLHandler(executor)

  app.GET('/', async (ctx, reply) =>
    reply.send('Welcome to LykosJS 🐺'),
  )

  app.POST('/graphql', async (ctx, reply) => {
    const body = await ctx.json<GraphQLBody>()

    const result = await graphqlHandler.handle(body)

    return reply.json(result)
  })

  app.listen(4000, () =>
    console.log('🐺 LykosJS is running at http://localhost:4000'),
  )
}

launch().catch((error: unknown) => {
  console.error('[LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>

        <H>Module registration</H>
        <P>
          Just like the REST template, GraphQL uses a central module registry.
        </P>
        <Code lang="typescript">{`// modules.ts
import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>

        <H>Feature module</H>
        <P>
          A GraphQL feature module registers its service and resolver as
          providers. The resolver receives its service through dependency
          injection.
        </P>
        <Code lang="typescript">{`import { UsersService } from './users.service'
import { UsersResolver } from './users.resolver'
import { DIModule, bind } from 'lykosjs'

export class UsersModule extends DIModule {
  override imports = []

  override providers = [
    UsersService,
    bind(UsersResolver, UsersService),
  ]
}`}</Code>

        <H>Service</H>
        <P>
          The service contains the operations used by GraphQL resolvers. Unlike
          the REST starter, the GraphQL service defines explicit input types and
          receives the relevant arguments for each operation.
        </P>
        <Code lang="typescript">{`// users.service.ts
export interface CreateUserInput {
  name: string
  email: string
  password: string
}

export interface UpdateUserInput {
  name?: string
  email?: string
  password?: string
}

export class UsersService {
  async create(input: CreateUserInput) {
    // Implement user creation.
  }

  async findAll() {
    // Implement fetching all users.
  }

  async findOne(id: string) {
    // Implement fetching a user by ID.
  }

  async update(id: string, input: UpdateUserInput) {
    // Implement updating a user.
  }

  async delete(id: string) {
    // Implement deleting a user.
  }
}`}</Code>

        <H>Resolver</H>
        <P>
          Resolvers connect GraphQL fields to application operations. Each
          resolver method delegates to the corresponding service method.
        </P>
        <P>
          The method names correspond to the fields defined in the GraphQL
          schema.
        </P>
        <Code lang="typescript">{`import type {
  CreateUserInput,
  UpdateUserInput,
  UsersService,
} from './users.service'

interface UserArgs {
  id: string
}

interface CreateUserArgs {
  input: CreateUserInput
}

interface UpdateUserArgs {
  id: string
  input: UpdateUserInput
}

export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  // Queries
  readonly users = async () => {
    return this.usersService.findAll()
  }

  readonly user = async (args: UserArgs) => {
    return this.usersService.findOne(args.id)
  }

  // Mutations
  readonly createUser = async (args: CreateUserArgs) => {
    return this.usersService.create(args.input)
  }

  readonly updateUser = async (args: UpdateUserArgs) => {
    return this.usersService.update(args.id, args.input)
  }

  readonly deleteUser = async (args: UserArgs) => {
    return this.usersService.delete(args.id)
  }
}`}</Code>

        <H>GraphQL schema</H>
        <P>
          Each feature can define its own <code>.graphql</code>
          file inside its <code>graphql-schema/</code> directory. The Users
          schema defines the user type, input types, queries, and mutations.
        </P>
        <Code lang="graphql">{`# graphql-schema/users.graphql

type User {
  id: ID!
  name: String!
  email: String!
  createdAt: String!
}

input CreateUserInput {
  name: String!
  email: String!
  password: String!
}

input UpdateUserInput {
  name: String
  email: String
  password: String
}

type Query {
  users: [User!]!
  user(id: ID!): User
}

type Mutation {
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User
  deleteUser(id: ID!): User
}`}</Code>

        <H>Resolver registration</H>
        <P>
          The <code>graphql.resolvers.ts</code> file creates resolver instances
          through the application's dependency injection container using{" "}
          <code>app.resolve()</code>. Register each feature's resolver here.
        </P>
        <Code lang="typescript">{`import type { Lykos } from 'lykosjs'
import { UsersModule } from '../modules/users/users.module'
import { UsersResolver } from '../modules/users/users.resolver'

export function createResolvers(app: Lykos): object[] {
  return [
    app.resolve(UsersModule, UsersResolver),
  ]
}`}</Code>

        <H>GraphQL schema builder</H>
        <P>
          The schema builder reads all <code>.graphql</code>
          files recursively from the modules directory. It combines their
          definitions into a single schema and merges fields belonging to the
          root types:
          <code> Query</code>, <code>Mutation</code>, and
          <code>Subscription</code>.
        </P>
        <P>
          Duplicate fields within the same root type cause schema construction
          to fail with an error.
        </P>
        <Code lang="typescript">{`import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildASTSchema,
  Kind,
  parse,
  type DefinitionNode,
  type FieldDefinitionNode,
  type GraphQLSchema,
  type ObjectTypeDefinitionNode,
} from 'graphql'

const MODULES_DIR = fileURLToPath(
  new URL('../modules', import.meta.url),
)

const ROOT_TYPES = ['Query', 'Mutation', 'Subscription']

export async function buildSchema(): Promise<GraphQLSchema> {
  const files = (
    await readdir(MODULES_DIR, { recursive: true })
  ).filter((file) => file.endsWith('.graphql'))

  const definitions: DefinitionNode[] = []

  const roots = new Map<
    string,
    {
      node: ObjectTypeDefinitionNode
      fields: FieldDefinitionNode[]
    }
  >()

  for (const file of files.sort()) {
    const document = parse(
      await readFile(join(MODULES_DIR, file), 'utf-8'),
    )

    for (const definition of document.definitions) {
      if (
        definition.kind !== Kind.OBJECT_TYPE_DEFINITION ||
        !ROOT_TYPES.includes(definition.name.value)
      ) {
        definitions.push(definition)
        continue
      }

      const root = roots.get(definition.name.value) ?? {
        node: definition,
        fields: [],
      }

      for (const field of definition.fields ?? []) {
        if (
          root.fields.some(
            (existing) => existing.name.value === field.name.value,
          )
        ) {
          throw new Error(
            \`GraphQL field "\${definition.name.value}.\${field.name.value}" is defined twice (\${file})\`,
          )
        }

        root.fields.push(field)
      }

      roots.set(definition.name.value, root)
    }
  }

  for (const { node, fields } of roots.values()) {
    definitions.push({ ...node, fields })
  }

  return buildASTSchema({
    kind: Kind.DOCUMENT,
    definitions,
  })
}`}</Code>

        <H>GraphQL executor</H>
        <P>
          The executor initializes the unified schema and combines the
          registered resolver methods into a root value. It then passes incoming
          operations and variables to the GraphQL execution function.
        </P>
        <Code lang="typescript">{`import {
  graphql,
  type ExecutionResult,
  type GraphQLSchema,
} from 'graphql'

import { buildSchema } from './graphql.schema'

type ResolverFn = (...args: unknown[]) => unknown

export class GraphQLExecutor {
  private schema!: GraphQLSchema

  private rootValue: Record<string, ResolverFn> = {}

  constructor(private readonly resolvers: object[]) {}

  async initialize() {
    this.schema = await buildSchema()
    this.rootValue = this.mergeResolvers()
  }

  execute(
    source: string,
    variables?: Record<string, unknown>,
  ): Promise<ExecutionResult> {
    return graphql({
      schema: this.schema,
      source,
      rootValue: this.rootValue,
      variableValues: variables,
    })
  }

  private mergeResolvers(): Record<string, ResolverFn> {
    const root: Record<string, ResolverFn> = {}
    const owners = new Map<string, object>()

    for (const resolver of this.resolvers) {
      let target: object | null = resolver

      while (target && target !== Object.prototype) {
        for (const name of Object.getOwnPropertyNames(target)) {
          const descriptor = Object.getOwnPropertyDescriptor(
            target,
            name,
          )

          if (
            name === 'constructor' ||
            typeof descriptor?.value !== 'function'
          ) {
            continue
          }

          const owner = owners.get(name)

          if (owner === resolver) continue

          if (owner !== undefined) {
            throw new Error(
              \`GraphQL resolver "\${name}" is defined in more than one resolver\`,
            )
          }

          owners.set(name, resolver)

          root[name] = (
            descriptor.value as ResolverFn
          ).bind(resolver)
        }

        target = Object.getPrototypeOf(target)
      }
    }

    return root
  }
}`}</Code>

        <H>GraphQL request handler</H>
        <P>
          The handler validates the incoming request body before forwarding the
          query and optional variables to the executor.
        </P>
        <Code lang="typescript">{`import type { GraphQLExecutor } from './graphql.executor'

export interface GraphQLBody {
  query: string
  variables?: Record<string, unknown>
}

export class GraphQLHandler {
  constructor(
    private readonly executor: GraphQLExecutor,
  ) {}

  async handle(body: GraphQLBody) {
    if (
      typeof body?.query !== 'string' ||
      body.query.trim() === ''
    ) {
      return {
        errors: [{ message: 'GraphQL query is required' }],
      }
    }

    return this.executor.execute(
      body.query,
      body.variables,
    )
  }
}`}</Code>

        <H>Tests</H>
        <P>
          The GraphQL template includes tests for both services and resolvers
          using Bun's test runner.
        </P>
        <P>
          The service tests verify the current placeholder methods resolve with{" "}
          <code>undefined</code>. The resolver tests use mocked service methods
          to verify that queries and mutations delegate the expected arguments,
          return service results, and propagate service errors.
        </P>
        <Code lang="typescript">{`// tests/users.service.test.ts
import { describe, expect, it, beforeEach } from 'bun:test'
import { UsersService } from '../users.service'

describe('UsersService', () => {
  let service: UsersService

  beforeEach(() => {
    service = new UsersService()
  })

  it('should resolve create with undefined', async () => {
    await expect(
      service.create({
        name: 'Zen',
        email: 'zen@example.com',
        password: 'password123',
      }),
    ).resolves.toBeUndefined()
  })

  it('should resolve findAll with undefined', async () => {
    await expect(service.findAll()).resolves.toBeUndefined()
  })

  it('should resolve findOne with undefined', async () => {
    await expect(
      service.findOne('user-1'),
    ).resolves.toBeUndefined()
  })

  it('should resolve update with undefined', async () => {
    await expect(
      service.update('user-1', { name: 'Updated Zen' }),
    ).resolves.toBeUndefined()
  })

  it('should resolve delete with undefined', async () => {
    await expect(
      service.delete('user-1'),
    ).resolves.toBeUndefined()
  })
})`}</Code>

        <Note title="GraphQL endpoint" type="info">
          The generated GraphQL application registers its endpoint at{" "}
          <code>POST /graphql</code> and listens on port <code>4000</code> by
          default.
        </Note>

        <H>REST vs. GraphQL</H>
        <P>
          Both templates use LykosJS modules and dependency injection, but they
          organize request handling differently.
        </P>
        <List>
          <li>
            <b>REST:</b> Uses controllers and routers to register HTTP endpoints
            and handle requests.
          </li>
          <li>
            <b>GraphQL:</b> Uses resolvers to map GraphQL fields to service
            operations.
          </li>
          <li>
            <b>Shared concept:</b> Both templates organize application
            functionality into modules and delegate business operations to
            services.
          </li>
        </List>

        <Note title="Keep responsibilities separate" type="tip">
          Keep request handling in REST controllers or GraphQL resolvers, route
          registration in REST routers, and reusable application operations in
          services. This separation makes individual features easier to maintain
          and test.
        </Note>
      </>
    ),
  },

  "quick-start": {
    title: "Your first server",
    eyebrow: "GETTING STARTED",
    description:
      "Create an application, register your first route and start an HTTP server.",
    body: (
      <>
        <Code>{`import { Lykos } from 'lykosjs'

const app = new Lykos()

app.GET('/', async (ctx, reply) => reply.send('Welcome to LykosJS 🐺'))

app.listen(4000, () => console.log('LykosJS running at http://localhost:4000'))`}</Code>
        <P>
          Run your entry file with Bun. Each route handler receives a request
          context and a response helper. A handler must return a standard
          <code> Response</code>, either directly or through one of the built-in
          response methods.
        </P>
        <Code lang="bash">{`bun run src/launch.ts`}</Code>
        <H>Add a module collection</H>
        <P>
          LykosJS includes a dependency injection system that lets you organize
          your application into modules. Register your module collection using
          <code> app.modules()</code> before starting the server.
        </P>
        <Code>{`import { Lykos } from 'lykosjs'
import { Modules } from './modules'

const app = new Lykos()

app.modules(Modules)

app.listen(4000)`}</Code>
        <Note title="Important handler contract" type="warning">
          Every route handler must return a standard <code>Response</code>.
          Returning a plain object or leaving a handler without a response
          results in an HTTP 500 error. Use <code>reply.json()</code>,
          <code>reply.send()</code>, a status helper such as{" "}
          <code>reply.OK()</code>, or return another standard{" "}
          <code>Response</code>.
        </Note>
      </>
    ),
  },

  application: {
    title: "Application & server",
    eyebrow: "CORE CONCEPTS",
    description:
      "The Lykos class is the application entry point. It manages route registration, middleware, dependency injection, Socket.IO integration and HTTP server startup.",
    body: (
      <>
        <H>Application instance</H>
        <P>
          Every Lykos application starts with a new instance of the
          <code> Lykos</code> class. The instance owns its router, middleware
          registry, dependency injection container and module loader.
        </P>
        <Code>{`import { Lykos } from 'lykosjs'

const app = new Lykos()`}</Code>
        <P>
          Create the application once and use the same instance to register
          routes, configure middleware, load modules and start the HTTP server.
        </P>

        <H>Register global middleware</H>
        <P>
          Use <code>app.use()</code> to register middleware that should run for
          application routes. Global middleware is added to the middleware
          pipeline when a route is registered.
        </P>
        <Code>{`app.use(async (ctx, reply, next) => {
  console.log(\`[Request] \${ctx.method} \${ctx.path}\`)
  return next()
})`}</Code>
        <Note title="Middleware registration order" type="warning">
          Register global middleware before defining routes. Middleware
          registered afterward is not automatically added to routes that have
          already been registered.
        </Note>

        <H>Register routes</H>
        <P>
          The application exposes methods for registering HTTP routes. Each
          method accepts a path, a handler and optional route-specific
          middleware.
        </P>
        <Code>{`app.GET('/', async (ctx, reply) => {
  return reply.OK({
    message: 'Welcome to LykosJS'
  })
})

app.POST('/users', createUserHandler)
app.PUT('/users/:id', updateUserHandler)
app.PATCH('/users/:id', patchUserHandler)
app.DELETE('/users/:id', deleteUserHandler)`}</Code>
        <P>
          Route handlers receive the request context and reply object. They must
          return a standard <code>Response</code> object. Returning{" "}
          <code>undefined</code> or another value results in an HTTP 500
          response.
        </P>

        <H>Organize routes with groups</H>
        <P>
          Use <code>app.group()</code> to organize related routes under a shared
          URL prefix. You can also provide middleware that applies to the routes
          registered inside the group.
        </P>
        <Code>{`app.group('/api/users', (group) => {
  group.GET('/', getUsersHandler)
  group.GET('/:id', getUserHandler)
}, authMiddleware)`}</Code>
        <P>
          The group prefix is combined with each route path, while group
          middleware is included in the registered routes' middleware pipeline.
        </P>

        <H>Load application modules</H>
        <P>
          The <code>modules()</code> method loads dependency injection modules
          and their registered providers, controllers and routers. It also makes
          the application instance available through the dependency injection
          container.
        </P>
        <Code>{`app.modules([
  UsersModule,
  AuthModule,
])`}</Code>
        <P>
          Load your modules before starting the server so their registered
          routes and dependencies are available to the application.
        </P>

        <H>Initialize Socket.IO</H>
        <P>
          Lykos provides a Socket.IO integration through
          <code> app.socketIO()</code>. It initializes the Socket.IO server
          using the Bun Socket.IO engine and returns the Socket.IO server
          instance.
        </P>
        <Code>{`const io = app.socketIO({
  cors: {
    origin: 'https://app.example.com'
  }
})`}</Code>
        <P>
          Calling <code>socketIO()</code> again returns the existing Socket.IO
          instance rather than creating another one. You can also pass the
          instance through the module context when loading modules.
        </P>

        <H>Inspect registered routes</H>
        <P>
          Use <code>readRoutes()</code> to retrieve the application's registered
          route metadata. It returns a read-only array of registered routes.
        </P>
        <Code>{`const routes = app.readRoutes()

console.log(routes)`}</Code>

        <H>Start the HTTP server</H>
        <P>
          Once your application is configured, call
          <code> listen()</code> to start the HTTP server. Lykos uses
          <code> Bun.serve()</code> internally.
        </P>
        <Code>{`const server = app.listen(4000, () => {
  console.log('Server ready at http://localhost:4000')
})`}</Code>
        <P>
          The default port is <code>4000</code>. The callback is optional and
          runs after the server has been created. The method returns the Bun
          server instance.
        </P>

        <H>Application API reference</H>
        <P>
          The following methods are available on a Lykos application instance:
        </P>
        <ul className="docs-list">
          <li>
            <code>GET(path, handler, ...middlewares)</code> — register a GET
            route.
          </li>
          <li>
            <code>POST(path, handler, ...middlewares)</code> — register a POST
            route.
          </li>
          <li>
            <code>PUT(path, handler, ...middlewares)</code> — register a PUT
            route.
          </li>
          <li>
            <code>PATCH(path, handler, ...middlewares)</code> — register a PATCH
            route.
          </li>
          <li>
            <code>DELETE(path, handler, ...middlewares)</code> — register a
            DELETE route.
          </li>
          <li>
            <code>HEAD(path, handler, ...middlewares)</code> and
            <code> OPTIONS(path, handler, ...middlewares)</code> — register HEAD
            and OPTIONS routes.
          </li>
          <li>
            <code>use(middleware)</code> — register global middleware.
          </li>
          <li>
            <code>group(prefix, callback, ...middlewares)</code> — register
            routes under a shared prefix.
          </li>
          <li>
            <code>modules(classes, context?)</code> — load dependency injection
            modules.
          </li>
          <li>
            <code>resolve(moduleClass, token)</code> — resolve a dependency from
            a loaded module.
          </li>
          <li>
            <code>socketIO(options?)</code> — initialize or retrieve the
            Socket.IO integration.
          </li>
          <li>
            <code>readRoutes()</code> — inspect registered route metadata.
          </li>
          <li>
            <code>listen(port?, callback?)</code> — start the HTTP server.
          </li>
        </ul>

        <Note title="Configure first, listen last" type="tip">
          Register global middleware, routes, groups, modules and Socket.IO
          integration before calling <code>listen()</code>. This ensures the
          application is configured before it starts accepting requests.
        </Note>
      </>
    ),
  },

  rest: {
    title: "REST API",
    eyebrow: "CORE CONCEPTS",
    description:
      "Build structured REST APIs with modules, routers, controllers, services, authentication, middleware and validation schemas.",
    body: (
      <>
        <H>Understanding the REST architecture</H>
        <P>
          LykosJS provides a module-oriented REST architecture that separates
          HTTP routing, request handling, business logic and dependency
          management. Instead of placing every operation inside route handlers,
          the REST starter organizes features into dedicated classes.
        </P>
        <P>A typical REST feature follows this structure:</P>
        <Code>{`UsersModule
  ├── UsersRouter
  ├── UsersController
  ├── UsersService
  ├── UserSchema
  └── rules/
      ├── create.ts
      └── update.ts`}</Code>
        <P>Each layer has a specific responsibility:</P>
        <List>
          <li>
            <code>Module</code> — declares dependencies, providers, controllers,
            routers and authentication configuration.
          </li>
          <li>
            <code>Router</code> — registers HTTP methods, paths and route-level
            middleware.
          </li>
          <li>
            <code>Controller</code> — handles incoming requests and coordinates
            feature operations.
          </li>
          <li>
            <code>Service</code> — contains reusable business operations.
          </li>
          <li>
            <code>Schema</code> — represents a database's schema definition.
          </li>
          <li>
            <code>Rules</code> — defines validation schemas for incoming data.
          </li>
        </List>

        <H>How a REST request flows</H>
        <P>
          A request enters the HTTP server, matches a registered route and
          passes through its middleware pipeline before reaching the route
          handler. In the REST architecture, the router connects that request to
          a controller method, which delegates operations to a service.
        </P>
        <img
          className="docs-inline-image"
          src="/images/image-4.png"
          alt="LykosJS REST request flow"
        />
        <List>
          <li>The HTTP server receives the incoming request.</li>
          <li>The router matches the HTTP method and URL path.</li>
          <li>
            Global, group and route-level middleware execute through the
            middleware pipeline.
          </li>
          <li>
            The controller handles the request and coordinates the operation.
          </li>
          <li>The service performs the requested business operation.</li>
          <li>The controller returns a Response to the client.</li>
        </List>

        <H>1. Modules: organize REST features</H>
        <P>
          Modules are the main organizational unit of a LykosJS application. A
          module declares which classes belong to a feature and how they
          participate in dependency injection.
        </P>
        <P>
          The REST starter uses <code>DIModule</code> to define feature modules.
          For example, a users module can register its service, controller and
          router:
        </P>
        <Code lang="ts">{`import {
  AuthMiddleware,
  bind,
  defineAuth,
  Lykos,
  DIModule,
} from 'lykosjs'

import { UsersService } from './users.service'
import { UsersController } from './users.controller'
import { UsersRouter } from './users.route'

export class UsersModule extends DIModule {
  override imports = []

  override providers = [UsersService]

  override controllers = [bind(UsersController, UsersService)]

  override routers = [bind(UsersRouter, Lykos, UsersController, AuthMiddleware)]

  override auth = defineAuth({ verifier: UsersController, mode: 'bearer' })
}`}</Code>
        <P>The module uses several registration properties:</P>
        <List>
          <li>
            <code>imports</code> — modules required by this module.
          </li>
          <li>
            <code>providers</code> — classes registered as dependency injection
            providers.
          </li>
          <li>
            <code>controllers</code> — controller classes and their
            dependencies.
          </li>
          <li>
            <code>routers</code> — router classes responsible for registering
            routes.
          </li>
          <li>
            <code>auth</code> — authentication configuration for the module.
          </li>
        </List>
        <P>
          The <code>bind()</code> helper describes the dependencies required by
          a class. The module loader resolves these dependencies when loading
          the module and registers its router.
        </P>
        <P>
          The <code>defineAuth()</code> configuration in this example declares a
          bearer authentication mode and uses <code>UsersController</code> as
          its verifier.
        </P>
        <Note title="Keep features independent" type="tip">
          Create separate modules for independent application features. This
          keeps their providers, controllers, routers and authentication
          configuration organized.
        </Note>

        <H>2. Routers: define HTTP endpoints</H>
        <P>
          A router class connects HTTP endpoints to controller methods. It is
          responsible for defining paths, HTTP methods and middleware, rather
          than implementing business operations.
        </P>
        <P>
          The REST starter uses the <code>Lykos</code> instance, a controller
          and an authentication middleware as dependencies of its router.
        </P>
        <Code lang="ts">{`import type { Lykos } from 'lykosjs'
import { AuthMiddleware } from 'lykosjs'
import { UsersController } from './users.controller'

export class UsersRouter {
  constructor(
    private readonly app: Lykos,
    private readonly controller: UsersController,
    private readonly authMiddleware: AuthMiddleware,
  ) {}

  register(): void {
    // Public routes
    this.app.group('/api/users', (guest) => {
      guest.GET('/', this.controller.findAll)
      guest.GET('/:id', this.controller.findOne)
    })

    // Protected routes
    this.app.group(
      '/api/users',
      (auth) => {
        auth.POST('/', this.controller.create)
        auth.PUT('/:id', this.controller.update)
        auth.DELETE('/:id', this.controller.delete)
      },
      this.authMiddleware.middleware,
    )
  }
}`}</Code>
        <P>This example separates user endpoints into two groups:</P>
        <List>
          <li>
            Public endpoints: retrieving all users and retrieving a user by ID.
          </li>
          <li>Protected endpoints: creating, updating and deleting users.</li>
        </List>
        <P>
          The <code>group()</code> method applies a shared URL prefix to the
          routes registered inside its callback. Middleware passed as the third
          argument is included in the registered routes' middleware pipeline.
        </P>
        <P>
          The route parameter <code>:id</code> represents a dynamic URL segment.
          It is available through the request context's <code>params</code>{" "}
          object.
        </P>
        <Note title="Keep routers focused" type="tip">
          Routers should describe how requests reach controllers. Keep business
          operations out of router registration code.
        </Note>

        <H>3. Controllers: handle requests</H>
        <P>
          Controllers are responsible for handling incoming requests. They
          receive the request context and reply object, then call the
          appropriate service method.
        </P>
        <P>
          In the REST starter, controller handlers are defined as properties
          typed with <code>ContextHandler</code>. This allows them to be passed
          directly to router registration methods.
        </P>
        <Code lang="ts">{`import type { ContextHandler } from 'lykosjs'
import type { UsersService } from './users.service'

export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  readonly create: ContextHandler = async (ctx, reply) => {
    const result = await this.usersService.create()

    // Return a Response after implementing the operation.
  }

  readonly findAll: ContextHandler = async (ctx, reply) => {
    const result = await this.usersService.findAll()

    // Return a Response after implementing the operation.
  }

  readonly findOne: ContextHandler = async (ctx, reply) => {
    const result = await this.usersService.findOne()

    // Return a Response after implementing the operation.
  }

  readonly update: ContextHandler = async (ctx, reply) => {
    const result = await this.usersService.update()

    // Return a Response after implementing the operation.
  }

  readonly delete: ContextHandler = async (ctx, reply) => {
    const result = await this.usersService.delete()

    // Return a Response after implementing the operation.
  }
}`}</Code>
        <P>
          A controller can access request information through
          <code> ctx</code> and construct responses through
          <code> reply</code>. For example, the context exposes request
          parameters, query parameters, headers and request body parsing
          methods.
        </P>
        <Code lang="ts">{`// Read a dynamic route parameter
const userId = ctx.params.id

// Read a query parameter
const page = ctx.query.get('page')

// Parse a JSON request body
const body = await ctx.json<{
  name: string
  email: string
}>()

// Return a successful response
return reply.OK({
  message: 'Users retrieved successfully',
  data: result,
})`}</Code>
        <P>
          These are the available request and response interfaces. The actual
          business logic and response structure are defined by your application.
        </P>
        <Note title="Handlers must return a Response" type="warning">
          Every route handler must return a standard
          <code> Response</code> object. Calling a service and assigning its
          result to a variable is not enough. Returning <code>undefined</code>{" "}
          or a plain object results in an HTTP 500 response.
        </Note>

        <H>4. Services: isolate business logic</H>
        <P>
          Services contain the operations used by controllers. They help keep
          business logic separate from HTTP request handling and allow
          operations to be reused across different parts of an application.
        </P>
        <P>
          The REST starter generates a service class with common CRUD operation
          placeholders:
        </P>
        <Code lang="ts">{`export class UsersService {
  constructor() {}

  async create() {
    // Implement creation logic.
  }

  async findAll() {
    // Implement fetching all records.
  }

  async findOne() {
    // Implement fetching a record by ID.
  }

  async update() {
    // Implement updating a record.
  }

  async delete() {
    // Implement deleting a record.
  }
}`}</Code>
        <P>
          These methods are starter placeholders. You implement their actual
          operations, such as interacting with a database or applying business
          rules.
        </P>
        <P>
          Controllers call these methods through constructor injection. This
          keeps the controller independent of the service's internal
          implementation.
        </P>

        <H>5. Authentication and protected routes</H>
        <P>
          The REST starter can configure authentication at the module level
          using <code>defineAuth()</code>. In the users example, the module
          declares bearer authentication and identifies the controller used as
          the token verifier.
        </P>
        <Code lang="ts">{`override auth = defineAuth({ verifier: UsersController, mode: 'bearer' })`}</Code>
        <P>
          The router receives <code>AuthMiddleware</code>
          through dependency injection and applies its
          <code> middleware</code> property to protected route groups.
        </P>
        <Code lang="ts">{`this.app.group(
  '/api/users',
  (auth) => {
    auth.POST('/', this.controller.create)
    auth.PUT('/:id', this.controller.update)
    auth.DELETE('/:id', this.controller.delete)
  },
  this.authMiddleware.middleware,
)`}</Code>
        <P>
          The controller exposes a <code>verifyToken()</code>
          method in the starter as the verifier entry point. You must implement
          the token verification logic for your application's authentication
          system.
        </P>
        <Note title="Authentication requires implementation" type="warning">
          The generated starter provides the authentication configuration and
          middleware wiring. Token verification is still an application
          responsibility when the generated verifier contains a TODO
          placeholder.
        </Note>

        <H>6. Validation schemas</H>
        <P>
          LykosJS provides <code>defineSchema()</code> and
          <code>Validator</code> for defining validation rules. The REST starter
          separates create and update rules into dedicated files.
        </P>
        <P>A create-user schema can define rules for individual fields:</P>
        <Code lang="ts">{`import { defineSchema, Validator } from 'lykosjs'

export const CreateUserRule = defineSchema({
  name: Validator.string(3, 50).required(),
  email: Validator.string(3, 255).email().required(),
  password: Validator.string(8, 40).required().confirmed(),
})`}</Code>
        <P>The available examples demonstrate these validation operations:</P>
        <List>
          <li>
            <code>Validator.string(min, max)</code> — define string length
            constraints.
          </li>
          <li>
            <code>.required()</code> — mark a field as required.
          </li>
          <li>
            <code>.email()</code> — apply email validation.
          </li>
          <li>
            <code>.confirmed()</code> — enable the confirmed validation rule.
          </li>
        </List>
        <P>You can reuse the create schema when defining update rules:</P>
        <Code lang="ts">{`import { CreateUserRule } from './create'

export const UpdateUserRule = CreateUserRule`}</Code>
        <P>
          This example exports the same schema under a separate update-rule
          name. If your update operation requires different validation rules,
          define a separate schema instead.
        </P>
        <Note title="Define rules and apply them" type="info">
          A schema definition describes validation rules. The generated
          starter's commented examples do not demonstrate automatic validation
          inside controllers. Make sure your request-handling flow actually
          applies the schema before relying on its rules.
        </Note>

        <H>7. Schema organization</H>
        <P>
          The starter also provides a dedicated schema file for feature-level
          data definitions. For example:
        </P>
        <Code lang="ts">{`export class UserSchema {}`}</Code>
        <P>
          This generated class is currently empty. You can use the file as the
          starting point for your own user-related schema implementation. The
          actual database model and persistence behavior depend on the
          implementation you add.
        </P>

        <H>8. Testing controllers and services</H>
        <P>
          The REST starter includes tests written with
          <code> bun:test</code>. Its initial tests verify that controller and
          service instances can be created and that their expected methods are
          available.
        </P>
        <P>
          A controller test can instantiate the controller with its service
          dependency:
        </P>
        <Code lang="ts">{`import { describe, expect, test } from 'bun:test'
import { UsersController } from '../users.controller'
import { UsersService } from '../users.service'

describe('UsersController', () => {
  const usersController = new UsersController(
    new UsersService(),
  )

  test('should be defined', () => {
    expect(usersController).toBeDefined()
  })

  test('should expose all route handlers', () => {
    expect(typeof usersController.create).toBe('function')
    expect(typeof usersController.findAll).toBe('function')
    expect(typeof usersController.findOne).toBe('function')
    expect(typeof usersController.update).toBe('function')
    expect(typeof usersController.delete).toBe('function')
  })
})`}</Code>
        <P>
          The service test follows the same approach, checking that the service
          instance and its CRUD methods exist. These generated tests are basic
          structure checks, not complete tests of database operations,
          authentication or request validation.
        </P>
        <P>Run the project's tests with:</P>
        <Code lang="bash">{`bun test`}</Code>

        <H>9. Register application modules</H>
        <P>
          After defining your feature modules, collect them in a central module
          registry. This makes it easier to load the application's features from
          one place.
        </P>
        <Code lang="ts">{`import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>
        <P>
          The application entry point creates the Lykos instance, registers
          modules and starts the server.
        </P>
        <Code lang="ts">{`import { Lykos } from 'lykosjs'
import { Modules } from './modules'

async function launch() {
  const app = new Lykos()

  app.GET('/', async (ctx, reply) => reply.send('Welcome to LykosJS 🐺'))

  app.modules(Modules)

  app.listen(4000, () => console.log('🐺 LykosJS is running at http://localhost:4000'))
}

launch().catch((error: unknown) => {
  console.error('🐺 [LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>
        <P>
          Calling <code>app.modules(Modules)</code> loads the declared modules,
          resolves their dependencies and registers their routers. The server
          starts afterward with <code>app.listen()</code>.
        </P>

        <H>10. REST starter development workflow</H>
        <P>
          The generated project provides the initial structure, but the feature
          implementation remains yours. A typical development workflow looks
          like this:
        </P>
        <List>
          <li>Generate a REST project using the LykosJS CLI.</li>
          <li>Define the feature module and register its dependencies.</li>
          <li>
            Create router endpoints and organize public and protected routes.
          </li>
          <li>Implement controller handlers and their response handling.</li>
          <li>Implement service methods and business operations.</li>
          <li>Define validation rules for incoming data.</li>
          <li>
            Configure authentication and implement token verification when
            required.
          </li>
          <li>Write tests for the implemented behavior.</li>
          <li>Register the modules and start the application.</li>
        </List>

        <H>REST architecture best practices</H>
        <List>
          <li>Keep route registration inside router classes.</li>
          <li>
            Keep request handling and response construction inside controllers.
          </li>
          <li>Keep reusable business operations inside services.</li>
          <li>Use modules to organize feature dependencies.</li>
          <li>
            Apply authentication middleware only to routes that require
            protection.
          </li>
          <li>
            Define validation rules separately from controller implementation.
          </li>
          <li>
            Always return a valid <code>Response</code> from route handlers.
          </li>
          <li>
            Test actual feature behavior in addition to checking that classes
            and methods exist.
          </li>
        </List>

        <Note title="Start small, scale by feature" type="tip">
          You do not need to create a module, router, controller and service for
          every small endpoint. Use inline handlers for simple routes, then
          introduce the REST structure as your application grows.
        </Note>
      </>
    ),
  },

  graphql: {
    title: "GraphQL",
    eyebrow: "CORE CONCEPTS",
    description:
      "Build schema-first GraphQL APIs with modular schema definitions, dependency-injected resolvers, feature services and a dedicated execution pipeline.",
    body: (
      <>
        <H>Understanding GraphQL in LykosJS</H>
        <P>
          LykosJS provides a schema-first GraphQL starter built around the{" "}
          <code>graphql</code> package. Instead of defining API fields directly
          in TypeScript, you describe your API using GraphQL schema definition
          language (SDL) and implement the corresponding resolver methods in
          TypeScript.
        </P>
        <P>
          The starter separates the GraphQL runtime from application features.
          The runtime handles schema construction, resolver registration and
          query execution, while feature modules contain their own schemas,
          resolvers and services.
        </P>
        <img
          className="docs-inline-image"
          src="/images/image-5.png"
          alt="LykosJS GraphQL architecture"
        />
        <Code lang="text">{`src/
├── graphql/
│   ├── graphql.executor.ts
│   ├── graphql.handler.ts
│   ├── graphql.resolvers.ts
│   └── graphql.schema.ts
│
├── modules/
│   └── users/
│       ├── users.module.ts
│       ├── users.resolver.ts
│       ├── users.service.ts
│       └── graphql-schema/
│           └── users.graphql
│
├── modules.ts
└── launch.ts`}</Code>
        <P>
          This architecture allows different application modules to contribute
          fields to a shared GraphQL schema without placing every type and
          resolver in one large file.
        </P>

        <H>1. Create a GraphQL project</H>
        <P>Start by running the LykosJS project creation command:</P>
        <Code lang="bash">{`bun create lykosjs my-app`}</Code>

        <P>
          During the interactive setup, select
          <code> GraphQL — schema-first with resolvers</code>. You can also
          select the GraphQL template directly without using the interactive
          selection:
        </P>
        <Code lang="bash">{`bun create lykosjs my-app --template graphql`}</Code>
        <P>
          The generated project includes the GraphQL runtime, an example feature
          module, resolver and service files, and a ready-to-configure
          application entry point.
        </P>

        <H>2. Understand the GraphQL runtime</H>
        <P>
          The GraphQL runtime consists of four dedicated files. Each file
          handles a different part of the request lifecycle.
        </P>

        <List>
          <li>
            <code>graphql.schema.ts</code> — discovers and merges feature
            GraphQL schema files and builds the executable GraphQL schema.
          </li>
          <li>
            <code>graphql.resolvers.ts</code> — resolves feature resolver
            instances through the Lykos dependency injection container.
          </li>
          <li>
            <code>graphql.executor.ts</code> — initializes the schema, collects
            resolver methods and executes GraphQL operations.
          </li>
          <li>
            <code>graphql.handler.ts</code> — validates the incoming GraphQL
            request body and delegates execution to the executor.
          </li>
        </List>

        <H>3. Define schemas with GraphQL SDL</H>
        <P>
          LykosJS follows a schema-first approach. You define GraphQL types,
          queries, mutations and input objects in <code>.graphql</code> files
          instead of constructing the schema through TypeScript classes.
        </P>
        <P>
          For example, the users feature defines its data type and available
          operations in
          <code> users.graphql</code>:
        </P>
        <Code lang="graphql">{`type User {
  id: ID!
  name: String!
  email: String!
  createdAt: String!
}

input CreateUserInput {
  name: String!
  email: String!
  password: String!
}

input UpdateUserInput {
  name: String
  email: String
  password: String
}

type Query {
  users: [User!]!
  user(id: ID!): User
}

type Mutation {
  createUser(input: CreateUserInput!): User!
  updateUser(id: ID!, input: UpdateUserInput!): User
  deleteUser(id: ID!): User
}`}</Code>
        <P>This schema describes the GraphQL API contract:</P>
        <List>
          <li>
            <code>User</code> defines the fields returned by user-related
            operations.
          </li>
          <li>
            <code>CreateUserInput</code> describes the required input for
            creating a user.
          </li>
          <li>
            <code>UpdateUserInput</code> describes the optional fields accepted
            when updating a user.
          </li>
          <li>
            <code>Query</code> defines read operations.
          </li>
          <li>
            <code>Mutation</code> defines operations that modify application
            data.
          </li>
        </List>
        <P>
          GraphQL types define the shape of the API, while resolver methods
          provide the actual implementation for the fields exposed by the
          schema.
        </P>

        <H>4. Organize schemas by feature</H>
        <P>
          Each feature can maintain its own
          <code> .graphql</code> file inside its module directory. The GraphQL
          schema builder recursively discovers these files under{" "}
          <code>src/modules</code>.
        </P>
        <Code lang="text">{`src/modules/
├── users/
│   └── graphql-schema/
│       └── users.graphql
│
├── posts/
│   └── graphql-schema/
│       └── posts.graphql
│
└── comments/
    └── graphql-schema/
        └── comments.graphql`}</Code>
        <P>
          The schema builder reads the discovered files, parses their
          definitions and combines them into a single GraphQL schema.
        </P>

        <P>
          Root operation types receive special handling. Fields from separate{" "}
          <code>Query</code>,<code> Mutation</code> and
          <code> Subscription</code> definitions are merged into their
          corresponding root types.
        </P>
        <Code lang="graphql">{`# users.graphql
type Query {
  users: [User!]!
}

# posts.graphql
type Query {
  posts: [Post!]!
}`}</Code>
        <P>
          Both files contribute fields to the shared
          <code> Query</code> root. The resulting schema exposes both{" "}
          <code>users</code> and
          <code>posts</code> operations.
        </P>
        <Note title="Duplicate root fields are rejected" type="warning">
          If two schema files define the same field under the same root type,
          schema construction throws an error. For example, defining
          <code> Query.users</code> in two different files is not allowed.
        </Note>
        <P>
          Other schema definitions are collected and passed to GraphQL's schema
          builder. Make sure your type definitions are compatible and do not
          introduce conflicting definitions.
        </P>

        <H>5. Implement resolver classes</H>
        <P>
          A resolver connects a GraphQL field to the operation that handles it.
          LykosJS uses regular TypeScript classes for resolvers, allowing them
          to receive dependencies through constructor injection.
        </P>
        <P>
          The users resolver receives its service and exposes methods
          corresponding to the fields in the schema:
        </P>
        <Code lang="ts">{`import type {
  CreateUserInput,
  UpdateUserInput,
  UsersService,
} from './users.service'

interface UserArgs {
  id: string
}

interface CreateUserArgs {
  input: CreateUserInput
}

interface UpdateUserArgs {
  id: string
  input: UpdateUserInput
}

export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  // Queries
  readonly users = async () => {
    return this.usersService.findAll()
  }

  readonly user = async (args: UserArgs) => {
    return this.usersService.findOne(args.id)
  }

  // Mutations
  readonly createUser = async (args: CreateUserArgs) => {
    return this.usersService.create(args.input)
  }

  readonly updateUser = async (args: UpdateUserArgs) => {
    return this.usersService.update(
      args.id,
      args.input,
    )
  }

  readonly deleteUser = async (args: UserArgs) => {
    return this.usersService.delete(args.id)
  }
}`}</Code>
        <P>
          The resolver method names are important. The executor collects methods
          from resolver instances and uses their names as GraphQL root field
          names.
        </P>
        <P>
          For example, the <code>users</code> method handles the{" "}
          <code>Query.users</code> field, while
          <code> createUser</code> handles the
          <code> Mutation.createUser</code> field.
        </P>
        <P>
          Resolver methods receive their arguments as the first parameter. For
          example, a GraphQL field declared as <code>user(id: ID!)</code>{" "}
          receives an argument object containing <code>id</code>.
        </P>
        <Note title="Resolver names must match schema fields" type="warning">
          The executor registers methods by their names. A resolver method must
          use the same name as the corresponding GraphQL field. Duplicate method
          names across different resolver instances cause executor
          initialization to fail.
        </Note>

        <H>6. Keep business logic inside services</H>
        <P>
          Resolvers should coordinate GraphQL operations rather than contain the
          application's business logic. The feature service owns the operations
          called by the resolver.
        </P>
        <P>
          The generated users service defines the input structures and CRUD
          methods:
        </P>
        <Code lang="ts">{`export interface CreateUserInput {
  name: string
  email: string
  password: string
}

export interface UpdateUserInput {
  name?: string
  email?: string
  password?: string
}

export class UsersService {
  async create(input: CreateUserInput) {
    // Implement user creation.
  }

  async findAll() {
    // Implement fetching all users.
  }

  async findOne(id: string) {
    // Implement fetching a user by ID.
  }

  async update(id: string, input: UpdateUserInput) {
    // Implement updating a user.
  }

  async delete(id: string) {
    // Implement deleting a user.
  }
}`}</Code>
        <P>
          The service receives the input or identifier supplied by the resolver
          and performs the corresponding operation.
        </P>
        <P>
          This separation makes the service independent of GraphQL request
          execution. The same service can contain feature operations without
          needing to know how a GraphQL query was received.
        </P>
        <Note title="The starter provides placeholders" type="info">
          The generated service methods contain TODO comments. They do not
          implement database access or persistence automatically. Add your own
          application logic before expecting real data from these operations.
        </Note>

        <H>7. Register GraphQL feature modules</H>
        <P>
          GraphQL feature modules use the same LykosJS dependency injection
          module system. A module registers its service and resolver as
          providers.
        </P>
        <Code lang="ts">{`import { UsersService } from './users.service'
import { UsersResolver } from './users.resolver'
import { DIModule, bind } from 'lykosjs'

export class UsersModule extends DIModule {
  override imports = []
  override providers = [UsersService, bind(UsersResolver, UsersService)]
}`}</Code>
        <P>
          The <code>bind()</code> helper describes how the resolver receives its
          service dependency. When the module is loaded, the dependency
          injection system can construct the resolver using the registered
          provider.
        </P>
        <P>Collect your feature modules in the central module registry:</P>
        <Code lang="ts">{`import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>
        <P>
          When adding another GraphQL feature, register its module here and
          include its resolver in the GraphQL resolver registry.
        </P>

        <H>8. Register resolver instances</H>
        <P>
          The GraphQL resolver registry connects the application's loaded
          modules to their resolver instances. The starter uses{" "}
          <code>app.resolve()</code>
          to retrieve each resolver through dependency injection.
        </P>
        <Code lang="ts">{`import type { Lykos } from 'lykosjs'

import { UsersModule } from '../modules/users/users.module'
import { UsersResolver } from '../modules/users/users.resolver'

export function createResolvers(app: Lykos): object[] {
  return [
    app.resolve(UsersModule, UsersResolver),
  ]
}`}</Code>
        <P>
          For every new feature module, add its resolver to this registry. For
          example, a posts module would require its own resolver import and
          corresponding <code>app.resolve()</code> call.
        </P>
        <Note
          title="Module registration and resolver registration are separate"
          type="info"
        >
          Loading a module registers its dependencies, but the generated GraphQL
          resolver registry explicitly retrieves the resolver instances that the
          executor will use. Add each feature resolver to
          <code> createResolvers()</code>.
        </Note>

        <H>9. Build the GraphQL schema</H>
        <P>
          The schema builder is responsible for discovering and combining the
          feature schema files. It reads the <code>.graphql</code> files
          recursively from the modules directory.
        </P>
        <P>
          It parses each file, collects its definitions and merges the root
          operation fields. The final definitions are passed to
          <code> buildASTSchema()</code> to create a GraphQL schema.
        </P>
        <Code lang="ts">{`import {
  buildASTSchema,
  Kind,
  parse,
} from 'graphql'

export async function buildSchema() {
  // Discover and read .graphql files.
  // Parse their definitions.
  // Merge Query, Mutation and Subscription fields.

  return buildASTSchema({
    kind: Kind.DOCUMENT,
    definitions,
  })
}`}</Code>
        <P>
          This is a simplified illustration of the schema construction process.
          The actual starter implementation also checks for duplicate root
          fields before building the schema.
        </P>

        <H>10. Initialize the GraphQL executor</H>
        <P>
          The <code>GraphQLExecutor</code> connects the executable schema with
          the registered resolver instances. It has two main responsibilities:
          initialize the GraphQL runtime and execute operations.
        </P>
        <Code lang="ts">{`const resolvers = createResolvers(app)

const executor = new GraphQLExecutor(resolvers)

await executor.initialize()`}</Code>
        <P>During initialization, the executor:</P>
        <List>
          <li>
            Builds the shared GraphQL schema using
            <code> buildSchema()</code>.
          </li>
          <li>Collects methods from the provided resolver instances.</li>
          <li>Binds each resolver method to its original resolver instance.</li>
          <li>
            Stores the resulting field-to-function mapping as the root resolver
            object.
          </li>
          <li>
            Rejects duplicate resolver method names across different resolver
            instances.
          </li>
        </List>
        <P>
          Binding methods to their original instances ensures that their{" "}
          <code>this</code> references continue to point to the correct resolver
          object when GraphQL invokes them.
        </P>
        <Note title="Initialize before handling requests" type="warning">
          The executor schema is assigned during
          <code> initialize()</code>. Complete initialization before registering
          the GraphQL request handler and starting the server.
        </Note>

        <H>11. Understand resolver method mapping</H>
        <P>
          The executor builds a root resolver object in which each key is a
          resolver method name and each value is its bound function.
        </P>
        <Code lang="text">{`GraphQL schema field       Resolver method

Query.users          →    UsersResolver.users
Query.user           →    UsersResolver.user

Mutation.createUser  →    UsersResolver.createUser
Mutation.updateUser  →    UsersResolver.updateUser
Mutation.deleteUser  →    UsersResolver.deleteUser`}</Code>

        <P>
          This is why the names of the resolver methods must correspond to the
          names of the GraphQL root fields.
        </P>
        <P>
          The executor also walks the prototype chain of resolver instances to
          collect methods, while avoiding the base <code>Object.prototype</code>
          . When a subclass overrides a method, the overridden implementation is
          used for that resolver instance.
        </P>
        <Note title="Avoid duplicate resolver method names" type="warning">
          Resolver methods share a common root mapping. If two different
          resolver instances expose a method with the same name, initialization
          throws an error. Use distinct method names across your feature
          resolvers.
        </Note>

        <H>12. Handle incoming GraphQL requests</H>
        <P>
          The <code>GraphQLHandler</code> provides a small request-handling
          layer between the HTTP route and the executor.
        </P>
        <P>The generated request body has the following shape:</P>
        <Code lang="ts">{`export interface GraphQLBody {
  query: string
  variables?: Record<string, unknown>
}`}</Code>
        <P>
          The handler checks that the request contains a non-empty string query.
          If the query is missing or invalid, it returns a GraphQL error object.
          Otherwise, it delegates execution to the executor.
        </P>
        <Code lang="ts">{`export class GraphQLHandler {
  constructor(
    private readonly executor: GraphQLExecutor,
  ) {}

  async handle(body: GraphQLBody) {
    if (
      typeof body?.query !== 'string' ||
      body.query.trim() === ''
    ) {
      return {
        errors: [
          { message: 'GraphQL query is required' },
        ],
      }
    }

    return this.executor.execute(
      body.query,
      body.variables,
    )
  }
}`}</Code>
        <P>
          The executor then calls the GraphQL
          <code> graphql()</code> function with the initialized schema, query
          source, and optional variables.
        </P>

        <H>13. Register the GraphQL HTTP endpoint</H>
        <P>
          The starter exposes GraphQL through a regular LykosJS POST route. The
          route parses the incoming JSON body, passes it to the handler and
          returns the execution result as JSON.
        </P>
        <Code lang="ts">{`app.POST('/graphql', async (ctx, reply) => {
  const body = await ctx.json<GraphQLBody>()

  const result = await graphqlHandler.handle(body)

  return reply.json(result)
})`}</Code>
        <P>
          The generated endpoint is
          <code> POST /graphql</code>. It accepts a JSON request body containing
          a GraphQL query and optionally a variables object.
        </P>

        <P>
          Because this endpoint is registered through the regular LykosJS
          router, it uses the same HTTP server and route middleware pipeline as
          other application routes.
        </P>

        <H>14. Complete application setup</H>
        <P>
          The application entry point brings all GraphQL components together.
          The correct initialization order is important: load modules, resolve
          resolvers, initialize the executor, create the handler, register
          routes and finally start the HTTP server.
        </P>
        <Code lang="ts">{`import { Lykos } from 'lykosjs'
import { Modules } from './modules'

import { GraphQLExecutor } from './graphql/graphql.executor'
import { GraphQLHandler } from './graphql/graphql.handler'
import { createResolvers } from './graphql/graphql.resolvers'

async function launch() {
  const app = new Lykos()

  // Load feature modules.
  app.modules(Modules)

  // Resolve feature resolvers through DI.
  const executor = new GraphQLExecutor(createResolvers(app))

  // Build the schema and resolver mapping.
  await executor.initialize()

  // Create the request handler.
  const graphqlHandler = new GraphQLHandler(executor)

  app.GET('/', async (ctx, reply) => reply.send('Welcome to LykosJS 🐺'))

  // Register the GraphQL endpoint.
  app.POST('/graphql', async (ctx, reply) => {
    const body = await ctx.json<GraphQLBody>()

    const result = await graphqlHandler.handle(body)

    return reply.json(result)
  })

  // Start the server.
  app.listen(4000, () => console.log('🐺 LykosJS is running at http://localhost:4000'))
}

launch().catch((error: unknown) => {
  console.error('[LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>
        <P>
          This setup keeps GraphQL initialization outside the request handler.
          The schema and resolver mapping are prepared once during application
          startup rather than rebuilt for every request.
        </P>

        <H>15. Execute GraphQL queries</H>
        <P>
          Queries are used to retrieve data from the GraphQL API. The users
          feature exposes a<code> users</code> query that returns a list of
          users.
        </P>
        <Code lang="graphql">{`query {
  users {
    id
    name
    email
    createdAt
  }
}`}</Code>
        <P>You can also request a single user by ID:</P>
        <Code lang="graphql">{`query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    email
  }
}`}</Code>
        <P>
          GraphQL lets the client specify which fields it needs in the response.
          The fields must exist on the corresponding type in the schema.
        </P>

        <H>16. Execute GraphQL mutations</H>
        <P>
          Mutations represent operations that modify application data. The users
          schema exposes create, update and delete operations.
        </P>
        <P>Create a user:</P>
        <Code lang="graphql">{`mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
    email
  }
}`}</Code>
        <P>Update an existing user:</P>
        <Code lang="graphql">{`mutation UpdateUser(
  $id: ID!
  $input: UpdateUserInput!
) {
  updateUser(id: $id, input: $input) {
    id
    name
    email
  }
}`}</Code>
        <P>Delete a user:</P>
        <Code lang="graphql">{`mutation DeleteUser($id: ID!) {
  deleteUser(id: $id) {
    id
    name
  }
}`}</Code>
        <P>
          The resolver receives the operation arguments and delegates the
          requested action to the corresponding service method.
        </P>

        <H>17. Send requests over HTTP</H>
        <P>
          The GraphQL endpoint accepts POST requests containing a JSON body. You
          can test it using curl:
        </P>
        <Code lang="bash">{`curl -X POST http://localhost:4000/graphql \\
  -H 'content-type: application/json' \\
  -d '{
    "query": "query { users { id name email } }"
  }'`}</Code>
        <P>
          To send variables, include a<code> variables</code> object alongside
          the query:
        </P>
        <Code lang="bash">{`curl -X POST http://localhost:4000/graphql \\
  -H 'content-type: application/json' \\
  -d '{
    "query": "query GetUser($id: ID!) { user(id: $id) { id name } }",
    "variables": {
      "id": "user-1"
    }
  }'`}</Code>

        <P>
          The handler forwards the query and variables to the executor, which
          returns the GraphQL execution result.
        </P>

        <H>18. Test GraphQL resolvers and services</H>
        <P>
          The starter uses <code>bun:test</code> for its tests. It provides
          separate test files for the feature service and resolver.
        </P>
        <P>
          Service tests verify the generated service methods and their current
          placeholder behavior. Resolver tests use mocked service methods to
          verify that resolver operations delegate the correct arguments and
          return the service results.
        </P>
        <Code lang="ts">{`import { describe, expect, it, mock } from 'bun:test'
import { UsersResolver } from '../users.resolver'

const user = {
  id: 'user-1',
  name: 'Zen',
  email: 'zen@example.com',
}

const usersService = {
  findAll: mock(async () => [user]),
  findOne: mock(async (id: string) => user),
}

const resolver = new UsersResolver(
  usersService as never,
)

describe('UsersResolver', () => {
  it('should return all users', async () => {
    const result = await resolver.users()

    expect(result).toEqual([user])
    expect(usersService.findAll).toHaveBeenCalledTimes(1)
  })

  it('should find a user by ID', async () => {
    const result = await resolver.user({
      id: 'user-1',
    })

    expect(result).toEqual(user)
    expect(usersService.findOne).toHaveBeenCalledWith(
      'user-1',
    )
  })
})`}</Code>
        <P>
          The example illustrates the resolver testing approach. The generated
          tests also cover mutations, missing records and service errors. They
          do not replace tests for the complete HTTP endpoint or the actual
          database implementation.
        </P>
        <Code lang="bash">{`bun test`}</Code>

        <H>19. GraphQL development workflow</H>
        <P>
          When adding a new GraphQL feature, follow the same modular workflow:
        </P>
        <List>
          <li>Create a feature module and its service.</li>
          <li>
            Define the feature's GraphQL types, queries and mutations in a{" "}
            <code>.graphql</code> file.
          </li>
          <li>
            Implement a resolver method for each root field that should be
            handled by the feature.
          </li>
          <li>Register the service and resolver in the feature module.</li>
          <li>
            Add the feature module to the central
            <code> Modules</code> registry.
          </li>
          <li>
            Add the resolver instance to
            <code> createResolvers()</code>.
          </li>
          <li>Initialize the executor after loading modules.</li>
          <li>Test resolver delegation and service behavior.</li>
        </List>

        <H>Important implementation boundaries</H>
        <P>
          The GraphQL starter provides schema discovery, root field merging,
          dependency-injected resolver registration and GraphQL execution. Some
          application-level capabilities still need implementation.
        </P>
        <List>
          <li>
            Database persistence must be implemented inside your feature
            services.
          </li>
          <li>
            Resolver methods must be implemented for the fields you want to
            execute.
          </li>
          <li>
            Authentication and authorization are not configured by the GraphQL
            starter code shown here.
          </li>
          <li>
            Input validation is not automatically applied by the shown GraphQL
            handler.
          </li>
          <li>
            The generated handler accepts a query and optional variables; it
            does not show support for subscriptions or WebSocket GraphQL
            transport.
          </li>
        </List>

        <Note title="Schema-first, feature-oriented" type="tip">
          Keep each feature's GraphQL schema, resolver and service together. Let
          the shared GraphQL runtime discover schemas, resolve feature
          dependencies and execute operations through one endpoint.
        </Note>
      </>
    ),
  },

  routing: {
    title: "Routing & Groups",
    eyebrow: "CORE CONCEPTS",
    description:
      "Build structured HTTP APIs with static and dynamic routes, method-based matching, nested route groups and composable middleware.",
    body: (
      <>
        <H>Understanding routing in LykosJS</H>
        <P>
          Routing determines how incoming HTTP requests are matched to the
          handlers responsible for processing them. In LykosJS, the router
          matches requests using their HTTP method and URL path, then provides
          the matched handler with route parameters through the request context.
        </P>
        <P>
          LykosJS supports static paths, parameterized paths, route groups and
          nested groups. You can also attach middleware globally, to a group or
          directly to an individual route.
        </P>
        <P>
          Routes are registered through the <code>Lykos</code>
          application instance. Route groups provide a way to organize related
          endpoints without repeating their common URL prefixes and middleware.
        </P>

        <H>1. Register your first route</H>
        <P>
          The simplest way to register an endpoint is to call an HTTP method on
          your application instance and provide a path and a handler.
        </P>
        <Code lang="ts">{`import { Lykos } from 'lykosjs'

const app = new Lykos()

app.GET('/', async (ctx, reply) => {
  return reply.OK({ message: 'Welcome to LykosJS 🐺' })
})

app.listen(4000)`}</Code>
        <P>Each route registration accepts three main parts:</P>
        <List>
          <li>
            <code>method</code> — the HTTP method used to identify the route.
          </li>
          <li>
            <code>path</code> — the URL path that the route should match.
          </li>
          <li>
            <code>handler</code> — the function executed when an incoming
            request matches the route.
          </li>
        </List>
        <P>
          Route handlers receive the request context and a<code> reply</code>{" "}
          object. A handler must return a <code>Response</code> to complete the
          request.
        </P>

        <H>2. Supported HTTP methods</H>
        <P>
          LykosJS provides dedicated methods for registering the standard HTTP
          methods supported by its router.
        </P>
        <Code lang="ts">{`app.GET('/users', listUsers)
app.POST('/users', createUser)
app.PUT('/users/:id', replaceUser)
app.PATCH('/users/:id', updateUser)
app.DELETE('/users/:id', deleteUser)
app.HEAD('/users', checkUsers)
app.OPTIONS('/users', getUserOptions)`}</Code>
        <P>The available methods are:</P>
        <List>
          <li>
            <code>GET</code> — register a route for retrieving resources.
          </li>
          <li>
            <code>POST</code> — register a route for submitting data or creating
            resources.
          </li>
          <li>
            <code>PUT</code> — register a route for replacing a resource.
          </li>
          <li>
            <code>PATCH</code> — register a route for partially updating a
            resource.
          </li>
          <li>
            <code>DELETE</code> — register a route for deleting a resource.
          </li>
          <li>
            <code>HEAD</code> — register a route for HEAD requests.
          </li>
          <li>
            <code>OPTIONS</code> — register a route for OPTIONS requests.
          </li>
        </List>
        <P>
          These methods are available on both the main
          <code> Lykos</code> instance and
          <code> RouteGroup</code> instances.
        </P>
        <Note title="Routes are method-specific" type="info">
          A <code>GET /users</code> route and a<code> POST /users</code> route
          are separate registrations. The router uses both the HTTP method and
          normalized path when identifying a registered route.
        </Note>

        <H>3. Register static routes</H>
        <P>
          A static route contains a fixed URL path. Its path segments must match
          the incoming request path exactly after the router's static-path
          normalization.
        </P>
        <Code lang="ts">{`app.GET('/users', async (_ctx, reply) => {
  return reply.OK([
    { id: 'user-1', name: 'Zen' },
    { id: 'user-2', name: 'Alex' },
  ])
})

app.GET('/health', async (_ctx, reply) => {
  return reply.OK({ status: 'healthy' })
})`}</Code>
        <P>
          Static routes are stored separately from dynamic routes. When matching
          a request, the router checks the static route collection first.
        </P>
        <P>
          This means a matching static route is selected before the router
          attempts to match parameterized routes registered for the same HTTP
          method.
        </P>

        <H>4. Register dynamic routes</H>
        <P>
          Dynamic routes allow a URL segment to represent a variable value.
          Define a parameter by placing a colon before its name in the route
          path.
        </P>
        <Code lang="ts">{`app.GET('/users/:id', async (ctx, reply) => {
  const id = ctx.params.id

  return reply.OK({ id })
})`}</Code>
        <P>
          In this example, <code>:id</code> is a dynamic segment. Requests such
          as the following match the same route:
        </P>
        <Code lang="text">{`GET /users/123
GET /users/user-1
GET /users/abc`}</Code>
        <P>
          The matched segment is assigned to
          <code> ctx.params.id</code>. The parameter name comes from the name
          defined in the route path.
        </P>
        <P>You can define multiple parameters in a route:</P>
        <Code lang="ts">{`app.GET('/users/:userId/posts/:postId', async (ctx, reply) => {
    const { userId, postId } = ctx.params

    return reply.OK({ userId , postId })
  },
)`}</Code>
        <P>
          For a request to
          <code> /users/user-1/posts/post-5</code>, the resulting parameters
          are:
        </P>
        <Code lang="json">{`{
  "userId": "user-1",
  "postId": "post-5"
}`}</Code>
        <Note
          title="Dynamic parameters occupy complete path segments"
          type="info"
        >
          A parameter is recognized when its segment starts with <code>:</code>.
          The router does not implement wildcard or optional parameter syntax in
          the implementation shown here.
        </Note>

        <H>5. Read route parameters</H>
        <P>
          The router extracts parameter values from the incoming URL and makes
          them available through
          <code> ctx.params</code>.
        </P>
        <Code lang="ts">{`app.GET('/products/:productId', async (ctx, reply) => {
  const productId = ctx.params.productId

  return reply.OK({ productId })
})`}</Code>
        <P>
          Internally, the router compares the route segments with the incoming
          request segments. When it finds a segment beginning with{" "}
          <code>:</code>, it extracts the corresponding request segment and
          assigns it to the parameter name.
        </P>
        <P>
          Parameter values are decoded using
          <code> decodeURIComponent()</code>. This allows encoded URL segments
          to be exposed as decoded parameter values.
        </P>
        <Code lang="text">{`Route:
  /users/:name

Request:
  /users/Zen%20Allaham

Parameter:
  ctx.params.name === 'Zen Allaham'`}</Code>
        <P>
          If a parameter contains invalid percent-encoding, the router treats
          that route as a non-match and continues searching for another matching
          dynamic route.
        </P>

        <H>6. Read query string parameters</H>
        <P>
          Query strings are separate from route parameters. They are available
          through <code>ctx.query</code>, which is a{" "}
          <code>URLSearchParams</code> instance.
        </P>
        <Code lang="ts">{`app.GET('/users', async (ctx, reply) => {
  const page = Number(ctx.query.get('page') ?? 1)
  const limit = Number(ctx.query.get('limit') ?? 10)

  return reply.OK({ page, limit })
})`}</Code>
        <P>For a request such as:</P>
        <Code lang="text">{`GET /users?page=2&limit=20`}</Code>
        <P>
          You can retrieve each query parameter using
          <code> ctx.query.get()</code>.
        </P>
        <Code lang="ts">{`const page = ctx.query.get('page')
const limit = ctx.query.get('limit')
const search = ctx.query.get('search')`}</Code>
        <P>
          The <code>URLSearchParams</code> API also provides methods such as{" "}
          <code>has()</code>,<code> getAll()</code> and <code>entries()</code>.
        </P>
        <Note
          title="Route parameters and query parameters are different"
          type="info"
        >
          Route parameters are extracted from the URL path, such as{" "}
          <code>/users/:id</code>. Query parameters are read from the query
          string, such as
          <code> ?page=2</code>. LykosJS exposes them through
          <code> ctx.params</code> and <code>ctx.query</code>, respectively.
        </Note>

        <H>7. Route path normalization</H>
        <P>
          The router normalizes paths before storing route registrations and
          matching static paths. Its normalization process splits the path by
          <code> /</code>, removes empty segments and joins the remaining
          segments with a single slash.
        </P>
        <Code lang="text">{`Input path       Normalized path

/users           /users
//users          /users
/users/          /users
/users//active   /users/active
/                /`}</Code>
        <P>
          This behavior is implemented by the router's
          <code> normalizePath()</code> method:
        </P>
        <Code lang="ts">{`private normalizePath(path: string): string {
  const parts = path.split('/').filter(Boolean)

  return '/' + parts.join('/')
}`}</Code>
        <P>
          Normalization is used when registering routes and when checking static
          route matches. Dynamic route matching also splits paths into segments
          and filters empty segments before comparing them.
        </P>
        <Note
          title="Normalization does not change parameter values"
          type="info"
        >
          Path normalization removes empty path segments. Dynamic parameter
          values are decoded separately during route matching.
        </Note>

        <H>8. Route path requirements</H>
        <P>
          Route paths registered through the
          <code> Lykos</code> application and route groups must start with{" "}
          <code>/</code>.
        </P>
        <Code lang="ts">{`// Valid
app.GET('/users', listUsers)
app.GET('/users/:id', getUser)

// Invalid
app.GET('users', listUsers)
app.GET('users/:id', getUser)`}</Code>
        <P>
          Route groups apply the same requirement to their prefixes and child
          paths. When joining a group prefix with a child path, both values must
          start with a slash.
        </P>
        <P>
          The group path-joining logic removes trailing slashes from the prefix
          and leading slashes from the child path before combining them.
        </P>
        <Code lang="text">{`Prefix:      /api/users/
Child path:  /:id

Combined:    /api/users/:id`}</Code>

        <H>9. Prevent duplicate route registrations</H>
        <P>
          The router maintains a map of registered routes. Each registration is
          identified by a key composed of its HTTP method and normalized path.
        </P>
        <Code lang="ts">{`const key = \`\${method} \${normalizedPath}\`

if (this.routes.has(key)) {
  throw new Error(
    \`Route "\${key}" is already registered.\`,
  )
}

this.routes.set(key, handler)`}</Code>
        <P>
          If the same HTTP method and normalized path are registered more than
          once, the router throws an error instead of silently replacing the
          previous handler.
        </P>
        <Code lang="ts">{`app.GET('/users', listUsers)

// Throws a duplicate registration error:
app.GET('/users/', anotherListUsers)`}</Code>
        <P>
          However, registering the same path with a different HTTP method is
          allowed:
        </P>
        <Code lang="ts">{`app.GET('/users', listUsers)
app.POST('/users', createUser)
app.DELETE('/users', deleteUsers)`}</Code>
        <Note title="Duplicate detection uses normalized paths" type="info">
          Paths such as <code>/users</code> and
          <code> /users/</code> normalize to the same registration key when used
          with the same HTTP method.
        </Note>

        <H>10. Understand static and dynamic route matching</H>
        <P>
          The router uses separate collections for static and dynamic routes:
        </P>
        <List>
          <li>
            <code>routes</code> stores all registered route handlers and is used
            for duplicate detection and route listing.
          </li>
          <li>
            <code>staticRoutes</code> stores routes without dynamic parameter
            segments.
          </li>
          <li>
            <code>dynamicRoutes</code> stores parameterized routes grouped by
            HTTP method.
          </li>
        </List>
        <P>When a request arrives, matching follows this sequence:</P>
        <List>
          <li>
            Check the static route collection for the requested method and path.
          </li>
          <li>
            If no static route matches, retrieve the dynamic routes registered
            for that method.
          </li>
          <li>Split the request path into segments.</li>
          <li>
            Compare each dynamic route's segments with the request segments.
          </li>
          <li>
            Return the first matching handler and its extracted parameters.
          </li>
          <li>
            If no route matches, return
            <code> undefined</code> from the router's matching operation.
          </li>
        </List>
        <P>
          The matching logic is based on the HTTP method and path. A route
          registered for one method does not automatically match requests using
          another method.
        </P>

        <H>11. Route matching priority</H>
        <P>
          Static routes are checked before dynamic routes. This allows a
          specific endpoint to take priority over a parameterized route.
        </P>
        <Code lang="ts">{`app.GET('/users/me', getCurrentUser)

app.GET('/users/:id', getUserById)`}</Code>
        <P>
          A request to <code>/users/me</code> matches the static route rather
          than treating
          <code> me</code> as the <code>id</code> parameter.
        </P>
        <P>
          Dynamic routes are also sorted during registration. The comparator
          examines corresponding segments and places a static segment before a
          dynamic segment when their positions differ. If the compared segments
          have the same static or dynamic status throughout the shared length,
          the longer route is ordered first.
        </P>
        <Code lang="text">{`Example dynamic route patterns:

/users/:id/posts
/users/:id
/:category/:id

Static routes are checked separately before
the dynamic route collection.`}</Code>
        <Note title="Static routes have their own priority" type="info">
          The router does not simply execute routes in registration order.
          Static routes are checked first, and dynamic routes are sorted using
          their segment patterns before matching.
        </Note>

        <H>12. Create a route group</H>
        <P>
          Route groups let you organize related endpoints under a shared URL
          prefix. Instead of repeating the same prefix for every route, define
          it once when creating the group.
        </P>
        <Code lang="ts">{`app.group('/api/users', (users) => {
  users.GET('/', listUsers)
  users.GET('/:id', getUser)
  users.POST('/', createUser)
  users.PUT('/:id', updateUser)
  users.DELETE('/:id', deleteUser)
})`}</Code>
        <P>The resulting route paths are:</P>
        <Code lang="text">{`GET     /api/users
GET     /api/users/:id
POST    /api/users
PUT     /api/users/:id
DELETE  /api/users/:id`}</Code>
        <P>
          The group callback receives a<code> RouteGroup</code> instance. You
          can use its HTTP method methods just like the main application
          instance.
        </P>
        <P>
          A route group's method calls combine the group prefix with the child
          path before forwarding the registration to the application's route
          registrar.
        </P>

        <H>13. Understand how group paths are combined</H>
        <P>
          Route groups use a path-joining function to combine the parent prefix
          and each child route path.
        </P>
        <Code lang="ts">{`function joinPaths(
  prefix: string,
  path: string,
): string {
  if (!prefix.startsWith('/')) {
    throw new Error('Invalid group prefix')
  }

  if (!path.startsWith('/')) {
    throw new Error('Invalid route path')
  }

  const base =
    prefix === '/'
      ? ''
      : prefix.replace(/\\/+$/, '')

  const segment = path.replace(/^\\/+/, '')

  return segment
    ? \`\${base}/\${segment}\`
    : base || '/'
}`}</Code>
        <P>
          This function handles the boundaries between group prefixes and child
          paths:
        </P>
        <Code lang="text">{`Group prefix       Child path       Combined path

/api              /users           /api/users
/api/users        /:id             /api/users/:id
/api/users        /                /api/users
/                 /users           /users
/                 /                /`}</Code>
        <P>
          The function removes trailing slashes from the prefix and leading
          slashes from the child path before combining them. It also validates
          that both paths start with a slash.
        </P>

        <H>14. Apply middleware to a route group</H>
        <P>
          A route group can receive middleware as additional arguments after its
          callback. Every route registered inside that group receives the
          group's middleware.
        </P>
        <Code lang="ts">{`app.group(
  '/api/admin',
  (admin) => {
    admin.GET('/reports', getReports)
    admin.GET('/users', getAdminUsers)
    admin.DELETE('/users/:id', deleteAdminUser)
  },
  adminAuth.middleware,
)`}</Code>
        <P>
          In this example, the
          <code> adminAuth.middleware</code> middleware is applied to all three
          routes registered inside the group.
        </P>
        <P>
          The group stores its middleware and passes it to the route registrar
          whenever a route is registered.
        </P>
        <P>
          This lets you define authentication, authorization or other shared
          request-processing behavior once instead of repeating the same
          middleware on every route.
        </P>

        <H>15. Apply middleware to an individual route</H>
        <P>
          You can also attach middleware directly to an individual route.
          Middleware is passed after the route handler.
        </P>
        <Code lang="ts">{`app.GET(
  '/profile',
  getProfile,
  authMiddleware.middleware,
)

app.DELETE(
  '/users/:id',
  deleteUser,
  authMiddleware.middleware,
  adminMiddleware.middleware,
)`}</Code>
        <P>
          This is useful when only a small number of endpoints require a
          particular middleware.
        </P>
        <P>
          Route groups also support individual route middleware. When a route is
          registered inside a group, the group's middleware is passed before the
          middleware supplied directly to that route.
        </P>
        <Code lang="ts">{`app.group(
  '/api',
  (api) => {
    api.GET(
      '/profile',
      getProfile,
      permissionMiddleware,
    )
  },
  authMiddleware,
)`}</Code>
        <P>The middleware registration order for this route is:</P>
        <Code lang="text">{`1. authMiddleware
2. permissionMiddleware`}</Code>

        <H>16. Use RouteGroup.use()</H>
        <P>
          A <code>RouteGroup</code> exposes a<code> use()</code> method for
          adding middleware to that group.
        </P>
        <Code lang="ts">{`const users = new RouteGroup(
  registerRoute,
  '/api/users',
)

users.use(authMiddleware)

users.GET('/', listUsers)
users.GET('/:id', getUser)`}</Code>
        <P>
          The <code>use()</code> method adds the middleware to the group's
          internal middleware collection and returns the same group instance.
          This allows method chaining.
        </P>
        <Code lang="ts">{`users
  .use(authMiddleware)
  .GET('/', listUsers)`}</Code>
        <Note
          title="Add group middleware before registering routes"
          type="info"
        >
          Middleware is copied into the route registration when each route is
          registered. Calling
          <code> use()</code> after a route has already been registered does not
          retroactively modify that route's middleware.
        </Note>

        <H>17. Nest route groups</H>
        <P>
          Route groups can contain other route groups. This allows you to
          organize APIs into multiple levels while reusing parent prefixes and
          middleware.
        </P>
        <Code lang="ts">{`app.group('/api', (api) => {
  api.group('/users', (users) => {
    users.GET('/', listUsers)
    users.GET('/:id', getUser)
  })

  api.group('/posts', (posts) => {
    posts.GET('/', listPosts)
    posts.GET('/:id', getPost)
  })
})`}</Code>
        <P>The nested groups generate these paths:</P>
        <Code lang="text">{`GET /api/users
GET /api/users/:id

GET /api/posts
GET /api/posts/:id`}</Code>
        <P>
          Each nested group combines its prefix with the prefix of its parent
          group. Its routes then combine that full prefix with their individual
          paths.
        </P>

        <H>18. Inherit middleware across nested groups</H>
        <P>
          Nested groups inherit the middleware already attached to their parent
          group. Additional middleware passed to a nested group is appended
          after the inherited middleware.
        </P>
        <Code lang="ts">{`app.group(
  '/api',
  (api) => {
    api.group(
      '/admin',
      (admin) => {
        admin.GET('/reports', getReports)
        admin.DELETE('/users/:id', deleteUser)
      },
      adminAuthMiddleware,
    )
  },
  authMiddleware,
)`}</Code>
        <P>The nested admin routes receive middleware in this order:</P>
        <Code lang="text">{`1. authMiddleware
2. adminAuthMiddleware`}</Code>
        <P>
          The implementation creates a nested group with a new middleware array
          containing the parent's middleware followed by the middleware supplied
          to the nested group.
        </P>
        <P>
          This makes it possible to build layered middleware policies for
          public, authenticated and administrative sections of an API.
        </P>

        <H>19. Combine groups and route-level middleware</H>
        <P>
          You can combine inherited group middleware, nested group middleware
          and route-specific middleware to build more detailed request
          processing pipelines.
        </P>
        <Code lang="ts">{`app.group(
  '/api',
  (api) => {
    api.group(
      '/admin',
      (admin) => {
        admin.DELETE(
          '/users/:id',
          deleteUser,
          permissionMiddleware,
        )
      },
      adminAuthMiddleware,
    )
  },
  authMiddleware,
)`}</Code>
        <P>
          For the DELETE route, middleware is passed in the following order:
        </P>
        <Code lang="text">{`1. authMiddleware
2. adminAuthMiddleware
3. permissionMiddleware`}</Code>
        <P>
          The route group implementation preserves this order by combining
          inherited middleware, middleware supplied to the current group and
          middleware supplied to the individual route.
        </P>

        <H>20. Understand the RouteGroup API</H>
        <P>
          The <code>RouteGroup</code> class exposes the same HTTP registration
          methods as the main application, along with methods for managing
          nested groups and group middleware.
        </P>
        <List>
          <li>
            <code>GET(path, handler, ...middlewares)</code>
            registers a GET route inside the group.
          </li>
          <li>
            <code>POST(path, handler, ...middlewares)</code>
            registers a POST route inside the group.
          </li>
          <li>
            <code>PUT(path, handler, ...middlewares)</code>
            registers a PUT route inside the group.
          </li>
          <li>
            <code>PATCH(path, handler, ...middlewares)</code>
            registers a PATCH route inside the group.
          </li>
          <li>
            <code>DELETE(path, handler, ...middlewares)</code>
            registers a DELETE route inside the group.
          </li>
          <li>
            <code>HEAD(path, handler, ...middlewares)</code>
            registers a HEAD route inside the group.
          </li>
          <li>
            <code>OPTIONS(path, handler, ...middlewares)</code>
            registers an OPTIONS route inside the group.
          </li>
          <li>
            <code>use(middleware)</code> adds middleware to the group.
          </li>
          <li>
            <code>group(prefix, callback, ...middlewares)</code>
            creates a nested route group.
          </li>
        </List>
        <P>
          The HTTP registration methods return the current group instance,
          allowing chained route registration. The <code>group()</code> method
          also returns the parent group instance after invoking the nested
          group's callback.
        </P>

        <H>21. Inspect registered routes</H>
        <P>
          LykosJS provides <code>readRoutes()</code> on the application instance
          to inspect the registered route metadata.
        </P>
        <Code lang="ts">{`const routes = app.readRoutes()

console.log(routes)`}</Code>
        <P>
          The router's underlying <code>list()</code> method creates a read-only
          list containing each registered route's HTTP method and normalized
          path.
        </P>
        <Code lang="ts">{`[
  {
    method: 'GET',
    path: '/users'
  },
  {
    method: 'GET',
    path: '/users/:id'
  },
  {
    method: 'POST',
    path: '/users'
  }
]`}</Code>
        <P>
          The returned array and its route objects are frozen using{" "}
          <code>Object.freeze()</code>. This prevents callers from modifying the
          returned route metadata.
        </P>
        <Note title="Route metadata is not the route handler" type="info">
          The route listing exposes each registered method and path. It does not
          expose the internal handler function or middleware pipeline.
        </Note>

        <H>22. Understand allowedMethods()</H>
        <P>
          The router also provides an
          <code> allowedMethods(path)</code> method for checking which HTTP
          methods have been registered for a particular path.
        </P>
        <Code lang="ts">{`const methods = router.allowedMethods('/users')

console.log(methods)`}</Code>
        <P>
          The method normalizes the supplied path and checks the registered
          route map against the supported HTTP methods.
        </P>
        <P>The supported method list is:</P>
        <Code lang="text">{`GET
HEAD
POST
PUT
PATCH
DELETE
OPTIONS`}</Code>
        <P>
          Only methods registered for the supplied normalized path are included
          in the result.
        </P>
        <Note title="This is a route lookup helper" type="info">
          <code>allowedMethods()</code> reports registered methods for a path.
          It does not itself execute a request or register an OPTIONS handler.
        </Note>

        <H>23. Understand dynamic route matching internally</H>
        <P>
          Dynamic routes are stored with their normalized path, handler and
          individual path segments. They are grouped by HTTP method.
        </P>
        <Code lang="ts">{`interface DynamicRoute {
  path: string
  handler: ContextHandler
  parts: string[]
}`}</Code>
        <P>
          When matching a dynamic route, the router first checks that the number
          of route segments equals the number of request segments.
        </P>
        <P>It then compares each segment:</P>
        <List>
          <li>
            If the route segment starts with
            <code> :</code>, the request segment is extracted as a parameter.
          </li>
          <li>
            If the route segment is static, it must equal the request segment.
          </li>
          <li>If either segment is missing, matching fails.</li>
          <li>
            If the number of segments differs, matching fails immediately.
          </li>
        </List>
        <Code lang="text">{`Route:
  /users/:id/posts/:postId

Request:
  /users/user-1/posts/post-5

Comparison:
  users    = users
  :id      = user-1
  posts    = posts
  :postId  = post-5

Result:
  {
    id: 'user-1',
    postId: 'post-5'
  }`}</Code>
        <P>
          If all segments match, the router returns the handler together with
          the extracted parameters.
        </P>

        <H>24. Build a complete resource-oriented API</H>
        <P>
          The following example combines static routes, dynamic routes, query
          strings and route groups to create a small users API.
        </P>
        <Code lang="ts">{`import { Lykos } from 'lykosjs'

const app = new Lykos()

app.group('/api/users', (users) => {
  // GET /api/users
  users.GET('/', async (ctx, reply) => {
    const page = Number(ctx.query.get('page') ?? 1)

    return reply.OK({ page, users: [] })
  })

  // GET /api/users/:id
  users.GET('/:id', async (ctx, reply) => {
    const { id } = ctx.params

    return reply.OK({ id, name: 'Zen' })
  })

  // POST /api/users
  users.POST('/', async (ctx, reply) => {
    const body = await ctx.json<{
      name: string
      email: string
    }>()

    return reply.Created({ id: 'user-1', ...body })
  })

  // PATCH /api/users/:id
  users.PATCH('/:id', async (ctx, reply) => {
    const { id } = ctx.params
    const body = await ctx.json<{ name?: string }>()

    return reply.OK({ id, ...body })
  })

  // DELETE /api/users/:id
  users.DELETE('/:id', async (ctx, reply) => {
    const { id } = ctx.params

    return reply.NoContent()
  })
})

app.listen(4000)`}</Code>
        <P>
          This example demonstrates how a route group keeps related endpoints
          under one prefix while each handler accesses the request data it
          needs.
        </P>

        <H>25. Routing behavior and implementation boundaries</H>
        <P>
          The current LykosJS router implementation provides the following
          routing capabilities:
        </P>
        <List>
          <li>Static route registration and matching.</li>
          <li>Dynamic path parameters using colon-prefixed segments.</li>
          <li>Multiple parameters within the same path.</li>
          <li>Decoding of dynamic parameter values.</li>
          <li>Path normalization and duplicate registration detection.</li>
          <li>Static route matching before dynamic route matching.</li>
          <li>Dynamic route sorting based on segment patterns.</li>
          <li>Route groups with shared URL prefixes.</li>
          <li>Nested groups with inherited middleware.</li>
          <li>Middleware supplied to individual routes.</li>
          <li>Route listing and allowed-method lookup helpers.</li>
        </List>
        <P>
          The implementation shown here does not provide wildcard routes,
          optional path parameters or regular-expression route constraints.
          These should not be assumed to be supported by the routing API.
        </P>

        <Note title="Keep routes organized and predictable" type="tip">
          Use static paths for fixed endpoints, dynamic parameters for resource
          identifiers, and route groups for related endpoints. Apply shared
          middleware at the group level and route-specific middleware only where
          it is needed.
        </Note>
      </>
    ),
  },

  "context-replies": {
    title: "Request context & replies",
    eyebrow: "CORE CONCEPTS",
    description:
      "Understand the complete request context, read typed request data, and build explicit HTTP responses with LykosJS reply helpers.",
    body: (
      <>
        <H>Understanding the request lifecycle</H>
        <P>
          Every matched HTTP request is passed to a route handler with two
          arguments: <code>ctx</code> and <code>reply</code>. The context
          contains information about the incoming request, while the reply
          object provides methods for creating the outgoing HTTP response.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx, reply) => {
  const id = ctx.params.id

  return reply.OK({ id })
})`}</Code>
        <P>
          The first argument is a <code>Context</code> object. The second
          argument implements the <code>Reply</code> interface. Both are created
          for the individual request.
        </P>

        <H>1. Request context properties</H>
        <P>
          The <code>Context</code> interface describes the data available inside
          a route handler and middleware.
        </P>
        <Code>{`export interface Context<
  TUser extends AuthenticationUser = AuthenticationUser
> {
  readonly request: Request
  readonly method: string
  readonly url: URL
  readonly path: string
  readonly params: Record<string, string>
  readonly query: URLSearchParams
  readonly headers: Headers

  user?: TUser
  auth?: AuthToken

  json<T = unknown>(): Promise<T>
  formData(): Promise<FormData>
  text(): Promise<string>
}`}</Code>

        <H>request — Incoming Request</H>
        <P>
          <code>request</code> is the original Fetch API <code>Request</code>
          object received by Bun. It provides access to the complete incoming
          HTTP request.
        </P>
        <Code>{`app.GET('/request', async (ctx, reply) => {
  const request = ctx.request

  return reply.OK({
    method: request.method,
    url: request.url,
    contentType: request.headers.get('content-type'),
  })
})`}</Code>
        <P>
          Its type is <code>Request</code>, not a custom LykosJS request object.
          You can use standard Fetch API properties and methods.
        </P>
        <ul className="docs-list">
          <li>
            <code>request.method</code> — HTTP method.
          </li>
          <li>
            <code>request.url</code> — complete request URL as a string.
          </li>
          <li>
            <code>request.headers</code> — incoming request headers.
          </li>
          <li>
            <code>request.body</code> — request body stream.
          </li>
          <li>
            <code>request.signal</code> — request cancellation signal.
          </li>
          <li>
            <code>request.bodyUsed</code> — whether the request body has been
            consumed.
          </li>
          <li>
            <code>request.json()</code>, <code>request.text()</code> and other
            native body methods are part of the standard Request API.
          </li>
        </ul>

        <Note title="Prefer the context body readers" type="info">
          LykosJS provides <code>ctx.json()</code>, <code>ctx.text()</code>
          and <code>ctx.formData()</code> to read request bodies through its
          request-body handling. Prefer these helpers when working inside route
          handlers.
        </Note>

        <H>method — HTTP method</H>
        <P>
          The <code>method</code> property contains the HTTP method used by the
          incoming request. Its TypeScript type is <code>string</code>.
        </P>
        <Code>{`app.GET('/request-method', async (ctx, reply) => {
  return reply.OK({ method: ctx.method })
})`}</Code>
        <P>
          Common values include <code>GET</code>, <code>POST</code>,
          <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>,
          <code>HEAD</code> and <code>OPTIONS</code>.
        </P>

        <H>url — Parsed request URL</H>
        <P>
          <code>url</code> is a standard JavaScript <code>URL</code> object. It
          represents the complete URL of the incoming request.
        </P>
        <Code>{`app.GET('/inspect', async (ctx, reply) => {
  return reply.OK({
    href: ctx.url.href,
    hostname: ctx.url.hostname,
    pathname: ctx.url.pathname,
    search: ctx.url.search,
    origin: ctx.url.origin,
  })
})`}</Code>
        <P>
          You can use standard URL properties such as <code>hostname</code>,
          <code> pathname</code>, <code>search</code>, <code>origin</code>
          and <code>href</code>.
        </P>

        <H>path — Request pathname</H>
        <P>
          <code>path</code> contains the pathname extracted from the request
          URL. Its type is <code>string</code>. It does not include the query
          string.
        </P>
        <Code>{`// Request: GET /users/42?page=2

app.GET('/users/:id', async (ctx, reply) => {
  return reply.OK({
    path: ctx.path,
    queryString: ctx.url.search,
  })
})

// Example:
// {
//   path: "/users/42",
//   queryString: "?page=2"
// }`}</Code>

        <H>params — Route parameters</H>
        <P>
          <code>params</code> is a <code>Record&lt;string, string&gt;</code>
          containing the dynamic parameters extracted from the matched route.
          Parameter values are decoded using <code>decodeURIComponent()</code>.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx, reply) => {
  const id = ctx.params.id

  return reply.OK({ id })
})

// Request: GET /users/123
// Result: { id: "123" }`}</Code>
        <P>
          Multiple dynamic segments are supported. Each parameter is available
          through its name.
        </P>
        <Code>{`app.GET('/users/:userId/posts/:postId', async (ctx, reply) => {
  const { userId, postId } = ctx.params

  return reply.OK({
    userId,
    postId,
  })
})`}</Code>
        <P>
          Since the type is <code>Record&lt;string, string&gt;</code>,
          TypeScript treats parameter values as strings. Convert them when your
          application requires numbers or another type.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx, reply) => {
  const id = Number(ctx.params.id)

  if (!Number.isInteger(id)) {
    return reply.BadRequest({ error: 'Invalid user ID' })
  }

  return reply.OK({ id })
})`}</Code>

        <Note title="Parameters are strings" type="warning">
          A route parameter such as <code>:id</code> is never automatically
          converted into a number. Use <code>Number()</code>,
          <code> parseInt()</code> or your preferred parsing method, and
          validate the result before using it.
        </Note>

        <H>query — Query string parameters</H>
        <P>
          <code>query</code> is a standard <code>URLSearchParams</code>
          instance. It provides methods for reading query string values.
        </P>
        <Code>{`// Request: GET /users?page=2&limit=10

app.GET('/users', async (ctx, reply) => {
  const page = ctx.query.get('page')
  const limit = ctx.query.get('limit')

  return reply.OK({ page, limit })
})`}</Code>
        <P>
          Important <code>URLSearchParams</code> methods:
        </P>
        <ul className="docs-list">
          <li>
            <code>get(name): string | null</code> — returns the first matching
            value, or null.
          </li>
          <li>
            <code>getAll(name): string[]</code> — returns all values associated
            with a key.
          </li>
          <li>
            <code>has(name): boolean</code> — checks whether a key exists.
          </li>
          <li>
            <code>set(name, value): void</code> — sets a value.
          </li>
          <li>
            <code>append(name, value): void</code> — adds another value.
          </li>
          <li>
            <code>delete(name): void</code> — removes a parameter.
          </li>
          <li>
            <code>toString(): string</code> — serializes the query parameters.
          </li>
        </ul>
        <P>
          The return value of <code>get()</code> is
          <code> string | null</code>. Always account for the possibility that
          the requested parameter does not exist.
        </P>
        <Code>{`app.GET('/products', async (ctx, reply) => {
  const page = Number(ctx.query.get('page') ?? 1)
  const limit = Number(ctx.query.get('limit') ?? 20)

  return reply.OK({ page, limit })
})`}</Code>
        <P>You can also retrieve repeated query parameters:</P>
        <Code>{`// Request: GET /products?tag=node&tag=bun

app.GET('/products', async (ctx, reply) => {
  const tags = ctx.query.getAll('tag')

  return reply.OK({ tags })
})

// Result: { tags: ["node", "bun"] }`}</Code>

        <H>headers — Incoming HTTP headers</H>
        <P>
          <code>headers</code> is a standard Fetch API <code>Headers</code>
          instance containing the headers sent by the client.
        </P>
        <Code>{`app.GET('/headers', async (ctx, reply) => {
  const authorization = ctx.headers.get('authorization')
  const contentType = ctx.headers.get('content-type')
  const userAgent = ctx.headers.get('user-agent')

  return reply.OK({
    authorization,
    contentType,
    userAgent,
  })
})`}</Code>
        <P>Common methods include:</P>
        <ul className="docs-list">
          <li>
            <code>get(name): string | null</code> — reads a header.
          </li>
          <li>
            <code>has(name): boolean</code> — checks whether a header exists.
          </li>
          <li>
            <code>entries()</code> — iterates over header entries.
          </li>
          <li>
            <code>keys()</code> — iterates over header names.
          </li>
          <li>
            <code>values()</code> — iterates over header values.
          </li>
          <li>
            <code>forEach(callback)</code> — executes a callback for each
            header.
          </li>
        </ul>
        <P>
          Header names are case-insensitive. The <code>get()</code> method
          returns <code>string | null</code>, not always a string.
        </P>

        <H>user — Authenticated user</H>
        <P>
          <code>user</code> is an optional property intended to hold the
          authenticated user associated with the request.
        </P>
        <Code>{`export interface AuthenticationUser {
  id: string
  [key: string]: unknown
}`}</Code>
        <P>
          The default user type requires an <code>id</code> string and permits
          additional properties with values typed as
          <code> unknown</code>.
        </P>
        <Code>{`app.GET('/profile', async (ctx, reply) => {
  const user = ctx.user

  if (!user) {
    return reply.Unauthorized()
  }

  return reply.OK({ id: user.id })
})`}</Code>
        <P>
          The property is optional because a request may not have an
          authenticated user. The HTTP server does not automatically populate
          it. Authentication middleware or application code must assign it.
        </P>

        <H>Custom authenticated user types</H>
        <P>
          You can extend <code>AuthenticationUser</code> to describe the
          additional fields your application associates with an authenticated
          user.
        </P>
        <Code>{`interface AppUser {
  id: string
  email: string
  role: 'admin' | 'user'
}

// Context<AppUser> describes a context whose user,
// when assigned, follows the AppUser shape.`}</Code>
        <P>
          The generic type improves TypeScript information, but it does not
          create the user object or validate its runtime structure.
        </P>

        <H>auth — Authentication token</H>
        <P>
          <code>auth</code> is an optional property typed as
          <code> AuthToken</code>.
        </P>
        <Code>{`export interface AuthToken {
  token: string
}`}</Code>
        <P>
          When assigned by authentication logic, it can hold the token
          associated with the request.
        </P>
        <Code>{`app.GET('/session', async (ctx, reply) => {
  if (!ctx.auth) {
    return reply.Unauthorized()
  }

  return reply.OK({ token: ctx.auth.token })
})`}</Code>
        <Note title="Authentication data is optional" type="info">
          Both <code>user</code> and <code>auth</code> are optional context
          properties. They are not automatically populated by the HTTP server.
          Check their existence before accessing their properties.
        </Note>

        <H>2. Reading request bodies</H>
        <P>
          LykosJS provides three body-reading methods: <code>json()</code>,
          <code> text()</code> and <code>formData()</code>. Each method returns
          a Promise because reading a request body is asynchronous.
        </P>

        <H>json&lt;T&gt;() — Read JSON</H>
        <P>
          The <code>json()</code> method reads and parses a JSON request body.
          It accepts an optional TypeScript generic that describes the expected
          result.
        </P>
        <Code>{`json<T = unknown>(): Promise<T>`}</Code>
        <P>
          Its default type is <code>unknown</code>. If you do not specify a
          generic, TypeScript will not assume that the parsed JSON has a
          particular object structure.
        </P>
        <Code>{`app.POST('/echo', async (ctx, reply) => {
  const payload = await ctx.json()

  // payload has type unknown

  return reply.OK({ received: payload })
})`}</Code>
        <P>To obtain a typed result, provide a generic:</P>
        <Code>{`interface CreateUserDto {
  name: string
  email: string
  age: number
}

app.POST('/users', async (ctx, reply) => {
  const payload = await ctx.json<CreateUserDto>()

  return reply.Created({
    name: payload.name,
    email: payload.email,
    age: payload.age,
  })
})`}</Code>
        <P>
          Now TypeScript understands the declared properties and their types.
          For example, <code>payload.name</code> is a string and
          <code> payload.age</code> is a number.
        </P>
        <Note title="A generic does not validate JSON" type="warning">
          <code>ctx.json&lt;CreateUserDto&gt;()</code> is a TypeScript type
          declaration, not runtime validation. It does not check whether the
          client actually sent a string for <code>name</code>
          or a number for <code>age</code>. Use a runtime validation mechanism
          when you need to validate untrusted input.
        </Note>
        <P>
          The JSON reader requires a JSON content type. Invalid JSON is rejected
          with an HTTP 400 error. A missing or unsupported JSON content type is
          also rejected by the content-type check.
        </P>

        <H>text() — Read plain text</H>
        <P>
          The <code>text()</code> method reads the request body and decodes it
          as a UTF-8 string.
        </P>
        <Code>{`text(): Promise<string>`}</Code>
        <Code>{`app.POST('/messages', async (ctx, reply) => {
  const message = await ctx.text()

  return reply.OK({ message })
})`}</Code>
        <P>
          The result is always typed as <code>string</code>. Unlike
          <code> json()</code>, this method does not parse the content as JSON
          or require a JSON content type.
        </P>
        <P>
          Use it for plain-text payloads, raw text input and other text-based
          request bodies.
        </P>

        <H>formData() — Read form data</H>
        <P>
          The <code>formData()</code> method reads form data and returns a
          standard <code>FormData</code> object.
        </P>
        <Code>{`formData(): Promise<FormData>`}</Code>
        <Code>{`app.POST('/profile', async (ctx, reply) => {
  const form = await ctx.formData()

  const name = form.get('name')
  const avatar = form.get('avatar')

  return reply.OK({
    name,
    hasAvatar: avatar !== null,
  })
})`}</Code>
        <P>
          Useful <code>FormData</code> methods include:
        </P>
        <ul className="docs-list">
          <li>
            <code>get(name): FormDataEntryValue | null</code> — reads the first
            matching entry.
          </li>
          <li>
            <code>getAll(name): FormDataEntryValue[]</code> — reads all entries
            with the same name.
          </li>
          <li>
            <code>has(name): boolean</code> — checks whether an entry exists.
          </li>
          <li>
            <code>append(name, value)</code> — adds an entry.
          </li>
          <li>
            <code>set(name, value)</code> — sets an entry.
          </li>
          <li>
            <code>delete(name)</code> — removes an entry.
          </li>
        </ul>
        <P>
          The type <code>FormDataEntryValue</code> is
          <code> string | File</code>. Therefore, a form field may return a
          string or a file. Do not assume that every value is a string.
        </P>
        <Code>{`app.POST('/upload', async (ctx, reply) => {
  const form = await ctx.formData()
  const file = form.get('avatar')

  if (!(file instanceof File)) {
    return reply.BadRequest({ error: 'Avatar file is required' })
  }

  return reply.OK({
    filename: file.name,
    size: file.size,
    type: file.type,
  })
})`}</Code>
        <P>
          If the request has no <code>Content-Type</code> header,
          <code> formData()</code> returns an HTTP 400 error. Invalid form data
          is also rejected with HTTP 400.
        </P>

        <H>Request body limitations</H>
        <P>
          Request bodies are streams. Reading a body consumes it, so do not
          expect to call multiple body readers on the same request and
          independently receive the same body.
        </P>
        <P>
          LykosJS also applies a maximum request body size. Requests exceeding
          the configured internal limit are rejected with HTTP 413 (Content Too
          Large).
        </P>
        <Note title="Choose the correct body reader" type="info">
          Use <code>json&lt;T&gt;()</code> for JSON, <code>text()</code>
          for plain text, and <code>formData()</code> for form submissions and
          file uploads. Do not use a JSON reader for multipart form data.
        </Note>

        <H>3. Understanding the Reply interface</H>
        <P>
          The <code>Reply</code> interface provides a consistent way to create
          HTTP responses. Every reply helper returns a standard Fetch API{" "}
          <code>Response</code> object.
        </P>
        <Code>{`export interface Reply {
  send(body: string): Response
  json(data: unknown, status?: number): Response
  status(code: number): Reply
  header(name: string, value: string): Reply

  // Named status helpers
  OK(data?: unknown): Response
  Created(data?: unknown): Response
  NoContent(): Response
  // ...other status helpers
}`}</Code>
        <P>
          The reply object is created separately for every request. Its status
          and custom headers are maintained on that request's reply manager, not
          shared as mutable state between requests.
        </P>

        <H>send(body) — Send a text response</H>
        <P>
          <code>send()</code> accepts a string and returns a
          <code> Response</code>.
        </P>
        <Code>{`send(body: string): Response`}</Code>
        <Code>{`app.GET('/hello', async (_ctx, reply) => {
  return reply.send('Hello from LykosJS!')
})`}</Code>
        <P>
          When the body is a string and no custom Content-Type has been
          supplied, LykosJS sets:
        </P>
        <Code>{`Content-Type: text/plain; charset=utf-8`}</Code>
        <P>
          If you previously set a Content-Type through <code>header()</code>,
          the custom value is preserved.
        </P>
        <Code>{`app.GET('/hello', async (_ctx, reply) => {
  return reply.header('Content-Type', 'text/html').send('<h1>Hello</h1>')
})`}</Code>

        <H>json(data, status?) — Send JSON</H>
        <P>
          <code>json()</code> serializes the supplied data as a JSON response.
          It accepts any value typed as <code>unknown</code>
          and an optional HTTP status code.
        </P>
        <Code>{`json(data: unknown, status?: number): Response`}</Code>
        <Code>{`app.GET('/users', async (_ctx, reply) => {
  return reply.json([
    { id: 1, name: 'Zen' },
    { id: 2, name: 'Alex' },
  ])
})`}</Code>
        <P>
          If you omit the status argument, the method uses the current status
          configured through <code>status()</code>. The default status is{" "}
          <code>200 OK</code>.
        </P>
        <Code>{`app.POST('/jobs', async (_ctx, reply) => {
  return reply.status(202).json({ queued: true })
})`}</Code>
        <P>You can also provide the status directly:</P>
        <Code>{`return reply.json({ created: true }, 201)`}</Code>
        <P>
          JSON responses cannot use statuses <code>204</code>,<code> 205</code>{" "}
          or <code>304</code>, because these statuses do not permit a response
          body in this implementation.
        </P>

        <H>status(code) — Set the response status</H>
        <P>
          <code>status()</code> sets the HTTP status code that will be used by
          subsequent generic response methods such as <code>send()</code>
          and <code>json()</code>.
        </P>
        <Code>{`status(code: number): Reply`}</Code>
        <Code>{`app.POST('/jobs', async (_ctx, reply) => {
  return reply.status(202).json({ message: 'Job accepted' })
})`}</Code>
        <P>
          It returns the same reply object, allowing method chaining. The status
          is stored until a response is created.
        </P>
        <P>
          At response creation time, the status must be an integer between
          <code> 200</code> and <code>599</code>. Otherwise, the response helper
          throws a <code>RangeError</code>.
        </P>
        <Note title="status() does not send a response" type="warning">
          Calling <code>reply.status(202)</code> only configures the response
          status. You still need to call a response-producing method and return
          its result.
        </Note>

        <H>header(name, value) — Set response headers</H>
        <P>
          <code>header()</code> sets a custom HTTP response header. It returns
          the reply object, so you can chain it with other response methods.
        </P>
        <Code>{`header(name: string, value: string): Reply`}</Code>
        <Code>{`app.GET('/download', async (_ctx, reply) => {
  return reply
    .header('x-api-version', '1.0')
    .header('cache-control', 'no-store')
    .json({ message: 'Download ready' })
})`}</Code>
        <P>
          LykosJS uses the standard <code>Headers</code> implementation
          internally. Setting the same header name again replaces its previous
          value through <code>Headers.set()</code>.
        </P>
        <P>
          Custom response headers are included in the response created by the
          reply helper. A fresh headers collection is used when building the
          response.
        </P>

        <H>4. Method chaining</H>
        <P>
          The methods <code>status()</code> and <code>header()</code>
          return <code>Reply</code>, while response-producing methods return{" "}
          <code>Response</code>. This distinction is important for TypeScript
          and for understanding the correct method order.
        </P>
        <Code>{`// status() returns Reply
// header() returns Reply
// json() returns Response

return reply
  .status(202)
  .header('x-job-id', 'job_1')
  .json({ queued: true })`}</Code>
        <P>
          You can also use a named status helper after setting a custom header:
        </P>
        <Code>{`return reply.header('x-resource-id', 'user_123').Created({ id: 'user_123' })`}</Code>
        <Note title="Named helpers use their own status" type="info">
          Named helpers such as <code>OK()</code> and <code>Created()</code>
          use their predefined status codes. A previously configured
          <code> status()</code> value does not override the named helper's
          status.
        </Note>

        <H>5. Named HTTP status helpers</H>
        <P>
          LykosJS exposes named methods for common HTTP status codes. These
          methods return a <code>Response</code> directly and can be used
          instead of manually calling <code>status()</code>
          and <code>json()</code>.
        </P>

        <H>1xx — Informational responses</H>
        <P>
          These methods are exposed by the <code>Reply</code> interface:
        </P>
        <Code>{`reply.Continue()
reply.SwitchingProtocols()
reply.Processing()
reply.EarlyHints()`}</Code>
        <ul className="docs-list">
          <li>
            <code>Continue()</code> — 100 Continue.
          </li>
          <li>
            <code>SwitchingProtocols()</code> — 101 Switching Protocols.
          </li>
          <li>
            <code>Processing()</code> — 102 Processing.
          </li>
          <li>
            <code>EarlyHints()</code> — 103 Early Hints.
          </li>
        </ul>
        <Note title="Fetch Response status limitation" type="warning">
          These methods are declared in the interface, but their current
          implementation uses the Fetch API <code>Response</code> constructor
          with a status validation range of 200–599. Consequently, calling these
          1xx helpers throws a <code>RangeError</code>. They should not be
          treated as working ways to return informational responses.
        </Note>

        <H>2xx — Successful responses</H>
        <P>
          Use these methods when a request has been successfully processed or
          accepted.
        </P>
        <Code>{`reply.OK(data?)
reply.Created(data?)
reply.Accepted(data?)
reply.NonAuthoritativeInfo(data?)
reply.NoContent()
reply.ResetContent()
reply.PartialContent(data?)
reply.MultiStatus(data?)
reply.AlreadyReported(data?)
reply.IMUsed(data?)`}</Code>
        <ul className="docs-list">
          <li>
            <code>OK(data?)</code> — 200 OK. Default body:{" "}
            <code>{`{ message: 'OK' }`}</code>.
          </li>
          <li>
            <code>Created(data?)</code> — 201 Created. Default body:{" "}
            <code>{`{ message: 'Created' }`}</code>.
          </li>
          <li>
            <code>Accepted(data?)</code> — 202 Accepted. Default body:{" "}
            <code>{`{ message: 'Accepted' }`}</code>.
          </li>
          <li>
            <code>NonAuthoritativeInfo(data?)</code> — 203 Non-Authoritative
            Information. Default body: empty object.
          </li>
          <li>
            <code>NoContent()</code> — 204 No Content. No response body.
          </li>
          <li>
            <code>ResetContent()</code> — 205 Reset Content. No response body.
          </li>
          <li>
            <code>PartialContent(data?)</code> — 206 Partial Content. Default
            body: empty object.
          </li>
          <li>
            <code>MultiStatus(data?)</code> — 207 Multi-Status. Default body:
            empty object.
          </li>
          <li>
            <code>AlreadyReported(data?)</code> — 208 Already Reported. Default
            body: empty object.
          </li>
          <li>
            <code>IMUsed(data?)</code> — 226 IM Used. Default body: empty
            object.
          </li>
        </ul>
        <Code>{`// 200 OK
return reply.OK({ users: [] })

// 201 Created
return reply.Created({ id: 'user_123' })

// 202 Accepted
return reply.Accepted({ queued: true })

// 204 No Content
return reply.NoContent()`}</Code>

        <H>3xx — Redirection responses</H>
        <P>
          Redirection helpers create responses with a <code>Location</code>
          header. They accept an optional URL.
        </P>
        <Code>{`reply.MultipleChoices(data?)
reply.MovedPermanently(url?)
reply.Found(url?)
reply.SeeOther(url?)
reply.NotModified()
reply.UseProxy(url?)
reply.TemporaryRedirect(url?)
reply.PermanentRedirect(url?)`}</Code>
        <ul className="docs-list">
          <li>
            <code>MultipleChoices(data?)</code> — 300 Multiple Choices.
          </li>
          <li>
            <code>MovedPermanently(url?)</code> — 301 Moved Permanently.
          </li>
          <li>
            <code>Found(url?)</code> — 302 Found.
          </li>
          <li>
            <code>SeeOther(url?)</code> — 303 See Other.
          </li>
          <li>
            <code>NotModified()</code> — 304 Not Modified. No response body.
          </li>
          <li>
            <code>UseProxy(url?)</code> — 305 Use Proxy.
          </li>
          <li>
            <code>TemporaryRedirect(url?)</code> — 307 Temporary Redirect.
          </li>
          <li>
            <code>PermanentRedirect(url?)</code> — 308 Permanent Redirect.
          </li>
        </ul>
        <Code>{`app.GET('/old-page', async (_ctx, reply) => {
  return reply.MovedPermanently('/new-page')
})

app.GET('/external', async (_ctx, reply) => {
  return reply.Found('https://example.com')
})`}</Code>
        <P>
          When the URL is omitted, the redirect helper defaults to
          <code> '/'</code>. The implementation resolves the supplied URL
          against <code>http://localhost</code> and places the resulting
          absolute URL in the <code>Location</code> header.
        </P>
        <P>
          Custom headers previously set with <code>header()</code> are preserved
          when a redirect response is created.
        </P>

        <H>4xx — Client error responses</H>
        <P>
          These helpers represent errors associated with the client request. You
          can pass a custom response body to describe the error.
        </P>
        <Code>{`reply.BadRequest(data?)
reply.Unauthorized(data?)
reply.PaymentRequired(data?)
reply.Forbidden(data?)
reply.NotFound(data?)
reply.MethodNotAllowed(data?)
reply.NotAcceptable(data?)
reply.ProxyAuthenticationRequired(data?)
reply.RequestTimeout(data?)
reply.Conflict(data?)
reply.Gone(data?)
reply.LengthRequired(data?)
reply.PreconditionFailed(data?)
reply.ContentTooLarge(data?)
reply.URITooLong(data?)
reply.UnsupportedMediaType(data?)
reply.RangeNotSatisfiable(data?)
reply.ExpectationFailed(data?)
reply.ImATeapot(data?)
reply.MisdirectedRequest(data?)
reply.UnprocessableContent(data?)
reply.Locked(data?)
reply.FailedDependency(data?)
reply.TooEarly(data?)
reply.UpgradeRequired(data?)
reply.PreconditionRequired(data?)
reply.TooManyRequests(data?)
reply.RequestHeaderFieldsTooLarge(data?)
reply.UnavailableForLegalReasons(data?)`}</Code>
        <ul className="docs-list">
          <li>
            <code>BadRequest(data?)</code> — 400 Bad Request. Default:{" "}
            <code>{`{ error: 'Bad Request' }`}</code>.
          </li>
          <li>
            <code>Unauthorized(data?)</code> — 401 Unauthorized. Default:{" "}
            <code>{`{ error: 'Unauthorized' }`}</code>.
          </li>
          <li>
            <code>PaymentRequired(data?)</code> — 402 Payment Required.
          </li>
          <li>
            <code>Forbidden(data?)</code> — 403 Forbidden. Default:{" "}
            <code>{`{ error: 'Forbidden' }`}</code>.
          </li>
          <li>
            <code>NotFound(data?)</code> — 404 Not Found. Default:{" "}
            <code>{`{ error: 'Not Found' }`}</code>.
          </li>
          <li>
            <code>MethodNotAllowed(data?)</code> — 405 Method Not Allowed.
          </li>
          <li>
            <code>NotAcceptable(data?)</code> — 406 Not Acceptable.
          </li>
          <li>
            <code>ProxyAuthenticationRequired(data?)</code> — 407 Proxy
            Authentication Required.
          </li>
          <li>
            <code>RequestTimeout(data?)</code> — 408 Request Timeout.
          </li>
          <li>
            <code>Conflict(data?)</code> — 409 Conflict.
          </li>
          <li>
            <code>Gone(data?)</code> — 410 Gone.
          </li>
          <li>
            <code>LengthRequired(data?)</code> — 411 Length Required.
          </li>
          <li>
            <code>PreconditionFailed(data?)</code> — 412 Precondition Failed.
          </li>
          <li>
            <code>ContentTooLarge(data?)</code> — 413 Content Too Large.
          </li>
          <li>
            <code>URITooLong(data?)</code> — 414 URI Too Long.
          </li>
          <li>
            <code>UnsupportedMediaType(data?)</code> — 415 Unsupported Media
            Type.
          </li>
          <li>
            <code>RangeNotSatisfiable(data?)</code> — 416 Range Not Satisfiable.
          </li>
          <li>
            <code>ExpectationFailed(data?)</code> — 417 Expectation Failed.
          </li>
          <li>
            <code>ImATeapot(data?)</code> — 418 I'm a Teapot. Default:{" "}
            <code>{`{ message: "I'm a teapot" }`}</code>.
          </li>
          <li>
            <code>MisdirectedRequest(data?)</code> — 421 Misdirected Request.
          </li>
          <li>
            <code>UnprocessableContent(data?)</code> — 422 Unprocessable
            Content.
          </li>
          <li>
            <code>Locked(data?)</code> — 423 Locked.
          </li>
          <li>
            <code>FailedDependency(data?)</code> — 424 Failed Dependency.
          </li>
          <li>
            <code>TooEarly(data?)</code> — 425 Too Early.
          </li>
          <li>
            <code>UpgradeRequired(data?)</code> — 426 Upgrade Required.
          </li>
          <li>
            <code>PreconditionRequired(data?)</code> — 428 Precondition
            Required.
          </li>
          <li>
            <code>TooManyRequests(data?)</code> — 429 Too Many Requests.
          </li>
          <li>
            <code>RequestHeaderFieldsTooLarge(data?)</code> — 431 Request Header
            Fields Too Large.
          </li>
          <li>
            <code>UnavailableForLegalReasons(data?)</code> — 451 Unavailable For
            Legal Reasons.
          </li>
        </ul>
        <Code>{`app.GET('/private', async (_ctx, reply) => {
  return reply.Unauthorized({ error: 'Authentication required' })
})

app.GET('/admin', async (_ctx, reply) => {
  return reply.Forbidden({ error: 'Insufficient permissions' })
})

app.GET('/missing', async (_ctx, reply) => {
  return reply.NotFound({ error: 'Resource not found' })
})

app.POST('/users', async (_ctx, reply) => {
  return reply.Conflict({ error: 'Email already exists' })
})`}</Code>

        <H>5xx — Server error responses</H>
        <P>
          These helpers represent failures on the server or in an upstream
          service.
        </P>
        <Code>{`reply.InternalServerError(data?)
reply.NotImplemented(data?)
reply.BadGateway(data?)
reply.ServiceUnavailable(data?)
reply.GatewayTimeout(data?)
reply.HTTPVersionNotSupported(data?)
reply.VariantAlsoNegotiates(data?)
reply.InsufficientStorage(data?)
reply.LoopDetected(data?)
reply.NotExtended(data?)
reply.NetworkAuthenticationRequired(data?)`}</Code>
        <ul className="docs-list">
          <li>
            <code>InternalServerError(data?)</code> — 500 Internal Server Error.
            Default: <code>{`{ error: 'Internal Server Error' }`}</code>.
          </li>
          <li>
            <code>NotImplemented(data?)</code> — 501 Not Implemented.
          </li>
          <li>
            <code>BadGateway(data?)</code> — 502 Bad Gateway.
          </li>
          <li>
            <code>ServiceUnavailable(data?)</code> — 503 Service Unavailable.
          </li>
          <li>
            <code>GatewayTimeout(data?)</code> — 504 Gateway Timeout.
          </li>
          <li>
            <code>HTTPVersionNotSupported(data?)</code> — 505 HTTP Version Not
            Supported.
          </li>
          <li>
            <code>VariantAlsoNegotiates(data?)</code> — 506 Variant Also
            Negotiates.
          </li>
          <li>
            <code>InsufficientStorage(data?)</code> — 507 Insufficient Storage.
          </li>
          <li>
            <code>LoopDetected(data?)</code> — 508 Loop Detected.
          </li>
          <li>
            <code>NotExtended(data?)</code> — 510 Not Extended.
          </li>
          <li>
            <code>NetworkAuthenticationRequired(data?)</code> — 511 Network
            Authentication Required.
          </li>
        </ul>
        <Code>{`app.GET('/service', async (_ctx, reply) => {
  return reply.ServiceUnavailable({ error: 'Service temporarily unavailable' })
})`}</Code>

        <H>6. Understanding response helper types</H>
        <P>
          The most important TypeScript distinction is whether a method returns{" "}
          <code>Reply</code> or <code>Response</code>.
        </P>
        <ul className="docs-list">
          <li>
            <code>send(body: string): Response</code>
          </li>
          <li>
            <code>json(data: unknown, status?: number): Response</code>
          </li>
          <li>
            <code>status(code: number): Reply</code>
          </li>
          <li>
            <code>header(name: string, value: string): Reply</code>
          </li>
          <li>
            <code>OK(data?: unknown): Response</code>
          </li>
          <li>
            <code>Created(data?: unknown): Response</code>
          </li>
          <li>
            <code>NoContent(): Response</code>
          </li>
        </ul>
        <P>
          This means you can continue chaining after <code>status()</code>
          and <code>header()</code>, but not after a method that already returns
          a <code>Response</code>.
        </P>
        <Code>{`// Correct: status() returns Reply,
// so json() can be called next.
return reply.status(201).json({ id: 1 })

// Correct: header() returns Reply,
// so Created() can be called next.
return reply.header('x-id', '1').Created({ id: 1 })

// Incorrect: Created() returns Response,
// which does not have the Reply interface.
return reply.Created({ id: 1 }).header('x-id', '1')`}</Code>

        <H>7. Returning a Response is required</H>
        <P>
          Every route handler must return a valid Fetch API
          <code> Response</code> object. Calling a reply helper without
          returning its result does not complete the handler correctly.
        </P>
        <Code>{`// Correct
app.GET('/correct', async (_ctx, reply) => {
  return reply.OK({ success: true })
})

// Also correct
app.GET('/correct-2', async (_ctx, reply) => {
  const response = reply.Created({ id: 1 })
  return response
})

// Incorrect
app.GET('/incorrect', async (_ctx, reply) => {
  reply.OK({ success: true })
})`}</Code>
        <P>
          The HTTP server checks the handler result using
          <code> instanceof Response</code>. If the handler returns
          <code> undefined</code> or another non-Response value, LykosJS logs an
          error and passes the failure to its error handler, resulting in an
          HTTP 500 response.
        </P>
        <Note title="Do not return plain objects directly" type="warning">
          Returning <code>{`{ success: true }`}</code> is not equivalent to
          returning <code>reply.OK({`{ success: true }`})</code>. The handler
          must return an actual <code>Response</code>.
        </Note>

        <H>8. Complete practical example</H>
        <P>
          The following example combines route parameters, query parameters,
          typed JSON input, request headers and response helpers.
        </P>
        <Code>{`interface UpdateUserDto {
  name: string
  email: string
}

app.PUT('/users/:id', async (ctx, reply) => {
  const id = Number(ctx.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return reply.BadRequest({ error: 'Invalid user ID' })
  }

  const payload = await ctx.json<UpdateUserDto>()

  if (!payload.name || !payload.email) {
    return reply.UnprocessableContent({
      error: 'Name and email are required',
    })
  }

  const requestId = ctx.headers.get('x-request-id')

  return reply
    .header('x-request-id', requestId ?? 'generated')
    .OK({
      id,
      name: payload.name,
      email: payload.email,
    })
})`}</Code>
        <P>
          This example demonstrates the intended flow: read and interpret
          request data, perform application-level checks, and return an explicit
          HTTP response.
        </P>

        <H>9. Common TypeScript mistakes</H>
        <P>
          These are common mistakes to avoid when using the context and reply
          APIs.
        </P>
        <Code>{`// Mistake 1: get() can return null
const page: string = ctx.query.get('page')

// Correct
const page: string | null = ctx.query.get('page')

// Mistake 2: route parameters are strings
const id: number = ctx.params.id

// Correct
const id = Number(ctx.params.id)

// Mistake 3: json() defaults to unknown
const payload = await ctx.json()
payload.name // TypeScript error: payload is unknown

// Correct: provide the expected type
const payload = await ctx.json<{ name: string }>()
payload.name

// Mistake 4: FormData values are not always strings
const name: string = form.get('name')

// Correct: handle string | File | null
const name = form.get('name')
if (typeof name === 'string') {
  console.log(name)
}

// Mistake 5: user is optional
const userId: string = ctx.user.id

// Correct
if (!ctx.user) {
  return reply.Unauthorized()
}
const userId = ctx.user.id

// Mistake 6: reply helpers return Response
reply.OK({ success: true }).header('x-id', '1')

// Correct
return reply.header('x-id', '1').OK({ success: true })

// Mistake 7: status() does not return Response
return reply.status(201)

// Correct
return reply.status(201).json({ created: true })`}</Code>

        <H>10. Important implementation details</H>
        <ul className="docs-list">
          <li>
            <code>Context.request</code>, <code>method</code>, <code>url</code>,
            <code> path</code>, <code>params</code>, <code>query</code> and
            <code> headers</code> are readonly properties in the TypeScript
            interface.
          </li>
          <li>
            <code>user</code> and <code>auth</code> are optional and are not
            initialized by the HTTP server.
          </li>
          <li>
            <code>json&lt;T&gt;()</code> defaults to <code>unknown</code>. Its
            generic does not perform runtime validation.
          </li>
          <li>
            <code>formData()</code> returns <code>Promise&lt;FormData&gt;</code>
            . Individual entries can be strings or files.
          </li>
          <li>
            <code>text()</code> returns <code>Promise&lt;string&gt;</code>.
          </li>
          <li>
            <code>send()</code> accepts a string body and sets a plain-text
            Content-Type when no custom Content-Type is supplied.
          </li>
          <li>
            <code>json()</code> returns a JSON Response and uses the current
            configured status unless an explicit status is supplied.
          </li>
          <li>
            <code>status()</code> and <code>header()</code> return
            <code> Reply</code>, enabling method chaining.
          </li>
          <li>
            Named status helpers return <code>Response</code> directly and use
            their predefined status codes.
          </li>
          <li>
            JSON response bodies cannot be used with status codes
            <code>204</code>, <code>205</code> and <code>304</code>.
          </li>
          <li>
            Response status validation requires an integer between
            <code>200</code> and <code>599</code>.
          </li>
          <li>
            Every handler must return an actual <code>Response</code>.
          </li>
        </ul>

        <Note title="The core rule" type="info">
          Think of <code>ctx</code> as the source of incoming request data, and{" "}
          <code>reply</code> as the tool for creating outgoing responses. Read
          from the context, process your application logic, and always return a
          Response.
        </Note>
      </>
    ),
  },

  validation: {
    title: "Validation",
    eyebrow: "CORE CONCEPTS",
    description:
      "Build reusable, strongly typed validation schemas with LykosJS. Validate untrusted data, infer TypeScript types, normalize values and handle validation errors with a fluent API.",

    body: (
      <>
        <img
          src="/images/image-6.png"
          alt="LykosJS command-line interface"
          className="docs-image"
        />
        <H>Introduction</H>

        <P>
          LykosJS provides a fluent validation API for defining reusable schemas
          and validating untrusted data at runtime. Each schema describes the
          expected shape of an object, the type of every field, its presence
          requirements and the rules that its value must satisfy.
        </P>
        <P>
          The Validator API is designed around two things: runtime validation
          and compile-time type safety. TypeScript IntelliSense only exposes
          rules that are valid for the selected field type and its current
          configuration. After successful validation, the returned data type is
          inferred directly from the schema.
        </P>

        <H>Import the validation API</H>
        <Code>{`import { defineSchema, InferSchema, Validator } from 'lykosjs'`}</Code>
        <P>
          <code>Validator</code> provides field builders and validation methods.{" "}
          <code>defineSchema()</code> checks schema definitions at compile time,
          while <code>InferSchema</code> extracts the corresponding TypeScript
          data type.
        </P>

        <H>Define your first schema</H>
        <Code>{`import { defineSchema, Validator } from 'lykosjs'

export const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.text().required().email().trim().lowercase(),
  age: Validator.number(18, 120).optional(),
  website: Validator.text().url().nullable(),
})`}</Code>
        <P>
          Each property represents a field, and its value must be a validator
          created through <code>Validator</code>. The factory selects the field
          type (and, for <code>string()</code>, <code>number()</code> and{" "}
          <code>array()</code>, can also receive the limits directly). The chain
          of methods that follows defines the field's presence and validation
          rules.
        </P>
        <ul className="docs-list">
          <li>
            <code>name</code> is a required string containing between 2 and 50
            characters.
          </li>
          <li>
            <code>email</code> is a required text value that must be a valid
            email address. It is trimmed and converted to lowercase.
          </li>
          <li>
            <code>age</code> is an optional finite number between 18 and 120.
          </li>
          <li>
            <code>website</code> may be omitted or contain <code>null</code>.
            When provided as a value, it must be a valid HTTP or HTTPS URL.
          </li>
        </ul>

        <H>Field presence rules</H>
        <P>
          Every field must explicitly choose one presence rule before it can be
          used in a schema. A fresh validator starts without a presence rule,
          and TypeScript will prevent it from being used in{" "}
          <code>defineSchema()</code> (or in <code>Validator.validate()</code>{" "}
          and <code>Validator.object()</code>) until one is selected.
        </P>

        <H>required()</H>
        <P>
          Marks a field as mandatory. The property must exist and its value
          cannot be <code>undefined</code>, <code>null</code> or an empty string
          containing only whitespace.
        </P>
        <Code>{`const LoginRule = defineSchema({
  email: Validator.text().required(),
  password: Validator.string(8, 100).required(),
})`}</Code>
        <P>
          A required field cannot be omitted or supplied as <code>null</code>.
          Required text fields also reject blank strings such as <code>""</code>{" "}
          and <code>" "</code>. The error message is{" "}
          <code>{"<field> is required"}</code>.
        </P>

        <H>nullable()</H>
        <P>
          Allows a field to be omitted or explicitly set to <code>null</code>.
          If a non-null value is provided, its normal type and validation rules
          still apply.
        </P>
        <Code>{`const ProfileRule = defineSchema({
  bio: Validator.text().nullable(),
  website: Validator.text().url().nullable(),
})`}</Code>
        <P>
          Nullable fields are optional in the inferred TypeScript type and
          include <code>null</code> in their value type.
        </P>

        <H>optional()</H>
        <P>
          Allows a field to be omitted or set to <code>undefined</code>. When a
          value is provided, it must satisfy the field's type and validation
          rules. Unlike <code>nullable()</code>, this rule does not allow{" "}
          <code>null</code>: a <code>null</code> value is validated like any
          other value and fails the type check.
        </P>
        <Code>{`const UpdateUserRule = defineSchema({
  displayName: Validator.text().minLength(2).optional(),
  age: Validator.number(18, 120).optional(),
})`}</Code>

        <Note title="Choose exactly one presence rule" type="warning">
          Do not combine <code>required()</code>, <code>nullable()</code> and{" "}
          <code>optional()</code> on the same field. They are mutually
          exclusive. TypeScript prevents the invalid combinations in normal
          usage, and the schema compiler rejects them at runtime with a{" "}
          <code>TypeError</code>. Calling the same presence rule twice is also
          rejected.
        </Note>

        <H>How presence affects TypeScript</H>
        <P>
          The inferred type distinguishes required properties from nullable and
          optional properties. This affects both whether a property must exist
          and which values it can contain.
        </P>
        <Code>{`const UserRule = defineSchema({
  name: Validator.text().required(),
  bio: Validator.text().nullable(),
  nickname: Validator.text().optional(),
})

type User = InferSchema<typeof UserRule>

// Equivalent inferred type:
type User = {
  name: string
  bio?: string | null
  nickname?: string
}`}</Code>
        <ul className="docs-list">
          <li>
            <code>required()</code> produces a mandatory property.
          </li>
          <li>
            <code>nullable()</code> produces an optional property whose value
            can also be <code>null</code>.
          </li>
          <li>
            <code>optional()</code> produces an optional property without adding{" "}
            <code>null</code> to its value type.
          </li>
        </ul>

        <H>Validator field builders</H>
        <P>
          Every field starts with a factory method on <code>Validator</code>.
          The selected factory determines the field's TypeScript value type and
          which validation rules are available.
        </P>
        <ul className="docs-list">
          <li>
            <code>Validator.string(minLength, maxLength)</code> — a string with
            a mandatory length range.
          </li>
          <li>
            <code>Validator.text()</code> — a string without predefined limits.
          </li>
          <li>
            <code>Validator.number()</code> or{" "}
            <code>Validator.number(min, max)</code> — a finite number.
          </li>
          <li>
            <code>Validator.boolean()</code> — a boolean.
          </li>
          <li>
            <code>Validator.array()</code> or{" "}
            <code>Validator.array(minItems, maxItems)</code> — an array.
          </li>
          <li>
            <code>Validator.enum(options)</code> — a fixed set of string values.
          </li>
          <li>
            <code>Validator.date()</code> — a date.
          </li>
          <li>
            <code>Validator.object(shape)</code> — a nested object.
          </li>
        </ul>

        <H>String fields</H>
        <P>
          Use <code>Validator.string(minLength, maxLength)</code> to create a
          string validator with mandatory minimum and maximum length arguments.
        </P>
        <Code>{`const UsernameRule = defineSchema({
  username: Validator.string(3, 24).required(),
})`}</Code>
        <P>
          Both limits are applied as length checks. The factory already defines
          these two rules, so <code>minLength()</code> and{" "}
          <code>maxLength()</code> are not available on the same builder.
        </P>
        <P>
          String validators additionally support <code>email()</code>,{" "}
          <code>url()</code>, <code>confirmed()</code>, <code>trim()</code> and{" "}
          <code>lowercase()</code>.
        </P>

        <H>Text fields</H>
        <P>
          Use <code>Validator.text()</code> when you want a string without
          predefined length limits. You can add length rules as needed with{" "}
          <code>minLength()</code> and <code>maxLength()</code>.
        </P>
        <Code>{`const DescriptionRule = defineSchema({
  description: Validator.text().minLength(10).maxLength(500).trim().required(),
})`}</Code>
        <P>
          Both <code>string()</code> and <code>text()</code> validate JavaScript
          string values. Neither automatically converts numbers or other values
          into strings.
        </P>

        <H>Number fields</H>
        <P>
          Use <code>Validator.number()</code> to validate finite JavaScript
          numbers (<code>NaN</code> and <code>Infinity</code> are rejected). You
          can pass the minimum and maximum values to the factory, or create the
          validator without arguments and chain <code>min()</code> and{" "}
          <code>max()</code>.
        </P>
        <Code>{`const ProductRule = defineSchema({
  price: Validator.number().min(0).required(),
  quantity: Validator.number(1, 1000).required(),
})`}</Code>
        <P>
          You can create a number validator with no arguments, or provide both
          minimum and maximum values. Providing only one argument is invalid,
          both for TypeScript and at runtime. When the range is passed to the
          factory, <code>min()</code> and <code>max()</code> are no longer
          available on that builder.
        </P>
        <Code>{`// Correct
Validator.number()
Validator.number().min(1).required()
Validator.number(1, 100).required()

// Incorrect
Validator.number(1)
Validator.number(1, 100).min(5)`}</Code>
        <Note title="Numbers are not automatically converted" type="info">
          A JSON value such as <code>"25"</code> is a string, not a number.{" "}
          <code>Validator.number()</code> does not convert it to <code>25</code>
          . The value must already be a finite JavaScript number.
        </Note>

        <H>Boolean fields</H>
        <P>
          Use <code>Validator.boolean()</code> for boolean values. No additional
          value rules are currently exposed for this field type.
        </P>
        <Code>{`const SettingsRule = defineSchema({
  notifications: Validator.boolean().required(),
  marketing: Validator.boolean().optional(),
})`}</Code>
        <P>
          Only actual <code>true</code> and <code>false</code> values pass.
          Strings such as <code>"true"</code> and numbers such as <code>1</code>{" "}
          are not converted.
        </P>

        <H>Array fields</H>
        <P>
          Use <code>Validator.array()</code> to validate arrays. You can
          optionally specify both minimum and maximum item counts, either as
          factory arguments or by chaining <code>minItems()</code> and{" "}
          <code>maxItems()</code> on an array created without arguments.
        </P>
        <Code>{`const TagsRule = defineSchema({
  tags: Validator.array().minItems(1).maxItems(10).required(),
  attachments: Validator.array(0, 5).optional(),
})`}</Code>
        <P>
          The array validator checks that the value is an array and can enforce
          its item count. Its inferred value type is <code>unknown[]</code>. It
          does not currently define a nested element validator through the array
          builder. As with numbers, providing only one argument to{" "}
          <code>Validator.array()</code> is invalid.
        </P>
        <Note title="Array elements remain unknown" type="warning">
          <code>Validator.array()</code> does not validate the type or structure
          of individual array elements. If your application needs to validate
          every item, you must perform that additional validation separately.
        </Note>

        <H>Enum fields</H>
        <P>
          Use <code>Validator.enum()</code> to restrict a field to a fixed
          collection of string values. It accepts a non-empty array, a string
          enum or a comma-separated string.
        </P>
        <Code>{`const RoleRule = defineSchema({
  role: Validator.enum([
    'admin',
    'user',
    'moderator',
  ]).required(),
})`}</Code>
        <P>
          When an array is provided, TypeScript infers the exact union of its
          values.
        </P>
        <Code>{`type Role = 'admin' | 'user' | 'moderator'`}</Code>
        <P>
          A string enum or a readonly object of string values can also be used.
          A comma-separated string is accepted too, but its inferred type is
          just <code>string</code>.
        </P>
        <Code>{`enum UserRole {
  Admin = 'admin',
  User = 'user',
}

const UserRule = defineSchema({
  role: Validator.enum(UserRole).required(),
})

const StatusRule = defineSchema({
  status: Validator.enum('draft,published,archived').required(),
})`}</Code>
        <P>
          Comma-separated input is trimmed around each option, but the accepted
          values are compared strictly and case-sensitively. Empty options and
          duplicate options are rejected when the validator is created.
        </P>
        <Code>{`// Accepted
'admin'
'published'

// Rejected
'Admin'
' administrator '
'unknown'`}</Code>
        <P>
          A value outside the list produces the message{" "}
          <code>{"<field> must be one of: a, b, c"}</code>.
        </P>
        <Note title="Enum values are strings" type="info">
          Enum validation does not coerce values. Numeric enum values and
          non-string options are not supported by this API.
        </Note>

        <H>Date fields</H>
        <P>
          Use <code>Validator.date()</code> to validate dates. Successful
          validation always returns a JavaScript <code>Date</code> object, even
          when the original input was an ISO date string.
        </P>
        <Code>{`const EventRule = defineSchema({
  eventDate: Validator.date().required(),
})`}</Code>
        <P>
          The date validator accepts valid <code>Date</code> instances and
          strict ISO 8601 strings. It rejects numbers, booleans, arbitrary date
          strings and invalid Date objects.
        </P>
        <H>Supported date formats</H>
        <Code>{`// Calendar date (interpreted at midnight UTC)
'2026-01-31'

// UTC date-time
'2026-01-31T10:30Z'
'2026-01-31T10:30:45Z'
'2026-01-31T10:30:45.123Z'

// Date-time with an explicit offset
'2026-01-31T10:30+03:00'
'2026-01-31T10:30:45-05:00'

// A valid Date instance
new Date('2026-01-31T10:30:00Z')`}</Code>
        <P>
          Calendar dates without a time are interpreted at midnight UTC.
          Date-time strings must include either <code>Z</code> or an explicit
          timezone offset. Fractional seconds are accepted up to nine digits,
          with precision beyond milliseconds truncated. Offsets are converted to
          the equivalent UTC instant in the returned <code>Date</code>.
        </P>
        <H>Invalid date examples</H>
        <Code>{`// Invalid: no timezone offset on a date-time
'2026-01-31T10:30:00'

// Invalid: impossible calendar date
'2026-02-30'

// Invalid: unsupported date format
'Jan 31 2026'

// Invalid: numeric timestamp
1769855400000

// Invalid: invalid Date object
new Date('invalid')`}</Code>
        <Note
          title="Date-time strings require an explicit timezone"
          type="warning"
        >
          Do not send ambiguous local date-times without a timezone. The
          validator rejects them so that the same input cannot represent
          different instants depending on the server's local timezone.
        </Note>

        <H>Nested object validation</H>
        <P>
          Use <code>Validator.object(shape)</code> to validate nested plain
          objects. The nested shape uses the same field builders and presence
          rules as a root schema.
        </P>
        <Code>{`const AddressRule = defineSchema({
  city: Validator.string(2, 100).required(),
  country: Validator.text().required(),
  postalCode: Validator.text().optional(),
})

const CreateUserRule = defineSchema({
  name: Validator.text().required(),
  address: Validator.object({
    city: Validator.string(2, 100).required(),
    country: Validator.text().required(),
    postalCode: Validator.text().optional(),
  }).required(),
})`}</Code>
        <P>
          An existing schema can also be reused as the shape, for example{" "}
          <code>Validator.object(AddressRule).required()</code>. The nested
          shape is checked at compile time with the same field-name rules as a
          root schema.
        </P>
        <P>
          Nested validation checks that the supplied value is a plain object. It
          recursively validates each declared property and reports errors using
          the full property path. A value that is not an object produces{" "}
          <code>{"<field> must be an object"}</code>.
        </P>
        <Code>{`{
  "address": {
    "city": "A",
    "country": ""
  }
}

// Example error keys:
{
  "address.city": ["address.city must be at least 2 characters"],
  "address.country": ["address.country is required"]
}`}</Code>
        <P>
          A plain object means an object whose prototype is{" "}
          <code>Object.prototype</code> or <code>null</code>. Arrays,{" "}
          <code>null</code> and class instances are not accepted as nested
          objects.
        </P>
        <P>
          The object builder copies and freezes the supplied shape when it is
          created. Later changes to the original shape object do not change that
          builder's nested schema.
        </P>

        <H>Text validation rules</H>
        <P>
          The following rules are available on <code>string()</code> and{" "}
          <code>text()</code> validators. <code>minLength()</code> and{" "}
          <code>maxLength()</code> are only chainable on <code>text()</code>,
          because <code>string(minLength, maxLength)</code> already defines
          them.
        </P>
        <ul className="docs-list">
          <li>
            <code>minLength(limit)</code> — requires at least the specified
            number of characters.
          </li>
          <li>
            <code>maxLength(limit)</code> — limits the maximum number of
            characters.
          </li>
          <li>
            <code>email()</code> — validates the value against the validator's
            email pattern.
          </li>
          <li>
            <code>url()</code> — accepts valid HTTP or HTTPS URLs.
          </li>
          <li>
            <code>confirmed()</code> — compares the field against its
            corresponding confirmation property.
          </li>
          <li>
            <code>trim()</code> — removes whitespace from the beginning and end
            of the string.
          </li>
          <li>
            <code>lowercase()</code> — converts the string to lowercase.
          </li>
        </ul>

        <H>email()</H>
        <P>
          Validates a string using the built-in email pattern. The pattern
          requires non-whitespace content before and after an <code>@</code>{" "}
          character and a dot in the domain portion.
        </P>
        <Code>{`const EmailRule = defineSchema({
  email: Validator.text().email().required(),
})`}</Code>
        <P>
          The field name must contain <code>email</code>, regardless of letter
          casing, when using <code>defineSchema()</code>.
        </P>
        <Code>{`// Valid field names
email: Validator.text().email().required()
contactEmail: Validator.text().email().required()
emailAddress: Validator.text().email().required()

// Invalid field name
contact: Validator.text().email().required()`}</Code>
        <Note title="Email validation is format checking" type="info">
          <code>email()</code> checks the value against a format pattern. It
          does not verify that the mailbox exists or that the user owns it.
        </Note>

        <H>url()</H>
        <P>
          Validates a URL and only accepts the HTTP and HTTPS protocols. The
          value must contain an explicit protocol and a valid host. Leading or
          trailing whitespace and whitespace inside the URL are rejected.
        </P>
        <Code>{`const WebsiteRule = defineSchema({
  website: Validator.text().url().required(),
})`}</Code>
        <Code>{`// Valid
'https://example.com'
'http://localhost:3000'
'https://example.com/profile'

// Invalid
'example.com'
'ftp://example.com'
'javascript:alert(1)'
'http:example.com'
'https://example.com/path with spaces'`}</Code>

        <H>confirmed()</H>
        <P>
          Confirms a field against a sibling property whose name is the original
          field name followed by <code>Confirmation</code>. For example,{" "}
          <code>password</code> is compared with{" "}
          <code>passwordConfirmation</code>.
        </P>
        <Code>{`const RegisterRule = defineSchema({
  password: Validator.string(8, 100).confirmed().required(),
  passwordConfirmation: Validator.string(8, 100).required(),
})`}</Code>
        <P>
          The rule is only accepted on a property named exactly{" "}
          <code>password</code>. The comparison is strict, and both values must
          match after applying any transformations configured on the password
          field (the confirmation value is transformed the same way before it is
          compared).
        </P>
        <P>
          For nested objects, the confirmation property is looked up beside the
          field inside that same object.
        </P>
        <Code>{`const AccountRule = defineSchema({
  credentials: Validator.object({
    password: Validator.string(8, 100).confirmed().required(),
    passwordConfirmation: Validator.string(8, 100).required(),
  }).required(),
})`}</Code>
        <Note title="Confirmation field naming matters" type="warning">
          The validator does not search for arbitrary confirmation names. A
          field named <code>password</code> always checks{" "}
          <code>passwordConfirmation</code>.
        </Note>

        <H>Limits and ranges</H>
        <P>
          Length, value and item-count limits are defined in one of two ways: as
          arguments of the factory, or by chaining the rule on a builder created
          without a range.
        </P>
        <ul className="docs-list">
          <li>
            <code>Validator.string(minLength, maxLength)</code> — length range,
            always passed to the factory.
          </li>
          <li>
            <code>Validator.number(min, max)</code> — value range passed to the
            factory, or <code>Validator.number().min(limit).max(limit)</code>.
          </li>
          <li>
            <code>Validator.array(minItems, maxItems)</code> — item-count range
            passed to the factory, or{" "}
            <code>Validator.array().minItems(limit).maxItems(limit)</code>.
          </li>
          <li>
            <code>Validator.text().minLength(limit).maxLength(limit)</code> —
            length limits chained on <code>text()</code>.
          </li>
        </ul>
        <Code>{`const OrderRule = defineSchema({
  quantity: Validator.number().min(1).max(100).required(),
  discount: Validator.number(0, 100).optional(),
  items: Validator.array().minItems(1).maxItems(20).required(),
  notes: Validator.array(0, 5).optional(),
})`}</Code>
        <P>
          Numeric limits must be finite numbers. Length and item-count limits
          must be non-negative integers. A minimum cannot exceed its
          corresponding maximum.
        </P>
        <P>
          Each rule can only be defined once on a builder, and a limit set by
          the factory counts as defined. Adding the same rule again is invalid.
          For example, <code>Validator.number().min(1).min(2)</code> and{" "}
          <code>Validator.string(2, 50).minLength(5)</code> are both rejected.
        </P>
        <P>
          The limits are checked against the transformed value, so a{" "}
          <code>trim()</code> on a text field is applied before its length is
          measured.
        </P>

        <H>Fluent API and rule availability</H>
        <P>
          The available methods depend on the validator kind and on the
          arguments the factory already received. TypeScript exposes only the
          methods that are still valid for the current builder.
        </P>
        <ul className="docs-list">
          <li>
            <strong>string:</strong> email, url, confirmed, trim, lowercase
            (minLength and maxLength are defined by the factory).
          </li>
          <li>
            <strong>text:</strong> minLength, maxLength, email, url, confirmed,
            trim, lowercase.
          </li>
          <li>
            <strong>number:</strong> min, max — only when created without
            arguments.
          </li>
          <li>
            <strong>array:</strong> minItems, maxItems — only when created
            without arguments.
          </li>
          <li>
            <strong>boolean / enum / date / object:</strong> presence rules
            only.
          </li>
        </ul>
        <P>
          All field builders are immutable. Every method returns a new builder
          rather than modifying the existing one. This allows you to reuse an
          earlier builder safely.
        </P>
        <Code>{`const base = Validator.text()

const requiredName = base.required()
const optionalName = base.optional()

// base remains unchanged.
// requiredName and optionalName are independent builders.`}</Code>
        <P>
          A rule cannot be applied more than once. The <code>email()</code> and{" "}
          <code>url()</code> rules also exclude each other because they describe
          different formats.
        </P>

        <H>defineSchema()</H>
        <P>
          <code>defineSchema()</code> declares a schema and performs
          compile-time checks using the field names and builder states. It
          returns the original schema without transforming it.
        </P>
        <Code>{`const CreateAccountRule = defineSchema({
  email: Validator.text().email().required(),
  password: Validator.string(8, 100).confirmed().required(),
  passwordConfirmation: Validator.string(8, 100).required(),
})`}</Code>
        <P>
          It helps TypeScript detect schema mistakes before the application
          runs. The same checks are applied by <code>Validator.validate()</code>{" "}
          and <code>Validator.object()</code>.
        </P>
        <ul className="docs-list">
          <li>
            Every field must choose <code>required()</code>,{" "}
            <code>nullable()</code> or <code>optional()</code>.
          </li>
          <li>
            <code>email()</code> is only accepted when the property name
            contains <code>email</code>, case-insensitively.
          </li>
          <li>
            <code>confirmed()</code> is only accepted on a property named{" "}
            <code>password</code>.
          </li>
          <li>Every schema property must contain a validator builder.</li>
        </ul>

        <H>InferSchema</H>
        <P>
          Use <code>InferSchema</code> to obtain the TypeScript type represented
          by a schema. This prevents you from manually maintaining a separate
          interface that can become inconsistent with your validation rules.
        </P>
        <Code>{`import type { InferSchema } from 'lykosjs'

export const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.text().email().required(),
  age: Validator.number(18, 120).optional(),
})

export type CreateUserInput = InferSchema<typeof CreateUserRule>`}</Code>
        <P>
          The resulting type is inferred from the builder's value type and
          presence rule. Date fields infer to <code>Date</code>, enum arrays
          infer to a union of their string values, and nested objects infer
          their own property structure.
        </P>

        <H>Validate data</H>
        <P>
          Call <code>Validator.validate(data, schema)</code> to validate an
          untrusted object against a schema. The method returns a discriminated
          union that indicates whether validation succeeded.
        </P>
        <Code>{`const result = Validator.validate(body, CreateUserRule)

if (!result.valid) {
  return reply.UnprocessableContent({
    success: false,
    message: 'Validation failed',
    errors: result.errors,
  })
}

const user = result.data

return reply.Created({
  name: user.name,
  email: user.email,
})`}</Code>
        <P>
          Always check <code>result.valid</code> before accessing{" "}
          <code>result.data</code>. TypeScript narrows the result automatically:
          the successful branch contains <code>data</code>, while the failed
          branch contains <code>errors</code>.
        </P>
        <P>
          A schema is compiled the first time it is used and the compiled plan
          is cached for that schema object. Reusing the same schema object
          across requests therefore avoids any repeated setup work.
        </P>

        <H>Validation result types</H>
        <P>
          The validation result is a discriminated union. Its <code>valid</code>{" "}
          property is the discriminant.
        </P>
        <Code>{`type ValidationErrors = Record<string, string[]>

type ValidationResult<T> =
  | {
      valid: true
      data: T
      errors: ValidationErrors
    }
  | {
      valid: false
      errors: ValidationErrors
    }`}</Code>
        <P>
          On success, <code>data</code> contains the validated and transformed
          object. On failure, <code>errors</code> contains the validation
          messages grouped by field path.
        </P>
        <Code>{`// Successful result
{
  valid: true,
  data: {
    name: 'Zen',
    email: 'zen@example.com'
  },
  errors: {}
}

// Failed result
{
  valid: false,
  errors: {
    name: ['name must be at least 2 characters'],
    email: ['email must be a valid email']
  }
}`}</Code>
        <Note title="data does not exist on failed results" type="warning">
          Do not access <code>result.data</code> before checking{" "}
          <code>result.valid</code>. The failure branch intentionally does not
          contain a data property.
        </Note>

        <H>Validation errors</H>
        <P>
          Errors are represented as a record where each key is the affected
          field path and each value is an array of messages. Nested fields use
          dot-separated paths.
        </P>
        <Code>{`{
  name: [
    'name must be at least 2 characters',
  ],
  email: [
    'email must be a valid email',
  ],
  'address.city': [
    'address.city must be at least 2 characters',
  ],
}`}</Code>
        <P>
          A field can have multiple error messages when multiple checks fail.
          Required-field failures stop further checks for that field. Type
          failures also stop checks that require the expected type.
        </P>
        <P>
          Invalid schema definitions and invalid validation input are different
          from ordinary field validation failures. For example, a non-object
          input or an invalid schema can throw a <code>TypeError</code> instead
          of returning <code>valid: false</code>.
        </P>

        <H>Default error messages</H>
        <P>
          The messages below are generated by the validation rules, where{" "}
          <code>{"<field>"}</code> is the full field path.
        </P>
        <ul className="docs-list">
          <li>
            <code>required()</code> — <code>{"<field> is required"}</code>
          </li>
          <li>
            Type mismatch — <code>{"<field> must be a string"}</code>,{" "}
            <code>a number</code>, <code>a boolean</code>, <code>an array</code>
            , <code>a valid date</code> or <code>an object</code>
          </li>
          <li>
            <code>email()</code> —{" "}
            <code>{"<field> must be a valid email"}</code>
          </li>
          <li>
            <code>url()</code> — <code>{"<field> must be a valid URL"}</code> or{" "}
            <code>{"<field> URL must use http or https"}</code>
          </li>
          <li>
            <code>enum()</code> —{" "}
            <code>{"<field> must be one of: a, b, c"}</code>
          </li>
          <li>
            <code>confirmed()</code> —{" "}
            <code>{"<field> confirmation does not match"}</code>
          </li>
          <li>
            <code>min</code> / <code>max</code> —{" "}
            <code>{"<field> must be at least N"}</code> /{" "}
            <code>{"<field> may not be greater than N"}</code>
          </li>
          <li>
            <code>minLength</code> / <code>maxLength</code> —{" "}
            <code>{"<field> must be at least N characters"}</code> /{" "}
            <code>{"<field> may not exceed N characters"}</code>
          </li>
          <li>
            <code>minItems</code> / <code>maxItems</code> —{" "}
            <code>{"<field> must contain at least N items"}</code> /{" "}
            <code>{"<field> may not contain more than N items"}</code>
          </li>
        </ul>

        <H>Validate request bodies</H>
        <P>
          Request bodies are untrusted input. Read the body as{" "}
          <code>unknown</code>, validate it, and only use the validated result
          after checking the success branch.
        </P>
        <Code>{`import { defineSchema, Validator } from 'lykosjs'

const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.text().email().trim().lowercase().required(),
  age: Validator.number(18, 120).optional(),
})

app.POST('/users', async (ctx, reply) => {
  const body = await ctx.json<{
  name: string,
  email: string,
  age: number
  }>()


  const result = Validator.validate(body, CreateUserRule)

  if (!result.valid) {
    return reply.UnprocessableContent({
      message: 'Validation failed',
      errors: result.errors,
    })
  }

  const user = result.data

  return reply.Created({
    name: user.name,
    email: user.email,
    age: user.age,
  })
})`}</Code>
        <P>
          The <code>Validator.validate()</code> method expects a{" "}
          <code>Record&lt;string, unknown&gt;</code>. If the body comes from{" "}
          <code>ctx.json&lt;unknown&gt;()</code>, first narrow it to an object
          before passing it to the validator.
        </P>

        <H>Transforms</H>
        <P>
          Text transformations normalize values before validation checks are
          executed. The supported transformations are <code>trim()</code> and{" "}
          <code>lowercase()</code>.
        </P>
        <Code>{`const AccountRule = defineSchema({
  email: Validator.text().trim().lowercase().email().required(),
})`}</Code>
        <P>
          Transformations always execute in a fixed order, regardless of the
          order in which they were chained: trimming happens first, followed by
          lowercasing. Validation rules such as <code>email()</code> and{" "}
          <code>url()</code> inspect the transformed value.
        </P>
        <Code>{`// Input
{
  email: '  ZEN@EXAMPLE.COM  '
}

// Validated data
{
  email: 'zen@example.com'
}`}</Code>
        <P>
          The validator does not mutate the original input object. When a value
          changes (a text transformation, a date conversion or a change inside a
          nested object), it returns a shallow copy containing the new value. If
          nothing changes, the original object may be returned.
        </P>
        <P>
          Nested transformations are also reflected in the returned nested
          object. Always use <code>result.data</code> rather than continuing to
          use the original request body.
        </P>

        <H>Blank string behavior</H>
        <P>
          An empty string or a string containing only whitespace is treated as a
          missing value for presence handling.
        </P>
        <ul className="docs-list">
          <li>A required field rejects blank strings.</li>
          <li>
            A nullable or optional field skips its normal checks for a blank
            string.
          </li>
          <li>
            If a non-required text field has <code>trim()</code>, its
            whitespace-only value can be returned as an empty string after
            transformation.
          </li>
        </ul>
        <Code>{`const Rule = defineSchema({
  requiredName: Validator.text().required(),
  optionalName: Validator.text().trim().optional(),
})

// requiredName: '   ' -> validation error
// optionalName: '   ' -> transformed to ''`}</Code>

        <H>Nested validation errors</H>
        <P>
          Nested object validation recursively checks its declared properties.
          Each nested error is reported using the complete path from the root
          object.
        </P>
        <Code>{`const UserRule = defineSchema({
  profile: Validator.object({
    firstName: Validator.text().required(),
    lastName: Validator.text().required(),
    address: Validator.object({
      city: Validator.text().required(),
    }).required(),
  }).required(),
})

// Example error key:
'profile.address.city'`}</Code>
        <P>
          This path format is useful when mapping validation errors to nested
          form fields or building a structured API response.
        </P>

        <H>Configure error messages</H>
        <P>
          The Validator exposes <code>Validator.configure()</code> for supplying
          an <code>ErrorMessages</code> instance. This configuration is static
          and shared by the Validator class.
        </P>
        <Code>{`Validator.configure(errorMessages)`}</Code>
        <P>
          The validator uses the configured error-message provider when
          compiling invalid schema definitions, such as a field that combines
          conflicting presence rules. Field validation messages are generated by
          the validation rules themselves. Because a schema is compiled once and
          cached, call <code>Validator.configure()</code> before validating with
          a schema if your application needs custom schema-definition error
          messages.
        </P>

        <H>TypeScript mistakes</H>
        <P>
          The fluent API uses TypeScript state to restrict invalid operations.
          The following examples show common mistakes and their correct
          alternatives.
        </P>

        <H>Missing a presence rule</H>
        <Code>{`// Incorrect: presence is still unset
const Rule = defineSchema({
  name: Validator.text(),
})

// Correct
const Rule = defineSchema({
  name: Validator.text().required(),
})`}</Code>

        <H>Combining presence rules</H>
        <Code>{`// Incorrect: mutually exclusive rules
Validator.text().required().nullable()

// Incorrect: optional and required cannot coexist
Validator.text().optional().required()

// Correct: select one
Validator.text().required()
Validator.text().nullable()
Validator.text().optional()`}</Code>

        <H>Using a rule on the wrong type</H>
        <Code>{`// Incorrect: min() is not available on text
Validator.text().min(5)

// Incorrect: minLength() is not available on numbers
Validator.number().minLength(5)

// Incorrect: trim() is not available on arrays
Validator.array().trim()

// Correct
Validator.text().minLength(5)
Validator.number().min(5)
Validator.text().trim()`}</Code>

        <H>Applying the same rule twice</H>
        <Code>{`// Incorrect
Validator.text().minLength(2).minLength(5)

// Incorrect
Validator.number().min(1).min(2)

// Incorrect: the factory already defines the length range
Validator.string(2, 50).minLength(5)

// Incorrect: the factory already defines the value range
Validator.number(1, 100).min(5)

// Correct
Validator.text().minLength(2).maxLength(50)
Validator.number().min(1).max(100)
Validator.string(2, 50)
Validator.number(1, 100)`}</Code>

        <H>Combining email() and url()</H>
        <Code>{`// Incorrect: these rules conflict
Validator.text().email().url()

// Correct: choose the intended format
Validator.text().email().required()
Validator.text().url().required()`}</Code>

        <H>Using email() with the wrong property name</H>
        <Code>{`// Incorrect: property name does not contain "email"
const Rule = defineSchema({
  contact: Validator.text().email().required(),
})

// Correct
const Rule = defineSchema({
  contactEmail: Validator.text().email().required(),
})`}</Code>

        <H>Using confirmed() on another field</H>
        <Code>{`// Incorrect
const Rule = defineSchema({
  pin: Validator.text().confirmed().required(),
})

// Correct
const Rule = defineSchema({
  password: Validator.text().confirmed().required(),
  passwordConfirmation: Validator.text().required(),
})`}</Code>

        <H>Using incomplete number or array arguments</H>
        <Code>{`// Incorrect: only one argument
Validator.number(1)
Validator.array(1)

// Correct
Validator.number()
Validator.number(1, 100)

Validator.array()
Validator.array(1, 10)`}</Code>
        <P>
          Providing a single argument is rejected by TypeScript and also throws
          at runtime for plain JavaScript callers. Use either no arguments or
          both range arguments.
        </P>

        <H>Invalid limits</H>
        <Code>{`// Incorrect: lower limit exceeds upper limit
Validator.string(50, 10)

// Incorrect: negative length
Validator.text().minLength(-1)

// Incorrect: fractional item count
Validator.array().minItems(1.5)

// Incorrect: non-finite number
Validator.number().min(Infinity)

// Correct
Validator.string(2, 50)
Validator.text().minLength(1)
Validator.array().minItems(1)
Validator.number().min(0)`}</Code>
        <P>
          Length and item-count limits must be non-negative integers. Numeric
          minimum and maximum limits must be finite numbers. A lower limit
          cannot exceed its corresponding upper limit.
        </P>

        <H>Accessing validation data without narrowing</H>
        <Code>{`// Incorrect: data is not available on every result branch
const result = Validator.validate(body, CreateUserRule)
console.log(result.data.name)

// Correct
if (result.valid) {
  console.log(result.data.name)
} else {
  console.log(result.errors)
}`}</Code>

        <H>Using the original body after validation</H>
        <Code>{`// Incorrect: this may contain unnormalized values
const result = Validator.validate(body, CreateUserRule)

if (!result.valid) {
  return reply.UnprocessableContent(result.errors)
}

return reply.OK({ email: body.email })

// Correct: use the validated output
return reply.OK({ email: result.data.email })`}</Code>

        <H>Validation exceptions versus validation failures</H>
        <P>
          A normal field validation failure returns{" "}
          <code>{"{ valid: false, errors }"}</code>. It does not automatically
          throw an exception or produce an HTTP response. Your route handler
          decides how to return those errors.
        </P>
        <P>
          Some invalid inputs are programming or configuration errors and can
          throw instead. Examples include a non-object validation input, an
          invalid schema, a schema property that is not a validator, duplicate
          rules, invalid limits or conflicting builder rules.
        </P>
        <Code>{`const result = Validator.validate(body, CreateUserRule)

if (!result.valid) {
  return reply.UnprocessableContent({ errors: result.errors })
}

return reply.Created(result.data)`}</Code>

        <H>Complete example</H>
        <P>
          The following example combines nested schemas, enum values, dates,
          transformations, optional fields and request validation in a single
          route.
        </P>
        <Code>{`import { defineSchema, InferSchema, Validator } from 'lykosjs'

const CreateCustomerRule = defineSchema({
  name: Validator.string(2, 100).required(),

  email: Validator.text().trim().lowercase().email().required(),

  role: Validator.enum([
    'customer',
    'business',
  ]).required(),

  age: Validator.number(18, 120).optional(),

  registeredAt: Validator.date().required(),

  address: Validator.object({
    city: Validator.text().required(),
    country: Validator.text().required(),
    postalCode: Validator.text().optional(),
  }).required(),

  website: Validator.text().url().nullable(),
})

type CreateCustomerInput = InferSchema<typeof CreateCustomerRule>

app.POST('/customers', async (ctx, reply) => {
  const body = await ctx.json<CreateCustomerInput>()

  const result = Validator.validate({...body},CreateCustomerRule)

  if (!result.valid) {
    return reply.UnprocessableContent({
      success: false,
      message: 'Validation failed',
      errors: result.errors,
    })
  }

  const customer: CreateCustomerInput = result.data

  return reply.Created({
    success: true,
    data: customer,
  })
})`}</Code>

        <H>Best practices</H>
        <ul className="docs-list">
          <li>
            Define schemas outside route handlers and reuse them instead of
            rebuilding them for every request. A schema object is compiled once
            and cached.
          </li>
          <li>
            Use <code>ctx.json&lt;unknown&gt;()</code> for untrusted JSON input
            rather than pretending the request is already validated.
          </li>
          <li>
            Narrow the request body to an object before calling{" "}
            <code>Validator.validate()</code>.
          </li>
          <li>
            Use <code>defineSchema()</code> to catch invalid field names and
            unfinished builder configurations at compile time.
          </li>
          <li>
            Use <code>InferSchema</code> to keep application types synchronized
            with their schemas.
          </li>
          <li>
            Always narrow the result using <code>result.valid</code> before
            accessing <code>result.data</code>.
          </li>
          <li>
            Use <code>result.data</code> after validation so that normalized
            values are preserved.
          </li>
          <li>
            Prefer passing ranges to <code>string()</code>,{" "}
            <code>number()</code> and <code>array()</code> when both limits are
            known.
          </li>
          <li>
            Remember that array validation checks the array and its length, not
            the types of its individual elements.
          </li>
          <li>Use explicit timezone information for date-time strings.</li>
          <li>
            Treat thrown schema and input errors separately from ordinary
            validation failures.
          </li>
        </ul>

        <Note
          title="Validation is not a replacement for authorization"
          type="info"
        >
          Validation ensures that incoming data matches the expected schema. It
          does not determine whether the current user is allowed to perform an
          operation or access a resource. Keep authentication, authorization and
          business-rule checks in their appropriate layers.
        </Note>
      </>
    ),
  },

  errors: {
    title: "Error handling",
    eyebrow: "CORE CONCEPTS",
    description:
      "Handle expected HTTP failures with structured exceptions and keep unexpected application errors inside a consistent error-handling boundary.",
    body: (
      <>
        <H>Introduction</H>
        <P>
          LykosJS provides an error-handling system for representing expected
          HTTP failures and handling unexpected application errors. Instead of
          manually constructing an HTTP error response in every route, you can
          throw an exception and let the framework's error-handling boundary
          process it.
        </P>
        <P>
          The error system includes two exception classes:
          <code>HttpError</code> for simple HTTP errors and
          <code>HttpException</code> for structured exceptions with error codes,
          custom payloads, exposure rules, causes and stack options.
        </P>
        <P>
          The framework also provides predefined exception classes for common
          HTTP statuses, along with <code>isHttpException()</code>
          for identifying structured HTTP exceptions safely.
        </P>

        <H>How error handling works</H>
        <P>
          When an error is thrown while a request is being processed, the HTTP
          server catches it and passes it to the error handler. The error
          handler decides which response to produce based on the error type.
        </P>
        <Code>{`async findOne(userId: string) {
 const user = await this.db.findById(userId)

if(!user) {
 throw new NotFoundException('User not found')
}

return { user }
}`}</Code>
        <P>
          In this example, the route throws a <code>NotFoundException</code>
          when the requested user does not exist. The exception is not handled
          inside the route. It propagates to the HTTP server's error-handling
          boundary.
        </P>
        <P>
          The server passes the thrown error to{" "}
          <code>ErrorHandler.handle()</code>, which converts recognized errors
          into an HTTP response.
        </P>

        <H>ErrorHandler</H>
        <P>
          <code>ErrorHandler.handle(error)</code> is the central error
          processing method. It accepts <code>unknown</code> because JavaScript
          allows throwing values that are not necessarily instances of{" "}
          <code>Error</code>.
        </P>
        <Code>{`ErrorHandler.handle(error: unknown): Response`}</Code>
        <P>The current implementation handles errors using two branches:</P>
        <ul className="docs-list">
          <li>
            If the error is an instance of <code>HttpError</code>, the handler
            returns a JSON response containing its message and uses its{" "}
            <code>status</code> as the HTTP status.
          </li>
          <li>
            For every other value, the handler logs the unexpected error on the
            server and returns a generic
            <code>500 Internal Server Error</code> response.
          </li>
        </ul>
        <Code>{`// HttpError
{
  "error": "User not found"
}

// Unexpected error
{
  "error": "Internal Server Error"
}`}</Code>
        <Note title="Unexpected errors are not exposed" type="warning">
          Unexpected errors are logged on the server, but their original
          messages and stack traces are not returned to the client. The client
          receives only the generic
          <code>Internal Server Error</code> message.
        </Note>

        <H>HttpError</H>
        <P>
          <code>HttpError</code> is the basic HTTP error class. Use it when you
          need to associate an error message with an HTTP status without
          requiring a structured error code or additional payload.
        </P>
        <Code>{`import { HttpError } from 'lykosjs'

throw new HttpError(404, 'User not found')`}</Code>
        <P>Its constructor accepts two arguments:</P>
        <ul className="docs-list">
          <li>
            <code>status: number</code> — the HTTP status code.
          </li>
          <li>
            <code>message: string</code> — the error message.
          </li>
        </ul>
        <Code>{`class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  )
}`}</Code>
        <P>
          The class extends the native JavaScript <code>Error</code>. Its{" "}
          <code>name</code> is set to <code>HttpError</code>, and its status is
          exposed through the readonly
          <code>status</code> property.
        </P>
        <P>
          When <code>ErrorHandler.handle()</code> receives an
          <code>HttpError</code>, it returns the following JSON structure:
        </P>
        <Code>{`{
  "error": "User not found"
}`}</Code>
        <P>
          The HTTP response status is taken from
          <code>error.status</code>. The current
          <code>ErrorHandler</code> does not add a<code>statusCode</code> or{" "}
          <code>code</code> property to this response body.
        </P>

        <H>HttpException</H>
        <P>
          <code>HttpException</code> is the structured HTTP exception class. It
          provides more control than <code>HttpError</code>
          by supporting a status code, machine-readable error code, custom
          response payload, exposure rules and optional error metadata.
        </P>
        <Code>{`import { HttpException } from 'lykosjs'

throw new HttpException(
  409,
  'ACCOUNT_CONFLICT',
  {
    message: 'An account with this email already exists',
    field: 'email',
  },
)`}</Code>
        <P>Its constructor accepts four arguments:</P>
        <ul className="docs-list">
          <li>
            <code>statusCode: number</code> — the HTTP status code.
          </li>
          <li>
            <code>code: string</code> — a machine-readable error identifier.
          </li>
          <li>
            <code>input: ErrorInput</code> — a string or custom error payload.
          </li>
          <li>
            <code>options?: ExceptionOptions</code> — optional cause and stack
            configuration.
          </li>
        </ul>
        <P>
          The exception extends the native <code>Error</code> class. Its{" "}
          <code>name</code> is set to the actual subclass name, or{" "}
          <code>HttpException</code> when instantiated directly.
        </P>

        <H>ErrorInput</H>
        <P>
          The <code>ErrorInput</code> type defines the supported input formats
          for structured exceptions.
        </P>
        <Code>{`type ErrorResponse = Record<string, unknown>

type ErrorInput =
  | string
  | ErrorResponse`}</Code>
        <P>
          You can provide a simple message string or an object containing a
          message and additional properties.
        </P>
        <Code>{`// String input
throw new NotFoundException('User not found')

// Object input
throw new NotFoundException({
  message: 'User not found',
  resource: 'user',
  resourceId: 'user_123',
})`}</Code>
        <P>
          When an object is supplied, its additional properties are preserved in
          the exception's internal response payload. The <code>message</code>{" "}
          property is normalized so that it always contains a usable, non-blank
          string.
        </P>

        <H>Message normalization</H>
        <P>
          Structured exceptions normalize their input before creating the
          exception. This ensures that the resulting exception always has a
          usable message.
        </P>
        <ul className="docs-list">
          <li>A non-empty string is used as the message.</li>
          <li>
            An empty or whitespace-only string falls back to the exception's
            default message.
          </li>
          <li>
            When an object is provided, its valid <code>message</code>
            is used and its other properties are preserved.
          </li>
          <li>
            If the object does not contain a usable message, the exception's
            default message is used.
          </li>
          <li>
            If the input is <code>null</code> or
            <code>undefined</code>, the default message is used.
          </li>
        </ul>
        <Code>{`// Uses the supplied message
new NotFoundException('User does not exist')

// Uses the default message
new NotFoundException('   ')

// Uses the default message
new NotFoundException({
  message: '',
  resource: 'user',
})

// Preserves additional properties
new NotFoundException({
  message: 'User not found',
  resource: 'user',
})`}</Code>
        <P>
          For predefined exceptions, the fallback message is supplied by that
          exception class. For a directly constructed
          <code>HttpException</code>, the fallback is its error
          <code>code</code>.
        </P>

        <H>Structured exception properties</H>
        <P>
          Every <code>HttpException</code> exposes the following readonly
          properties:
        </P>
        <ul className="docs-list">
          <li>
            <code>statusCode: number</code> — the HTTP status associated with
            the exception.
          </li>
          <li>
            <code>code: string</code> — the machine-readable error code.
          </li>
          <li>
            <code>
              response: ErrorResponse & {"{"} message: string {"}"}
            </code>{" "}
            — the complete normalized payload supplied by the developer.
          </li>
          <li>
            <code>expose: boolean</code> — indicates whether the exception is
            considered safe to expose to the client.
          </li>
          <li>
            <code>cause</code> — inherited from the native Error class when a
            cause is provided.
          </li>
          <li>
            <code>stack</code> — the exception's stack trace, subject to its
            stack configuration.
          </li>
        </ul>
        <Code>{`const error = new ConflictException({
  message: 'Email already exists',
  field: 'email',
})

error.statusCode
// 409

error.code
// 'CONFLICT'

error.message
// 'Email already exists'

error.expose
// true

error.response
// {
//   message: 'Email already exists',
//   field: 'email',
// }`}</Code>

        <H>Predefined HTTP exceptions</H>
        <P>
          LykosJS provides convenience exception classes for common HTTP error
          statuses. These classes extend
          <code>HttpException</code> and supply a fixed status code,
          machine-readable code and default message.
        </P>
        <ul className="docs-list">
          <li>
            <code>BadRequestException</code> — 400,
            <code>BAD_REQUEST</code>.
          </li>
          <li>
            <code>UnauthorizedException</code> — 401,
            <code>UNAUTHORIZED</code>.
          </li>
          <li>
            <code>ForbiddenException</code> — 403,
            <code>FORBIDDEN</code>.
          </li>
          <li>
            <code>NotFoundException</code> — 404,
            <code>NOT_FOUND</code>.
          </li>
          <li>
            <code>MethodNotAllowedException</code> — 405,
            <code>METHOD_NOT_ALLOWED</code>.
          </li>
          <li>
            <code>ConflictException</code> — 409,
            <code>CONFLICT</code>.
          </li>
          <li>
            <code>UnprocessableEntityException</code> — 422,
            <code>UNPROCESSABLE_ENTITY</code>.
          </li>
          <li>
            <code>TooManyRequestsException</code> — 429,
            <code>TOO_MANY_REQUESTS</code>.
          </li>
          <li>
            <code>InternalServerErrorException</code> — 500,
            <code>INTERNAL_SERVER_ERROR</code>.
          </li>
          <li>
            <code>ServiceUnavailableException</code> — 503,
            <code>SERVICE_UNAVAILABLE</code>.
          </li>
        </ul>
        <P>
          These classes accept the same <code>ErrorInput</code> and optional{" "}
          <code>ExceptionOptions</code> arguments. If no input is provided, the
          predefined default message is used.
        </P>
        <Code>{`import {
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  NotFoundException,
  MethodNotAllowedException,
  ConflictException,
  UnprocessableEntityException,
  TooManyRequestsException,
  InternalServerErrorException,
  ServiceUnavailableException,
} from 'lykosjs'

throw new BadRequestException('Invalid request')
throw new UnauthorizedException('Authentication required')
throw new ForbiddenException('Access denied')
throw new NotFoundException('User not found')
throw new ConflictException('Email already exists')`}</Code>

        <H>Custom exception payloads</H>
        <P>
          You can attach additional properties to an exception by passing an
          object as its input. These properties can provide useful structured
          information to API clients.
        </P>
        <Code>{`throw new UnprocessableEntityException({
  message: 'Validation failed',
  errors: {
    email: ['Email is already in use'],
    username: ['Username is unavailable'],
  },
})`}</Code>
        <P>
          For client errors, the structured payload is available through{" "}
          <code>toJSON()</code>, together with the
          <code>statusCode</code> and <code>code</code> properties.
        </P>
        <Code>{`{
  "message": "Validation failed",
  "errors": {
    "email": ["Email is already in use"],
    "username": ["Username is unavailable"]
  },
  "statusCode": 422,
  "code": "UNPROCESSABLE_ENTITY"
}`}</Code>

        <H>Exception exposure</H>
        <P>
          The <code>expose</code> property controls which exception information
          is included in the result of
          <code>toJSON()</code>.
        </P>
        <P>Its value is determined automatically from the status code:</P>
        <ul className="docs-list">
          <li>
            Status codes from 400 through 499 set
            <code>expose</code> to <code>true</code>.
          </li>
          <li>
            Other status codes set <code>expose</code> to
            <code>false</code>.
          </li>
        </ul>
        <P>
          When an exception is exposed, <code>toJSON()</code> returns the
          normalized custom payload, along with
          <code>statusCode</code> and <code>code</code>. The <code>cause</code>{" "}
          property is removed from that output.
        </P>
        <P>
          When an exception is not exposed, <code>toJSON()</code>
          returns a safe generic message instead of the original custom payload.
        </P>
        <Code>{`// A 4xx exception
const clientError = new ConflictException({
  message: 'Email already exists',
  field: 'email',
})

clientError.toJSON()

// {
//   message: 'Email already exists',
//   field: 'email',
//   statusCode: 409,
//   code: 'CONFLICT',
// }`}</Code>
        <Code>{`// A 5xx exception
const serverError = new InternalServerErrorException({
  message: 'Database connection failed',
  database: 'primary',
})

serverError.toJSON()

// {
//   message: 'Internal Server Error',
//   statusCode: 500,
//   code: 'INTERNAL_SERVER_ERROR',
// }`}</Code>
        <Note title="Never send error.response directly" type="warning">
          <code>response</code> contains the full developer-supplied payload,
          which may include internal information. For structured exceptions, use{" "}
          <code>toJSON()</code> when you need the safe serialized
          representation. Do not expose
          <code>error.response</code> directly to clients.
        </Note>

        <H>toJSON()</H>
        <P>
          <code>HttpException.toJSON()</code> produces a safe, serializable
          error object. It is useful when you need to serialize an exception
          without exposing its internal response payload for server errors.
        </P>
        <Code>{`const error = new NotFoundException({
  message: 'User not found',
  resource: 'user',
})

const body = error.toJSON()`}</Code>
        <P>
          The method returns an <code>ErrorResponse</code> object. Its output
          depends on the exception's
          <code>expose</code> property.
        </P>
        <ul className="docs-list">
          <li>
            Exposed exceptions preserve their normalized message and additional
            custom properties, then add
            <code>statusCode</code> and <code>code</code>.
          </li>
          <li>
            Non-exposed exceptions return the generic
            <code>Internal Server Error</code> message with their status code
            and machine-readable code.
          </li>
          <li>
            The <code>cause</code> property is removed from exposed payloads.
          </li>
        </ul>

        <H>ExceptionOptions</H>
        <P>
          The optional <code>ExceptionOptions</code> object configures the
          original error cause and stack behavior.
        </P>
        <Code>{`interface ExceptionOptions {
  cause?: unknown
  stack?: boolean
}`}</Code>

        <H>cause</H>
        <P>
          Use <code>cause</code> to preserve the original error that led to the
          HTTP exception. It is useful when converting a low-level error into an
          application-level HTTP exception without losing the underlying
          diagnostic information.
        </P>
        <Code>{`try {
  await database.users.findById(userId)
} catch (cause) {
  throw new InternalServerErrorException(
    'Unable to retrieve user',
    { cause },
  )
}`}</Code>
        <P>
          The original value is available through the native
          <code>error.cause</code> property. It is intended for server-side
          diagnostics and is never included in the structured exception's
          client-facing
          <code>toJSON()</code> output.
        </P>
        <P>
          The cause can be any value because its TypeScript type is
          <code>unknown</code>. Do not assume that it is always an{" "}
          <code>Error</code> instance.
        </P>

        <H>stack</H>
        <P>
          Use the <code>stack</code> option to control whether the exception
          keeps its captured stack trace.
        </P>
        <ul className="docs-list">
          <li>
            If <code>stack</code> is <code>true</code>, the captured stack trace
            is retained.
          </li>
          <li>
            If <code>stack</code> is <code>false</code>, the stack is replaced
            with the exception's
            <code>Name: message</code> header.
          </li>
          <li>
            If the option is omitted, 5xx exceptions retain their stack trace by
            default, while other statuses use the shortened stack.
          </li>
        </ul>
        <Code>{`// Explicitly retain the stack
throw new ConflictException(
  'Operation failed',
  { stack: true },
)

// Explicitly shorten the stack
throw new InternalServerErrorException(
  'Internal operation failed',
  { stack: false },
)

// Default behavior:
// 5xx -> stack retained
// Other statuses -> shortened stack`}</Code>
        <P>
          Disabling the stack avoids the lazy formatting of captured stack
          frames. It does not remove the exception's message, status code or
          other structured properties.
        </P>

        <H>isHttpException()</H>
        <P>
          Use <code>isHttpException()</code> to identify structured HTTP
          exceptions when the error value is typed as
          <code>unknown</code>.
        </P>
        <Code>{`import { isHttpException } from 'lykosjs'

function inspectError(error: unknown) {
  if (isHttpException(error)) {
    console.log(error.statusCode)
    console.log(error.code)
    console.log(error.toJSON())
    return
  }

  console.error('Unexpected error', error)
}`}</Code>
        <P>
          This function is a TypeScript type guard. When it returns
          <code>true</code>, TypeScript narrows the value to
          <code>HttpException</code>.
        </P>
        <P>
          Internally, structured exceptions carry a private symbol brand created
          with <code>Symbol.for()</code>. The guard checks that brand instead of
          relying only on
          <code>instanceof</code>. This allows the check to recognize branded
          exceptions across duplicated copies of the package.
        </P>
        <Note title="HttpError and HttpException are different" type="warning">
          <code>isHttpException()</code> identifies the structured
          <code>HttpException</code> family. It does not identify the separate
          basic <code>HttpError</code> class.
        </Note>

        <H>HttpError versus HttpException</H>
        <P>
          Both classes represent HTTP failures, but they expose different APIs
          and are handled differently by the current error handler.
        </P>
        <ul className="docs-list">
          <li>
            <code>HttpError</code> uses <code>status</code> and
            <code>message</code>. The current
            <code>ErrorHandler</code> recognizes it using
            <code>instanceof</code>.
          </li>
          <li>
            <code>HttpException</code> uses <code>statusCode</code>,
            <code>code</code>, a structured response payload and
            <code>toJSON()</code>.
          </li>
          <li>
            Predefined exceptions such as
            <code>NotFoundException</code> extend
            <code>HttpException</code>, not <code>HttpError</code>.
          </li>
        </ul>
        <Code>{`// Basic HTTP error
throw new HttpError(404, 'User not found')

// Structured HTTP exception
throw new NotFoundException('User not found')`}</Code>
        <P>
          Do not assume that the current
          <code>ErrorHandler.handle()</code> processes both classes identically.
          Its implementation explicitly checks only
          <code>error instanceof HttpError</code>. Every other error, including
          a structured <code>HttpException</code>, follows its unexpected-error
          branch unless the error handler is extended to recognize it.
        </P>

        <H>Unexpected errors</H>
        <P>
          Unexpected errors include database failures, programming errors,
          failed external service calls and other exceptions that are not
          deliberately represented as HTTP errors.
        </P>
        <Code>{`app.GET('/users', async () => {
  const users = await database.users.findMany()

  return Response.json(users)
})`}</Code>
        <P>
          If the database operation throws, the error propagates to the HTTP
          server's error boundary. The current
          <code>ErrorHandler</code> logs the error and returns a generic 500
          response.
        </P>
        <P>
          Avoid returning internal exception messages, SQL queries, database
          connection strings, credentials or stack traces to API clients. Keep
          diagnostic details in server-side logs.
        </P>

        <H>Throwing errors from asynchronous handlers</H>
        <P>
          Errors thrown inside an asynchronous route handler reject its returned
          promise. The HTTP server awaits the handler and catches the resulting
          error.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx) => {
  const user = await users.find(ctx.params.id)

  if (!user) {
    throw new NotFoundException('User not found')
  }

  return Response.json(user)
})`}</Code>
        <P>
          You do not need to wrap every expected exception in a local{" "}
          <code>try/catch</code> if you want it to reach the framework's error
          boundary.
        </P>
        <P>
          Use a local <code>try/catch</code> when you need to recover from an
          error, translate it into another exception, or perform additional
          cleanup.
        </P>

        <H>Preserving the original cause</H>
        <P>
          When translating an error, pass the original error through the{" "}
          <code>cause</code> option. This keeps the relationship between the
          high-level HTTP exception and the low-level failure.
        </P>
        <Code>{`try {
  await paymentProvider.charge(order)
} catch (cause) {
  throw new ServiceUnavailableException(
    'Payment provider is unavailable',
    { cause },
  )
}`}</Code>
        <P>
          This example uses the original failure as diagnostic information while
          presenting a controlled exception message. The cause is not included
          in the structured exception's <code>toJSON()</code> output.
        </P>

        <H>TypeScript mistakes</H>
        <P>
          The error API uses distinct classes and property names. Understanding
          their types prevents common TypeScript mistakes.
        </P>

        <H>Using the wrong status property</H>
        <Code>{`const error = new HttpError(404, 'Not found')

// Correct
error.status

// Incorrect: HttpError does not define statusCode
error.statusCode`}</Code>
        <Code>{`const error = new NotFoundException('Not found')

// Correct
error.statusCode

// Incorrect: HttpException does not define status
error.status`}</Code>

        <H>Using isHttpException() for HttpError</H>
        <Code>{`function handle(error: unknown) {
  if (isHttpException(error)) {
    // This branch only identifies HttpException.
  }
}

// Incorrect assumption:
// isHttpException(new HttpError(404, 'Not found'))
// is false.`}</Code>
        <P>
          If you need to recognize both classes, check each type explicitly.
        </P>
        <Code>{`function handle(error: unknown) {
  if (error instanceof HttpError) {
    console.log(error.status)
    return
  }

  if (isHttpException(error)) {
    console.log(error.statusCode)
    console.log(error.code)
    return
  }

  console.error(error)
}`}</Code>

        <H>Passing an invalid exception payload</H>
        <Code>{`// Incorrect: input must be a string or error object
new NotFoundException(404)

// Correct
new NotFoundException('User not found')

new NotFoundException({
  message: 'User not found',
  resource: 'user',
})`}</Code>

        <H>Passing the wrong options position</H>
        <Code>{`// Incorrect: the second argument is not the options object
new NotFoundException({
  cause: originalError,
})

// Correct: pass options as the second argument
new NotFoundException(
  'Unable to find user',
  { cause: originalError },
)`}</Code>

        <H>Assuming cause is always an Error</H>
        <Code>{`function inspectCause(error: HttpException) {
  const cause = error.cause

  // Incorrect: cause is unknown
  // console.log(cause.message)

  // Correct: narrow the value first
  if (cause instanceof Error) {
    console.log(cause.message)
  }
}`}</Code>

        <H>Using response instead of toJSON()</H>
        <Code>{`const error = new InternalServerErrorException({
  message: 'Database connection failed',
  connection: 'primary',
})

// Incorrect: may expose internal details
const body = error.response

// Correct: safe serialized representation
const body = error.toJSON()`}</Code>

        <H>Assuming a thrown value is an Error</H>
        <Code>{`try {
  throw 'Something failed'
} catch (error) {
  // error is unknown in strict TypeScript

  if (error instanceof Error) {
    console.error(error.message)
  } else {
    console.error('Non-Error value:', error)
  }
}`}</Code>

        <H>Complete example</H>
        <P>
          The following example shows a route throwing a structured exception,
          preserving a database error as its cause and allowing the HTTP
          server's error boundary to process it.
        </P>
        <Code>{`import {
  NotFoundException,
  ServiceUnavailableException,
} from 'lykosjs'

app.GET('/users/:id', async (ctx) => {
  let user

  try {
    user = await users.find(ctx.params.id)
  } catch (cause) {
    throw new ServiceUnavailableException(
      'Unable to retrieve users',
      { cause },
    )
  }

  if (!user) {
    throw new NotFoundException({
      message: 'User not found',
      resource: 'user',
      resourceId: ctx.params.id,
    })
  }

  return Response.json(user)
})`}</Code>

        <H>Best practices</H>
        <ul className="docs-list">
          <li>
            Use predefined exceptions when their status and meaning match the
            failure.
          </li>
          <li>
            Use <code>HttpError</code> for simple status-and-message errors when
            its handling behavior is sufficient.
          </li>
          <li>
            Use structured <code>HttpException</code> subclasses when you need
            error codes, custom payloads, exposure control or a preserved cause.
          </li>
          <li>
            Keep error messages safe and meaningful for their intended audience.
          </li>
          <li>
            Preserve the original error through <code>cause</code>
            when translating lower-level failures.
          </li>
          <li>
            Use <code>isHttpException()</code> to narrow unknown structured
            exception values.
          </li>
          <li>
            Use <code>toJSON()</code> instead of exposing the internal
            <code>response</code> payload.
          </li>
          <li>
            Do not assume that <code>HttpError</code> and
            <code>HttpException</code> are interchangeable.
          </li>
          <li>
            Let unexpected errors reach the framework's error boundary when no
            local recovery is required.
          </li>
        </ul>

        <Note title="Important implementation detail" type="warning">
          The supplied <code>ErrorHandler.handle()</code> currently recognizes{" "}
          <code>HttpError</code> only. Although the structured exception classes
          provide <code>toJSON()</code>
          and <code>isHttpException()</code>, they are not yet integrated into
          this handler. A thrown
          <code>NotFoundException</code> therefore reaches the unexpected-error
          branch and produces a generic 500 response with the current
          implementation.
        </Note>
      </>
    ),
  },

  middleware: {
    title: "Middleware",
    eyebrow: "MIDDLEWARES",
    description:
      "Extend request processing with reusable middleware, registered globally or on individual routes and route groups.",
    body: (
      <>
        <H>Middleware overview</H>
        <P>
          Middleware functions run during request processing and can inspect the
          request context, perform operations, modify the response flow, or stop
          execution before reaching the route handler.
        </P>
        <H>Middleware signature</H>
        <Code>{`import type { ContextMiddleware } from 'lykosjs'

const timingMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const started = performance.now()
  const response = await next()

  console.log(
    ctx.method,
    ctx.path,
    performance.now() - started,
  )

  return response
}`}</Code>
        <H>Register middleware</H>
        <Code>{`// Global middleware
app.use(loggerMiddleware)

// Route-level middleware
app.GET('/private', handler, auth.middleware)

// Group-level middleware
app.group('/api/admin', configureAdminRoutes, auth.middleware)`}</Code>
        <P>
          Global middleware is registered before route-specific middleware.
          Middleware executes in registration order, and calling
          <code>next()</code> continues the pipeline.
        </P>
        <H>Middleware pipeline</H>
        <P>
          LykosJS uses a middleware pipeline to execute middleware functions
          sequentially. Each middleware can pass execution to the next one,
          perform operations after it completes, or return a response early to
          stop further execution.
        </P>
        <P>
          Learn more about execution order and request flow in the{" "}
          <a href="/docs/v1.0.0/middleware-pipeline">Middleware Pipeline</a>{" "}
          documentation.
        </P>
        <H>Built-in middleware</H>
        <div className="docs-feature-grid">
          <article>
            <b>
              <a href="/docs/v1.0.0/cors">CORS</a>
            </b>
            <p>
              <code>corsMiddleware(options)</code> — Configure cross-origin
              access and preflight handling.
            </p>
          </article>
          <article>
            <b>
              <a href="/docs/v1.0.0/logger">Logger</a>
            </b>
            <p>
              <code>loggerMiddleware</code> — Log incoming requests and
              execution details.
            </p>
          </article>
          <article>
            <b>
              <a href="/docs/v1.0.0/auth-middleware">Authentication</a>
            </b>
            <p>
              <code>AuthMiddleware</code> — Authenticate requests using cookies
              or Bearer tokens.
            </p>
          </article>
        </div>
        <Note title="Register global middleware first" type="warning">
          LykosJS captures the current global middleware list when each route is
          registered. Call <code>app.use()</code> before registering routes that
          should use that middleware.
        </Note>
      </>
    ),
  },

  cors: {
    title: "CORS configuration",
    eyebrow: "SECURITY",
    description:
      "Control cross-origin requests with configurable origins, credentials, HTTP methods, headers and preflight caching.",
    body: (
      <>
        <H>Configure CORS</H>
        <P>
          CORS (Cross-Origin Resource Sharing) controls which browser origins
          are allowed to access your API. LykosJS provides
          <code>corsMiddleware</code> to configure CORS policies globally
          through the middleware system.
        </P>
        <Code>{`import { corsMiddleware } from 'lykosjs'

app.use(
  corsMiddleware({
    origin: ['https://app.example.com'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['X-Request-Id'],
    maxAge: 86400,
  }),
)`}</Code>

        <H>Configuration options</H>
        <P>
          The <code>corsMiddleware</code> function accepts a
          <code>CorsOptions</code> object. The <code>origin</code> property is
          required, while the remaining properties are optional.
        </P>
        <ul className="docs-list">
          <li>
            <strong>origin</strong> — Required. Accepts a single origin, an
            array of allowed origins, or <code>'*'</code> to allow any origin.
          </li>
          <li>
            <strong>credentials</strong> — Allows credentialed browser requests
            by setting <code>Access-Control-Allow-Credentials</code>. Defaults
            to <code>false</code>.
          </li>
          <li>
            <strong>methods</strong> — Specifies the HTTP methods allowed for
            cross-origin requests. Defaults to GET, HEAD, POST, PUT, PATCH,
            DELETE and OPTIONS.
          </li>
          <li>
            <strong>allowedHeaders</strong> — Specifies the request headers
            browsers may use. Defaults to <code>Content-Type</code> and
            <code>Authorization</code>.
          </li>
          <li>
            <strong>exposedHeaders</strong> — Specifies response headers that
            browser JavaScript is allowed to access. Defaults to an empty array.
          </li>
          <li>
            <strong>maxAge</strong> — Sets the preflight cache duration in
            seconds through <code>Access-Control-Max-Age</code>. Defaults to{" "}
            <code>86400</code> seconds.
          </li>
        </ul>

        <H>Allow a single origin</H>
        <P>
          Use a string when your API should accept requests from one specific
          frontend origin.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
  }),
)`}</Code>

        <H>Allow multiple origins</H>
        <P>
          Provide an array when multiple frontend applications need access. The
          middleware checks the incoming <code>Origin</code> header against the
          configured values.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: [
      'https://app.example.com',
      'https://admin.example.com',
    ],
  }),
)`}</Code>
        <Note title="Exact origin matching" type="info">
          The incoming origin must exactly match a configured origin. An origin
          includes its scheme, hostname and, when present, port. For example,{" "}
          <code>http://localhost:3000</code> and
          <code>https://localhost:3000</code> are different origins.
        </Note>

        <H>Allow all origins</H>
        <P>
          Use <code>'*'</code> when the API is intended to accept cross-origin
          requests from any origin and does not require credentialed browser
          requests.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: '*',
  }),
)`}</Code>
        <Note
          title="Wildcard and credentials cannot be combined"
          type="warning"
        >
          LykosJS throws a <code>TypeError</code> if
          <code>origin: '*'</code> is combined with
          <code>credentials: true</code>. Use an explicit origin or an allowlist
          when credentialed browser requests are required.
        </Note>

        <H>Enable credentials</H>
        <P>
          Set <code>credentials: true</code> to include
          <code>Access-Control-Allow-Credentials: true</code> in responses for
          allowed origins. This is commonly needed when browser requests use
          cookies or other credentials.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    credentials: true,
  }),
)`}</Code>
        <Note title="Use trusted origins" type="warning">
          Avoid broad origin access when credentials are enabled. Configure only
          the frontend origins you trust.
        </Note>

        <H>Configure methods and headers</H>
        <P>
          Use <code>methods</code> to define the methods advertised by
          <code>Access-Control-Allow-Methods</code>, and
          <code>allowedHeaders</code> to define the request headers advertised
          by <code>Access-Control-Allow-Headers</code>.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Request-Id',
    ],
  }),
)`}</Code>
        <P>
          These options configure the CORS response headers. The middleware does
          not independently validate each incoming method or request header
          against these lists.
        </P>

        <H>Expose response headers</H>
        <P>
          Browsers restrict which response headers frontend JavaScript can read.
          Use <code>exposedHeaders</code> to make additional response headers
          accessible to browser code.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    exposedHeaders: [
      'X-Request-Id',
      'X-RateLimit-Remaining',
    ],
  }),
)`}</Code>

        <H>Preflight requests</H>
        <P>
          Browsers may send an <code>OPTIONS</code> request before the actual
          cross-origin request. This is known as a CORS preflight request.
          LykosJS handles requests with the
          <code>OPTIONS</code> method directly in the middleware.
        </P>
        <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 3600,
  }),
)`}</Code>
        <P>
          The middleware returns a <code>204 No Content</code> response for
          every <code>OPTIONS</code> request it receives, without calling the
          next middleware or continuing to route handling. For allowed origins,
          it includes the configured CORS headers.
        </P>
        <P>
          The <code>maxAge</code> option controls how long browsers may cache
          the preflight result, in seconds. For example,
          <code>3600</code> represents one hour.
        </P>

        <H>Default configuration</H>
        <P>
          When optional properties are omitted, LykosJS uses the following
          defaults:
        </P>
        <Code>{`{
  credentials: false,
  methods: [
    'GET',
    'HEAD',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS',
  ],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: [],
  maxAge: 86400,
}`}</Code>
        <P>
          The <code>origin</code> option has no default and must always be
          provided.
        </P>

        <H>Option validation</H>
        <P>
          LykosJS validates several configuration constraints when
          <code>corsMiddleware</code> is created:
        </P>
        <ul className="docs-list">
          <li>
            <code>origin: '*'</code> cannot be combined with
            <code>credentials: true</code>.
          </li>
          <li>
            <code>methods</code> must be a non-empty array.
          </li>
          <li>
            <code>allowedHeaders</code> and <code>exposedHeaders</code>
            must be arrays.
          </li>
          <li>
            <code>maxAge</code> must be a non-negative integer.
          </li>
        </ul>

        <H>Common mistakes</H>
        <P>
          Avoid these configurations because they violate the middleware's
          supported options or may not produce the intended CORS policy.
        </P>
        <Code>{`// Incorrect: wildcard origin with credentials
corsMiddleware({
  origin: '*',
  credentials: true,
})

// Incorrect: empty methods array
corsMiddleware({
  origin: 'https://app.example.com',
  methods: [],
})

// Incorrect: maxAge must be a non-negative integer
corsMiddleware({
  origin: 'https://app.example.com',
  maxAge: -1,
})

// Correct: explicit trusted origin with credentials
corsMiddleware({
  origin: 'https://app.example.com',
  credentials: true,
})`}</Code>

        <Note title="CORS is not authentication" type="warning">
          CORS is a browser security mechanism, not an authentication or
          authorization system. It does not prevent direct HTTP clients, scripts
          or servers from sending requests to your API. Always implement proper
          authentication and authorization independently.
        </Note>
      </>
    ),
  },

  logger: {
    title: "Logger",
    eyebrow: "MIDDLEWARES",
    description:
      "Monitor incoming requests with LykosJS built-in logger middleware, or implement custom request logging for your application.",
    body: (
      <>
        <H>Use the built-in logger</H>
        <P>
          LykosJS provides <code>loggerMiddleware</code>, a ready-to-use
          middleware that logs HTTP request information to the console. It
          records the request method, path, response status, timestamp and
          execution duration.
        </P>
        <Code>{`import { Lykos, loggerMiddleware } from 'lykosjs'

const app = new Lykos()

app.use(loggerMiddleware)

app.GET('/', async (ctx, reply) => {
  return reply.json({ message: 'Welcome to LykosJS 🐺' }, 200)
})`}</Code>
        <P>
          Register <code>loggerMiddleware</code> using
          <code>app.use()</code> to apply it globally to routes registered
          afterward.
        </P>

        <H>Understand the log output</H>
        <P>
          Each completed request produces a log entry containing the timestamp,
          HTTP method, request path, response status and execution duration.
        </P>
        <Code>{`[LykosJS] 2026-11-26T10:30:00.000Z | GET /users | 200 | 2.45ms
[LykosJS] 2026-11-26T10:30:01.000Z | POST /users | 201 | 5.18ms`}</Code>
        <P>
          The logger uses ANSI terminal colors to distinguish the log prefix,
          request information and timing details.
        </P>
        <ul className="docs-list">
          <li>
            <strong>Timestamp</strong> — The request completion timestamp in ISO
            8601 format.
          </li>
          <li>
            <strong>Method</strong> — The HTTP method from
            <code>ctx.method</code>.
          </li>
          <li>
            <strong>Path</strong> — The request path from
            <code>ctx.path</code>.
          </li>
          <li>
            <strong>Status</strong> — The HTTP response status code.
          </li>
          <li>
            <strong>Duration</strong> — The elapsed time in milliseconds,
            formatted to two decimal places.
          </li>
        </ul>

        <H>Register the logger first</H>
        <P>
          Global middleware is captured when a route is registered. Therefore,
          register the logger before defining routes to ensure that those routes
          include it in their middleware pipeline.
        </P>
        <Code>{`// 1. Register global middleware
app.use(loggerMiddleware)

// 2. Register routes afterward
app.GET('/users', listUsers)
app.GET('/products', listProducts)
app.POST('/users', createUser)`}</Code>
        <Note title="Middleware registration order matters" type="warning">
          Routes registered before <code>app.use(loggerMiddleware)</code>
          do not automatically receive the logger. Register global middleware
          before registering the routes that should use it.
        </Note>

        <H>Log failed requests</H>
        <P>
          The built-in logger handles both successful and failed request
          execution. If <code>next()</code> throws an error, the logger prints a
          failure message and rethrows the original error. Its{" "}
          <code>finally</code> block still records the request information.
        </P>
        <Code>{`[LykosJS] Request failed. Error: User not found
[LykosJS] 2026-11-26T10:30:02.000Z | GET /users/123 | 500 | 1.82ms`}</Code>
        <Note title="Failed request status" type="info">
          The logger initializes the status code to <code>500</code>
          and updates it only when <code>next()</code> resolves with a response.
          If the middleware pipeline throws an error, the logged status remains{" "}
          <code>500</code>, even if another error handler later produces a
          different HTTP status.
        </Note>

        <H>Write a custom logger</H>
        <P>
          If you need a different log format, additional metadata or another
          logging destination, you can implement your own middleware using the{" "}
          <code>ContextMiddleware</code> type.
        </P>
        <Code>{`import type { ContextMiddleware } from 'lykosjs'

export const requestLogger: ContextMiddleware = async (
  ctx,
  reply,
  next,
) => {
  const started = performance.now()

  const response = await next()

  const duration = (performance.now() - started).toFixed(2)

  console.log(
    \`[Request] \${ctx.method} \${ctx.path} | \${response.status} | \${duration}ms\`,
  )

  return response
}`}</Code>
        <P>
          Awaiting <code>next()</code> allows the middleware to measure the
          execution time of the downstream middleware pipeline and access the
          resulting response status.
        </P>
        <Note title="Return the response" type="warning">
          A custom middleware should return the response produced by
          <code>next()</code> so the downstream response continues through the
          middleware pipeline.
        </Note>

        <H>Attach middleware to a group or route</H>
        <P>
          You can also apply custom middleware to a specific route or a group of
          routes instead of registering it globally.
        </P>
        <Code>{`// Apply to every route inside the group
app.group(
  '/api/admin',
  (admin) => {
    admin.GET('/reports', getReports)
    admin.GET('/users', getUsers)
  },
  requestLogger,
)

// Apply to one specific route
app.GET('/health', healthHandler, requestLogger)`}</Code>
        <P>
          Group middleware is applied to the routes registered inside that
          group. Route-level middleware applies only to the corresponding route.
        </P>

        <H>Common mistakes</H>
        <Code>{`// Incorrect: registering the logger after the route
app.GET('/users', listUsers)
app.use(loggerMiddleware)

// Correct: registering the logger before the route
app.use(loggerMiddleware)
app.GET('/users', listUsers)

// Incorrect: not returning the downstream response
const brokenLogger: ContextMiddleware = async (ctx, reply, next) => {
  await next()
}

// Correct: return the downstream response
const workingLogger: ContextMiddleware = async (ctx, reply, next) => {
  const response = await next()
  return response
}`}</Code>

        <H>Logging security</H>
        <Note title="Do not log sensitive information" type="warning">
          Avoid logging passwords, authorization headers, cookies, access
          tokens, secrets or complete request bodies. Prefer request metadata
          and carefully selected diagnostic information.
        </Note>
      </>
    ),
  },

  "auth-middleware": {
    title: "Authentication",
    eyebrow: "MIDDLEWARES",
    description:
      "Protect routes with token-based authentication using cookies, Bearer tokens or both authentication methods.",
    body: (
      <>
        <H>Authentication middleware</H>
        <P>
          LykosJS provides the <code>AuthMiddleware</code> class to authenticate
          incoming requests using access tokens. It supports cookie-based
          authentication, Bearer token authentication, or both methods through a
          configurable authentication mode.
        </P>
        <P>
          The middleware extracts the token, passes it to your custom
          verification function, and attaches the verified user and
          authentication token to the request context.
        </P>

        <H>Import</H>
        <Code>{`import {
  AuthMiddleware,
  type AuthMiddlewareOptions,
  type AuthMode,
  type TokenVerifier,
  type VerifiedUser,
} from 'lykosjs'`}</Code>

        <H>Create an authentication middleware</H>
        <Code>{`import { AuthMiddleware } from 'lykosjs'

const auth = new AuthMiddleware(
  async (token) => {
    const payload = await verifyAccessToken(token)

    if (!payload) {
      return null
    }

    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    }
  },
)

app.use(auth.middleware)`}</Code>
        <P>
          The constructor accepts a token verification function and an optional
          configuration object. If no configuration is provided, the middleware
          uses <code>both</code> mode and the cookie name <code>token</code>.
        </P>
        <P>
          <code>auth.middleware</code> is a ready-to-use middleware function
          with the signature <code>(ctx, reply, next)</code>. It is defined as
          an instance property, so you can pass it directly to{" "}
          <code>app.use()</code>, to a route or to a route group without binding
          it.
        </P>

        <H>Authentication modes</H>
        <P>
          The <code>mode</code> option determines where the middleware looks for
          the authentication token. Three modes are supported:{" "}
          <code>cookie</code>, <code>bearer</code> and <code>both</code>. Any
          other value is not a valid mode.
        </P>
        <Code>{`type AuthMode = 'cookie' | 'bearer' | 'both'

type AuthMiddlewareOptions =
  | { mode: 'cookie'; cookieName: string }
  | { mode: 'bearer' }
  | { mode: 'both'; cookieName: string }`}</Code>
        <P>
          The options type is a discriminated union. The <code>cookieName</code>{" "}
          property is required in <code>cookie</code> and <code>both</code>{" "}
          mode, and it is not accepted in <code>bearer</code> mode.
        </P>

        <H>Cookie authentication</H>
        <P>
          Use <code>cookie</code> mode when the client sends its authentication
          token through a named cookie.
        </P>
        <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  {
    mode: 'cookie',
    cookieName: 'access_token',
  },
)

app.use(auth.middleware)`}</Code>
        <P>
          The middleware reads the cookie using{" "}
          <code>CookieManager.fromRequest()</code> and retrieves its value using
          the configured cookie name.
        </P>
        <P>
          In this mode the <code>Authorization</code> header is ignored
          completely. If the cookie is missing, or its value is empty, the
          request is rejected as unauthenticated.
        </P>

        <H>Bearer authentication</H>
        <P>
          Use <code>bearer</code> mode when clients send their token through the
          HTTP <code>Authorization</code> header.
        </P>
        <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  {
    mode: 'bearer',
  },
)

app.use(auth.middleware)`}</Code>
        <P>The expected header format is:</P>
        <Code>{`Authorization: Bearer your-access-token`}</Code>
        <P>
          The middleware matches the Bearer scheme without case sensitivity and
          requires a non-whitespace token after at least one whitespace
          character. If an Authorization header exists but does not match the
          expected format, authentication fails.
        </P>
        <Code>{`// Accepted
Authorization: Bearer abc123
Authorization: bearer abc123
Authorization: BEARER abc123

// Rejected
Authorization: abc123
Authorization: Basic abc123
Authorization: Bearer
Authorization: Bearer abc 123`}</Code>
        <P>
          In this mode cookies are never read. A request without an{" "}
          <code>Authorization</code> header is rejected as unauthenticated.
        </P>

        <H>Support cookies and Bearer tokens</H>
        <P>
          Use <code>both</code> mode to support both authentication methods. The
          middleware checks the Authorization header first and falls back to the
          configured cookie only when the header is absent.
        </P>
        <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  {
    mode: 'both',
    cookieName: 'access_token',
  },
)

app.use(auth.middleware)`}</Code>
        <Note title="Token extraction priority" type="info">
          In <code>both</code> mode, an existing Authorization header takes
          priority. If that header is malformed or contains an invalid Bearer
          format, the middleware does not fall back to the cookie.
        </Note>
        <P>
          This is also the default mode. Omitting the options object is
          equivalent to the following configuration:
        </P>
        <Code>{`new AuthMiddleware(verifyAccessToken, {
  mode: 'both',
  cookieName: 'token',
})`}</Code>

        <H>Token extraction summary</H>
        <ul className="docs-list">
          <li>
            <strong>cookie</strong> — reads only the configured cookie. The
            Authorization header is ignored.
          </li>
          <li>
            <strong>bearer</strong> — reads only the Authorization header. It
            must use the Bearer format. Cookies are ignored.
          </li>
          <li>
            <strong>both</strong> — uses the Authorization header when it is
            present (and fails if it is not a valid Bearer header). Reads the
            configured cookie only when the header is absent.
          </li>
        </ul>

        <H>Configure the token verifier</H>
        <P>
          The token verifier is a function responsible for validating the token
          and returning the authenticated user. It can be synchronous or
          asynchronous.
        </P>
        <Code>{`import type { TokenVerifier } from 'lykosjs'

const verifyToken: TokenVerifier = async (token) => {
  const payload = await verifyAccessToken(token)

  if (!payload) {
    return null
  }

  return {
    id: payload.sub,
    email: payload.email,
    role: payload.role,
  }
}`}</Code>
        <P>
          The verifier receives the extracted token as a string. It must return
          either a <code>VerifiedUser</code> object or <code>null</code>.
          Returning <code>null</code> indicates that the token could not be
          authenticated.
        </P>
        <Code>{`type TokenVerifier = (
  token: string,
) => Promise<VerifiedUser | null> | VerifiedUser | null`}</Code>
        <P>
          If verification throws an error, the middleware logs the verification
          failure and passes the error to the framework's{" "}
          <code>ErrorHandler</code>, whose result is returned as the response.
        </P>

        <H>Verified user type</H>
        <P>
          The <code>VerifiedUser</code> interface describes the user object
          returned by the verifier. It requires an <code>id</code> string and
          allows additional properties.
        </P>
        <Code>{`export interface VerifiedUser {
  id: string
  [key: string]: unknown
}`}</Code>
        <P>
          You can return additional properties such as email, role, permissions
          or other application-specific information.
        </P>
        <Code>{`const verifyToken: TokenVerifier = async (token) => {
  const payload = await verifyAccessToken(token)

  if (!payload) return null

  return {
    id: payload.sub,
    email: payload.email,
    role: payload.role,
    permissions: payload.permissions,
  }
}`}</Code>

        <H>Access the authenticated user</H>
        <P>
          After successful verification, the middleware attaches the
          authenticated user to <code>ctx.user</code>. You can access this
          information in downstream middleware and route handlers.
        </P>
        <Code>{`app.GET('/profile', async (ctx, reply) => {
  const user = ctx.user

  return reply.OK({
    id: user?.id,
    email: user?.email,
    role: user?.role,
  })
})`}</Code>
        <P>
          The middleware also stores the verified token in{" "}
          <code>ctx.auth.token</code>.
        </P>
        <Code>{`const authenticatedUser = ctx.user
const accessToken = ctx.auth?.token`}</Code>
        <P>
          Once both values are set, the middleware calls <code>next()</code> and
          the request continues to the next middleware or route handler.
        </P>
        <Note title="Authentication context" type="info">
          <code>ctx.user</code> and <code>ctx.auth</code> are populated only
          after successful token verification by this middleware. Their
          availability in a route depends on that route executing the
          authentication middleware first.
        </Note>

        <H>Register globally</H>
        <P>
          Register the middleware with <code>app.use()</code> to authenticate
          every request handled after it.
        </P>
        <Code>{`const auth = new AuthMiddleware(verifyAccessToken)

app.use(auth.middleware)`}</Code>
        <Note title="Global registration protects every route" type="warning">
          A globally registered authentication middleware rejects every request
          without a valid token, including public routes such as login or
          registration. For applications with public endpoints, attach the
          middleware to specific routes or groups instead.
        </Note>

        <H>Protect specific routes</H>
        <P>
          You can attach the authentication middleware to a route instead of
          registering it globally.
        </P>
        <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  { mode: 'bearer' },
)

app.GET('/profile', getProfile, auth.middleware)

app.GET('/admin/dashboard', getDashboard, auth.middleware)`}</Code>

        <H>Protect a group of routes</H>
        <P>
          Use route groups to apply authentication to multiple endpoints under
          the same prefix.
        </P>
        <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  { mode: 'cookie', cookieName: 'access_token' },
)

app.group(
  '/api/private',
  (privateRoutes) => {
    privateRoutes.GET('/profile', getProfile)
    privateRoutes.GET('/settings', getSettings)
    privateRoutes.GET('/orders', getOrders)
  },
  auth.middleware,
)`}</Code>

        <H>Authentication failures</H>
        <P>The middleware handles the following authentication scenarios:</P>
        <ul className="docs-list">
          <li>
            <strong>Missing or malformed token</strong> — Returns an
            Unauthorized response with the message{" "}
            <code>Authentication token is missing or invalid.</code> This
            happens when no token is found in the configured source, when the
            token is empty, or when the Authorization header does not use the
            Bearer format.
          </li>
          <li>
            <strong>Invalid or expired token</strong> — When the verifier
            returns <code>null</code>, the middleware returns an Unauthorized
            response with the message <code>Token is invalid or expired.</code>
          </li>
          <li>
            <strong>Verification exception</strong> — Logs the error and
            delegates its handling to <code>ErrorHandler.handle()</code>.
          </li>
        </ul>
        <P>Both Unauthorized responses use the same body shape:</P>
        <Code>{`{
  "success": false,
  "message": "Authentication token is missing or invalid."
}

{
  "success": false,
  "message": "Token is invalid or expired."
}`}</Code>
        <P>
          The verifier is only called when a token has been extracted. A request
          that fails at the extraction step never reaches your verification
          function.
        </P>

        <H>Common mistakes</H>
        <Code>{`// Incorrect: missing required user ID
const verifyToken: TokenVerifier = async (token) => {
  return {
    email: 'user@example.com',
  }
}

// Correct: VerifiedUser requires an id
const verifyToken: TokenVerifier = async (token) => {
  return {
    id: 'user-123',
    email: 'user@example.com',
  }
}

// Incorrect: returning an invalid verification result
const invalidVerifier: TokenVerifier = async (token) => {
  return false
}

// Correct: return null when verification fails
const validVerifier: TokenVerifier = async (token) => {
  return null
}

// Incorrect: cookie and both modes require cookieName
const auth = new AuthMiddleware(verifyAccessToken, {
  mode: 'cookie',
})

// Correct
const auth = new AuthMiddleware(verifyAccessToken, {
  mode: 'cookie',
  cookieName: 'access_token',
})

// Incorrect: bearer mode does not use a cookie
const auth = new AuthMiddleware(verifyAccessToken, {
  mode: 'bearer',
  cookieName: 'access_token',
})

// Correct
const auth = new AuthMiddleware(verifyAccessToken, {
  mode: 'bearer',
})`}</Code>
        <P>
          Only <code>cookie</code>, <code>bearer</code> and <code>both</code>{" "}
          are valid values for <code>mode</code>. TypeScript rejects every other
          value.
        </P>

        <H>Security recommendations</H>
        <Note title="Verify tokens securely" type="warning">
          Never trust a token simply because it exists. Your verification
          function should validate its signature, expiration and any
          application-specific claims required by your authentication policy.
        </Note>
        <Note title="Authentication is not authorization" type="info">
          Authentication confirms the identity of the requester. It does not
          automatically check whether the user has permission to access a
          resource. Implement authorization checks separately for roles,
          permissions and protected operations.
        </Note>
        <Note title="Cookies are sent automatically by browsers" type="warning">
          When you authenticate with cookies, browsers attach them to requests
          automatically. Configure your cookies with appropriate attributes
          (such as <code>HttpOnly</code>, <code>Secure</code> and{" "}
          <code>SameSite</code>) and protect state-changing routes against
          cross-site request forgery. Bearer tokens sent explicitly in a header
          are not attached automatically by the browser.
        </Note>
      </>
    ),
  },
  "middleware-pipeline": {
    title: "Middleware pipeline",
    eyebrow: "CORE CONCEPTS",
    description:
      "Understand how LykosJS executes middleware functions, controls request flow and composes the request processing pipeline.",
    body: (
      <>
        <H>What is a middleware pipeline?</H>
        <P>
          The <code>MiddlewarePipeline</code> is responsible for executing
          registered middleware functions in sequence before reaching the final
          route handler.
        </P>
        <P>
          Each middleware can inspect the request context, perform operations,
          execute additional logic before or after the next middleware, and
          return a response.
        </P>

        <H>Understand the middleware signature</H>
        <P>
          A middleware receives three arguments: the request context, the
          response helper and the <code>next</code> function.
        </P>
        <Code>{`import type { ContextMiddleware } from 'lykosjs'

const myMiddleware: ContextMiddleware = async (
  ctx,
  reply,
  next,
) => {
  // Before the next middleware

  const response = await next()

  // After the next middleware

  return response
}`}</Code>
        <ul className="docs-list">
          <li>
            <strong>ctx</strong> — The current request context shared throughout
            the middleware pipeline.
          </li>
          <li>
            <strong>reply</strong> — The response helper available to middleware
            functions.
          </li>
          <li>
            <strong>next</strong> — Advances execution to the next middleware or
            the final route handler.
          </li>
        </ul>

        <H>Register middleware</H>
        <P>
          The <code>MiddlewarePipeline</code> class provides a<code>use()</code>{" "}
          method to register middleware functions. Each call appends the
          middleware to the pipeline and returns the same pipeline instance,
          allowing method chaining.
        </P>
        <Code>{`import { MiddlewarePipeline } from 'lykosjs'

const pipeline = new MiddlewarePipeline()

pipeline
  .use(firstMiddleware)
  .use(secondMiddleware)
  .use(thirdMiddleware)`}</Code>
        <P>
          Middleware functions execute in the same order in which they were
          registered.
        </P>

        <H>Execution order</H>
        <P>
          When the pipeline executes, the first registered middleware runs
          first. Calling <code>await next()</code> transfers execution to the
          next middleware. This continues until all middleware functions have
          completed and the final handler is reached.
        </P>
        <Code>{`const firstMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  console.log('First: before')

  const response = await next()

  console.log('First: after')

  return response
}

const secondMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  console.log('Second: before')

  const response = await next()

  console.log('Second: after')

  return response
}

pipeline
  .use(firstMiddleware)
  .use(secondMiddleware)`}</Code>
        <P>For a successful request, the execution order is:</P>
        <Code>{`First: before
Second: before
Route handler
Second: after
First: after`}</Code>
        <P>
          This execution model is commonly called the middleware onion pattern:
          execution moves forward through the pipeline and then unwinds in
          reverse order.
        </P>

        <H>Continue execution with next()</H>
        <P>
          The <code>next()</code> function advances execution to the next
          registered middleware. When no middleware remains, it invokes the
          final handler.
        </P>
        <Code>{`const timingMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const started = performance.now()

  const response = await next()

  const duration = performance.now() - started

  console.log(\`Request completed in \${duration.toFixed(2)}ms\`)

  return response
}`}</Code>
        <P>
          Awaiting <code>next()</code> is important when you need to access the
          downstream response or perform operations after the route handler
          finishes.
        </P>

        <H>Stop the pipeline</H>
        <P>
          A middleware can return a response without calling
          <code>next()</code>. This stops execution of the remaining middleware
          functions and prevents the final handler from running.
        </P>
        <Code>{`const maintenanceMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const maintenanceMode = true

  if (maintenanceMode) {
    return reply.ServiceUnavailable({
      message: 'Service is temporarily unavailable.',
    })
  }

  return next()
}`}</Code>
        <Note title="Short-circuiting the pipeline" type="info">
          Returning a response without calling <code>next()</code>
          is useful for authentication failures, access restrictions,
          maintenance checks and other conditions that should prevent further
          request processing.
        </Note>

        <H>Prevent multiple next() calls</H>
        <P>
          LykosJS prevents a middleware from advancing the same execution chain
          more than once. If <code>next()</code>
          is called again after the pipeline has already advanced to that
          position, it throws an Error.
        </P>
        <Code>{`// Incorrect: calling next() twice
const invalidMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  await next()

  return next()
}

// Correct: call next() once
const validMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const response = await next()

  return response
}`}</Code>
        <Note title="next() can only advance once" type="warning">
          Calling <code>next()</code> multiple times in the same execution chain
          throws:
          <code>[LykosJS] next() called multiple times.</code>
        </Note>

        <H>Handle errors in middleware</H>
        <P>
          Middleware functions can use standard JavaScript
          <code>try/catch</code> blocks to handle errors from downstream
          execution. If an error is not handled, it propagates to the caller of
          the pipeline.
        </P>
        <Code>{`const errorLoggingMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  try {
    return await next()
  } catch (error) {
    console.error('Request pipeline failed:', error)
    throw error
  }
}`}</Code>
        <P>
          Rethrowing the error allows the framework's surrounding request
          handling layer to process it through its error handling mechanism.
        </P>

        <H>Pipeline without middleware</H>
        <P>
          When no middleware has been registered, the pipeline uses a fast path
          and executes the final handler directly. No middleware dispatch
          functions are created in this case.
        </P>
        <Code>{`const pipeline = new MiddlewarePipeline()

const response = await pipeline.execute(
  ctx,
  reply,
  finalHandler,
)`}</Code>

        <H>Common mistakes</H>
        <Code>{`// Incorrect: not awaiting next() when downstream work is required
const incorrectMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  next()
  return Response.json({ message: 'Done' })
}

// Correct: await next() and return its response
const correctMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const response = await next()
  return response
}

// Incorrect: continuing without returning a Response
const missingResponse: ContextMiddleware = async (ctx, reply, next) => {
  await next()
}

// Correct: return the downstream response
const returnedResponse: ContextMiddleware = async (ctx, reply, next) => {
  return await next()
}`}</Code>

        <Note title="Always preserve the response flow" type="warning">
          When a middleware continues execution, return the response from{" "}
          <code>next()</code>. This keeps the response flowing correctly through
          the middleware pipeline.
        </Note>
      </>
    ),
  },

  modular: {
    title: "Modular architecture",
    eyebrow: "ARCHITECTURE",
    description:
      "Organize your application into independent feature modules with explicit dependencies, scoped providers, and centralized route registration.",
    body: (
      <>
        <img
          src="/images/image-7.png"
          alt="LykosJS wolf modular architecture"
        />
        <H>Feature-based architecture</H>
        <P>
          LykosJS uses a module-based architecture to organize application
          features into independent, maintainable units. Each module extends
          <code>DIModule</code> and defines its own providers, controllers,
          routers, imports, exports, and optional authentication configuration.
        </P>
        <P>
          The module loader creates an isolated dependency scope for each
          module, resolves its dependencies, and registers its routers. This
          keeps feature boundaries explicit and reduces coupling between
          application components.
        </P>

        <H>Define a feature module</H>
        <P>
          A feature module groups the components responsible for a specific
          application capability. For example, a users module can own its
          service, controller, and router.
        </P>
        <Code>{`import { DIModule, bind } from 'lykosjs'

import { UsersService } from './users.service'
import { UsersController } from './users.controller'
import { UsersRouter } from './users.router'

export class UsersModule extends DIModule {
  override providers = [UsersService]

  override controllers = [bind(UsersController, UsersService)]

  override routers = [bind(UsersRouter, Lykos, UsersController)]
}`}</Code>

        <H>Compose modules</H>
        <P>
          Modules can import other modules to access their exported providers. A
          module only exposes dependencies explicitly listed in its{" "}
          <code>exports</code> property.
        </P>
        <Code>{`// database.module.ts
export class DatabaseModule extends DIModule {
  override providers = [DatabaseService]
  override exports = [DatabaseService]
}

// users.module.ts
export class UsersModule extends DIModule {
  override imports = [DatabaseModule]

  override providers = [bind(UsersService, DatabaseService)]
}`}</Code>
        <P>
          This allows modules to reuse shared capabilities without directly
          depending on the internal implementation of other features.
        </P>

        <H>Register application modules</H>
        <P>
          Collect your root feature modules in a single array and pass them to{" "}
          <code>app.modules()</code>. LykosJS loads their module definitions,
          resolves their dependencies, and registers their routers.
        </P>
        <Code>{`import { Lykos } from 'lykosjs'

import { UsersModule } from './modules/users/users.module'
import { BillingModule } from './modules/billing/billing.module'

const app = new Lykos()

const Modules = [
  UsersModule,
  BillingModule,
]

app.modules(Modules)

app.listen(4000)`}</Code>

        <H>Module boundaries</H>
        <P>
          Keep each module responsible for its own feature and expose only the
          dependencies that other modules need.
        </P>
        <List>
          <li>
            <b>Feature ownership:</b> Group related controllers, routers, and
            providers around a business capability.
          </li>
          <li>
            <b>Explicit dependencies:</b> Use <code>imports</code> and
            <code>exports</code> to define module relationships.
          </li>
          <li>
            <b>Scoped providers:</b> Keep implementation details inside their
            owning module whenever possible.
          </li>
          <li>
            <b>Separation of concerns:</b> Keep routing and request handling
            separate from business logic and data access.
          </li>
        </List>

        <H>Recommended project structure</H>
        <P>
          A feature-oriented directory structure keeps related components
          together as the application grows.
        </P>
        <Code>{`src/
├── modules/
│   ├── users/
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   ├── users.controller.ts
│   │   └── users.router.ts
│   │
│   ├── billing/
│   │   ├── billing.module.ts
│   │   ├── billing.service.ts
│   │   ├── billing.controller.ts
│   │   └── billing.router.ts
│   │
│   └── database/
│       ├── database.module.ts
│       └── database.service.ts
│
├── modules.ts
└── launch.ts`}</Code>

        <Note title="Keep module dependencies explicit" type="tip">
          Avoid placing every provider in one shared module. Prefer focused
          feature modules and explicit exports so dependencies remain
          predictable as your application grows.
        </Note>
      </>
    ),
  },

  di: {
    title: "Dependency injection",
    eyebrow: "ARCHITECTURE",
    description:
      "Manage dependencies through explicit providers, module scopes, and constructor bindings with LykosJS Dependency Injection.",
    body: (
      <>
        <img
          src="/images/image-8.png"
          alt="LykosJS wolf dependency injection"
        />

        <H>Overview</H>
        <P>
          LykosJS includes a built-in Dependency Injection (DI) system that
          manages class dependencies and their lifecycle. Instead of creating
          dependencies manually, you register providers and let the container
          resolve and inject them when needed.
        </P>
        <P>
          The system is built around <code>DIModule</code>, <code>bind()</code>,
          and the dependency container. Each module has its own scope, allowing
          dependencies to be organized, imported, and selectively exported.
        </P>

        <H>Creating a module</H>
        <P>
          Every DI module extends <code>DIModule</code>. You can define its
          providers, controllers, routers, imported modules, exported tokens,
          and optional authentication configuration.
        </P>
        <Code>{`import { DIModule } from 'lykosjs'

export class UsersModule extends DIModule {
  override providers = [UsersService]
  override controllers = [UsersController]
  override routers = [UsersRouter]
}`}</Code>

        <H>DIModule properties</H>
        <P>A module exposes the following properties:</P>
        <H>providers</H>
        <P>
          Registers injectable providers. A provider can be a class with no
          constructor dependencies or a provider created using
          <code>bind()</code> or <code>value()</code>.
        </P>
        <Code>{`override providers = [
  UsersService,
  bind(EmailService, MailTransport),
  value(UserModel),
]`}</Code>
        <H>controllers</H>
        <P>
          Registers controller classes or explicitly bound controller providers.
          Use <code>bind()</code> when a controller has constructor
          dependencies.
        </P>
        <Code>{`override controllers = [bind(UsersController, UsersService)]`}</Code>
        <H>routers</H>
        <P>
          Registers router classes or bound router providers. A router must
          implement a <code>register(): void</code> method. During module
          loading, LykosJS resolves each router and calls its
          <code>register()</code> method.
        </P>
        <Code>{`override routers = [bind(UsersRouter, Lykos, UsersController)]`}</Code>
        <H>imports</H>
        <P>
          Imports other modules and makes their exported providers available to
          the importing module.
        </P>
        <Code>{`export class UsersModule extends DIModule {
  override imports = [DatabaseModule]
}`}</Code>
        <H>exports</H>
        <P>
          Defines which providers from the current module can be accessed by
          modules that import it. A token must already be provided by the module
          or one of its imports.
        </P>
        <Code>{`export class UsersModule extends DIModule {
  override providers = [UsersService]
  override exports = [UsersService]
}`}</Code>
        <H>auth</H>
        <P>
          Configures the authentication middleware for a module. Use
          <code>defineAuth()</code> to provide the token verifier and the
          authentication mode.
        </P>
        <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'bearer',
})`}</Code>

        <Note title="Module properties" type="info">
          All module properties default to empty arrays, except
          <code>auth</code>, which is optional. You only need to override the
          properties your module uses.
        </Note>

        <H>Constructor injection with bind()</H>
        <P>
          Use <code>bind(Class, ...tokens)</code> to describe the dependencies
          required by a class constructor. The dependency tokens must match the
          constructor parameter types, count, and order.
        </P>
        <Code>{`import { DIModule, bind } from 'lykosjs'

export class UsersService {
  constructor(
    private readonly database: DatabaseService,
    private readonly logger: LoggerService,
  ) {}

  findAll() {
    return this.database.users.findMany()
  }
}

export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}
}

export class UsersModule extends DIModule {
  override providers = [
    DatabaseService,
    LoggerService,
    bind(UsersService, DatabaseService, LoggerService),
  ]

  override controllers = [
    bind(UsersController, UsersService),
  ]
}`}</Code>
        <P>
          LykosJS uses the tokens passed to <code>bind()</code> to resolve
          constructor arguments before creating the class instance. TypeScript
          checks the dependency types and their order at compile time.
        </P>

        <Note title="Dependency order matters" type="warning">
          The order of tokens must match the constructor parameters exactly. For
          example,{" "}
          <code>bind(UsersService, LoggerService, DatabaseService)</code>
          does not match a constructor expecting
          <code>(DatabaseService, LoggerService)</code>.
        </Note>

        <H>Registering classes without bind()</H>
        <P>
          A class with no constructor dependencies can be registered directly.
          The container automatically creates a provider for that class.
        </P>
        <Code>{`export class LoggerService {
  log(message: string) {
    console.log(message)
  }
}

export class AppModule extends DIModule {
  override providers = [LoggerService]
}`}</Code>
        <P>
          If a class requires constructor dependencies, use
          <code>bind()</code> to declare them explicitly.
        </P>

        <H>Value bindings with value()</H>
        <P>
          Use <code>value()</code> when you want to register a class itself as
          an injectable value instead of creating an instance from it. This is
          useful for ORM models and other class-based values.
        </P>
        <Code>{`import { DIModule, value } from 'lykosjs'
import { UserModel } from './models/user.model'

export class PersistenceModule extends DIModule {
  override providers = [
    value(UserModel),
  ]
}`}</Code>
        <P>
          The class becomes its own injection token. When another class requests{" "}
          <code>UserModel</code>, the container injects the
          <code>UserModel</code> class itself, not a newly constructed instance.
        </P>
        <Note title="Important" type="info">
          <code>value()</code> accepts a class token. It does not accept an
          arbitrary token/value pair.
        </Note>

        <Note title="Class tokens only" type="warning">
          Both <code>value()</code> and <code>bind()</code> accept class
          constructors as tokens. They do not support regular functions, arrow
          functions, constants, or primitive values as tokens.
        </Note>

        <H>Module imports and exports</H>
        <P>
          Modules have isolated dependency scopes. A module can access its own
          providers, providers exported by its imported modules, and providers
          available from its parent container.
        </P>
        <P>
          To share a provider with another module, register and export it from
          the source module, then import that module where the provider is
          needed.
        </P>
        <Code>{`import { DIModule } from 'lykosjs'

// database.module.ts
export class DatabaseModule extends DIModule {
  override providers = [DatabaseService]
  override exports = [DatabaseService]
}

// users.module.ts
export class UsersModule extends DIModule {
  override imports = [DatabaseModule]
  override providers = [bind(UsersService, DatabaseService)]
}`}</Code>
        <P>
          In this example, <code>UsersModule</code> can resolve
          <code>DatabaseService</code> because <code>DatabaseModule</code>
          exports it.
        </P>
        <Note title="Exports are required" type="warning">
          Importing a module does not expose all of its providers. Only exported
          tokens are visible to the importing module.
        </Note>

        <H>Dependency resolution</H>
        <P>
          When the container resolves a token, it follows this lookup order:
        </P>
        <Code>{`1. Existing instance in the current scope.
2. Provider registered in the current scope.
3. Exported provider from an imported module.
4. Parent container.
5. ProviderNotFoundError if no provider is found.`}</Code>
        <P>
          Once a provider is instantiated, its instance is cached in its
          container scope. Subsequent resolutions of the same token in that
          scope return the cached instance.
        </P>
        <P>
          This means providers are instantiated lazily when first resolved,
          rather than all being created immediately when registered.
        </P>

        <H>Authentication integration</H>
        <P>
          A module can configure authentication using
          <code>defineAuth()</code>. The <code>verifier</code> property must
          reference a class registered in the same module scope, typically a
          controller that implements <code>verifyToken()</code>.
        </P>
        <Code>{`import {
  DIModule,
  defineAuth,
  bind,
} from 'lykosjs'

export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  async verifyToken(token: string) {
    const user = await this.usersService.verifyToken(token)

    if (!user) return null

    return {
      id: user.id,
      role: user.role,
    }
  }
}

export class UsersModule extends DIModule {
  override providers = [UsersService]

  override controllers = [bind(UsersController, UsersService)]

  override auth = defineAuth({
    verifier: UsersController,
    mode: 'bearer',
  })
}`}</Code>
        <P>
          The verifier class must expose a <code>verifyToken(token)</code>
          method. It can return a user object or <code>null</code>, either
          synchronously or asynchronously. The returned user must include a
          string <code>id</code> property.
        </P>
        <P>
          During module loading, LykosJS registers an authentication provider
          that resolves the verifier class from the module container. The
          authentication middleware then calls
          <code>verifyToken()</code> for incoming tokens.
        </P>
        <P>
          The verifier is invoked through an arrow function, preserving the
          controller instance's <code>this</code> context. This allows
          <code>verifyToken()</code> to use injected services.
        </P>

        <H>Authentication options</H>
        <P>
          The <code>defineAuth()</code> configuration supports three
          authentication modes:
        </P>
        <H>Bearer mode</H>
        <P>
          Reads the token from the <code>Authorization</code> header using the
          Bearer scheme. No cookie name is required.
        </P>
        <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'bearer',
})`}</Code>
        <H>Cookie mode</H>
        <P>
          Reads the token from the cookie with the configured name. The{" "}
          <code>cookieName</code> property is required.
        </P>
        <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'cookie',
  cookieName: 'access_token',
})`}</Code>
        <H>Both mode</H>
        <P>
          Supports both Bearer tokens and cookies. The
          <code>cookieName</code> property is required.
        </P>
        <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'both',
  cookieName: 'access_token',
})`}</Code>
        <Note title="Bearer header precedence" type="info">
          In <code>both</code> mode, LykosJS checks the Authorization header
          first. If the header exists but does not contain a valid Bearer token,
          it does not fall back to the cookie. Cookie fallback is used when the
          Authorization header is absent.
        </Note>

        <H>Complete module example</H>
        <P>
          The following example combines providers, constructor bindings,
          routers, module exports, and authentication configuration.
        </P>
        <Code>{`import {
  DIModule,
  bind,
  defineAuth,
} from 'lykosjs'

export class UsersModule extends DIModule {
  override providers = [
    DatabaseService,
    bind(UsersService, DatabaseService),
  ]

  override controllers = [bind(UsersController, UsersService)]

  override routers = [bind(UsersRouter, Lykos, UsersController)]

  override exports = [UsersService]

  override auth = defineAuth({
    verifier: UsersController,
    mode: 'bearer',
  })
}`}</Code>

        <H>Common mistakes</H>
        <P>
          Avoid these common configuration mistakes when working with Dependency
          Injection:
        </P>
        <H>1. Missing provider registration</H>
        <P>
          Every constructor dependency must be registered in the current scope,
          available through an imported module's exports, or available in the
          parent container.
        </P>
        <Code>{`// Incorrect: DatabaseService is not registered.
export class UsersModule extends DIModule {
  override providers = [
    bind(UsersService, DatabaseService),
  ]
}

// Correct:
export class UsersModule extends DIModule {
  override providers = [
    DatabaseService,
    bind(UsersService, DatabaseService),
  ]
}`}</Code>
        <H>2. Incorrect dependency order</H>
        <P>
          The tokens passed to <code>bind()</code> must follow the exact
          constructor parameter order.
        </P>
        <H>3. Forgetting to export a provider</H>
        <P>
          A provider registered in another module is not automatically available
          to importing modules. Add its token to the source module's{" "}
          <code>exports</code> array.
        </P>
        <H>4. Registering a class with dependencies directly</H>
        <P>
          Direct class registration is intended for classes with no constructor
          dependencies. Use <code>bind()</code> when the constructor requires
          injected dependencies.
        </P>
        <H>5. Using value() for an instance</H>
        <P>
          <code>value()</code> registers the class itself, not an instance
          created from that class. Use a normal provider or
          <code>bind()</code> when you need an instantiated class.
        </P>
        <H>6. Incorrect authentication verifier</H>
        <P>
          The class passed to <code>defineAuth()</code> must be registered in
          the module scope and implement a compatible
          <code>verifyToken(token)</code> method. The returned user must contain
          a string <code>id</code>.
        </P>
        <H>7. Circular dependencies</H>
        <P>
          Avoid dependency chains where a provider eventually depends on itself.
          LykosJS detects circular dependencies during resolution and reports
          the dependency chain.
        </P>
        <H>8. Circular module imports</H>
        <P>
          Avoid modules importing each other in a cycle. LykosJS detects
          circular module imports while loading modules.
        </P>

        <H>DI errors</H>
        <P>
          LykosJS provides specific errors for common dependency injection and
          module configuration problems. These errors include the relevant class
          names to help identify the issue.
        </P>
        <H>ProviderNotFoundError</H>
        <P>
          Thrown when the container cannot find a provider for a requested
          token.
        </P>
        <Code>{`[LykosJS] No provider found for "DatabaseService".`}</Code>
        <P>
          When another provider requires the missing dependency, the error also
          includes the dependency chain.
        </P>
        <Code>{`[LykosJS] No provider found for "DatabaseService". Required by: UsersService.`}</Code>
        <H>CircularDependencyError</H>
        <P>Thrown when a provider directly or indirectly depends on itself.</P>
        <Code>{`[LykosJS] Circular dependency detected: UsersService -> OrdersService -> UsersService.`}</Code>
        <H>DuplicateProviderError</H>
        <P>
          Thrown when the same provider token is registered more than once in
          the same container scope.
        </P>
        <Code>{`[LykosJS] Provider "UsersService" is already registered.`}</Code>
        <H>InvalidExportError</H>
        <P>
          Thrown when a module attempts to export a token that it does not
          provide and that is not exported by one of its imports.
        </P>
        <Code>{`[LykosJS] Cannot export "UsersService": it is not provided by this module or its imports.`}</Code>
        <H>CircularModuleError</H>
        <P>Thrown when modules import each other in a circular chain.</P>
        <Code>{`[LykosJS] Circular module import detected: UsersModule -> OrdersModule -> UsersModule.`}</Code>
        <H>Module not loaded</H>
        <P>
          Calling the module loader's <code>resolve()</code> method for a module
          that has not been loaded throws a regular Error.
        </P>
        <Code>{`Module "UsersModule" has not been loaded`}</Code>

        <Note title="Compile-time and runtime errors" type="info">
          <code>bind()</code> checks constructor dependency types, count, and
          order through TypeScript. Missing providers, duplicate registrations,
          circular dependencies, and invalid exports are detected at runtime by
          the DI system.
        </Note>
      </>
    ),
  },

  cli: {
    title: "CLI generators",
    eyebrow: "DEVELOPER TOOLS",
    description:
      "Scaffold REST and GraphQL applications, detect project templates automatically, and generate feature modules with the LykosJS CLI.",
    body: (
      <>
        <H>Overview</H>
        <P>
          LykosJS provides a dedicated command-line interface (CLI) to
          streamline project setup and feature development. It includes project
          scaffolding and module generators for both REST and GraphQL
          applications.
        </P>
        <P>
          The CLI automatically detects the current project's template and
          selects the appropriate module generator. You do not need to specify
          REST or GraphQL when generating a module.
        </P>

        <img
          src="/images/image-3.png"
          alt="LykosJS command-line interface"
          className="docs-image"
        />

        <H>Create a project</H>
        <P>Start a new LykosJS application using Bun:</P>
        <Code lang="bash">{`bun create lykosjs my-app`}</Code>
        <P>
          During project creation, select the API architecture you want to use:
        </P>
        <List>
          <li>
            <b>REST API:</b> A controller and router-based application with
            validation rules.
          </li>
          <li>
            <b>GraphQL:</b> A schema-first application organized around GraphQL
            schemas and resolvers.
          </li>
        </List>
        <P>
          The CLI provides an interactive selection interface. You can navigate
          using the arrow keys, <code>j</code> and <code>k</code>,
          <code>Tab</code>, or <code>1</code> and <code>2</code>, then confirm
          with <code>Enter</code>. Press <code>Esc</code> or
          <code>Ctrl+C</code> to cancel.
        </P>

        <H>Generate a module</H>
        <P>Generate a feature module inside an existing LykosJS project:</P>
        <Code lang="bash">{`bun run lykosjs g module users`}</Code>
        <P>You can also use the full command:</P>
        <Code lang="bash">{`bun run lykosjs generate module users`}</Code>
        <P>
          The CLI detects the project template and automatically invokes the
          corresponding generator.
        </P>

        <H>Automatic project detection</H>
        <P>
          LykosJS identifies the project type by reading the
          <code>package.json</code> file in the current working directory.
          GraphQL projects contain a template marker:
        </P>
        <Code lang="json">{`{
  "lykosAPI": {
    "template": "graphql"
  }
}`}</Code>
        <P>
          If the marker is set to <code>"graphql"</code>, the GraphQL generator
          is selected. Otherwise, the project is treated as REST, including
          projects created before this marker was introduced.
        </P>
        <Note title="Automatic fallback" type="info">
          If <code>package.json</code> is missing, unreadable, or does not
          contain the GraphQL marker, the CLI defaults to the REST generator.
        </Note>

        <H>REST module generator</H>
        <P>
          For REST projects, the generator creates a feature directory under{" "}
          <code>src/modules</code>. It generates controllers, routers, modules,
          schemas, validation rules, and tests.
        </P>
        <P>
          Before generating the files, the CLI asks whether you want to include
          a service:
        </P>
        <Code lang="bash">{`? Do you want to generate a Service?
❯ Yes
  No
↑/↓ to move · enter to select · esc to cancel`}</Code>
        <P>
          Selecting <code>Yes</code> generates a service and connects it to the
          controller through constructor injection. Selecting
          <code>No</code> generates the controller without a service.
        </P>
        <P>
          The REST generator produces the following structure when service
          generation is enabled:
        </P>
        <Code lang="text">{`src/modules/users/
├── users.service.ts
├── users.controller.ts
├── users.route.ts
├── users.module.ts
├── schemas/
│   └── user.schema.ts
├── rules/
│   ├── create.ts
│   └── update.ts
└── tests/
    ├── users.controller.test.ts
    └── users.service.test.ts`}</Code>
        <P>
          When service generation is disabled, the service file and service test
          are omitted. The remaining REST module files are still generated.
        </P>

        <H>Generated REST components</H>
        <List>
          <li>
            <b>Controller:</b> Provides the request handlers for creating,
            retrieving, updating, and deleting resources.
          </li>
          <li>
            <b>Router:</b> Registers REST endpoints and separates public routes
            from routes protected by authentication middleware.
          </li>
          <li>
            <b>Module:</b> Registers the generated controller and router using
            LykosJS dependency injection.
          </li>
          <li>
            <b>Service:</b> Provides a starting point for business logic when
            service generation is enabled.
          </li>
          <li>
            <b>Schema:</b> Creates a schema file for the singular resource name.
          </li>
          <li>
            <b>Rules:</b> Creates separate files for create and update
            validation rules.
          </li>
          <li>
            <b>Tests:</b> Generates basic Bun test files for the controller and,
            optionally, the service.
          </li>
        </List>
        <Note title="Generated authentication" type="info">
          The generated REST controller includes a<code>verifyToken()</code>{" "}
          placeholder, while the module configures Bearer authentication through
          <code>defineAuth()</code>. Implement token verification before relying
          on protected routes.
        </Note>

        <H>GraphQL module generator</H>
        <P>
          For GraphQL projects, the CLI uses a dedicated schema-first generator.
          It creates a GraphQL schema, resolver, service, module, and test
          files.
        </P>
        <P>
          Unlike the REST generator, GraphQL module generation does not ask
          whether to create a service. The service is always included.
        </P>
        <Code lang="bash">{`bun run lykosjs g module posts`}</Code>
        <P>Example generated structure:</P>
        <Code lang="text">{`src/modules/posts/
├── graphql-schema/
│   └── posts.graphql
├── posts.module.ts
├── posts.service.ts
├── posts.resolver.ts
└── tests/
    ├── posts.service.test.ts
    └── posts.resolver.test.ts`}</Code>

        <H>Generated GraphQL components</H>
        <List>
          <li>
            <b>GraphQL schema:</b> Defines the resource type, create and update
            inputs, queries, and mutations.
          </li>
          <li>
            <b>Resolver:</b> Exposes query and mutation handlers and delegates
            operations to the service.
          </li>
          <li>
            <b>Service:</b> Provides methods for creating, retrieving, updating,
            and deleting resources.
          </li>
          <li>
            <b>Module:</b> Registers the service and resolver using
            <code>bind()</code>.
          </li>
          <li>
            <b>Tests:</b> Creates separate test files for the resolver and
            service.
          </li>
        </List>
        <P>
          The generated schema includes list and single-resource queries, along
          with create, update, and delete mutations. The generated resolver
          delegates these operations to the corresponding service methods.
        </P>

        <H>Module naming conventions</H>
        <P>
          Module names must start with a letter and contain only letters,
          numbers, hyphens, or underscores. Names are normalized into kebab-case
          for directories and filenames, and PascalCase for generated class
          names.
        </P>
        <Code lang="bash">{`bun run lykosjs g module users
bun run lykosjs g module billing-events
bun run lykosjs g module user_profiles`}</Code>
        <P>
          For GraphQL modules, the generator also derives singular and plural
          names for schema types and query fields. Use a plural resource name
          when generating a GraphQL module, so the CLI can derive distinct
          singular and plural forms.
        </P>
        <Code lang="bash">{`# Valid example
bun run lykosjs g module posts

# Invalid for GraphQL generation:
bun run lykosjs g module post`}</Code>

        <H>File safety</H>
        <P>
          Before writing files, the generators check whether any target file
          already exists. If a conflict is found, generation stops with an error
          instead of overwriting existing files.
        </P>
        <P>
          If an error occurs while writing generated files, the CLI attempts to
          remove files created during that generation operation.
        </P>
        <Note title="Existing files are preserved" type="tip">
          The generators use exclusive file creation and do not intentionally
          overwrite existing files. Review conflicting files before running the
          command again.
        </Note>

        <H>CLI commands</H>
        <P>Use the following commands to access the CLI:</P>
        <Code lang="bash">{`# Show available commands
bun run lykosjs --help

# Generate a module
bun run lykosjs g module users

# Alternative command syntax
bun run lykosjs generate module users

# Display CLI version information
bun run lykosjs --version`}</Code>
        <P>
          The CLI also supports <code>-h</code> as an alias for
          <code>--help</code>, and <code>-v</code> as an alias for
          <code>--version</code>.
        </P>

        <Note title="REST and GraphQL use different generators" type="info">
          The project template determines the generated architecture. REST
          modules use controllers and routers, while GraphQL modules use schemas
          and resolvers. Make sure you run the command from the intended project
          directory.
        </Note>
      </>
    ),
  },

  websockets: {
    title: "WebSockets",
    eyebrow: "ARCHITECTURE",
    description:
      "Build real-time applications with Socket.IO, natively integrated into the LykosJS server and dependency injection system.",
    body: (
      <>
        <H>Initialize Socket.IO</H>
        <Code>{`const io = app.socketIO({
  cors: {
    origin: 'https://app.example.com',
  },
})

io.on('connection', (socket) => {
  socket.emit('ready', { ok: true })
})`}</Code>
        <P>
          LykosJS provides built-in Socket.IO integration powered by{" "}
          <code>@socket.io/bun-engine</code>. Calling{" "}
          <code>app.socketIO()</code> creates and binds a Socket.IO server to
          the Bun engine. The default engine path is <code>/socket.io/</code>.
        </P>
        <P>
          The integration is initialized only once per application instance.
          Subsequent calls to <code>socketIO()</code> return the existing
          Socket.IO server instead of creating another one.
        </P>

        <H>Inject Socket.IO into modules</H>
        <Code>{`app.modules(Modules)`}</Code>
        <P>
          When modules are loaded, LykosJS automatically makes the initialized
          Socket.IO server available through the dependency injection container.
          You can inject the Socket.IO <code>Server</code> into your providers
          using its class as the injection token.
        </P>
        <Code>{`import { Server } from 'socket.io'

export class NotificationsService {
  constructor(private readonly io: Server) {}

  notify(userId: string, message: string) {
    this.io.to(userId).emit('notification', { message })
  }
}`}</Code>
        <P>
          You can also provide an explicit Socket.IO instance through the
          modules context:
        </P>
        <Code>{`app.modules(Modules, { io })`}</Code>

        <Note title="Initialize before loading modules" type="info">
          Call <code>app.socketIO()</code> before <code>app.modules()</code>{" "}
          when your modules depend on the Socket.IO server. Otherwise, provide
          an existing server explicitly through the modules context.
        </Note>

        <H>Start the server</H>
        <Code>{`app.listen(4000)`}</Code>
        <P>
          The HTTP server receives the Socket.IO integration automatically when
          it starts, allowing HTTP routes and real-time connections to run
          through the same LykosJS application.
        </P>
      </>
    ),
  },

  sequelize: {
    title: "Sequelize",
    eyebrow: "DATA",
    description:
      "Connect LykosJS to SQL databases with Sequelize: models as schemas, dependency-injected services, validation, pagination, transactions, associations and migrations.",
    body: (
      <>
        <H>Overview</H>
        <P>
          LykosJS does not bundle an ORM. Database access is added through its
          dependency injection system, so you can use Sequelize (or any other
          library) without the framework knowing about it. Sequelize is a
          promise-based ORM for PostgreSQL, MySQL, MariaDB, SQLite and Microsoft
          SQL Server.
        </P>
        <P>
          The REST starter already reserves a <code>schemas/</code> directory in
          every feature module for database schemas. This guide uses that
          directory for Sequelize models and wires them into your services with{" "}
          <code>value()</code> and <code>bind()</code>.
        </P>
        <Code lang="text">{`src/
├── config/
│   └── db/
│       ├── sequelize.ts        # the Sequelize instance
│       └── associations.ts     # relations between models
├── launch.ts
└── modules/
    └── users/
        ├── schemas/
        │   └── user.schema.ts  # the model
        ├── users.service.ts
        ├── users.controller.ts
        └── users.module.ts`}</Code>
        <P>The integration has four parts:</P>
        <List>
          <li>
            <b>Connection:</b> one shared <code>Sequelize</code> instance for
            the whole application.
          </li>
          <li>
            <b>Model:</b> a class that describes a table and its columns.
          </li>
          <li>
            <b>Module:</b> registers the model with <code>value()</code> and
            injects it into the service with <code>bind()</code>.
          </li>
          <li>
            <b>Service:</b> contains the queries and throws HTTP exceptions when
            something is missing or conflicts.
          </li>
        </List>

        <H>Install</H>
        <P>
          Install Sequelize together with the driver that matches your database.
        </P>
        <Code lang="bash">{`# PostgreSQL
bun add sequelize pg pg-hstore

# MySQL / MariaDB
bun add sequelize mysql2

# SQLite
bun add sequelize sqlite3

# Microsoft SQL Server
bun add sequelize tedious`}</Code>
        <P>
          Optionally add the CLI for migrations as a development dependency:
        </P>
        <Code lang="bash">{`bun add -d sequelize-cli`}</Code>
        <Note title="The dialect must match the driver" type="info">
          The <code>dialect</code> option you pass to Sequelize decides which
          driver it loads. Installing <code>pg</code> while configuring{" "}
          <code>mysql</code> fails when the first query runs.
        </Note>

        <H>Create the connection</H>
        <P>
          Create the Sequelize instance once and export it. Every model imports
          this same instance.
        </P>
        <Code lang="ts">{`// src/config/db/sequelize.ts
import { Sequelize } from 'sequelize'

export const sequelize = new Sequelize(process.env.DATABASE_URL!, {
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
})`}</Code>
        <Code lang="env">{`DATABASE_URL=postgres://user:password@localhost:5432/my_app`}</Code>
        <P>
          The <code>pool</code> options control how many connections the
          application keeps open. Keep <code>max</code> lower than the
          connection limit of your database server, especially when you run
          several instances of the application.
        </P>

        <H>Define a model</H>
        <P>
          A model is a class that extends <code>Model</code> and is initialized
          with <code>init()</code>. Declaring the attribute types gives you
          typed queries and typed results.
        </P>
        <Code lang="ts">{`// src/modules/users/schemas/user.schema.ts
import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from 'sequelize'
import { sequelize } from '../../../config/db/sequelize'

export class UserSchema extends Model<
  InferAttributes<UserSchema>,
  InferCreationAttributes<UserSchema>
> {
  declare id: CreationOptional<string>
  declare email: string
  declare firstName: string | null
  declare lastName: string | null
  declare createdAt: CreationOptional<Date>
  declare updatedAt: CreationOptional<Date>
}

UserSchema.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    firstName: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    lastName: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'users',
  },
)`}</Code>
        <Note title="Use declare for model attributes" type="warning">
          Attribute fields must use <code>declare</code>. Without it, TypeScript
          emits a real class field that shadows the getters and setters
          Sequelize creates, and the attribute always reads as{" "}
          <code>undefined</code>.
        </Note>

        <H>Soft deletes and timestamps</H>
        <P>
          Sequelize adds <code>createdAt</code> and <code>updatedAt</code>{" "}
          automatically. If you want deleted rows to stay in the table, enable{" "}
          <code>paranoid</code> in the model options.
        </P>
        <Code lang="ts">{`{
  sequelize,
  tableName: 'users',
  paranoid: true, // destroy() sets deletedAt instead of removing the row
}`}</Code>
        <P>
          With <code>paranoid</code> enabled, normal queries skip rows whose{" "}
          <code>deletedAt</code> is set. Remember this when you read related
          data: an association that points to a soft-deleted row comes back as{" "}
          <code>null</code>, so code that reads a related record must handle a
          missing value.
        </P>

        <H>Register the model in a module</H>
        <P>
          Register the model class with <code>value()</code>. The class itself
          becomes the injection token, and the container injects the class, not
          an instance. Then describe the service constructor with{" "}
          <code>bind()</code>.
        </P>
        <Code lang="ts">{`// src/modules/users/users.module.ts
import { bind, DIModule, value } from 'lykosjs'

import { UserSchema } from './schemas/user.schema'
import { UsersService } from './users.service'
import { UsersController } from './users.controller'

export class UsersModule extends DIModule {
  override providers = [
    value(UserSchema),
    bind(UsersService, UserSchema),
  ]

  override controllers = [bind(UsersController, UsersService)]
}`}</Code>
        <P>
          The service receives the model through its constructor. Use{" "}
          <code>typeof UserSchema</code> as the type, because you inject the
          class and call its static methods such as <code>findByPk()</code>.
        </P>
        <Note title="value() takes a class" type="info">
          <code>value()</code> accepts a class token. Passing a plain object or
          an instance is not supported. Models are classes, which makes them a
          good fit.
        </Note>

        <H>Write the service</H>
        <P>
          The service owns every query. It converts missing rows and constraint
          violations into the HTTP exceptions described in the{" "}
          <a href="/docs/v1.0.0/errors">Error handling</a> page.
        </P>
        <Code lang="ts">{`// src/modules/users/users.service.ts
import { ConflictException, NotFoundException } from 'lykosjs'
import { UniqueConstraintError } from 'sequelize'
import type { UserSchema } from './schemas/user.schema'

export interface CreateUserInput {
  email: string
  firstName?: string | null
  lastName?: string | null
}

export type UpdateUserInput = Partial<CreateUserInput>

export class UsersService {
  constructor(private readonly userSchema: typeof UserSchema) {}

  async create(input: CreateUserInput) {
    try {
      return await this.userSchema.create(input)
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('A user with this email already exists')
      }

      throw error
    }
  }

  async findAll(page = 1, limit = 10) {
    const { count: total, rows: users } =
      await this.userSchema.findAndCountAll({
        order: [['createdAt', 'DESC']],
        limit,
        offset: (page - 1) * limit,
      })

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  async findOne(id: string) {
    const user = await this.userSchema.findByPk(id)

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async update(id: string, input: UpdateUserInput) {
    const user = await this.findOne(id)

    return user.update(input)
  }

  async delete(id: string) {
    const user = await this.findOne(id)

    await user.destroy()
  }
}`}</Code>

        <H>Use it from a controller</H>
        <P>
          Validate untrusted input with the Validator before it reaches the
          service. The controller only reads the request, calls the service and
          builds the response.
        </P>
        <Code lang="ts">{`import { defineSchema, Validator, type ContextHandler } from 'lykosjs'
import type { UsersService } from './users.service'

export const CreateUserRule = defineSchema({
  email: Validator.text().trim().lowercase().email().required(),
  firstName: Validator.string(1, 50).nullable(),
  lastName: Validator.string(1, 50).nullable(),
})

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  readonly create: ContextHandler = async (ctx, reply) => {
    const body = await ctx.json<{
    email: string,
    firstName: string,
    lastName: string
    }>()

    const result = Validator.validate(body, CreateUserRule)

    if (!result.valid) {
      return reply.UnprocessableContent({
        message: 'Validation failed',
        errors: result.errors,
      })
    }

    const user = await this.usersService.create(result.data)

    return reply.Created({ data: user })
  }

  readonly findAll: ContextHandler = async (ctx, reply) => {
    const page = Math.max(Number(ctx.query.get('page') ?? 1), 1)
    const limit = Math.min(Number(ctx.query.get('limit') ?? 10), 100)

    return reply.OK(await this.usersService.findAll(page, limit))
  }

  readonly findOne: ContextHandler = async (ctx, reply) => {
    return reply.OK({ data: await this.usersService.findOne(ctx.params.id) })
  }
}`}</Code>
        <Note title="Always cap the page size" type="tip">
          The example clamps <code>limit</code> to 100. Never pass a limit from
          the query string to the database without an upper bound.
        </Note>

        <H>Connect before you listen</H>
        <P>
          Open the database connection before the server starts accepting
          requests, so a wrong password or an unreachable host fails at startup
          instead of on the first request.
        </P>
        <Code lang="ts">{`// src/launch.ts
import { Lykos } from 'lykosjs'
import { Modules } from './modules'
import { sequelize } from './config/db/sequelize'
import { setupAssociations } from './config/db/associations'

async function launch() {
  await sequelize.authenticate()
  setupAssociations()

  const app = new Lykos()

  app.modules(Modules)

  app.listen(4000, () => console.log('LykosJS is running at http://localhost:4000'))
}

launch().catch((error: unknown) => {
  console.error('[LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>
        <P>
          To close the pool when the process stops, call{" "}
          <code>sequelize.close()</code> from your shutdown handler.
        </P>
        <Code lang="ts">{`process.on('SIGTERM', async () => {
  await sequelize.close()
  process.exit(0)
})`}</Code>

        <H>Associations</H>
        <P>
          Define relations after all models have been initialized. A separate
          file keeps the models free of circular imports.
        </P>
        <Code lang="ts">{`// src/config/db/associations.ts
import { UserSchema } from '../../modules/users/schemas/user.schema'
import { PostSchema } from '../../modules/posts/schemas/post.schema'

export function setupAssociations() {
  UserSchema.hasMany(PostSchema, { foreignKey: 'authorId', as: 'posts' })
  PostSchema.belongsTo(UserSchema, { foreignKey: 'authorId', as: 'author' })
}`}</Code>
        <P>
          Load the related data with <code>include</code>. The <code>as</code>{" "}
          value must match the alias you used when defining the association, and{" "}
          <code>include</code> needs the model class as a value, not only as a
          type.
        </P>
        <Code lang="ts">{`import { UserSchema } from '../users/schemas/user.schema'

const posts = await this.postSchema.findAll({
  include: [
    {
      model: UserSchema,
      as: 'author',
      attributes: ['id', 'firstName', 'lastName'],
    },
  ],
})`}</Code>
        <Note title="Related rows can be missing" type="warning">
          A <code>belongsTo</code> include is a left join. If the related row
          was deleted, or soft-deleted with <code>paranoid</code>,{" "}
          <code>post.author</code> is <code>null</code>. Check it before you
          read its properties.
        </Note>

        <H>Pagination with associations</H>
        <P>
          <code>findAndCountAll()</code> returns the rows and the total in a
          single call. When the query includes a <code>hasMany</code>{" "}
          association, rows are duplicated by the join and the count becomes
          inaccurate. Add <code>distinct: true</code> to count unique primary
          keys.
        </P>
        <Code lang="ts">{`const { count, rows } = await this.userSchema.findAndCountAll({
  include: [{ model: PostSchema, as: 'posts' }],
  distinct: true,
  limit,
  offset,
})`}</Code>

        <H>Transactions</H>
        <P>
          Use a managed transaction when several writes must succeed or fail
          together. Sequelize commits when the callback resolves and rolls back
          when it throws.
        </P>
        <Code lang="ts">{`import { sequelize } from '../../config/db/sequelize'

async createWithProfile(input: CreateUserInput, bio: string) {
  return sequelize.transaction(async (transaction) => {
    const user = await this.userSchema.create(input, { transaction })

    await this.profileSchema.create(
      { userId: user.id, bio },
      { transaction },
    )

    return user
  })
}`}</Code>
        <Note title="Pass the transaction to every query" type="warning">
          A query that does not receive <code>{`{ transaction }`}</code> runs
          outside the transaction. It is not rolled back and it may not see the
          uncommitted rows.
        </Note>

        <H>Migrations</H>
        <P>
          Use migrations to change the schema in a controlled, repeatable way.
          Initialize the CLI once and let it generate and run migration files.
        </P>
        <Code lang="bash">{`bunx sequelize-cli init
bunx sequelize-cli migration:generate --name create-users
bunx sequelize-cli db:migrate
bunx sequelize-cli db:migrate:undo`}</Code>
        <P>
          <code>sequelize.sync()</code> creates missing tables from your models.
          It is convenient in early development and in tests.
        </P>
        <Note
          title="Do not use sync() with force or alter in production"
          type="warning"
        >
          <code>{`sync({ force: true })`}</code> drops every table before
          recreating it, and <code>{`sync({ alter: true })`}</code> rewrites
          columns to match your models. Both can destroy data. Use migrations
          for every production schema change.
        </Note>

        <H>Handle database errors</H>
        <P>
          Sequelize throws its own error classes. Translate the ones that map to
          a client problem and let everything else propagate, so unexpected
          failures are not hidden.
        </P>
        <Code lang="ts">{`import {
  ConflictException,
  UnprocessableEntityException,
} from 'lykosjs'
import {
  UniqueConstraintError,
  ValidationError,
  ForeignKeyConstraintError,
} from 'sequelize'

export function toHttpException(error: unknown): unknown {
  if (error instanceof UniqueConstraintError) {
    return new ConflictException('Resource already exists')
  }

  if (error instanceof ForeignKeyConstraintError) {
    return new UnprocessableEntityException('Related resource does not exist')
  }

  if (error instanceof ValidationError) {
    return new UnprocessableEntityException({
      message: 'Validation failed',
      errors: error.errors.map((item) => ({
        field: item.path,
        message: item.message,
      })),
    })
  }

  return error
}

// Usage inside a service
try {
  return await this.userSchema.create(input)
} catch (error) {
  throw toHttpException(error)
}`}</Code>
        <P>
          <code>UniqueConstraintError</code> extends{" "}
          <code>ValidationError</code>, so check it first. Never send the raw
          Sequelize error to a client: it can contain the SQL statement and
          table details.
        </P>

        <H>Test services</H>
        <P>
          Because the model is injected, a unit test can pass a small fake
          instead of a real database.
        </P>
        <Code lang="ts">{`import { describe, expect, it, mock } from 'bun:test'
import { NotFoundException } from 'lykosjs'
import { UsersService } from '../users.service'

describe('UsersService', () => {
  it('throws NotFoundException when the user does not exist', async () => {
    const userSchema = {
      findByPk: mock(async () => null),
    }

    const service = new UsersService(userSchema as never)

    await expect(service.findOne('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    )
    expect(userSchema.findByPk).toHaveBeenCalledWith('missing')
  })
})`}</Code>
        <P>
          For queries, constraints and transactions, run integration tests
          against a real test database. A mock cannot tell you whether a query
          is valid.
        </P>

        <H>Common mistakes</H>
        <Code lang="ts">{`// Incorrect: a class field shadows the Sequelize accessor
class UserSchema extends Model {
  id!: string
}

// Correct
class UserSchema extends Model {
  declare id: string
}

// Incorrect: registering an instance
override providers = [value(new UserSchema())]

// Correct: register the class
override providers = [value(UserSchema)]

// Incorrect: the model is used before init() runs
// (the file that calls UserSchema.init() was never imported)

// Correct: import the model file so init() executes before the first query

// Incorrect: query outside the transaction
await sequelize.transaction(async (transaction) => {
  await this.userSchema.create(input) // not part of the transaction
})

// Correct
await sequelize.transaction(async (transaction) => {
  await this.userSchema.create(input, { transaction })
})

// Incorrect: reading a relation that may be null
return post.author.firstName

// Correct
return post.author?.firstName ?? null`}</Code>

        <H>Best practices</H>
        <List>
          <li>Create one Sequelize instance and share it.</li>
          <li>
            Keep queries inside services. Controllers should not touch models.
          </li>
          <li>Validate input before it reaches a model.</li>
          <li>
            Cap pagination limits and use <code>distinct: true</code> with
            included <code>hasMany</code> relations.
          </li>
          <li>Pass the transaction to every query inside a transaction.</li>
          <li>
            Use migrations in production, not <code>sync()</code>.
          </li>
          <li>
            Handle <code>null</code> on every optional association.
          </li>
          <li>Never expose raw database errors to API clients.</li>
        </List>

        <Note title="Models in, plain data out" type="tip">
          A Sequelize instance carries methods and internal state. When you
          return data to clients or put it in a cache, convert it with{" "}
          <code>user.toJSON()</code> so only plain data leaves the service.
        </Note>
      </>
    ),
  },

  drizzle: {
    title: "Drizzle",
    eyebrow: "DATA",
    description:
      "Use Drizzle ORM with LykosJS: a typed schema in TypeScript, a database connection shared through dependency injection, relational queries, transactions and migrations.",
    body: (
      <>
        <H>Overview</H>
        <P>
          Drizzle is a TypeScript ORM that stays close to SQL. You describe your
          tables as TypeScript objects, and every query, insert and result is
          typed from that description. There are no decorators and no model
          classes.
        </P>
        <P>
          LykosJS does not bundle a database layer, so Drizzle connects through
          dependency injection. The pattern is simple: define your tables in
          schema files inside their respective feature modules, wrap the Drizzle
          connection in a <code>Database</code> class, register that class as a
          provider, and inject it into the services that need it.
        </P>
        <Code lang="text">{`src/
├── config/
│   └── db/
│       ├── connect-db.ts       # connection check
│       ├── drizzle.ts          # pool + Database class
│       └── migration.ts        # migration runner
├── modules/
│   ├── users/
│   │   ├── schemas/
│   │   │   └── user.schema.ts # users table + inferred types
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   └── users.controller.ts
│   └── posts/
│       ├── schemas/
│       │   └── post.schema.ts # posts table + inferred types
│       ├── posts.module.ts
│       ├── posts.service.ts
│       └── posts.controller.ts
├── launch.ts
└── drizzle/                    # generated SQL migrations
drizzle.config.ts               # drizzle-kit configuration`}</Code>

        <H>Install</H>
        <P>
          This guide uses PostgreSQL through the <code>pg</code> driver. Drizzle
          supports other dialects with their own drivers.
        </P>
        <Code lang="bash">{`bun add drizzle-orm pg
bun add -d drizzle-kit @types/pg`}</Code>
        <Note title="Other databases" type="info">
          For MySQL use <code>drizzle-orm/mysql2</code> with
          <code> mysql2</code>, and for SQLite use{" "}
          <code>drizzle-orm/bun-sqlite</code> with Bun's built-in SQLite. The
          schema helpers come from the matching dialect module, for example{" "}
          <code>drizzle-orm/mysql-core</code>.
        </Note>

        <H>Define the schema</H>
        <P>
          Tables are plain TypeScript objects created with the dialect's table
          helper. Keep each schema inside its own feature module instead of
          maintaining one central schema file. Drizzle infers the row types
          directly from each table definition.
        </P>
        <Code lang="ts">{`// src/modules/users/schemas/user.schema.ts
import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  pgEnum,
  uniqueIndex,
} from 'drizzle-orm/pg-core'

import { UserRole } from './enums/user-role'

export const userRoleEnum = pgEnum(
  'user_role',
  Object.values(UserRole) as [string, ...string[]],
)

export const UserSchema = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),

    firstName: varchar('firstName', { length: 50 }).notNull(),

    lastName: varchar('lastName', { length: 50 }).notNull(),

    username: varchar('username', { length: 255 }).notNull(),

    email: varchar('email', { length: 255 }).notNull(),

    password: text('password').notNull(),

    role: userRoleEnum().default(UserRole.USER).notNull(),

    isActive: boolean('isActive').default(true).notNull(),

    lastLoginAt: timestamp('lastLoginAt', {
      mode: 'date',
    }),

    refreshToken: text('refreshToken'),

    createdAt: timestamp('createdAt', {
      mode: 'date',
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp('updatedAt', {
      mode: 'date',
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('users_username_unique').on(table.username),
    uniqueIndex('users_email_unique').on(table.email),
  ],
)

export type User = typeof UserSchema.$inferSelect
export type NewUser = typeof UserSchema.$inferInsert`}</Code>
        <P>
          <code>$inferSelect</code> is the type of a row you read, and{" "}
          <code>$inferInsert</code> is the type you pass when inserting, where
          columns with defaults are optional.
        </P>
        <List>
          <li>
            <code>pgTable()</code> defines the PostgreSQL table.
          </li>
          <li>
            <code>pgEnum()</code> creates a PostgreSQL enum from your{" "}
            <code>UserRole</code> values.
          </li>
          <li>
            <code>uniqueIndex()</code> creates unique indexes for the username
            and email columns.
          </li>
          <li>
            <code>User</code> represents a selected database row.
          </li>
          <li>
            <code>NewUser</code> represents an insert input, with columns that
            have defaults being optional.
          </li>
        </List>
        <Note title="Schema files do not need dependency injection" type="info">
          <code>UserSchema</code> is a Drizzle table object, not a class
          constructor. Keep it as a normal exported <code>const</code> and
          import it directly wherever you need it. The DI container only needs
          to register the <code>Database</code> class.
        </Note>

        <H>Create the database connection</H>
        <P>
          Create one PostgreSQL pool and one Drizzle connection. The{" "}
          <code>Database</code> class wraps the connection so LykosJS can inject
          it into services. The schema object passed to Drizzle is assembled
          from the schema files inside your feature modules. This does not
          require moving those files into a central directory.
        </P>
        <Code lang="ts">{`// src/config/db/drizzle.ts
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import { UserSchema } from '../../modules/users/schemas/users.schema'
import { PostSchema } from '../../modules/posts/schemas/posts.schema'

// Import other feature schemas here as your application grows.
const schema = {
  users: UserSchema,
  posts: PostSchema,
}

export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME!,
  user: process.env.DB_USERNAME!,
  password: process.env.DB_PASSWORD!,
  ssl:
    process.env.DB_SSL === 'true'
      ? {
          rejectUnauthorized: false,
        }
      : undefined,
})

const connection = drizzle(pool, { schema })

export class Database {
  readonly connection = connection

  async close() {
    await pool.end()
  }
}

export const database = connection`}</Code>
        <P>
          The <code>Database</code> class has no constructor dependencies, so
          LykosJS can register it directly. Every service that injects{" "}
          <code>Database</code> accesses the same Drizzle connection through{" "}
          <code>this.db.connection</code>.
        </P>
        <Note title="Passing the schema enables relational queries" type="info">
          The <code>{`{ schema }`}</code> option enables <code>db.query</code>,
          Drizzle's relational query API. In this example, the tables are
          registered as <code>users</code> and <code>posts</code>, so you can
          access them through <code>database.query.users</code> and{" "}
          <code>database.query.posts</code>. Without the schema option, the
          regular query builder (<code>select</code>, <code>insert</code>,{" "}
          <code>update</code>, <code>delete</code>) is still available.
        </Note>

        <H>Connect to PostgreSQL</H>
        <P>
          Check the database connection before starting the application. A
          simple query verifies that PostgreSQL is reachable.
        </P>
        <Code lang="ts">{`// src/config/db/connect-db.ts
import { pool } from './drizzle'

export async function connectDB(): Promise<void> {
  try {
    await pool.query('SELECT 1')

    console.log('Database connected successfully.')
  } catch (error) {
    console.error('Failed to connect to database:', error)
    throw error
  }
}`}</Code>

        <H>Run migrations</H>
        <P>
          Use Drizzle Kit to generate SQL migration files from your schema files
          and apply them to the database. Since schemas are distributed across
          feature modules, configure Drizzle Kit with a glob pattern to discover
          them all.
        </P>
        <Code lang="ts">{`// src/config/db/migration.ts
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { database } from './drizzle'

export async function migrateDB() {
  await migrate(database, {
    migrationsFolder: './drizzle',
  })

  console.log('Database migrations completed.')
}`}</Code>

        <H>Register the database in a module</H>
        <P>
          The <code>Database</code> class is a regular provider. You do not need
          <code> value()</code> or <code>bind()</code> because it has no
          constructor dependencies. Register it in the feature module and inject
          it into the services that need database access.
        </P>
        <Code lang="ts">{`// src/modules/users/users.module.ts
import {
  AuthMiddleware,
  bind,
  defineAuth,
  DIModule,
  Lykos,
} from 'lykosjs'

import { NotificationsModule } from '../notifications/notifications.module'
import { Database } from '../../config/db/drizzle'
import { UsersService } from './users.service'
import { NotificationsService } from '../notifications/notifications.service'
import { UsersController } from './users.controller'
import { UsersRouter } from './users.route'
import { UserActiveMiddleware } from '../../config/middlewares/user-active.middleware'
import { RolesMiddleware } from '../../config/middlewares/roles.middleware'

export class UsersModule extends DIModule {
  override imports = [NotificationsModule]

  override providers = [
    Database,
    bind(UsersService, Database, NotificationsService),
    UserActiveMiddleware,
    RolesMiddleware,
  ]

  override controllers = [
    bind(UsersController, UsersService),
  ]

  override routers = [
    bind(
      UsersRouter,
      Lykos,
      UsersController,
      AuthMiddleware,
      UserActiveMiddleware,
      RolesMiddleware,
    ),
  ]

  override auth = defineAuth({
    verifier: UsersController,
    mode: 'cookie',
    cookieName: 'accessToken',
  })
}`}</Code>
        <P>
          <code>NotificationsModule</code> must export{" "}
          <code>NotificationsService</code> so it can be resolved inside{" "}
          <code>UsersModule</code>.
        </P>
        <Note
          title="Keep providers and exports in the correct scope"
          type="info"
        >
          An imported module only exposes the providers it exports. Make sure{" "}
          <code>NotificationsModule</code> includes{" "}
          <code>NotificationsService</code> in its exports.
        </Note>

        <H>Write queries in a service</H>
        <P>
          The service reads and writes through <code>this.db.connection</code>.
          Because the schema is typed, a wrong column name or a wrong value type
          is a compile-time error. You can inject other services alongside{" "}
          <code>Database</code> using <code>bind()</code>.
        </P>
        <Code lang="ts">{`// src/modules/users/users.service.ts
import {
  count,
  desc,
  eq,
} from 'drizzle-orm'

import {
  ConflictException,
  NotFoundException,
} from 'lykosjs'

import type { Database } from '../../config/db/drizzle'
import type { NotificationsService } from '../notifications/notifications.service'

import {
  UserSchema,
  type NewUser,
} from './schemas/users.schema'

import { isUniqueViolation } from '../../config/db/errors'

export class UsersService {
  constructor(
    private readonly db: Database,
    private readonly notificationsService: NotificationsService,
  ) {}

  private get connection() {
    return this.db.connection
  }

  async create(input: NewUser) {
    try {
      const [user] = await this.connection
        .insert(UserSchema)
        .values(input)
        .returning()

      return user
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException(
          'A user with this email or username already exists',
        )
      }

      throw error
    }
  }

  async findAll(page = 1, limit = 10) {
    const [rows, [{ total }]] = await Promise.all([
      this.connection
        .select()
        .from(UserSchema)
        .orderBy(desc(UserSchema.createdAt))
        .limit(limit)
        .offset((page - 1) * limit),

      this.connection
        .select({ total: count() })
        .from(UserSchema),
    ])

    return {
      users: rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  async findOne(id: string) {
    const [user] = await this.connection
      .select()
      .from(UserSchema)
      .where(eq(UserSchema.id, id))

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async update(id: string, input: Partial<NewUser>) {
    const [user] = await this.connection
      .update(UserSchema)
      .set(input)
      .where(eq(UserSchema.id, id))
      .returning()

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async delete(id: string) {
    const [deleted] = await this.connection
      .delete(UserSchema)
      .where(eq(UserSchema.id, id))
      .returning({ id: UserSchema.id })

    if (!deleted) {
      throw new NotFoundException('User not found')
    }
  }
}`}</Code>
        <P>
          Inserts, updates and deletes return an array of rows when you call{" "}
          <code>returning()</code>. Destructure the first element, and treat a
          missing element as "not found".
        </P>
        <Note title="Use the actual schema fields" type="info">
          This example uses the fields defined in <code>UserSchema</code>, such
          as <code>firstName</code>, <code>lastName</code>,{" "}
          <code>username</code>, <code>email</code> and <code>role</code>. The
          inferred <code>NewUser</code> type also includes the database fields
          with their insert requirements.
        </Note>

        <H>Dynamic filters</H>
        <P>
          <code>and()</code> ignores <code>undefined</code> conditions, which
          makes optional filters easy to build.
        </P>
        <Code lang="ts">{`import { and, eq, ilike } from 'drizzle-orm'

import { UserSchema } from './schemas/users.schema'
import { UserRole } from './enums/user-role'

async search(filters: {
  search?: string
  role?: UserRole
  isActive?: boolean
}) {
  const where = and(
    filters.search
      ? ilike(UserSchema.username, '%' + filters.search + '%')
      : undefined,

    filters.role
      ? eq(UserSchema.role, filters.role)
      : undefined,

    filters.isActive !== undefined
      ? eq(UserSchema.isActive, filters.isActive)
      : undefined,
  )

  return this.connection
    .select()
    .from(UserSchema)
    .where(where)
}`}</Code>
        <Note title="Values are parameterized" type="info">
          Drizzle sends values as query parameters, so the search term above is
          not concatenated into the SQL string. The <code>%</code> wildcards are
          part of the parameter value.
        </Note>

        <H>Relational queries</H>
        <P>
          With tables and relations registered in the database schema,{" "}
          <code>db.query</code> loads nested data through Drizzle's relational
          query API.
        </P>
        <P>
          Keep the table and its relations inside the feature module that owns
          them. For example, the posts module can define its table and relations
          using the users schema imported from the users module.
        </P>
        <Code lang="ts">{`// src/modules/posts/schemas/post.schema.ts
import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

import { UserSchema } from '../../users/schemas/users.schema'

export const PostSchema = pgTable('posts', {
  id: uuid('id').defaultRandom().primaryKey(),

  title: varchar('title', { length: 200 }).notNull(),

  body: text('body').notNull(),

  authorId: uuid('authorId')
    .notNull()
    .references(() => UserSchema.id, { onDelete: 'cascade' }),

  createdAt: timestamp('createdAt', {
    mode: 'date',
  })
    .defaultNow()
    .notNull(),
})

export const postsRelations = relations(PostSchema, ({ one }) => ({
  author: one(UserSchema, {
    fields: [PostSchema.authorId],
    references: [UserSchema.id],
  }),
}))`}</Code>
        <P>
          Define the inverse relation in the users schema if you want to query a
          user's posts through <code>with</code>.
        </P>
        <Code lang="ts">{`// Add to src/modules/users/schemas/user.schema.ts
import { relations } from 'drizzle-orm'
import { PostSchema } from '../../posts/schemas/posts.schema'

export const usersRelations = relations(UserSchema, ({ many }) => ({
  posts: many(PostSchema),
}))`}</Code>
        <P>
          Add the posts table and both relation definitions to the schema object
          passed to <code>drizzle()</code>. The schema object is only an
          aggregation point for Drizzle's relational API; the actual table
          definitions remain inside their respective feature modules.
        </P>
        <Code lang="ts">{`// src/config/db/drizzle.ts
import { UserSchema, usersRelations } from '../../modules/users/schemas/users.schema'
import { PostSchema, postsRelations } from '../../modules/posts/schemas/posts.schema'

const schema = {
  users: UserSchema,
  posts: PostSchema,
  usersRelations,
  postsRelations,
}

// Pass this schema object to drizzle(pool, { schema }).`}</Code>
        <P>You can now query a user together with their posts:</P>
        <Code lang="ts">{`async findWithPosts(id: string) {
  const user = await this.connection.query.users.findFirst({
    where: (table, { eq }) => eq(table.id, id),
    with: {
      posts: true,
    },
  })

  if (!user) {
    throw new NotFoundException('User not found')
  }

  return user
}`}</Code>
        <P>
          Use <code>findMany()</code> for lists and <code>findFirst()</code> for
          a single row. For queries that need joins or aggregates, use the query
          builder instead.
        </P>

        <H>Transactions</H>
        <P>
          <code>db.transaction()</code> commits when the callback resolves and
          rolls back when it throws. Use the <code>tx</code> object, not{" "}
          <code>this.connection</code>, for every query inside the callback.
        </P>
        <Code lang="ts">{`async createWithPost(
  input: NewUser,
  title: string,
  body: string,
) {
  return this.connection.transaction(async (tx) => {
    const [user] = await tx
      .insert(UserSchema)
      .values(input)
      .returning()

    await tx.insert(PostSchema).values({
      title,
      body,
      authorId: user.id,
    })

    return user
  })
}`}</Code>
        <Note title="Do not mix connection and tx" type="warning">
          A query that uses <code>this.connection</code> inside a transaction
          callback runs outside the transaction. It is not rolled back with the
          rest.
        </Note>

        <H>Migrations</H>
        <P>
          Drizzle Kit compares your schema files with the previous state and
          generates SQL migration files. Since each feature module owns its
          schema, use a glob pattern to include all schema files.
        </P>
        <Code lang="ts">{`// drizzle.config.ts
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/modules/**/schemas/*.schema.ts',
  out: './drizzle',
  dbCredentials: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME!,
    user: process.env.DB_USERNAME!,
    password: process.env.DB_PASSWORD!,
    ssl:
      process.env.DB_SSL === 'true'
        ? {
            rejectUnauthorized: false,
          }
        : undefined,
  },
})`}</Code>
        <Code lang="bash">{`# Generate SQL migrations from schema changes
bunx drizzle-kit generate

# Apply pending migrations
bunx drizzle-kit migrate

# Push the schema directly (development only)
bunx drizzle-kit push

# Browse your data
bunx drizzle-kit studio`}</Code>
        <P>
          You can also apply migrations from your own code, for example during
          application startup or in a deployment step.
        </P>
        <Code lang="ts">{`import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { database } from './config/db/drizzle'

await migrate(database, {
  migrationsFolder: './drizzle',
})`}</Code>
        <Note title="push is for development" type="warning">
          <code>drizzle-kit push</code> changes the database directly without a
          migration file. It is useful for prototyping. For any shared or
          production database, use <code>generate</code> and{" "}
          <code>migrate</code> so every change is reviewed and recorded.
        </Note>

        <H>Start and stop the application</H>
        <P>
          Connect to PostgreSQL and run migrations before starting the server.
          The same <code>Database</code> provider is shared with your feature
          modules and can be closed during application shutdown.
        </P>
        <Code lang="ts">{`// src/modules.ts
import { UsersModule } from './modules/users/users.module'
import { PostsModule } from './modules/posts/posts.module'

export const Modules = [
  UsersModule,
  PostsModule,
]`}</Code>
        <Code lang="ts">{`// src/launch.ts
import { Lykos } from 'lykosjs'

import { Modules } from './modules'
import { connectDB } from './config/db/connect-db'
import { migrateDB } from './config/db/migration'
import { pool } from './config/db/drizzle'

async function launch() {
  await connectDB()
  await migrateDB()

  const app = new Lykos()

  app.modules(Modules)

  const server = app.listen(4000, () =>
    console.log('LykosJS is running at http://localhost:4000'),
  )

  process.on('SIGTERM', async () => {
    server.stop()
    await pool.end()
    process.exit(0)
  })
}

launch().catch((error: unknown) => {
  console.error('[LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>
        <P>
          If you prefer to manage the database lifecycle through dependency
          injection, register the <code>Database</code> provider in a root
          database module and resolve it for shutdown instead of managing the
          pool directly.
        </P>

        <H>Handle database errors</H>
        <P>
          Driver errors differ between databases. For PostgreSQL, a unique
          violation has the code <code>23505</code>. Depending on the driver and
          error wrapper, the original PostgreSQL error may be available through
          the thrown error itself or its <code>cause</code>.
        </P>
        <Code lang="ts">{`// src/config/db/errors.ts
function readCode(value: unknown): string | undefined {
  if (
    typeof value === 'object' &&
    value !== null &&
    'code' in value
  ) {
    const code = (value as { code: unknown }).code

    return typeof code === 'string' ? code : undefined
  }

  return undefined
}

export function isUniqueViolation(error: unknown): boolean {
  const cause =
    typeof error === 'object' &&
    error !== null &&
    'cause' in error
      ? (error as { cause: unknown }).cause
      : undefined

  return (
    readCode(error) === '23505' ||
    readCode(cause) === '23505'
  )
}`}</Code>
        <P>
          You can use this helper in services to convert database constraint
          errors into HTTP exceptions such as <code>ConflictException</code>. Do
          not expose raw database errors to clients.
        </P>

        <H>Combine with the Validator</H>
        <P>
          Drizzle types describe the database. The Validator checks request
          input at runtime. Validate first, then pass only the validated fields
          to the service.
        </P>
        <Code lang="ts">{`import {
  defineSchema,
  Validator,
} from 'lykosjs'

export const CreateUserRule = defineSchema({
  firstName: Validator.string(2, 50).required(),
  lastName: Validator.string(2, 50).required(),
  username: Validator.string(3, 255).required(),
  email: Validator.text().trim().lowercase().email().required(),
  password: Validator.string(8, 100).required(),
})

const result = Validator.validate(body, CreateUserRule)

if (!result.valid) {
  return reply.UnprocessableContent({
    errors: result.errors,
  })
}

const user = await this.usersService.create(result.data)`}</Code>
        <Note title="Never insert the raw request body" type="warning">
          Passing <code>body</code> straight to <code>values()</code> lets a
          client set columns you did not intend, such as <code>role</code>,{" "}
          <code>isActive</code> or <code>refreshToken</code>. Insert only
          validated fields.
        </Note>

        <H>Testing</H>
        <P>
          Drizzle queries are best tested against a real test database, because
          a mock cannot confirm that the SQL is valid. Point the tests at a
          separate database and clean the tables before each test.
        </P>
        <Code lang="ts">{`import {
  afterAll,
  beforeEach,
  describe,
  expect,
  it,
} from 'bun:test'

import { Database } from '../../../config/db/drizzle'
import { UserSchema } from '../schemas/users.schema'
import { UsersService } from '../users.service'

const database = new Database()

// Provide a test implementation or mock for NotificationsService.
const notificationsService = {} as NotificationsService

const service = new UsersService(
  database,
  notificationsService,
)

describe('UsersService', () => {
  beforeEach(async () => {
    await database.connection.delete(UserSchema)
  })

  afterAll(async () => {
    await database.close()
  })

  it('creates and reads a user', async () => {
    const created = await service.create({
      firstName: 'Zen',
      lastName: 'Allaham',
      username: 'zen-test',
      email: 'zen@example.com',
      password: 'hashed-password',
    })

    const found = await service.findOne(created.id)

    expect(found.email).toBe('zen@example.com')
    expect(found.username).toBe('zen-test')
  })
})`}</Code>
        <P>
          Use a dedicated test database and a test implementation of{" "}
          <code>NotificationsService</code> when testing the service. Do not run
          destructive test cleanup against your development or production
          database.
        </P>

        <H>Common mistakes</H>
        <Code lang="ts">{`// Incorrect: forgetting the schema, so db.query is unavailable
const db = drizzle(pool)

// Correct
const db = drizzle(pool, {
  schema: {
    users: UserSchema,
    posts: PostSchema,
  },
})

// Incorrect: registering the table object as a provider
override providers = [UserSchema]

// Correct: register the Database class
override providers = [Database]

// Incorrect: passing the Drizzle client as a DI token
bind(UsersService, database)

// Correct: inject the Database class
bind(UsersService, Database)

// Incorrect: update without where changes every row
await this.connection
  .update(UserSchema)
  .set({ role: UserRole.ADMIN })

// Correct
await this.connection
  .update(UserSchema)
  .set({ role: UserRole.ADMIN })
  .where(eq(UserSchema.id, id))

// Incorrect: using the connection inside a transaction
await this.connection.transaction(async (tx) => {
  await this.connection.insert(UserSchema).values(input)
})

// Correct
await this.connection.transaction(async (tx) => {
  await tx.insert(UserSchema).values(input)
})

// Incorrect: assuming a row exists
const [user] = await this.connection
  .select()
  .from(UserSchema)
  .where(eq(UserSchema.id, id))

return user.email

// Correct
if (!user) {
  throw new NotFoundException('User not found')
}`}</Code>

        <H>Best practices</H>
        <List>
          <li>
            Keep one PostgreSQL pool and one Drizzle connection for the whole
            application.
          </li>
          <li>
            Define tables in separate schema files inside their respective
            feature modules and export inferred types from them.
          </li>
          <li>
            Inject the <code>Database</code> class instead of injecting the
            Drizzle client or table objects directly.
          </li>
          <li>
            Keep the schema aggregation object in your database configuration
            for relational queries; do not move feature schemas into a central
            schema file.
          </li>
          <li>
            Always add a <code>where</code> clause to updates and deletes.
          </li>
          <li>
            Treat the first element of a result array as possibly missing.
          </li>
          <li>Use migrations for every shared database.</li>
          <li>Insert only validated fields, never the raw request body.</li>
          <li>Close the pool during application shutdown.</li>
        </List>

        <Note title="Types come from the schema" type="tip">
          Change a column in <code>user.schema.ts</code> and TypeScript
          immediately points to every query that no longer matches. Treat your
          feature schema files as the single source of truth for your data.
        </Note>
      </>
    ),
  },

  mongoose: {
    title: "Mongoose",
    eyebrow: "DATA",
    description:
      "Use MongoDB with LykosJS through Mongoose: schemas and models, dependency-injected services, error mapping, population, transactions and testing.",
    body: (
      <>
        <H>Overview</H>
        <P>
          Mongoose is an object modeling library for MongoDB. You describe the
          shape of your documents in a schema, and Mongoose turns it into a
          model with validation, defaults, indexes and query helpers.
        </P>
        <P>
          LykosJS does not include a database layer, so Mongoose is connected
          through dependency injection. You open one connection at startup,
          register each model with <code>value()</code>, and inject it into the
          services that use it.
        </P>
        <Code lang="text">{`src/
├── config/
│   └── database.ts            # connection helper
├── launch.ts
└── modules/
    └── users/
        ├── schemas/
        │   └── user.schema.ts # schema + model
        ├── users.service.ts
        ├── users.controller.ts
        └── users.module.ts`}</Code>

        <H>Install</H>
        <Code lang="bash">{`bun add mongoose`}</Code>
        <P>
          You need a running MongoDB server, either local or hosted (for example
          MongoDB Atlas). Store its connection string in an environment
          variable.
        </P>
        <Code lang="env">{`MONGODB_URI=mongodb://localhost:27017/my_app`}</Code>

        <H>Connect to MongoDB</H>
        <P>
          Mongoose keeps a single default connection. Open it once, before the
          server starts, and log connection events so problems are visible.
        </P>
        <Code lang="ts">{`// src/config/database.ts
import mongoose from 'mongoose'

export async function connectDB() {
  mongoose.connection.on('error', (error) => {
    console.error('[MongoDB] Connection error:', error)
  })

  mongoose.connection.on('disconnected', () => {
    console.warn('[MongoDB] Disconnected')
  })

  await mongoose.connect(process.env.MONGODB_URI!, {
    serverSelectionTimeoutMS: 5000,
  })

  console.log('[MongoDB] Connected')
}`}</Code>
        <P>
          <code>serverSelectionTimeoutMS</code> makes the application fail fast
          when MongoDB is unreachable instead of waiting for the default
          timeout.
        </P>
        <Code lang="ts">{`// src/launch.ts
import mongoose from 'mongoose'
import { Lykos } from 'lykosjs'
import { Modules } from './modules'
import { connectDB } from './config/database'

async function launch() {
  await connectDB()

  const app = new Lykos()

  app.modules(Modules)

  app.listen(4000, () => console.log('LykosJS is running at http://localhost:4000'))

  process.on('SIGTERM', async () => {
    await mongoose.disconnect()
    process.exit(0)
  })
}

launch().catch((error: unknown) => {
  console.error('[LykosJS] Failed to start application:', error)
  process.exit(1)
})`}</Code>

        <H>Define a schema and model</H>
        <P>
          A schema describes the fields, their types and their rules. The model
          created from it is the object you query. Since LykosJS DI requires
          class constructors as injection tokens, the compiled Mongoose model is
          extended by a class named <code>UserSchema</code>.
        </P>
        <Code lang="ts">{`// src/modules/users/schemas/user.schema.ts
import { Schema, model, type InferSchemaType } from 'mongoose'

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: { virtuals: true },
  },
)

export type User = InferSchemaType<typeof userSchema>

const BaseUserModel = model('User', userSchema)

export class UserSchema extends BaseUserModel {}`}</Code>
        <List>
          <li>
            <code>timestamps</code> adds <code>createdAt</code> and{" "}
            <code>updatedAt</code> automatically.
          </li>
          <li>
            <code>select: false</code> hides <code>password</code> from queries
            unless you ask for it with <code>select('+password')</code>.
          </li>
          <li>
            <code>InferSchemaType</code> derives a TypeScript type from the
            schema, so you do not maintain a separate interface.
          </li>
          <li>
            <code>unique: true</code> creates a unique index. It is not a
            validator, so a duplicate fails when MongoDB rejects the write.
          </li>
        </List>

        <H>Register the model in a module</H>
        <P>
          Register the model class with <code>value()</code>, then describe the
          service constructor with <code>bind()</code>. The container injects
          the model class itself, not a new instance.
        </P>
        <Code lang="ts">{`// src/modules/users/users.module.ts
import { bind, DIModule, value } from 'lykosjs'

import { UserSchema } from './schemas/user.schema'
import { UsersService } from './users.service'
import { UsersController } from './users.controller'

export class UsersModule extends DIModule {
  override providers = [
    value(UserSchema),
    bind(UsersService, UserSchema),
  ]

  override controllers = [bind(UsersController, UsersService)]
}`}</Code>

        <H>Write the service</H>
        <P>
          The service performs the queries and converts failures into HTTP
          exceptions. Check that an id is a valid ObjectId before you query with
          it.
        </P>
        <Code lang="ts">{`// src/modules/users/users.service.ts
import { isValidObjectId } from 'mongoose'
import { NotFoundException } from 'lykosjs'

import type { User, UserSchema } from './schemas/user.schema'
import { toHttpException } from '../../utilities/mongoose-errors'

export interface CreateUserInput {
  email: string
  name: string
  password: string
}

export type UpdateUserInput = Partial<Omit<CreateUserInput, 'password'>>

export class UsersService {
  constructor(private readonly userModel: typeof UserSchema) {}

  async create(input: CreateUserInput) {
    try {
      const user = await this.userModel.create(input)

      return user.toJSON()
    } catch (error) {
      throw toHttpException(error)
    }
  }

  async findAll(page = 1, limit = 10) {
    const [users, total] = await Promise.all([
      this.userModel
        .find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      this.userModel.countDocuments(),
    ])

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) {
      throw new NotFoundException('User not found')
    }

    const user = await this.userModel.findById(id).lean()

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }

  async update(id: string, input: UpdateUserInput) {
    if (!isValidObjectId(id)) {
      throw new NotFoundException('User not found')
    }

    try {
      const user = await this.userModel
        .findByIdAndUpdate(id, input, { new: true, runValidators: true })
        .lean()

      if (!user) {
        throw new NotFoundException('User not found')
      }

      return user
    } catch (error) {
      throw toHttpException(error)
    }
  }

  async delete(id: string) {
    if (!isValidObjectId(id)) {
      throw new NotFoundException('User not found')
    }

    const user = await this.userModel.findByIdAndDelete(id).lean()

    if (!user) {
      throw new NotFoundException('User not found')
    }
  }
}`}</Code>
        <Note title="Update validators are off by default" type="warning">
          Query helpers such as <code>findByIdAndUpdate()</code> do not run
          schema validators unless you pass{" "}
          <code>{`{ runValidators: true }`}</code>. Without it, an update can
          store a value that <code>create()</code> would have rejected. Also
          pass <code>{`{ new: true }`}</code> to receive the updated document
          instead of the old one.
        </Note>

        <H>lean() and documents</H>
        <P>
          A normal query returns Mongoose documents. They carry change tracking,
          virtuals, methods and <code>save()</code>, which makes them heavier.
          Add <code>lean()</code> to receive plain JavaScript objects instead.
        </P>
        <List>
          <li>
            Use <code>lean()</code> for read-only endpoints. It is faster and
            uses less memory.
          </li>
          <li>
            Use documents when you need to modify and call <code>save()</code>,
            or when you rely on virtuals and instance methods.
          </li>
        </List>
        <P>
          A lean result is a plain object, so it is already safe to serialize,
          cache and return to clients.
        </P>

        <H>Use it from a controller</H>
        <P>
          Validate the request body with the Validator, call the service and
          return the response.
        </P>
        <Code lang="ts">{`import { defineSchema, Validator, type ContextHandler } from 'lykosjs'
import type { UsersService } from './users.service'

export const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.text().trim().lowercase().email().required(),
  password: Validator.string(8, 100).required(),
})

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  readonly create: ContextHandler = async (ctx, reply) => {
    const body = await ctx.json<{
    name: string,
    email: string,
    password: string
    }>()

    const result = Validator.validate(body, CreateUserRule)

    if (!result.valid) {
      return reply.UnprocessableContent({
        message: 'Validation failed',
        errors: result.errors,
      })
    }

    const user = await this.usersService.create(result.data)

    return reply.Created({ data: user })
  }

  readonly findOne: ContextHandler = async (ctx, reply) => {
    return reply.OK({ data: await this.usersService.findOne(ctx.params.id) })
  }
}`}</Code>
        <Note title="Hash passwords before saving" type="warning">
          The schema stores whatever string you give it. Hash passwords with a
          dedicated password hashing function before calling{" "}
          <code>create()</code>, and never return the field in a response.
        </Note>

        <H>Map Mongoose errors to HTTP errors</H>
        <P>
          Mongoose and the MongoDB driver throw their own errors. Convert the
          ones that describe a client problem and let everything else propagate.
        </P>
        <Code lang="ts">{`// src/utilities/mongoose-errors.ts
import { Error as MongooseError } from 'mongoose'
import {
  BadRequestException,
  ConflictException,
  UnprocessableEntityException,
} from 'lykosjs'

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code: unknown }).code === 11000
  )
}

export function toHttpException(error: unknown): unknown {
  if (error instanceof MongooseError.ValidationError) {
    const errors = Object.fromEntries(
      Object.entries(error.errors).map(([path, item]) => [
        path,
        [item.message],
      ]),
    )

    return new UnprocessableEntityException({
      message: 'Validation failed',
      errors,
    })
  }

  if (error instanceof MongooseError.CastError) {
    return new BadRequestException('Invalid value for ' + error.path)
  }

  if (isDuplicateKeyError(error)) {
    return new ConflictException('Resource already exists')
  }

  return error
}`}</Code>
        <P>
          MongoDB reports a duplicate value in a unique index with the error
          code <code>11000</code>.
        </P>

        <H>Relations and populate</H>
        <P>
          MongoDB does not join collections for you. Store a reference with{" "}
          <code>ref</code>, and ask Mongoose to load the referenced document
          with <code>populate()</code>.
        </P>
        <Code lang="ts">{`import { Schema, model, type Types } from 'mongoose'

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
)

export const PostModel = model('Post', postSchema)

// Load posts together with a few author fields
const posts = await this.postModel
  .find()
  .populate('author', 'name email')
  .lean()`}</Code>
        <P>
          Select only the fields you need in <code>populate()</code>. If the
          referenced document was deleted, the populated field is{" "}
          <code>null</code>, so check it before reading from it.
        </P>

        <H>Transactions</H>
        <P>
          Multi-document transactions require a replica set. MongoDB Atlas
          provides one, and a local server must be started as a single-node
          replica set. Pass the session to every operation inside the
          transaction.
        </P>
        <Code lang="ts">{`import mongoose from 'mongoose'

async createWithPost(input: CreateUserInput, title: string) {
  const session = await mongoose.startSession()

  try {
    let created: User | undefined

    await session.withTransaction(async () => {
      const [user] = await this.userModel.create([input], { session })

      await this.postModel.create(
        [{ title, author: user._id }],
        { session },
      )

      created = user.toJSON()
    })

    return created
  } finally {
    await session.endSession()
  }
}`}</Code>
        <Note title="Pass the session to every query" type="warning">
          An operation without <code>{`{ session }`}</code> runs outside the
          transaction. When you create documents inside a transaction, pass an
          array to <code>create()</code> so you can provide the options object.
        </Note>

        <H>Indexes</H>
        <P>
          Declare indexes on the schema for the fields you filter and sort by.
        </P>
        <Code lang="ts">{`userSchema.index({ role: 1, createdAt: -1 })`}</Code>
        <P>
          By default Mongoose builds missing indexes when the application
          starts. On a large collection this can slow startup. In production,
          disable automatic index creation and build indexes in a deployment
          step instead.
        </P>
        <Code lang="ts">{`const userSchema = new Schema(definition, {
  autoIndex: process.env.NODE_ENV !== 'production',
})

// In a deployment script
await UserSchema.syncIndexes()`}</Code>

        <H>Testing</H>
        <P>
          Test services against an in-memory MongoDB server. It runs a real
          MongoDB engine, so queries, validators and indexes behave as in
          production, without a separate database.
        </P>
        <Code lang="bash">{`bun add -d mongodb-memory-server`}</Code>
        <Code lang="ts">{`import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'bun:test'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { NotFoundException } from 'lykosjs'

import { UserSchema } from '../schemas/user.schema'
import { UsersService } from '../users.service'

let server: MongoMemoryServer
const service = new UsersService(UserSchema)

describe('UsersService', () => {
  beforeAll(async () => {
    server = await MongoMemoryServer.create()
    await mongoose.connect(server.getUri())
  })

  afterAll(async () => {
    await mongoose.disconnect()
    await server.stop()
  })

  beforeEach(async () => {
    await UserSchema.deleteMany({})
  })

  it('creates and reads a user', async () => {
    const created = await service.create({
      name: 'Zen',
      email: 'ZEN@example.com',
      password: 'hashed-password',
    })

    const found = await service.findOne(String(created._id))

    expect(found.email).toBe('zen@example.com')
  })

  it('throws NotFoundException for an invalid id', async () => {
    await expect(service.findOne('not-an-id')).rejects.toBeInstanceOf(
      NotFoundException,
    )
  })
})`}</Code>
        <P>The first run downloads a MongoDB binary, so it can take a while.</P>

        <H>Common mistakes</H>
        <Code lang="ts">{`// Incorrect: querying with an id that is not a valid ObjectId
await this.userModel.findById('abc') // throws a CastError

// Correct
if (!isValidObjectId(id)) throw new NotFoundException('User not found')

// Incorrect: update validators never run
await this.userModel.findByIdAndUpdate(id, input)

// Correct
await this.userModel.findByIdAndUpdate(id, input, {
  new: true,
  runValidators: true,
})

// Incorrect: returning documents that contain secrets
const user = await this.userModel.findOne({ email }).select('+password')
return user

// Correct: never return the password field
const user = await this.userModel.findOne({ email }).lean()

// Incorrect: registering an instance
override providers = [value(new UserSchema())]

// Correct: register the model class
override providers = [value(UserSchema)]

// Incorrect: reading a populated field that may be null
return post.author.name

// Correct
return post.author?.name ?? null`}</Code>

        <H>Best practices</H>
        <List>
          <li>Open the connection before the server starts listening.</li>
          <li>Keep queries in services, not in controllers.</li>
          <li>
            Validate request input with the Validator, and rely on the schema as
            a second line of defense.
          </li>
          <li>
            Use <code>lean()</code> for read paths and always run update
            validators.
          </li>
          <li>
            Check ids with <code>isValidObjectId()</code> before querying.
          </li>
          <li>
            Hide sensitive fields with <code>select: false</code>.
          </li>
          <li>Turn off automatic index creation in production.</li>
          <li>Disconnect during shutdown.</li>
        </List>

        <Note title="The schema is not your API" type="tip">
          Keep the database shape and the response shape separate. Pick the
          fields you return explicitly instead of sending whole documents, so a
          new field in the schema never leaks to clients by accident.
        </Note>
      </>
    ),
  },

  caching: {
    title: "Caching",
    eyebrow: "DATA",
    description:
      "Speed up your API with an in-memory or Redis cache, read-through helpers, cache invalidation, HTTP cache headers, ETags and a response cache middleware.",
    body: (
      <>
        <H>Overview</H>
        <P>
          Caching stores the result of expensive work so the next request can
          reuse it. A good cache lowers database load and response time. A bad
          one serves stale or private data, so it helps to be deliberate about
          what you cache and for how long.
        </P>
        <P>
          LykosJS v1.0.0 does not ship a cache package. This page builds a small
          cache from the framework's own primitives: a provider registered with
          dependency injection, route middleware, and the standard Response
          object. You can use the same design with an in-memory store or Redis.
        </P>
        <P>There are three layers you can combine:</P>
        <List>
          <li>
            <b>Application cache:</b> your services store query results in
            memory or in Redis.
          </li>
          <li>
            <b>Response cache:</b> a middleware stores entire responses for
            public GET routes.
          </li>
          <li>
            <b>HTTP caching:</b> headers and ETags let browsers and CDNs reuse
            responses without calling your server.
          </li>
        </List>

        <H>Design the cache</H>
        <P>
          Start with a small abstract class that describes where entries live.
          The rest of the application depends on this contract, so you can swap
          the store without touching your services.
        </P>
        <Code lang="ts">{`// src/cache/cache.store.ts
export abstract class CacheStore {
  abstract get<T>(key: string): Promise<T | undefined>
  abstract set(key: string, value: unknown, ttlSeconds: number): Promise<void>
  abstract delete(...keys: string[]): Promise<void>
  abstract deleteByPrefix(prefix: string): Promise<void>
}`}</Code>

        <H>In-memory store</H>
        <P>
          The memory store keeps entries in a <code>Map</code> inside the
          process. It expires entries lazily when they are read, sweeps expired
          entries periodically, and evicts the least recently used entry when it
          reaches its size limit.
        </P>
        <Code lang="ts">{`// src/cache/memory-cache.store.ts
import { CacheStore } from './cache.store'

interface Entry {
  value: unknown
  expiresAt: number
}

export class MemoryCacheStore extends CacheStore {
  private readonly entries = new Map<string, Entry>()
  private readonly maxEntries = 1000
  private readonly sweeper: ReturnType<typeof setInterval>

  constructor() {
    super()

    this.sweeper = setInterval(() => this.sweep(), 60_000)
    this.sweeper.unref()
  }

  async get<T>(key: string): Promise<T | undefined> {
    const entry = this.entries.get(key)

    if (!entry) return undefined

    if (entry.expiresAt <= Date.now()) {
      this.entries.delete(key)
      return undefined
    }

    // Move the entry to the end so it counts as recently used.
    this.entries.delete(key)
    this.entries.set(key, entry)

    return entry.value as T
  }

  async set(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    this.entries.delete(key)
    this.entries.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    })

    while (this.entries.size > this.maxEntries) {
      const oldest = this.entries.keys().next().value

      if (oldest === undefined) break

      this.entries.delete(oldest)
    }
  }

  async delete(...keys: string[]): Promise<void> {
    for (const key of keys) this.entries.delete(key)
  }

  async deleteByPrefix(prefix: string): Promise<void> {
    for (const key of this.entries.keys()) {
      if (key.startsWith(prefix)) this.entries.delete(key)
    }
  }

  dispose() {
    clearInterval(this.sweeper)
    this.entries.clear()
  }

  private sweep() {
    const now = Date.now()

    for (const [key, entry] of this.entries) {
      if (entry.expiresAt <= now) this.entries.delete(key)
    }
  }
}`}</Code>
        <Note title="Memory is per process" type="warning">
          Each application instance has its own memory cache. If you run several
          instances, a write that invalidates the cache in one instance does not
          reach the others. Use Redis when more than one instance serves
          traffic.
        </Note>

        <H>The cache service</H>
        <P>
          <code>CacheService</code> is what your code uses. It adds the most
          useful helper, <code>remember()</code>: return the cached value when
          it exists, otherwise run a loader, store its result and return it.
        </P>
        <Code lang="ts">{`// src/cache/cache.service.ts
import type { CacheStore } from './cache.store'

interface Envelope<T> {
  v: T
}

export class CacheService {
  private readonly pending = new Map<string, Promise<unknown>>()

  constructor(private readonly store: CacheStore) {}

  async get<T>(key: string): Promise<T | undefined> {
    const entry = await this.store.get<Envelope<T>>(key)

    return entry === undefined ? undefined : entry.v
  }

  async set<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
    await this.store.set(key, { v: value }, ttlSeconds)
  }

  async delete(...keys: string[]): Promise<void> {
    await this.store.delete(...keys)
  }

  async deleteByPrefix(prefix: string): Promise<void> {
    await this.store.deleteByPrefix(prefix)
  }

  async remember<T>(
    key: string,
    ttlSeconds: number,
    loader: () => Promise<T>,
  ): Promise<T> {
    const hit = await this.store.get<Envelope<T>>(key)

    if (hit !== undefined) return hit.v

    // Share one in-flight load between concurrent callers.
    const running = this.pending.get(key) as Promise<T> | undefined

    if (running) return running

    const task = (async () => {
      const value = await loader()

      if (value !== undefined) {
        await this.store.set(key, { v: value }, ttlSeconds)
      }

      return value
    })().finally(() => this.pending.delete(key))

    this.pending.set(key, task)

    return task
  }
}`}</Code>
        <P>Two details make this safer:</P>
        <List>
          <li>
            Values are wrapped in an envelope. That way a cached{" "}
            <code>null</code> is a hit, and only a missing entry is a miss.
          </li>
          <li>
            Concurrent calls for the same key share one loader. Without this,
            when a popular entry expires, many requests hit the database at the
            same time (a cache stampede).
          </li>
        </List>
        <P>
          If the loader throws, nothing is stored and the pending entry is
          cleared, so the next call tries again.
        </P>

        <H>Register the cache as a module</H>
        <P>
          Create a module that provides the store and the service, and exports
          the service. Because the service constructor takes a{" "}
          <code>CacheStore</code>, you choose the implementation in one line.
        </P>
        <Code lang="ts">{`// src/cache/cache.module.ts
import { bind, DIModule } from 'lykosjs'

import { CacheService } from './cache.service'
import { MemoryCacheStore } from './memory-cache.store'

export class CacheModule extends DIModule {
  override providers = [
    MemoryCacheStore,
    bind(CacheService, MemoryCacheStore),
  ]

  override exports = [CacheService]
}`}</Code>
        <P>
          Import the module in every feature module that needs caching, and
          inject <code>CacheService</code> next to your other dependencies.
        </P>
        <Code lang="ts">{`// src/modules/users/users.module.ts
import { bind, DIModule, value } from 'lykosjs'

import { CacheModule } from '../../cache/cache.module'
import { CacheService } from '../../cache/cache.service'
import { UserSchema } from './schemas/user.schema'
import { UsersService } from './users.service'

export class UsersModule extends DIModule {
  override imports = [CacheModule]

  override providers = [
    value(UserSchema),
    bind(UsersService, UserSchema, CacheService),
  ]
}`}</Code>

        <H>Cache in a service</H>
        <P>
          Wrap the expensive read in <code>remember()</code>, and delete the
          affected keys whenever the data changes.
        </P>
        <Code lang="ts">{`// src/modules/users/users.service.ts
import { NotFoundException } from 'lykosjs'
import type { CacheService } from '../../cache/cache.service'
import type { UserSchema } from './schemas/user.schema'

const TTL = 60

const keys = {
  one: (id: string) => 'users:one:' + id,
  list: (page: number, limit: number) => 'users:list:' + page + ':' + limit,
  listPrefix: 'users:list:',
}

export class UsersService {
  constructor(
    private readonly userSchema: typeof UserSchema,
    private readonly cache: CacheService,
  ) {}

  async findOne(id: string) {
    return this.cache.remember(keys.one(id), TTL, async () => {
      const user = await this.userSchema.findByPk(id)

      if (!user) {
        throw new NotFoundException('User not found')
      }

      // Cache plain data, not a model instance.
      return user.toJSON()
    })
  }

  async findAll(page: number, limit: number) {
    return this.cache.remember(keys.list(page, limit), TTL, async () => {
      const { count, rows } = await this.userSchema.findAndCountAll({
        limit,
        offset: (page - 1) * limit,
      })

      return { total: count, users: rows.map((row) => row.toJSON()) }
    })
  }

  async update(id: string, input: Record<string, unknown>) {
    const user = await this.userSchema.findByPk(id)

    if (!user) {
      throw new NotFoundException('User not found')
    }

    await user.update(input)

    // The record changed, so drop the entry and every cached list.
    await this.cache.delete(keys.one(id))
    await this.cache.deleteByPrefix(keys.listPrefix)

    return user.toJSON()
  }
}`}</Code>
        <Note title="Cache plain data" type="tip">
          Store the result of <code>toJSON()</code> or <code>lean()</code>, not
          an ORM instance. Instances carry connections and internal state that
          do not belong in a cache, and they cannot be serialized into Redis.
        </Note>

        <H>Name keys carefully</H>
        <P>
          A key must identify exactly one piece of data. Build keys in one
          place, as in the <code>keys</code> object above, and follow a
          consistent shape.
        </P>
        <List>
          <li>
            Start with a namespace, such as <code>users:</code>, so you can
            delete a whole group by prefix.
          </li>
          <li>
            Include every input that changes the result: id, page, limit,
            filters and sort order.
          </li>
          <li>
            Add a version to the namespace, for example <code>users:v2:</code>,
            when the shape of the cached data changes. Old entries then stop
            matching and expire on their own.
          </li>
        </List>

        <H>Use Redis for multiple instances</H>
        <P>
          A Redis store shares one cache between all application instances. This
          example uses <code>ioredis</code>, which runs on Bun. Values are
          stored as JSON.
        </P>
        <Code lang="bash">{`bun add ioredis`}</Code>
        <Code lang="ts">{`// src/cache/redis-cache.store.ts
import Redis from 'ioredis'
import { CacheStore } from './cache.store'

export class RedisCacheStore extends CacheStore {
  private readonly redis = new Redis(process.env.REDIS_URL!)

  async get<T>(key: string): Promise<T | undefined> {
    const raw = await this.redis.get(key)

    return raw === null ? undefined : (JSON.parse(raw) as T)
  }

  async set(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    await this.redis.set(key, JSON.stringify(value), 'EX', ttlSeconds)
  }

  async delete(...keys: string[]): Promise<void> {
    if (keys.length > 0) await this.redis.del(...keys)
  }

  async deleteByPrefix(prefix: string): Promise<void> {
    const stream = this.redis.scanStream({ match: prefix + '*', count: 100 })

    for await (const keys of stream as AsyncIterable<string[]>) {
      if (keys.length > 0) await this.redis.del(...keys)
    }
  }

  async close() {
    await this.redis.quit()
  }
}`}</Code>
        <Code lang="env">{`REDIS_URL=redis://localhost:6379`}</Code>
        <P>Switching stores is a one-line change in the cache module:</P>
        <Code lang="ts">{`override providers = [
  RedisCacheStore,
  bind(CacheService, RedisCacheStore),
]`}</Code>
        <Note title="JSON changes some types" type="warning">
          Redis stores text, so a <code>Date</code> comes back as an ISO string
          and <code>undefined</code> values disappear. Keep cached values
          simple, or convert fields when you read them. The memory store returns
          objects as they were stored, so test with the store you use in
          production.
        </Note>
        <Note title="Use SCAN, not KEYS" type="info">
          <code>deleteByPrefix</code> uses <code>scanStream</code>, which
          iterates in small batches. The <code>KEYS</code> command blocks Redis
          while it scans the whole keyspace and should not be used in
          production.
        </Note>

        <H>HTTP cache headers</H>
        <P>
          For public data that rarely changes, let browsers and CDNs cache the
          response. Set <code>Cache-Control</code> with{" "}
          <code>reply.header()</code> before the response helper.
        </P>
        <Code lang="ts">{`app.GET('/api/countries', async (ctx, reply) => {
  const countries = await countriesService.findAll()

  return reply
    .header('cache-control', 'public, max-age=3600')
    .OK({ data: countries })
})`}</Code>
        <P>Pick the directive that matches the data:</P>
        <List>
          <li>
            <code>public, max-age=3600</code>: any cache may store it for an
            hour.
          </li>
          <li>
            <code>private, max-age=60</code>: only the user's own browser may
            store it.
          </li>
          <li>
            <code>no-store</code>: nothing may store it. Use it for sensitive
            responses.
          </li>
        </List>
        <Code lang="ts">{`return reply
  .header('cache-control', 'no-store')
  .OK({ data: profile })`}</Code>
        <Note title="Personal data must not be public" type="warning">
          Never mark a response that depends on the logged-in user as{" "}
          <code>public</code>. A shared cache or CDN could serve one user's data
          to another.
        </Note>

        <H>ETags and conditional requests</H>
        <P>
          An ETag is a fingerprint of the response body. The client sends it
          back in <code>If-None-Match</code>, and when nothing changed you
          answer with an empty <code>304 Not Modified</code>, which saves
          bandwidth.
        </P>
        <Code lang="ts">{`// src/cache/etag.ts
import type { Context } from 'lykosjs'

export function jsonWithETag(ctx: Context, data: unknown): Response {
  const body = JSON.stringify(data)

  const etag =
    '"' + new Bun.CryptoHasher('sha1').update(body).digest('hex') + '"'

  const headers = {
    etag,
    'cache-control': 'private, max-age=0, must-revalidate',
  }

  if (ctx.headers.get('if-none-match') === etag) {
    return new Response(null, { status: 304, headers })
  }

  return new Response(body, {
    status: 200,
    headers: { ...headers, 'content-type': 'application/json; charset=utf-8' },
  })
}`}</Code>
        <Code lang="ts">{`app.GET('/api/settings', async (ctx) => {
  const settings = await settingsService.read()

  return jsonWithETag(ctx, { data: settings })
})`}</Code>
        <P>
          The handler still builds the body, so you save transfer time, not
          server work. This helper compares one exact ETag. It does not handle
          weak validators or a list of several ETags in the header.
        </P>

        <H>Response cache middleware</H>
        <P>
          For public, read-only routes, a middleware can store the whole
          response and replay it without running the handler. The route's
          middleware pipeline lets you attach it to a single route or a group.
        </P>
        <Code lang="ts">{`// src/cache/cache-response.middleware.ts
import type { ContextMiddleware } from 'lykosjs'
import type { CacheService } from './cache.service'

interface CachedResponse {
  status: number
  contentType: string
  body: string
}

export function cacheResponse(
  cache: CacheService,
  options: { ttl: number },
): ContextMiddleware {
  return async (ctx, reply, next) => {
    const cacheable =
      ctx.method === 'GET' &&
      !ctx.headers.has('authorization') &&
      !ctx.headers.has('cookie')

    if (!cacheable) return next()

    const key = 'http:' + ctx.path + ctx.url.search
    const hit = await cache.get<CachedResponse>(key)

    if (hit) {
      return new Response(hit.body, {
        status: hit.status,
        headers: {
          'content-type': hit.contentType,
          'x-cache': 'HIT',
        },
      })
    }

    const response = await next()

    if (response.status === 200) {
      await cache.set<CachedResponse>(
        key,
        {
          status: response.status,
          contentType:
            response.headers.get('content-type') ?? 'application/json',
          body: await response.clone().text(),
        },
        options.ttl,
      )
    }

    return response
  }
}`}</Code>
        <P>
          Attach it where the router is defined. The router receives{" "}
          <code>CacheService</code> through its constructor like any other
          dependency.
        </P>
        <Code lang="ts">{`this.app.group('/api/countries', (group) => {
  group.GET('/', this.controller.findAll)
  group.GET('/:code', this.controller.findOne)
}, cacheResponse(this.cache, { ttl: 300 }))`}</Code>
        <Note
          title="Only cache responses that are the same for everyone"
          type="warning"
        >
          The middleware skips requests that carry credentials, but it cannot
          know what else changes your response, such as a language header. Use
          it for genuinely public data, and include any varying input in the
          key.
        </Note>
        <Note title="Query strings create many keys" type="info">
          The key includes the query string, so a client can create endless
          entries by changing a parameter. The memory store's size limit
          protects memory, but set a short TTL and consider normalizing or
          allowing only known parameters.
        </Note>

        <H>Invalidation strategies</H>
        <P>
          Invalidation is the hard part of caching. Choose the simplest strategy
          that keeps your data correct enough.
        </P>
        <List>
          <li>
            <b>Time to live:</b> let entries expire. Simple and safe, but data
            can be stale until the TTL ends.
          </li>
          <li>
            <b>Delete on write:</b> remove the affected keys right after a
            successful create, update or delete, as the service above does.
          </li>
          <li>
            <b>Prefix deletion:</b> remove every list that could contain the
            changed record with <code>deleteByPrefix()</code>.
          </li>
          <li>
            <b>Versioned namespaces:</b> bump the version in the key prefix to
            make every old entry unreachable at once.
          </li>
        </List>
        <P>
          Delete after the write succeeds, not before. If you delete first and
          the write fails, you evict a perfectly good entry for nothing, and a
          concurrent read can store the old value again.
        </P>
        <Note title="Add a little jitter to long TTLs" type="tip">
          If many entries are created together with the same TTL, they also
          expire together and your database receives a burst of queries. Add a
          small random amount to the TTL when you cache many similar entries.
        </Note>

        <H>Test the cache</H>
        <P>
          Bun's <code>setSystemTime()</code> moves the clock, so you can test
          expiration without waiting.
        </P>
        <Code lang="ts">{`import { afterEach, beforeEach, describe, expect, it, mock, setSystemTime } from 'bun:test'
import { CacheService } from '../cache.service'
import { MemoryCacheStore } from '../memory-cache.store'

describe('CacheService', () => {
  let store: MemoryCacheStore
  let cache: CacheService

  beforeEach(() => {
    setSystemTime(new Date('2026-01-01T00:00:00Z'))
    store = new MemoryCacheStore()
    cache = new CacheService(store)
  })

  afterEach(() => {
    store.dispose()
    setSystemTime()
  })

  it('runs the loader once while the entry is fresh', async () => {
    const loader = mock(async () => 'value')

    await cache.remember('key', 60, loader)
    await cache.remember('key', 60, loader)

    expect(loader).toHaveBeenCalledTimes(1)
  })

  it('reloads after the entry expires', async () => {
    const loader = mock(async () => 'value')

    await cache.remember('key', 60, loader)

    setSystemTime(new Date('2026-01-01T00:01:01Z'))

    await cache.remember('key', 60, loader)

    expect(loader).toHaveBeenCalledTimes(2)
  })

  it('shares one load between concurrent callers', async () => {
    const loader = mock(async () => 'value')

    await Promise.all([
      cache.remember('key', 60, loader),
      cache.remember('key', 60, loader),
      cache.remember('key', 60, loader),
    ])

    expect(loader).toHaveBeenCalledTimes(1)
  })

  it('caches null as a real value', async () => {
    const loader = mock(async () => null)

    await cache.remember('key', 60, loader)
    await cache.remember('key', 60, loader)

    expect(loader).toHaveBeenCalledTimes(1)
  })
})`}</Code>

        <H>Common mistakes</H>
        <Code lang="ts">{`// Incorrect: caching a user-specific response under a shared key
await cache.remember('profile', 60, () => loadProfile(ctx.user.id))

// Correct: include the user in the key
await cache.remember('profile:' + ctx.user.id, 60, () => loadProfile(ctx.user.id))

// Incorrect: forgetting to invalidate after a write
await user.update(input)
return user

// Correct
await user.update(input)
await this.cache.delete(keys.one(id))
await this.cache.deleteByPrefix(keys.listPrefix)

// Incorrect: caching a model instance
return this.cache.remember(key, 60, () => this.userSchema.findByPk(id))

// Correct
return this.cache.remember(key, 60, async () => {
  const user = await this.userSchema.findByPk(id)
  return user ? user.toJSON() : null
})

// Incorrect: no expiry
await cache.set(key, value, 0)

// Correct: always choose a TTL that matches how fresh the data must be
await cache.set(key, value, 60)

// Incorrect: using KEYS to find entries in Redis
await redis.keys('users:*')

// Correct: iterate with SCAN
redis.scanStream({ match: 'users:*', count: 100 })`}</Code>

        <H>Best practices</H>
        <List>
          <li>
            Measure first. Cache the queries that are slow or frequent, not
            everything.
          </li>
          <li>
            Keep a TTL on every entry, and choose it from how stale the data may
            be.
          </li>
          <li>
            Build keys in one place and include every input that changes the
            result.
          </li>
          <li>Cache plain, serializable data.</li>
          <li>
            Invalidate after a write succeeds, and remove cached lists with a
            prefix.
          </li>
          <li>Use Redis as soon as more than one application instance runs.</li>
          <li>
            Never cache secrets, tokens or personal data in a shared or public
            cache.
          </li>
          <li>
            Treat the cache as optional. If it is empty or unavailable, the
            application must still return correct data from the source.
          </li>
        </List>

        <Note title="A cache is an optimization, not a data store" type="tip">
          Anything you put in the cache can disappear at any moment because of
          expiry, eviction or a restart. Keep the source of truth in your
          database and write code that works, only slower, without the cache.
        </Note>
      </>
    ),
  },

  jwt: {
    title: "JWT integration",
    eyebrow: "SECURITY",
    description:
      "Implement token-based authentication with access and refresh tokens, cryptographic signing, strict verification, token rotation, and built-in header extraction.",
    body: (
      <>
        <H>Overview</H>
        <P>
          <code>@lykosjs/jwt</code> is the official JWT management package in
          the LykosJS ecosystem. It provides a TypeScript-first API for issuing,
          verifying, and refreshing JSON Web Tokens without requiring you to
          implement token management yourself.
        </P>
        <P>
          The package separates access and refresh tokens, each with its own
          signing secret and expiration time. It also enforces token type
          separation, pins the configured signing algorithm, and supports
          optional issuer and audience validation.
        </P>
        <P>
          You can use it independently in any compatible JavaScript runtime or
          integrate it directly into a LykosJS application.
        </P>

        <H>Installation</H>
        <Code lang="bash">{`bun add @lykosjs/jwt`}</Code>
        <P>
          The package declares <code>lykosjs</code> as a peer dependency because
          it uses the framework's <code>HttpError</code> for authentication
          failures. Install both packages when using it in a LykosJS
          application.
        </P>
        <Code lang="bash">{`bun add lykosjs @lykosjs/jwt`}</Code>
        <P>The package can also be installed with npm:</P>
        <Code lang="bash">{`npm install @lykosjs/jwt`}</Code>

        <H>Configure JwtManager</H>
        <P>
          Create a <code>JwtManager</code> instance to configure how your
          application signs and verifies tokens. The configuration requires
          separate secrets for access and refresh tokens.
        </P>
        <Code>{`import { JwtManager } from '@lykosjs/jwt'

interface AuthPayload extends Record<string, unknown> {
  id: number
  role: 'user' | 'admin'
}

const jwt = new JwtManager<AuthPayload>({
  accessToken: {
    secret: process.env.ACCESS_SECRET!,
    expiresIn: '15m',
  },
  refreshToken: {
    secret: process.env.REFRESH_SECRET!,
    expiresIn: '30d',
  },
  issuer: 'my-api',
  audience: 'my-app',
})`}</Code>
        <P>
          The generic <code>AuthPayload</code> defines the expected application
          payload type. This gives you typed payloads when signing and verifying
          tokens instead of relying on untyped objects.
        </P>
        <P>
          The constructor validates the token configuration. It throws{" "}
          <code>HttpError(500)</code> when a secret is missing, when both
          secrets are identical, or when a secret does not meet the configured
          minimum length.
        </P>

        <H>Access and refresh tokens</H>
        <P>
          JWT authentication uses two token types with different
          responsibilities:
        </P>
        <ul>
          <li>
            <strong>Access token:</strong> Used to authenticate requests to
            protected endpoints. It should have a short expiration time.
          </li>
          <li>
            <strong>Refresh token:</strong> Used to obtain a new access token
            pair after the current access token expires. It should have a longer
            expiration time and be stored more carefully.
          </li>
        </ul>
        <P>
          LykosJS JWT signs each token with its corresponding secret and
          identifies its token type during verification. A refresh token cannot
          be accepted as an access token, and an access token cannot be accepted
          as a refresh token.
        </P>

        <H>Signing tokens</H>
        <P>
          Use <code>signAccessToken()</code> and <code>signRefreshToken()</code>{" "}
          when you need to issue one token independently.
        </P>
        <Code>{`const accessToken = jwt.signAccessToken({
  id: 1,
  role: 'user',
})

const refreshToken = jwt.signRefreshToken({
  id: 1,
  role: 'user',
})`}</Code>
        <P>
          In most authentication flows, you can use <code>signPair()</code> to
          issue both tokens for the same payload in one operation.
        </P>
        <Code>{`const { accessToken, refreshToken } = jwt.signPair({
  id: 1,
  role: 'user',
})`}</Code>
        <P>
          The signing methods generate the token claims using the configured
          expiration, issuer, audience, and algorithm settings. Reserved claims
          such as <code>iat</code>, <code>exp</code>, <code>nbf</code>,{" "}
          <code>iss</code>, and <code>aud</code> supplied in the payload are
          ignored, preventing them from conflicting with the manager's
          configuration.
        </P>

        <H>Verify access tokens</H>
        <P>
          Use <code>verifyAccessToken()</code> to validate an access token
          without throwing an exception when verification fails.
        </P>
        <Code>{`const payload = jwt.verifyAccessToken(accessToken)

if (!payload) {
  return reply.Unauthorized({
    success: false,
    message: 'Invalid or expired access token.',
  })
}

return reply.OK({
  userId: payload.id,
  role: payload.role,
})`}</Code>
        <P>
          The <code>verifyAccessToken()</code> method returns the verified
          payload when the token is valid. It returns <code>null</code> when the
          token is invalid, expired, tampered with, or has the wrong token type.
          It never throws.
        </P>

        <H>Use assertion methods</H>
        <P>
          If you prefer exception-based authentication, use{" "}
          <code>assertAccessToken()</code>. It performs the same verification
          but throws <code>HttpError(401)</code> when the token is invalid.
        </P>
        <Code>{`const user = jwt.assertAccessToken(accessToken)

return reply.OK({
  userId: user.id,
  role: user.role,
})`}</Code>
        <P>The package provides matching methods for refresh tokens:</P>
        <Code>{`const accessPayload = jwt.verifyAccessToken(accessToken)
const refreshPayload = jwt.verifyRefreshToken(refreshToken)

const verifiedAccess = jwt.assertAccessToken(accessToken)
const verifiedRefresh = jwt.assertRefreshToken(refreshToken)`}</Code>
        <P>
          Both <code>assert*</code> methods accept <code>null</code> and{" "}
          <code>undefined</code>, making them convenient to use with the header
          extraction helpers. They throw <code>HttpError(401)</code> when
          verification fails.
        </P>

        <H>Refresh token rotation</H>
        <P>
          When an access token expires, the client can submit its refresh token
          to obtain a new pair. Use <code>refresh()</code> to verify the refresh
          token and issue a new access token and refresh token.
        </P>
        <Code>{`const nextPair = jwt.refresh(refreshToken)

return reply.OK({
  accessToken: nextPair.accessToken,
  refreshToken: nextPair.refreshToken,
})`}</Code>
        <P>
          The method returns a new pair after successful refresh verification.
          If the refresh token is invalid or expired, it throws{" "}
          <code>HttpError(401)</code>.
        </P>
        <Note title="Rotation is not automatic revocation" type="warning">
          Calling <code>refresh()</code> does not revoke the previous refresh
          token. The old token remains valid until it expires. If your
          application requires one-time refresh tokens or session revocation,
          maintain server-side session or token identifiers and validate them
          during each refresh operation.
        </Note>

        <H>Extract tokens from request headers</H>
        <P>
          The package includes helper functions to extract tokens from standard
          HTTP headers. These helpers only extract token values; they do not
          perform cryptographic verification.
        </P>

        <H>Bearer token extraction</H>
        <P>
          Use <code>extractBearerToken()</code> to read a token from the{" "}
          <code>Authorization</code> header using the Bearer authentication
          scheme.
        </P>
        <Code>{`import { extractBearerToken } from '@lykosjs/jwt'

const token = extractBearerToken(
  request.headers.get('authorization'),
)`}</Code>
        <P>
          It returns the extracted token or <code>null</code> if the header is
          missing or malformed.
        </P>

        <H>Cookie token extraction</H>
        <P>
          Use <code>extractCookieToken()</code> to retrieve a token from a named
          cookie.
        </P>
        <Code>{`import { extractCookieToken } from '@lykosjs/jwt'

const refreshToken = extractCookieToken(
  request.headers.get('cookie'),
  'refreshToken',
)`}</Code>
        <P>
          It returns the cookie value or <code>null</code> if the cookie is
          missing, empty, or malformed. The helper only reads the cookie value;
          pass the result to <code>verifyRefreshToken()</code> or{" "}
          <code>assertRefreshToken()</code> to validate it.
        </P>

        <H>Decode tokens</H>
        <P>
          The <code>decode()</code> method reads a token's payload without
          verifying its signature or validating its claims.
        </P>
        <Code>{`const payload = jwt.decode(token)`}</Code>
        <Note title="Never authenticate with decode()" type="warning">
          Decoding does not prove that a token is authentic, valid, or
          unmodified. Never use its result for authentication or authorization.
          Use it only for non-sensitive purposes, such as reading an expiration
          time on the client side.
        </Note>

        <H>Configuration reference</H>
        <P>
          <code>JwtManager</code> accepts a <code>JwtConfig</code> object with
          separate token settings and optional verification constraints.
        </P>
        <Code>{`export interface JwtConfig {
  accessToken: TokenConfig
  refreshToken: TokenConfig
  issuer?: string
  audience?: string
  algorithm?:
    | 'HS256'
    | 'HS384'
    | 'HS512'
    | 'RS256'
    | 'RS384'
    | 'RS512'
    | 'ES256'
    | 'ES384'
    | 'ES512'
  minSecretLength?: number
}

export interface TokenConfig {
  secret: string
  expiresIn?: string | number
}`}</Code>
        <P>
          The following table describes the available configuration options:
        </P>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>accessToken.secret</code>
              </td>
              <td>Required</td>
              <td>Secret used to sign and verify access tokens.</td>
            </tr>
            <tr>
              <td>
                <code>accessToken.expiresIn</code>
              </td>
              <td>
                <code>'15m'</code>
              </td>
              <td>Access token lifetime.</td>
            </tr>
            <tr>
              <td>
                <code>refreshToken.secret</code>
              </td>
              <td>Required</td>
              <td>Secret used to sign and verify refresh tokens.</td>
            </tr>
            <tr>
              <td>
                <code>refreshToken.expiresIn</code>
              </td>
              <td>
                <code>'30d'</code>
              </td>
              <td>Refresh token lifetime.</td>
            </tr>
            <tr>
              <td>
                <code>issuer</code>
              </td>
              <td>None</td>
              <td>
                Added as <code>iss</code> and required during verification.
              </td>
            </tr>
            <tr>
              <td>
                <code>audience</code>
              </td>
              <td>None</td>
              <td>
                Added as <code>aud</code> and required during verification.
              </td>
            </tr>
            <tr>
              <td>
                <code>algorithm</code>
              </td>
              <td>
                <code>'HS256'</code>
              </td>
              <td>The only algorithm accepted during verification.</td>
            </tr>
            <tr>
              <td>
                <code>minSecretLength</code>
              </td>
              <td>
                <code>32</code>
              </td>
              <td>
                Minimum secret length. Set to <code>0</code> to disable the
                length check.
              </td>
            </tr>
          </tbody>
        </table>
        <P>
          The <code>expiresIn</code> option accepts a duration string such as{" "}
          <code>'15m'</code> or <code>'30d'</code>, or a number representing
          seconds.
        </P>

        <H>Signing algorithms</H>
        <P>
          The default signing algorithm is <code>HS256</code>. You can configure
          another supported algorithm through the <code>algorithm</code> option.
          The configured algorithm is pinned during verification, meaning the
          verifier does not accept a different algorithm supplied by the token.
        </P>
        <Code>{`const jwt = new JwtManager({
  accessToken: {
    secret: process.env.ACCESS_SECRET!,
  },
  refreshToken: {
    secret: process.env.REFRESH_SECRET!,
  },
  algorithm: 'HS512',
})`}</Code>
        <P>
          Supported algorithms include <code>HS256</code>, <code>HS384</code>,{" "}
          <code>HS512</code>, <code>RS256</code>, <code>RS384</code>,{" "}
          <code>RS512</code>, <code>ES256</code>, <code>ES384</code>, and{" "}
          <code>ES512</code>.
        </P>

        <H>Security best practices</H>

        <H>1. Use strong, separate secrets</H>
        <P>
          Generate a different cryptographically random secret for each token
          type. By default, each secret must contain at least 32 characters.
        </P>
        <Code lang="bash">{`bun -e "console.log(crypto.randomBytes(32).toString('base64url'))"`}</Code>
        <P>
          Store the generated values in environment variables and never commit
          real secrets to version control.
        </P>
        <Code lang="env">{`ACCESS_SECRET=your_generated_access_secret
REFRESH_SECRET=your_generated_refresh_secret`}</Code>

        <H>2. Keep access tokens short-lived</H>
        <P>
          Use a short access token lifetime to limit the period in which a
          leaked access token can be used. Refresh tokens provide a way to
          obtain new access tokens without requiring the user to authenticate
          again.
        </P>

        <H>3. Store refresh tokens securely</H>
        <P>
          For browser applications, consider storing refresh tokens in{" "}
          <code>HttpOnly</code> and <code>Secure</code> cookies. This prevents
          client-side JavaScript from reading the cookie value and restricts
          transmission to secure connections.
        </P>

        <H>4. Understand refresh token revocation</H>
        <P>
          Token rotation alone does not invalidate previously issued refresh
          tokens. To support revocation, maintain server-side session or token
          identifiers and check their validity during refresh.
        </P>

        <H>5. Do not store sensitive information in payloads</H>
        <P>
          JWT payloads are signed, not encrypted. Anyone holding a token can
          read its payload. Store only the claims required by your application
          and never include passwords, private keys, or other sensitive
          information.
        </P>

        <H>Integration with LykosJS</H>
        <P>
          You can use <code>@lykosjs/jwt</code> directly inside LykosJS route
          handlers. The following example issues an access token in the response
          body and stores the refresh token in an HttpOnly cookie using{" "}
          <code>@lykosjs/cookie</code>.
        </P>
        <Code>{`import {
  JwtManager,
  extractBearerToken,
  extractCookieToken,
} from '@lykosjs/jwt'
import { CookieManager } from '@lykosjs/cookie'

const jwt = new JwtManager<{ id: number }>({
  accessToken: {
    secret: process.env.ACCESS_SECRET!,
  },
  refreshToken: {
    secret: process.env.REFRESH_SECRET!,
  },
})

// Login
app.POST('/auth/login', (ctx, reply) => {
  const { accessToken, refreshToken } = jwt.signPair({ id: 1 })

  const cookies = new CookieManager()

  cookies.set('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/auth',
    maxAge: 60 * 60 * 24 * 30,
  })

  return cookies.applyTo(reply.OK({ accessToken }))
})

// Protected route
app.GET('/me', (ctx, reply) => {
  const token = extractBearerToken(
    ctx.request.headers.get('authorization'),
  )

  const user = jwt.assertAccessToken(token)

  return reply.OK({ id: user.id })
})

// Refresh
app.POST('/auth/refresh', (ctx, reply) => {
  const token = extractCookieToken(
    ctx.request.headers.get('cookie'),
    'refreshToken',
  )

  const { accessToken, refreshToken } = jwt.refresh(token ?? '')

  const cookies = new CookieManager()

  cookies.set('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/auth',
    maxAge: 60 * 60 * 24 * 30,
  })

  return cookies.applyTo(reply.OK({ accessToken }))
})`}</Code>
        <P>
          In this flow, the login endpoint issues a token pair, the protected
          endpoint verifies the access token, and the refresh endpoint reads the
          refresh token from the cookie and issues a new pair.
        </P>
        <Note title="Error handling" type="info">
          The JWT manager throws <code>HttpError</code> for assertion and
          refresh failures. These exceptions must be converted into HTTP
          responses by your application's error handling. The example assumes
          your LykosJS error handling returns a standard <code>Response</code>.
        </Note>

        <H>API reference</H>
        <P>
          The following methods are available on <code>JwtManager</code>:
        </P>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>signAccessToken(payload)</code>
              </td>
              <td>Signs an access token.</td>
            </tr>
            <tr>
              <td>
                <code>signRefreshToken(payload)</code>
              </td>
              <td>Signs a refresh token.</td>
            </tr>
            <tr>
              <td>
                <code>signPair(payload)</code>
              </td>
              <td>Signs an access and refresh token pair.</td>
            </tr>
            <tr>
              <td>
                <code>verifyAccessToken(token)</code>
              </td>
              <td>
                Returns the verified payload or <code>null</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>verifyRefreshToken(token)</code>
              </td>
              <td>
                Returns the verified payload or <code>null</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>assertAccessToken(token)</code>
              </td>
              <td>
                Returns the payload or throws <code>HttpError(401)</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>assertRefreshToken(token)</code>
              </td>
              <td>
                Returns the payload or throws <code>HttpError(401)</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>refresh(token)</code>
              </td>
              <td>Verifies a refresh token and issues a new pair.</td>
            </tr>
            <tr>
              <td>
                <code>decode(token)</code>
              </td>
              <td>Decodes the payload without verifying the token.</td>
            </tr>
          </tbody>
        </table>
        <P>
          The package also exports <code>extractBearerToken()</code> and{" "}
          <code>extractCookieToken()</code> as standalone header extraction
          helpers.
        </P>

        <H>Testing</H>
        <P>
          The package uses Bun's test runner. Run the test suite from the
          package directory:
        </P>
        <Code lang="bash">{`bun test`}</Code>
        <P>
          The test suite covers constructor validation, secret rules, signing
          and verification, token type separation, algorithm pinning, tamper
          detection, expiration, issuer and audience checks, refresh rotation,
          and header extraction helpers.
        </P>
      </>
    ),
  },

  cookies: {
    title: "Cookie management",
    eyebrow: "SECURITY",
    description:
      "Manage HTTP cookies with secure defaults, signed values, secret rotation, input validation, and native LykosJS response integration.",
    body: (
      <>
        <H>Overview</H>
        <P>
          <code>@lykosjs/cookie</code> is the official cookie management package
          in the LykosJS ecosystem. It provides a TypeScript-first API for
          reading incoming cookies, creating outgoing cookies, deleting existing
          cookies, signing values, and applying cookie headers to HTTP
          responses.
        </P>
        <P>
          The package is designed around a single <code>CookieManager</code>
          instance that maintains the current cookie view separately from
          pending outgoing cookie changes. This allows you to read incoming
          values, update them, and prepare response headers using the same
          manager.
        </P>
        <P>
          It also includes HMAC-SHA256 signatures, support for signing secret
          rotation, cookie attribute validation, and protection against
          oversized incoming Cookie headers.
        </P>
        <P>
          You can use the package independently with the Fetch API or integrate
          it directly into LykosJS route handlers.
        </P>

        <H>Installation</H>
        <Code lang="bash">{`bun add @lykosjs/cookie`}</Code>
        <P>You can also install the package using npm, pnpm, or Yarn:</P>
        <Code lang="bash">{`npm install @lykosjs/cookie

# pnpm
pnpm add @lykosjs/cookie

# yarn
yarn add @lykosjs/cookie`}</Code>

        <H>Quick start</H>
        <P>
          Create a <code>CookieManager</code> to manage outgoing cookies. Use{" "}
          <code>set()</code> to create a cookie and <code>applyTo()</code> to
          attach its <code>Set-Cookie</code> header to a response.
        </P>
        <Code>{`import { CookieManager } from '@lykosjs/cookie'

const cookies = new CookieManager()

cookies.set('theme', 'dark', {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 3600,
})

const response = Response.json({
  message: 'Cookie created successfully',
})

return cookies.applyTo(response)`}</Code>
        <P>
          Each call to <code>set()</code> queues a serialized{" "}
          <code>Set-Cookie</code> header. The <code>applyTo()</code> method
          appends all pending cookie headers to the response while preserving
          existing response headers.
        </P>

        <H>Understanding CookieManager</H>
        <P>
          <code>CookieManager</code> is the main class used for cookie
          operations. It can be initialized with an incoming Cookie header or
          created without one when you only need to create outgoing cookies.
        </P>
        <Code>{`new CookieManager(
  cookieHeader?: string | null,
  options?: CookieManagerOptions,
)`}</Code>
        <P>
          The first argument represents the incoming <code>Cookie</code> header,
          not an outgoing <code>Set-Cookie</code> header.
        </P>
        <Code>{`// Create an empty manager
const outgoing = new CookieManager()

// Parse an incoming Cookie header
const incoming = new CookieManager(
  'theme=dark; language=en',
)`}</Code>

        <H>Initialize from a Request</H>
        <P>
          When working with Fetch API requests, use{" "}
          <code>CookieManager.fromRequest()</code> to initialize the manager
          directly from the request's Cookie header.
        </P>
        <Code>{`const cookies = CookieManager.fromRequest(request)

const theme = cookies.get('theme')`}</Code>
        <P>
          The method also accepts <code>CookieManagerOptions</code>, allowing
          you to configure signing secrets, default cookie attributes, and the
          maximum accepted incoming header size.
        </P>
        <Code>{`const cookies = CookieManager.fromRequest(request, {
  secrets: [process.env.COOKIE_SECRET!],
})`}</Code>
        <Note title="Configure secrets before handling requests" type="info">
          Configure and validate your cookie signing secrets before starting the
          application. Signed-cookie verification requires the same configured
          secret set used by the application that issued the cookie.
        </Note>

        <H>Reading cookies</H>
        <P>
          Use <code>get()</code> to retrieve the value of a cookie by name. It
          returns the cookie value or <code>undefined</code> if the cookie does
          not exist.
        </P>
        <Code>{`const cookies = CookieManager.fromRequest(ctx.request)

const session = cookies.get('session')

if (session === undefined) {
  return reply.Unauthorized({
    message: 'Session cookie is missing.',
  })
}`}</Code>
        <P>
          Cookie values are returned as strings. Reading a cookie does not
          verify its signature or establish that its value represents a valid
          authenticated session.
        </P>

        <H>Check cookie existence</H>
        <P>
          Use <code>has()</code> to check whether a cookie exists in the
          manager's current view.
        </P>
        <Code>{`if (cookies.has('session')) {
  console.log('Session cookie is present.')
}`}</Code>
        <P>
          This operation checks presence only. It does not validate the cookie's
          contents, verify a signature, or check whether a session is still
          active.
        </P>

        <H>List cookie names</H>
        <P>
          Use <code>names()</code> to retrieve the names of all cookies in the
          current view.
        </P>
        <Code>{`const names = cookies.names()

console.log(names)
// ['theme', 'session']`}</Code>

        <H>Get all cookies</H>
        <P>
          Use <code>getAll()</code> to retrieve an object containing the current
          cookie names and values.
        </P>
        <Code>{`const allCookies = cookies.getAll()

console.log(allCookies)
// {
//   theme: 'dark',
//   session: 'session-id'
// }`}</Code>
        <P>
          The returned object is a snapshot. Changes made to the manager after
          calling <code>getAll()</code> do not update the previously returned
          object.
        </P>
        <Note title="Avoid exposing cookie values" type="warning">
          Cookie values can contain session identifiers and authentication
          credentials. Do not return <code>getAll()</code> from public endpoints
          or log its contents in production.
        </Note>

        <H>Creating and updating cookies</H>
        <P>
          Use <code>set()</code> to create a new cookie or update an existing
          cookie in the manager's current view. The method also queues its
          serialized <code>Set-Cookie</code> header for the outgoing response.
        </P>
        <Code>{`cookies.set('theme', 'dark', {
  path: '/',
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  maxAge: 3600,
})`}</Code>
        <P>
          The method accepts a cookie name, a string value, and optional cookie
          attributes. It returns the manager instance, allowing multiple
          operations to be chained.
        </P>
        <Code>{`cookies
  .set('theme', 'dark')
  .set('language', 'en')
  .set('layout', 'compact')`}</Code>
        <P>
          Every call applies the configured defaults, validates the resulting
          cookie options, updates the manager's current view, and queues the
          outgoing cookie header.
        </P>

        <H>Signed cookies</H>
        <P>
          The package supports signed cookies using HMAC-SHA256. Signing
          attaches a cryptographic signature to a cookie value so the server can
          detect unauthorized modifications.
        </P>
        <P>
          Signed cookies are useful for values such as session identifiers when
          you want to detect tampering without storing the signature logic
          yourself.
        </P>

        <H>Configure signing secrets</H>
        <P>
          Before creating signed cookies, configure at least one signing secret
          through the <code>secrets</code> option.
        </P>
        <Code>{`const cookies = new CookieManager(undefined, {
  secrets: [
    process.env.COOKIE_SECRET!,
  ],
})`}</Code>
        <P>
          Every configured secret must be a string containing at least 32
          characters. The first secret in the array is used to sign new cookies.
        </P>

        <H>Create signed cookies</H>
        <P>
          Use <code>setSigned()</code> to sign a cookie value with HMAC-SHA256.
          It accepts the same cookie attributes as <code>set()</code>.
        </P>
        <Code>{`cookies.setSigned('session', 'session-id', {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 7,
})`}</Code>
        <P>
          The manager signs the value using the first configured secret and
          queues the resulting cookie header. If no signing secret is
          configured, <code>setSigned()</code> throws a <code>CookieError</code>{" "}
          with the <code>SECRETS_REQUIRED</code> code.
        </P>
        <Note title="Signing does not encrypt cookie values" type="warning">
          HMAC-SHA256 protects the integrity of a cookie value, not its
          confidentiality. The client can still read the cookie contents. Use a
          separate encryption mechanism if the value itself must remain
          confidential.
        </Note>

        <H>Verify signed cookies</H>
        <P>
          Use <code>getSigned()</code> to verify a signed cookie and retrieve
          its original value.
        </P>
        <Code>{`const cookies = CookieManager.fromRequest(ctx.request, {
  secrets: [process.env.COOKIE_SECRET!],
})

const sessionId = cookies.getSigned('session')

if (sessionId === undefined) {
  return reply.Unauthorized({
    message: 'Invalid or missing session cookie.',
  })
}`}</Code>
        <P>
          The method returns <code>undefined</code> if the cookie is missing,
          unsigned, modified, or signed with a secret that is not present in the
          configured secret list. These verification failures do not throw
          exceptions.
        </P>
        <P>
          A valid signature confirms that the cookie value matches a configured
          signature. It does not establish that the session is active, has not
          expired in your session store, or has not been revoked.
        </P>
        <Note title="Validate sessions separately" type="warning">
          After verifying a signed session cookie, validate its session
          identifier against your server-side session store or authentication
          system.
        </Note>

        <H>Secret rotation</H>
        <P>
          The <code>secrets</code> option supports multiple signing secrets,
          allowing you to rotate secrets without immediately invalidating
          cookies signed with an older secret.
        </P>
        <Code>{`const cookies = new CookieManager(undefined, {
  secrets: [
    process.env.NEW_COOKIE_SECRET!,
    process.env.OLD_COOKIE_SECRET!,
  ],
})`}</Code>
        <P>Secret rotation follows two rules:</P>
        <ul>
          <li>The first secret signs all newly created signed cookies.</li>
          <li>
            All configured secrets are tried when verifying existing signed
            cookies.
          </li>
        </ul>
        <P>
          This allows an application to accept cookies signed with the previous
          secret while issuing new cookies using the replacement secret. Once
          old cookies have expired or been replaced, the old secret can be
          removed from the configuration.
        </P>

        <H>Deleting cookies</H>
        <P>
          Use <code>delete()</code> to request the browser to remove a cookie.
          The method queues an expired cookie header and removes the cookie from
          the manager's current view.
        </P>
        <Code>{`cookies.delete('session', {
  path: '/',
  secure: true,
  sameSite: 'lax',
})`}</Code>
        <P>
          Cookie deletion is performed by sending an expired cookie with
          matching identifying attributes. In particular, the cookie's{" "}
          <code>path</code> and <code>domain</code> must match the attributes
          used when it was originally created.
        </P>
        <P>
          If the original cookie used a custom path or domain, provide the
          corresponding options when deleting it.
        </P>
        <Code>{`// Cookie originally created with a custom domain and path
cookies.delete('session', {
  domain: 'example.com',
  path: '/auth',
  secure: true,
})`}</Code>

        <H>Inspect pending cookie headers</H>
        <P>
          Use <code>getSetCookieHeaders()</code> to retrieve a copy of all
          serialized <code>Set-Cookie</code> headers currently queued by the
          manager.
        </P>
        <Code>{`const headers = cookies.getSetCookieHeaders()

console.log(headers)`}</Code>
        <P>
          Each cookie is represented by its own header string. Multiple
          <code> Set-Cookie</code> headers must remain separate and should not
          be joined into one comma-separated header.
        </P>
        <Code>{`[
  'theme=dark; Max-Age=3600; Path=/; HttpOnly; Secure; SameSite=Lax',
  'language=en; Path=/; HttpOnly; Secure; SameSite=Lax'
]`}</Code>
        <P>
          The exact serialized attributes depend on the options supplied to each
          cookie and the serialization library.
        </P>

        <H>Apply cookies to a Response</H>
        <P>
          Use <code>applyTo()</code> to attach pending cookie headers to an
          existing Fetch API <code>Response</code>.
        </P>
        <Code>{`const response = Response.json({
  message: 'Logged in successfully',
})

return cookies.applyTo(response)`}</Code>
        <P>The method handles response integration as follows:</P>
        <ul>
          <li>
            Appends one <code>Set-Cookie</code> header for each pending cookie.
          </li>
          <li>Preserves existing response headers.</li>
          <li>
            Returns the original response if there are no pending cookies.
          </li>
          <li>
            Creates a replacement response if the original response headers
            cannot be modified.
          </li>
        </ul>
        <P>
          Call <code>applyTo()</code> before returning the final response from
          your route handler.
        </P>

        <H>Incoming header size protection</H>
        <P>
          Cookie headers are client-controlled input. To prevent oversized
          incoming headers from being processed, the manager enforces a
          configurable maximum header size.
        </P>
        <P>
          The default maximum accepted incoming <code>Cookie</code> header size
          is <code>16 KiB</code>, or <code>16384</code> bytes.
        </P>
        <Code>{`const cookies = CookieManager.fromRequest(ctx.request, {
  maxHeaderBytes: 8 * 1024,
})

if (cookies.headerRejected) {
  // The incoming Cookie header exceeded the configured limit.
}`}</Code>
        <P>
          If the incoming header exceeds the configured limit, it is ignored and
          the read-only <code>headerRejected</code> property becomes{" "}
          <code>true</code>. The application can inspect this property and apply
          its own request-handling policy.
        </P>

        <H>CookieManagerOptions</H>
        <P>
          The constructor and <code>fromRequest()</code> accept a{" "}
          <code>CookieManagerOptions</code> object.
        </P>
        <Code>{`export interface CookieManagerOptions {
  secrets?: readonly string[]
  defaults?: CookieOptions
  maxHeaderBytes?: number
}`}</Code>

        <H>Signing secrets</H>
        <P>
          The <code>secrets</code> option configures the signing secrets used by{" "}
          <code>setSigned()</code> and <code>getSigned()</code>.
        </P>
        <ul>
          <li>Each secret must contain at least 32 characters.</li>
          <li>The first secret signs newly created signed cookies.</li>
          <li>All configured secrets are tried during verification.</li>
          <li>
            Secrets are required for signed cookies, but not for ordinary
            cookies or reading unsigned cookie values.
          </li>
        </ul>
        <Code>{`const options = {
  secrets: [
    process.env.COOKIE_SECRET!,
  ],
}`}</Code>
        <P>
          Use environment variables or a dedicated secret manager. Do not
          hardcode production secrets in application source code.
        </P>

        <H>Default cookie attributes</H>
        <P>
          Use <code>defaults</code> to define application-wide cookie
          attributes. These defaults are applied to cookies unless an individual
          operation explicitly overrides them.
        </P>
        <P>The built-in defaults are:</P>
        <Code>{`{
  path: '/',
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
}`}</Code>
        <P>You can customize them when creating the manager:</P>
        <Code>{`const cookies = new CookieManager(undefined, {
  defaults: {
    secure: true,
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
  },
})`}</Code>
        <P>Individual cookie operations can override these defaults:</P>
        <Code>{`cookies.set('theme', 'dark', {
  secure: false,
})`}</Code>
        <P>
          Explicitly supplied <code>undefined</code> values are ignored and do
          not override configured defaults.
        </P>
        <Note title="Local development" type="info">
          For local development over plain HTTP, you may need to configure{" "}
          <code>secure: false</code>. Browser behavior for secure cookies on
          localhost can vary.
        </Note>

        <H>Maximum header size</H>
        <P>
          The <code>maxHeaderBytes</code> option controls the maximum accepted
          size of an incoming Cookie header, measured in bytes.
        </P>
        <Code>{`const cookies = CookieManager.fromRequest(request, {
  maxHeaderBytes: 8 * 1024,
})`}</Code>
        <P>
          Its default is <code>16384</code> bytes. When the incoming header
          exceeds this limit, the manager ignores it and sets{" "}
          <code>headerRejected</code> to <code>true</code>.
        </P>

        <H>Cookie options</H>
        <P>
          The <code>CookieOptions</code> interface defines the attributes
          supported when creating or signing cookies.
        </P>
        <Code>{`export interface CookieOptions {
  domain?: string
  path?: string
  expires?: Date
  maxAge?: number
  httpOnly?: boolean
  secure?: boolean
  sameSite?: boolean | 'lax' | 'strict' | 'none'
  priority?: 'low' | 'medium' | 'high'
  partitioned?: boolean
}`}</Code>
        <table>
          <thead>
            <tr>
              <th>Option</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>domain</code>
              </td>
              <td>Defines the domain that can receive the cookie.</td>
            </tr>
            <tr>
              <td>
                <code>path</code>
              </td>
              <td>Defines the URL path for which the cookie is available.</td>
            </tr>
            <tr>
              <td>
                <code>expires</code>
              </td>
              <td>Sets an absolute expiration date.</td>
            </tr>
            <tr>
              <td>
                <code>maxAge</code>
              </td>
              <td>Sets the cookie lifetime in seconds.</td>
            </tr>
            <tr>
              <td>
                <code>httpOnly</code>
              </td>
              <td>
                Prevents access through browser JavaScript such as{" "}
                <code>document.cookie</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>secure</code>
              </td>
              <td>
                Restricts cookie transmission to secure contexts, subject to
                browser rules.
              </td>
            </tr>
            <tr>
              <td>
                <code>sameSite</code>
              </td>
              <td>Controls cross-site cookie behavior.</td>
            </tr>
            <tr>
              <td>
                <code>priority</code>
              </td>
              <td>
                Sets the cookie priority hint: <code>low</code>,{" "}
                <code>medium</code>, or <code>high</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>partitioned</code>
              </td>
              <td>Requests partitioned cookie storage where supported.</td>
            </tr>
          </tbody>
        </table>

        <H>SameSite behavior</H>
        <P>
          The <code>sameSite</code> option controls how browsers handle cookies
          in cross-site contexts. The package supports three string values:
        </P>
        <ul>
          <li>
            <strong>strict:</strong> Applies restrictive cross-site behavior.
          </li>
          <li>
            <strong>lax:</strong> Provides a commonly used balance for session
            cookies.
          </li>
          <li>
            <strong>none:</strong> Allows cross-site use where browser policies
            permit it and requires <code>Secure</code>.
          </li>
        </ul>
        <P>
          The option also accepts a boolean value, as defined by the
          <code> CookieOptions</code> type and serializer.
        </P>
        <Code>{`cookies.set('session', 'session-id', {
  sameSite: 'lax',
  secure: true,
})`}</Code>

        <H>Secure cookie prefixes and validation</H>
        <P>
          The manager validates cookie names and attribute combinations before
          serializing cookies. Some cookie names and attributes have additional
          security requirements:
        </P>
        <ul>
          <li>
            <code>__Secure-</code> cookies require <code>Secure</code>.
          </li>
          <li>
            <code>__Host-</code> cookies require <code>Secure</code>,{" "}
            <code>Path=/</code>, and no <code>Domain</code> attribute.
          </li>
          <li>
            <code>SameSite=None</code> requires <code>Secure</code>.
          </li>
          <li>
            <code>Partitioned</code> requires <code>Secure</code>.
          </li>
        </ul>
        <P>
          Incompatible options are rejected instead of silently producing a
          cookie with invalid security attributes.
        </P>
        <Code>{`cookies.set('__Host-session', 'session-id', {
  secure: true,
  httpOnly: true,
  path: '/',
  sameSite: 'lax',
})`}</Code>

        <H>Cookie lifetime and size limits</H>
        <P>The manager applies limits to cookie serialization:</P>
        <ul>
          <li>
            <code>maxAge</code> and future <code>expires</code> values are
            capped at 400 days.
          </li>
          <li>A serialized cookie larger than 4096 bytes is rejected.</li>
        </ul>
        <P>
          These limits help prevent excessively large or long-lived cookies from
          being generated.
        </P>

        <H>Error handling</H>
        <P>
          The package exports <code>CookieError</code>, a structured error class
          used when invalid input, invalid configuration, or cookie
          serialization failures occur.
        </P>
        <Code>{`import {
  CookieManager,
  CookieError,
} from '@lykosjs/cookie'

const cookies = new CookieManager()

try {
  cookies.set('invalid name', 'value')
} catch (error) {
  if (error instanceof CookieError) {
    console.error(error.code)
    console.error(error.message)
  }
}`}</Code>
        <P>
          Each <code>CookieError</code> exposes a machine-readable{" "}
          <code>code</code> and a descriptive <code>message</code>.
        </P>
        <table>
          <thead>
            <tr>
              <th>Error code</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>INVALID_NAME</code>
              </td>
              <td>Invalid cookie name.</td>
            </tr>
            <tr>
              <td>
                <code>INVALID_VALUE</code>
              </td>
              <td>Cookie value must be a string.</td>
            </tr>
            <tr>
              <td>
                <code>INVALID_OPTION</code>
              </td>
              <td>Invalid cookie option or incompatible attributes.</td>
            </tr>
            <tr>
              <td>
                <code>COOKIE_TOO_LARGE</code>
              </td>
              <td>Serialized cookie exceeds the allowed size.</td>
            </tr>
            <tr>
              <td>
                <code>SERIALIZATION_FAILED</code>
              </td>
              <td>Cookie serialization failed.</td>
            </tr>
            <tr>
              <td>
                <code>SECRETS_REQUIRED</code>
              </td>
              <td>A signing secret is required to create a signed cookie.</td>
            </tr>
            <tr>
              <td>
                <code>WEAK_SECRET</code>
              </td>
              <td>A configured signing secret is too short or invalid.</td>
            </tr>
          </tbody>
        </table>
        <P>
          Ordinary missing cookies and invalid signed-cookie values are handled
          through return values such as <code>undefined</code>, rather than
          throwing exceptions.
        </P>

        <H>Integration with LykosJS</H>
        <P>
          <code>@lykosjs/cookie</code> works directly with LykosJS request and
          response objects. Use <code>CookieManager.fromRequest()</code> to read
          incoming cookies, and <code>applyTo()</code> to attach outgoing
          cookies to the response.
        </P>

        <H>Set a cookie</H>
        <Code>{`import { CookieManager } from '@lykosjs/cookie'

app.POST('/cookie/set', (ctx, reply) => {
  const cookies = CookieManager.fromRequest(ctx.request)

  cookies.set('theme', 'dark', {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
  })

  const response = reply.OK({
    message: 'Cookie created',
  })

  return cookies.applyTo(response)
})`}</Code>

        <H>Read a cookie</H>
        <Code>{`app.GET('/cookie/get', (ctx, reply) => {
  const cookies = CookieManager.fromRequest(ctx.request)

  return reply.OK({
    theme: cookies.get('theme'),
    hasSession: cookies.has('session'),
  })
})`}</Code>

        <H>Delete a cookie</H>
        <Code>{`app.POST('/cookie/logout', (ctx, reply) => {
  const cookies = CookieManager.fromRequest(ctx.request)

  cookies.delete('session', {
    path: '/',
    secure: true,
    sameSite: 'lax',
  })

  return cookies.applyTo(
    reply.OK({
      message: 'Logged out',
    }),
  )
})`}</Code>

        <H>Use signed session cookies</H>
        <P>
          For session-based authentication, you can combine signed cookies with
          a server-side session store. The signature detects unauthorized
          modifications, while your session store determines whether the session
          is still valid.
        </P>
        <Code>{`const cookieOptions = {
  secrets: [process.env.COOKIE_SECRET!],
}

app.POST('/auth/session', (ctx, reply) => {
  const cookies = CookieManager.fromRequest(
    ctx.request,
    cookieOptions,
  )

  // Assume the application has created this session.
  const sessionId = 'session-id'

  cookies.setSigned('session', sessionId, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })

  return cookies.applyTo(
    reply.OK({ success: true }),
  )
})

app.GET('/auth/session', async (ctx, reply) => {
  const cookies = CookieManager.fromRequest(
    ctx.request,
    cookieOptions,
  )

  const sessionId = cookies.getSigned('session')

  if (sessionId === undefined) {
    return reply.Unauthorized({
      message: 'Invalid session cookie.',
    })
  }

  // Validate the session using your session store.
  const session = await sessionStore.find(sessionId)

  if (!session) {
    return reply.Unauthorized({
      message: 'Session is no longer active.',
    })
  }

  return reply.OK({
    userId: session.userId,
  })
})`}</Code>
        <P>
          In this example, cookie signature verification and session validation
          are separate operations. A valid signed cookie does not replace
          checking the session against your application's storage.
        </P>

        <H>Cookie management and CORS</H>
        <P>
          Cookie configuration and Cross-Origin Resource Sharing are separate
          concerns. For browser applications that send cookies across origins,
          configure CORS with explicit allowed origins and credentials where
          appropriate.
        </P>
        <P>
          The cookie attributes must also permit the intended cross-site
          behavior. For example, cross-site cookies generally require{" "}
          <code>SameSite=None</code> and <code>Secure</code>. The browser must
          also be configured to include credentials in the request.
        </P>
        <Note title="Review your deployment configuration" type="warning">
          Do not use wildcard origins with credentialed browser requests. Review
          your CORS policy, cookie attributes, HTTPS configuration, and browser
          credential settings together.
        </Note>

        <H>API reference</H>
        <P>
          The following methods are available on <code>CookieManager</code>:
        </P>
        <table>
          <thead>
            <tr>
              <th>Method or property</th>
              <th>Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>new CookieManager(header?, options?)</code>
              </td>
              <td>
                Creates a manager from an optional incoming Cookie header.
              </td>
            </tr>
            <tr>
              <td>
                <code>fromRequest(request, options?)</code>
              </td>
              <td>Creates a manager from a Fetch API Request.</td>
            </tr>
            <tr>
              <td>
                <code>get(name)</code>
              </td>
              <td>
                Returns a cookie value or <code>undefined</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>has(name)</code>
              </td>
              <td>Checks whether a cookie exists in the current view.</td>
            </tr>
            <tr>
              <td>
                <code>names()</code>
              </td>
              <td>Returns the names of cookies in the current view.</td>
            </tr>
            <tr>
              <td>
                <code>getAll()</code>
              </td>
              <td>Returns a snapshot of current cookie values.</td>
            </tr>
            <tr>
              <td>
                <code>set(name, value, options?)</code>
              </td>
              <td>Creates or updates an ordinary cookie.</td>
            </tr>
            <tr>
              <td>
                <code>setSigned(name, value, options?)</code>
              </td>
              <td>Creates a cookie signed with HMAC-SHA256.</td>
            </tr>
            <tr>
              <td>
                <code>getSigned(name)</code>
              </td>
              <td>
                Verifies a signed cookie and returns its original value or{" "}
                <code>undefined</code>.
              </td>
            </tr>
            <tr>
              <td>
                <code>delete(name, options?)</code>
              </td>
              <td>
                Queues an expired cookie and removes it from the current view.
              </td>
            </tr>
            <tr>
              <td>
                <code>getSetCookieHeaders()</code>
              </td>
              <td>Returns a copy of pending Set-Cookie headers.</td>
            </tr>
            <tr>
              <td>
                <code>applyTo(response)</code>
              </td>
              <td>Applies pending cookies to a Response.</td>
            </tr>
            <tr>
              <td>
                <code>headerRejected</code>
              </td>
              <td>
                Indicates whether an incoming Cookie header exceeded the
                configured size limit.
              </td>
            </tr>
          </tbody>
        </table>

        <H>Testing</H>
        <P>
          The package uses Bun's test runner. Run the complete test suite from
          the package directory:
        </P>
        <Code lang="bash">{`bun test`}</Code>
        <P>You can also run a specific test file:</P>
        <Code lang="bash">{`bun test test/cookie.test.ts`}</Code>
        <P>
          The test suite covers cookie creation, option validation, secure
          defaults, cookie prefixes, deletion, expiration, signed-cookie
          verification, tamper detection, secret rotation, header-size limits,
          duplicate cookie writes, and response header application, including
          immutable headers.
        </P>
      </>
    ),
  },

  cloudinary: {
    title: "Cloudinary integration",
    eyebrow: "INTEGRATIONS",
    description:
      "Manage image, file, and video uploads with content-based validation, bounded concurrency, and secure defaults using @lykosjs/cloudinary.",
    body: (
      <>
        <H>Installation</H>
        <Code lang="bash">{`bun add @lykosjs/cloudinary`}</Code>
        <P>
          The package uses the Cloudinary SDK and requires <code>lykosjs</code>
          as a peer dependency for its <code>HttpError</code> integration. It
          can be used independently or alongside LykosJS applications.
        </P>

        <H>Quick start</H>
        <Code>{`import { CloudinaryManager } from '@lykosjs/cloudinary'

const cloudinary = new CloudinaryManager({
  cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
  apiKey: process.env.CLOUDINARY_API_KEY!,
  apiSecret: process.env.CLOUDINARY_API_SECRET!,
})

// Upload an image
const image = await cloudinary.images.uploadImage(file, 'avatars')

console.log(image.url, image.publicId)

// Delete the image
await cloudinary.images.destroyImage(image.publicId)`}</Code>
        <P>
          You can also initialize the manager directly from environment
          variables using <code>CloudinaryManager.fromEnv()</code>.
        </P>
        <Code>{`const cloudinary = CloudinaryManager.fromEnv()`}</Code>

        <H>CloudinaryManager</H>
        <P>
          <code>CloudinaryManager</code> is the main entry point. It receives
          your Cloudinary credentials and exposes three dedicated managers:
        </P>
        <Code>{`new CloudinaryManager(
  config: CloudinaryManagerConfig,
  options?: CloudinaryManagerOptions
)`}</Code>
        <ul className="docs-list">
          <li>
            <code>images</code> — Image uploads, deletion, batch operations, and
            delivery URL generation.
          </li>
          <li>
            <code>files</code> — PDF and ZIP uploads, deletion, and batch
            operations. Resources are stored as Cloudinary raw files.
          </li>
          <li>
            <code>videos</code> — Video uploads, deletion, and batch operations.
          </li>
        </ul>
        <P>
          The constructor throws <code>HttpError(500)</code> if
          <code> cloudName</code>, <code>apiKey</code>, or{" "}
          <code>apiSecret</code>
          is missing.
        </P>

        <H>Initialize from environment variables</H>
        <Code>{`CloudinaryManager.fromEnv(
  env?: Record<string, string | undefined>
): CloudinaryManager`}</Code>
        <P>
          Reads <code>CLOUDINARY_CLOUD_NAME</code>,
          <code> CLOUDINARY_API_KEY</code>, and
          <code> CLOUDINARY_API_SECRET</code> from <code>process.env</code>. You
          can provide a custom environment object when needed.
        </P>
        <Code>{`const cloudinary = CloudinaryManager.fromEnv({
  CLOUDINARY_CLOUD_NAME: 'your-cloud-name',
  CLOUDINARY_API_KEY: 'your-api-key',
  CLOUDINARY_API_SECRET: 'your-api-secret',
})`}</Code>
        <Note title="Missing credentials" type="warning">
          If a required variable is missing or empty, initialization throws
          <code> HttpError(500)</code> identifying the first missing variable.
        </Note>

        <H>Image management</H>
        <P>
          The image manager handles image validation, uploads, deletion, batch
          operations, and delivery URL generation.
        </P>

        <H>Upload an image</H>
        <Code>{`uploadImage(
  file: Blob,
  folder: string,
  options?: UploadOptions
): Promise<UploadedImage>`}</Code>
        <P>
          Uploads an image after validating its size and actual content type.
          Since <code>File</code> extends <code>Blob</code>, files obtained from{" "}
          <code>request.formData()</code> can be passed directly.
        </P>
        <Code>{`const image = await cloudinary.images.uploadImage(
  file,
  'products',
  {
    tags: ['product'],
    maxFileSize: 2 * 1024 * 1024,
    allowedTypes: ['image/jpeg', 'image/png'],
  }
)

console.log(image.url)
console.log(image.publicId)
console.log(image.width, image.height)`}</Code>
        <P>
          The returned <code>UploadedImage</code> contains the delivery URL,
          public ID, dimensions, format, and file size.
        </P>
        <Code>{`interface UploadedImage {
  url: string
  publicId: string
  width: number
  height: number
  format: string
  bytes: number
}`}</Code>
        <P>
          <code>UploadOptions</code> supports:
        </P>
        <ul className="docs-list">
          <li>
            <code>publicId</code> — Custom Cloudinary public ID.
          </li>
          <li>
            <code>tags</code> — Tags associated with the uploaded resource.
          </li>
          <li>
            <code>maxFileSize</code> — Maximum accepted size in bytes.
          </li>
          <li>
            <code>allowedTypes</code> — Allowed content MIME types.
          </li>
        </ul>

        <H>Upload multiple images</H>
        <Code>{`uploadImagesMany(
  files: readonly Blob[],
  folder: string,
  options?: UploadManyOptions
): Promise<UploadedImage[]>`}</Code>
        <P>
          Uploads multiple images in parallel with bounded concurrency. The
          default concurrency is <code>3</code>, and results preserve the
          original input order.
        </P>
        <Code>{`const images = await cloudinary.images.uploadImagesMany(
  files,
  'products',
  {
    concurrency: 3,
    maxFileSize: 2 * 1024 * 1024,
    allowedTypes: ['image/jpeg', 'image/png'],
  }
)`}</Code>
        <Note title="Batch failure handling">
          If an upload fails, images that were already uploaded are deleted, and
          the first error is thrown. Batch image uploads do not support the{" "}
          <code>publicId</code> option.
        </Note>

        <H>Delete images</H>
        <Code>{`await cloudinary.images.destroyImage('avatars/abc123')

await cloudinary.images.destroyImagesMany(
  ['avatars/a', 'avatars/b'],
  { concurrency: 5 }
)`}</Code>
        <P>
          Deleted images are also invalidated on the Cloudinary CDN. Deleting an
          image that does not exist throws <code>HttpError(404)</code>.
        </P>
        <P>
          <code>destroyImagesMany()</code> removes duplicate public IDs,
          attempts every deletion, and throws the first error in input order if
          any deletion fails.
        </P>

        <H>Generate image delivery URLs</H>
        <Code>{`cloudinary.images.url(
  publicId: string,
  options?: ImageUrlOptions
): string`}</Code>
        <P>
          Generate optimized delivery URLs with optional resizing, cropping,
          quality, and format transformations.
        </P>
        <Code>{`const thumbnail = cloudinary.images.url(image.publicId, {
  width: 200,
  height: 200,
  crop: 'fill',
  quality: 'auto',
  format: 'auto',
})`}</Code>
        <P>Supported URL options:</P>
        <ul className="docs-list">
          <li>
            <code>width</code> and <code>height</code> — Positive integers
            defining the requested dimensions.
          </li>
          <li>
            <code>crop</code> — <code>fill</code>, <code>fit</code>,
            <code> scale</code>, <code>limit</code>, or <code>thumb</code>.
          </li>
          <li>
            <code>quality</code> — An integer from <code>1</code> to
            <code>100</code>, or <code>auto</code>.
          </li>
          <li>
            <code>format</code> — <code>auto</code>, <code>jpg</code>,
            <code>jpeg</code>, <code>png</code>, <code>gif</code>,
            <code>webp</code>, or <code>avif</code>.
          </li>
        </ul>
        <P>
          When a width or height is provided, the default crop mode is
          <code> limit</code>. Invalid transformation values throw
          <code> HttpError(400)</code>.
        </P>

        <H>File management</H>
        <P>
          The file manager handles PDF and ZIP uploads. Office formats such as
          DOCX, XLSX, and PPTX are accepted because they use ZIP containers.
          Files are stored using Cloudinary's <code>raw</code> resource type.
        </P>
        <H>Upload a file</H>
        <Code>{`const document = await cloudinary.files.uploadFile(
  pdf,
  'documents',
  {
    tags: ['invoice'],
  }
)

console.log(document.url)
console.log(document.publicId)
console.log(document.mimeType)`}</Code>
        <P>
          The returned <code>UploadedFile</code> contains:
        </P>
        <Code>{`interface UploadedFile {
  url: string
  publicId: string
  bytes: number
  mimeType: 'application/pdf' | 'application/zip'
}`}</Code>
        <P>
          When no custom <code>publicId</code> is supplied, a random ID is
          generated with the file extension included. Always store the complete
          returned public ID because raw file extensions are part of the ID
          required for deletion.
        </P>

        <H>Upload multiple files</H>
        <Code>{`const documents = await cloudinary.files.uploadFilesMany(
  [invoice, contract, archive],
  'documents',
  {
    concurrency: 3,
  }
)`}</Code>
        <P>
          Batch uploads validate every file before starting uploads, use bounded
          concurrency, preserve input order, and clean up successful uploads if
          another upload fails.
        </P>

        <H>Delete files</H>
        <Code>{`await cloudinary.files.destroyFile(document.publicId)

await cloudinary.files.destroyFilesMany(
  documents.map((item) => item.publicId),
  { concurrency: 5 }
)`}</Code>
        <Note title="Preserve the complete public ID" type="warning">
          Raw files retain their extension in the public ID. Store the returned{" "}
          <code>publicId</code> and pass it unchanged to
          <code> destroyFile()</code> or <code>destroyFilesMany()</code>.
        </Note>

        <H>Video management</H>
        <P>
          The video manager supports MP4, WebM, and QuickTime video files (
          <code>.mov</code>). Uploads are streamed to Cloudinary rather than
          loading the entire file into memory.
        </P>
        <H>Upload a video</H>
        <Code>{`const video = await cloudinary.videos.uploadVideo(
  file,
  'lessons',
  {
    tags: ['intro'],
  }
)

console.log(video.url)
console.log(video.publicId)
console.log(video.duration)`}</Code>
        <P>
          The returned video information includes its URL, public ID,
          dimensions, format, byte size, and duration in seconds.
        </P>

        <H>Upload multiple videos</H>
        <Code>{`const videos = await cloudinary.videos.uploadVideosMany(
  files,
  'lessons',
  {
    concurrency: 2,
  }
)`}</Code>
        <P>
          Video batch uploads use bounded concurrency and the same validation
          and cleanup behavior as file batch uploads.
        </P>

        <H>Delete videos</H>
        <Code>{`await cloudinary.videos.destroyVideo(video.publicId)

await cloudinary.videos.destroyVideosMany(
  videos.map((item) => item.publicId),
  { concurrency: 5 }
)`}</Code>
        <Note title="Supported video content" type="info">
          The video manager accepts MP4, WebM, and QuickTime content. Image
          formats that share the MP4 container, such as AVIF and HEIC, are
          rejected as videos.
        </Note>

        <H>Batch operations</H>
        <P>
          Image, file, and video managers provide batch upload operations. File
          and video managers also provide batch deletion operations. These
          operations use bounded concurrency to control parallel work.
        </P>
        <P>Batch upload behavior:</P>
        <ol className="docs-list">
          <li>
            Every file is validated before any upload starts. A validation
            failure prevents the batch from uploading.
          </li>
          <li>
            Uploads run with bounded concurrency. After the first failure, no
            new uploads are started.
          </li>
          <li>
            Successfully uploaded resources are deleted when another upload
            fails.
          </li>
          <li>Results preserve the original input order.</li>
        </ol>
        <P>
          If cleanup fails, an <code>AggregateError</code> is thrown. It
          contains the original upload error followed by errors for resources
          that could not be removed.
        </P>
        <P>Default concurrency values:</P>
        <ul className="docs-list">
          <li>
            Image and file batch uploads: <code>3</code>.
          </li>
          <li>
            Video batch uploads: <code>2</code>.
          </li>
          <li>
            Batch deletions: <code>5</code>.
          </li>
        </ul>
        <P>
          For file, video, and deletion batch operations, concurrency must be an
          integer between <code>1</code> and <code>10</code>. Invalid values
          throw <code>HttpError(400)</code>.
        </P>

        <H>Extract a public ID</H>
        <Code>{`import { extractPublicId } from '@lykosjs/cloudinary'

const publicId = extractPublicId(user.avatarUrl)

if (publicId) {
  await cloudinary.images.destroyImage(publicId)
}`}</Code>
        <P>
          <code>extractPublicId()</code> extracts a public ID from a Cloudinary
          delivery URL and returns <code>null</code> for non-Cloudinary URLs. It
          strips the file extension, so it is intended for images and videos.
        </P>
        <Note title="Raw file limitation" type="warning">
          Raw files keep their extension in the public ID. Do not use
          <code> extractPublicId()</code> to recover raw file IDs. Store the
          original <code>publicId</code> returned by
          <code> uploadFile()</code> instead.
        </Note>
        <P>
          URLs containing transformations without a version segment can make
          transformations indistinguishable from folder segments. Prefer storing
          the public ID directly.
        </P>

        <H>Configuration</H>
        <P>
          Pass optional manager settings through the second constructor
          argument. Each resource manager has its own size and content-type
          configuration.
        </P>
        <Code>{`const cloudinary = new CloudinaryManager(
  {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME!,
    apiKey: process.env.CLOUDINARY_API_KEY!,
    apiSecret: process.env.CLOUDINARY_API_SECRET!,
  },
  {
    images: {
      maxFileSize: 2 * 1024 * 1024,
      allowedTypes: ['image/jpeg', 'image/png'],
    },
    files: {
      maxFileSize: 20 * 1024 * 1024,
    },
    videos: {
      maxFileSize: 50 * 1024 * 1024,
      allowedTypes: ['video/mp4'],
    },
  }
)`}</Code>

        <H>Default upload limits</H>
        <ul className="docs-list">
          <li>
            Images — <code>5 MB</code> maximum. Accepted types: JPEG, PNG, GIF,
            WebP, and AVIF.
          </li>
          <li>
            Files — <code>10 MB</code> maximum. Accepted types: PDF and ZIP.
          </li>
          <li>
            Videos — <code>100 MB</code> maximum. Accepted types: MP4, WebM, and
            QuickTime.
          </li>
        </ul>
        <P>
          These limits are measured in bytes. Both <code>maxFileSize</code>
          and <code>allowedTypes</code> can be overridden for individual
          uploads.
        </P>

        <H>Validation and security</H>
        <P>
          The package validates uploads before sending them to Cloudinary. File
          size is checked first, followed by content detection using the file's
          actual bytes. The client-provided <code>file.type</code>
          is not trusted.
        </P>
        <ul className="docs-list">
          <li>Oversized files are rejected before upload starts.</li>
          <li>Content types are detected from file signatures.</li>
          <li>
            SVG is disabled by default because SVG files can contain scripts.
          </li>
          <li>Folders are normalized and validated before use.</li>
          <li>
            File and video uploads use streams instead of loading the entire
            resource into memory.
          </li>
        </ul>
        <P>
          Folder validation removes leading and trailing slashes and rejects
          empty segments, <code>.</code>, <code>..</code>, control characters,
          and names longer than <code>255</code> characters.
        </P>
        <Note title="SVG uploads" type="warning">
          Only allow <code>image/svg+xml</code> when you trust the uploader or
          sanitize the SVG content yourself.
        </Note>

        <H>Error handling</H>
        <P>
          Validation and Cloudinary failures are reported through
          <code> HttpError</code> with meaningful HTTP status codes.
        </P>
        <ul className="docs-list">
          <li>
            <code>400</code> — Empty file, invalid or unsafe folder, invalid
            public ID, or invalid option.
          </li>
          <li>
            <code>404</code> — Attempting to delete a resource that does not
            exist.
          </li>
          <li>
            <code>413</code> — File exceeds the configured size limit.
          </li>
          <li>
            <code>415</code> — File content is not an allowed type.
          </li>
          <li>
            <code>500</code> — Missing Cloudinary credentials.
          </li>
          <li>
            <code>502</code> — Cloudinary rejected or failed the request.
          </li>
        </ul>
        <P>
          Handle these errors through your application's error-handling
          strategy. Batch cleanup failures may additionally produce
          <code> AggregateError</code>.
        </P>

        <H>Security best practices</H>
        <ul className="docs-list">
          <li>
            Never expose <code>CLOUDINARY_API_SECRET</code> to the browser or
            commit it to source control.
          </li>
          <li>
            Keep file size limits as small as your use case allows. For avatars,
            consider a limit of 1–2 MB.
          </li>
          <li>
            Restrict <code>allowedTypes</code> to the formats your endpoint
            actually needs.
          </li>
          <li>
            Build folder names on the server, for example using the
            authenticated user's ID, instead of accepting arbitrary folder
            values from clients.
          </li>
          <li>
            Store returned public IDs in your database so resources can be
            deleted reliably later.
          </li>
        </ul>

        <H>Integration with LykosJS</H>
        <P>
          You can use the package directly inside a LykosJS route. The following
          example reads an avatar from multipart form data, validates it,
          uploads it, and returns its delivery URL and public ID.
        </P>
        <Code>{`import { CloudinaryManager } from '@lykosjs/cloudinary'

const cloudinary = CloudinaryManager.fromEnv()

app.POST('/avatar', async (ctx, reply) => {
  const form = await ctx.request.formData()
  const file = form.get('avatar')

  if (!(file instanceof File)) {
    return reply.BadRequest({
      message: 'Avatar file is required',
    })
  }

  const image = await cloudinary.images.uploadImage(
    file,
    'avatars',
    {
      maxFileSize: 2 * 1024 * 1024,
      allowedTypes: [
        'image/jpeg',
        'image/png',
        'image/webp',
      ],
    }
  )

  return reply.OK({
    url: image.url,
    publicId: image.publicId,
  })
})`}</Code>
        <Note title="Error handling" type="info">
          This example assumes your application's error handling converts the
          manager's <code>HttpError</code> into an HTTP response and that{" "}
          <code>reply.BadRequest()</code> is available in your response helper.
          Adapt the example to your application's actual setup.
        </Note>

        <H>Testing</H>
        <Code lang="bash">{`bun test`}</Code>
        <P>
          The test suite mocks the Cloudinary SDK, so tests do not require
          Cloudinary credentials or network access. It covers:
        </P>
        <ul className="docs-list">
          <li>Constructor and environment configuration validation.</li>
          <li>Size, folder, and public ID validation.</li>
          <li>Content-based type detection for images, files, and videos.</li>
          <li>Single and batch uploads, including failed-batch cleanup.</li>
          <li>Single and batch resource deletion.</li>
          <li>Image URL generation and public ID extraction.</li>
        </ul>
        <P>Run the full test suite before publishing changes to the package.</P>

        <H>Package dependencies</H>
        <ul className="docs-list">
          <li>
            <code>cloudinary</code> — Cloudinary SDK for uploads, deletion, and
            URL generation.
          </li>
          <li>
            <code>lykosjs</code> — Peer dependency providing
            <code> HttpError</code>.
          </li>
        </ul>

        <H>Part of the LykosJS ecosystem</H>
        <P>
          <code>@lykosjs/cloudinary</code> provides a focused media management
          layer with explicit validation, predictable batch behavior, and secure
          defaults. Use it independently or integrate it directly into your
          LykosJS backend.
        </P>
      </>
    ),
  },

  openapi: {
    title: "OpenAPI & Swagger",
    eyebrow: "INTEGRATIONS",
    description:
      "Generate validated OpenAPI 3.1 documentation and serve Swagger UI directly from your LykosJS application.",
    body: (
      <>
        <H>Installation</H>
        <Code lang="bash">{`bun add @lykosjs/openapi`}</Code>
        <P>
          <code>@lykosjs/openapi</code> is the official OpenAPI integration for
          LykosJS. It discovers registered application routes, validates their
          documentation, generates an OpenAPI 3.1 document, and serves Swagger
          UI through your application.
        </P>
        <P>
          The package requires Bun <code>1.4+</code> and LykosJS
          <code> 1.0.0</code> or later. LykosJS must expose its registered
          routes through <code>app.readRoutes()</code>.
        </P>

        <H>Basic usage</H>
        <P>
          Create an <code>OpenAPIManager</code> instance with your API
          information and route documentation. Register all application routes
          before calling <code>setup()</code>.
        </P>
        <Code>{`import { Lykos } from 'lykosjs'
import { OpenAPIManager } from '@lykosjs/openapi'

const app = new Lykos()

app.GET('/users', (ctx, reply) => reply.json([]))
app.POST('/users', (ctx, reply) => reply.status(201).json({}))
app.GET('/users/:id', (ctx, reply) =>
  reply.json({ id: ctx.params.id })
)

const openapi = new OpenAPIManager({
  info: {
    title: 'My API',
    version: '1.0.0',
    description: 'My API documentation',
  },

  routes: {
    getUsers: {
      method: 'GET',
      path: '/users',
      summary: 'List users',
      tags: ['Users'],
      response: {
        200: {
          description: 'Users retrieved successfully',
        },
      },
    },

    createUser: {
      method: 'POST',
      path: '/users',
      summary: 'Create a user',
      tags: ['Users'],
      response: {
        201: {
          description: 'User created successfully',
        },
      },
    },

    getUser: {
      method: 'GET',
      path: '/users/:id',
      summary: 'Get user by ID',
      tags: ['Users'],
      response: {
        200: {
          description: 'User retrieved successfully',
        },
      },
    },
  },
})

// Register documentation after all application routes.
openapi.setup(app)

app.listen(4000)`}</Code>
        <P>
          By default, Swagger UI is available at <code>/docs</code> and the
          generated OpenAPI JSON document at <code>/docs/json</code>.
        </P>

        <H>OpenAPIManager configuration</H>
        <Code>{`new OpenAPIManager({
  info,
  routes,
  docs: '/docs',
  json: '/docs/json',
  servers,
  securitySchemes,
  middlewares,
  swaggerUI,
})`}</Code>
        <P>Configuration options:</P>
        <ul className="docs-list">
          <li>
            <code>info</code> — Required API metadata, including title, version,
            and optional description, terms of service, contact, and license.
          </li>
          <li>
            <code>routes</code> — Required documentation definitions, indexed by
            documentation keys. An empty object is allowed.
          </li>
          <li>
            <code>docs</code> — Swagger UI route. Defaults to
            <code> /docs</code>. Set to <code>false</code> to disable it.
          </li>
          <li>
            <code>json</code> — OpenAPI JSON route. Defaults to
            <code> /docs/json</code>. Set to <code>false</code> to disable it.
          </li>
          <li>
            <code>servers</code> — Optional OpenAPI server definitions, each
            containing a URL and optional description.
          </li>
          <li>
            <code>securitySchemes</code> — Optional authentication schemes used
            by documented routes.
          </li>
          <li>
            <code>middlewares</code> — LykosJS middleware applied only to the
            documentation routes.
          </li>
          <li>
            <code>swaggerUI</code> — Optional Swagger UI settings, including
            title, authorization persistence, and document expansion behavior.
          </li>
        </ul>
        <P>
          The constructor validates and copies the configuration. Unknown
          properties are rejected instead of silently ignored, and configuration
          issues are reported together through
          <code> OpenAPIValidationError</code>.
        </P>
        <Note title="Documentation paths" type="warning">
          The <code>docs</code> and <code>json</code> paths must be static, must
          not contain route parameters, and must be different. You cannot
          disable the JSON endpoint while Swagger UI is enabled, because the UI
          needs it to load the document.
        </Note>

        <H>Route documentation</H>
        <P>
          Each property inside <code>routes</code> represents one documented
          operation. Its key becomes the OpenAPI <code>operationId</code>, not
          the endpoint path.
        </P>
        <Code>{`routes: {
  getUser: {
    method: 'GET',
    path: '/users/:id',
    summary: 'Get user by ID',
    description: 'Returns a user by their identifier.',
    tags: ['Users'],
    deprecated: false,
    isRequired: true,
    security: ['BearerAuth'],

    request: {
      params: UserParamsSchema,
      query: UserQuerySchema,
      headers: UserHeadersSchema,
    },

    response: {
      200: {
        description: 'User retrieved successfully',
        schema: UserRule,
      },
      404: {
        description: 'User not found',
      },
    },
  },
}`}</Code>
        <P>Supported route properties:</P>
        <ul className="docs-list">
          <li>
            <code>method</code> — HTTP method: GET, POST, PUT, PATCH, DELETE, or
            HEAD.
          </li>
          <li>
            <code>path</code> — Route path using LykosJS
            <code> :id</code> or OpenAPI <code>{"{id}"}</code> parameter
            notation.
          </li>
          <li>
            <code>summary</code> — Short operation summary.
          </li>
          <li>
            <code>description</code> — Detailed operation description. Markdown
            is supported and rendered by Swagger UI.
          </li>
          <li>
            <code>tags</code> — Tags used to group operations.
          </li>
          <li>
            <code>deprecated</code> — Marks an operation as deprecated.
          </li>
          <li>
            <code>isRequired</code> — Whether the route must exist in the
            application. Defaults to <code>true</code>.
          </li>
          <li>
            <code>security</code> — Names of declared security schemes
            associated with the operation.
          </li>
          <li>
            <code>request</code> — Request body, query, path parameter, and
            header documentation.
          </li>
          <li>
            <code>response</code> — One or more documented HTTP responses.
          </li>
        </ul>
        <Note title="OPTIONS is not supported" type="warning">
          You cannot document <code>OPTIONS</code> operations. LykosJS handles
          OPTIONS requests for CORS preflight before normal route matching, so
          such routes cannot be reached through the router.
        </Note>

        <H>Strict route validation</H>
        <P>
          Before generating the document, <code>setup()</code> and
          <code>generate()</code> compare documented endpoints with the routes
          registered in LykosJS using <code>app.readRoutes()</code>. Matching
          requires the same HTTP method and path.
        </P>
        <P>
          Parameter names are significant. For example,
          <code> /users/:id</code> matches <code>/users/{"{id}"}</code>, but
          does not match <code>/users/{"{userId}"}</code>. Trailing slashes are
          normalized according to LykosJS router behavior.
        </P>
        <ul className="docs-list">
          <li>
            Registered and documented routes are included in the document.
          </li>
          <li>
            A documented route that is not registered causes an error when{" "}
            <code>isRequired</code> is <code>true</code>.
          </li>
          <li>
            A route with <code>isRequired: false</code> is omitted when it is
            not registered.
          </li>
          <li>
            Registered routes without documentation are allowed and are simply
            excluded from the generated document.
          </li>
          <li>
            A different method or parameter name counts as a missing route.
          </li>
        </ul>
        <P>
          All route validation issues are collected and reported together
          through <code>OpenAPIValidationError</code>, rather than stopping at
          the first missing route.
        </P>
        <P>
          The manager also checks whether documentation endpoints and Swagger
          asset paths conflict with existing GET routes. This includes dynamic
          routes that could otherwise capture those paths.
        </P>

        <H>Setup, generate, and getDocument</H>
        <P>
          The manager provides three methods for generating and accessing your
          OpenAPI document.
        </P>
        <Code>{`// Validate, generate once, and register documentation routes.
openapi.setup(app)

// Generate a new document without registering routes.
const document = openapi.generate(app)

// Get a copy of the document generated by setup().
const savedDocument = openapi.getDocument()`}</Code>
        <ul className="docs-list">
          <li>
            <code>setup(app)</code> — Validates routes, generates the document
            once, and registers the documentation endpoints using GET routes.
          </li>
          <li>
            <code>generate(app)</code> — Performs the same validation and
            generation without registering any routes. Each call returns a new
            document.
          </li>
          <li>
            <code>getDocument()</code> — Returns a copy of the document
            generated by <code>setup()</code>. Calling it before setup throws an
            error.
          </li>
        </ul>
        <P>
          Calling <code>setup()</code> again with the same application is a
          no-op. Calling it with a different application throws. Create a
          separate manager instance for each application.
        </P>
        <P>
          If setup fails validation, no documentation routes are registered. You
          can correct the issue and call setup again.
        </P>

        <H>Request documentation</H>
        <P>
          Use the <code>request</code> property to describe incoming request
          data. It supports body, query parameters, path parameters, and
          headers.
        </P>
        <Code>{`request: {
  body: CreateUserRule,
  contentType: 'application/json',
  query: UserQuerySchema,
  params: UserParamsSchema,
  headers: UserHeadersSchema,
}`}</Code>
        <P>Supported request content types:</P>
        <ul className="docs-list">
          <li>
            <code>application/json</code> — Default request body format.
          </li>
          <li>
            <code>application/x-www-form-urlencoded</code> — Form URL-encoded
            request bodies.
          </li>
          <li>
            <code>multipart/form-data</code> — Multipart form-data requests.
          </li>
        </ul>
        <P>Request parameter behavior:</P>
        <ul className="docs-list">
          <li>
            Path parameters are extracted from the documented route path, are
            always required, and are represented as strings by default.
          </li>
          <li>
            A <code>params</code> schema can refine the types of path
            parameters. Each path parameter is emitted only once.
          </li>
          <li>
            A parameter not present in the route path, or a nullable path
            parameter, is rejected.
          </li>
          <li>
            Query and header parameters are required exactly when their
            corresponding schema fields are required.
          </li>
          <li>
            A request body is required when at least one of its schema fields is
            required.
          </li>
          <li>GET and HEAD operations cannot declare request bodies.</li>
        </ul>
        <Note title="Reserved header parameters" type="warning">
          Header parameters named <code>Accept</code>,<code> Content-Type</code>
          , or <code>Authorization</code>
          are rejected because OpenAPI handles them specially. Use{" "}
          <code>contentType</code> for request content types and
          <code>security</code> for authentication.
        </Note>

        <H>Response documentation</H>
        <P>
          Define multiple response statuses for each route. A response can
          include a description, an optional schema, and an optional content
          type.
        </P>
        <Code>{`response: {
  200: {
    description: 'User retrieved successfully',
    schema: UserRule,
  },

  201: {
    description: 'User created successfully',
    schema: UserRule,
    contentType: 'application/vnd.api+json',
  },

  404: {
    description: 'User not found',
  },
}`}</Code>
        <P>
          Response content is declared only when a schema is provided. The
          package does not assume a JSON response body automatically.
        </P>
        <ul className="docs-list">
          <li>
            Status keys must be integers between <code>100</code> and
            <code>599</code>.
          </li>
          <li>
            <code>default</code> and wildcard status ranges such as
            <code> 2XX</code> are not supported.
          </li>
          <li>
            Statuses <code>1xx</code>, <code>204</code>, and
            <code>304</code> cannot include a response schema.
          </li>
        </ul>

        <H>Validator schema integration</H>
        <P>
          The package integrates with LykosJS validation schemas. You can reuse
          the same <code>defineSchema()</code> schema for runtime validation and
          API documentation instead of maintaining separate definitions.
        </P>
        <Code>{`import { defineSchema, Validator } from 'lykosjs'

const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.string(3, 50).email().required(),
})

// Runtime validation
Validator.validate(data, CreateUserRule)

// OpenAPI documentation
const openapi = new OpenAPIManager({
  info: {
    title: 'Users API',
    version: '1.0.0',
  },
  routes: {
    createUser: {
      method: 'POST',
      path: '/users',
      request: {
        body: CreateUserRule,
      },
      response: {
        201: {
          description: 'User created',
        },
      },
    },
  },
})`}</Code>
        <P>
          The schema converter transforms supported LykosJS validation rules
          into JSON Schema. It documents the rules; it does not execute runtime
          validation.
        </P>
        <P>Supported validation rule conversions:</P>
        <ul className="docs-list">
          <li>
            <code>required</code> — Adds the field to JSON Schema's
            <code> required</code> list. Required strings also receive a minimum
            length of at least one.
          </li>
          <li>Optional fields — Are excluded from the required list.</li>
          <li>
            <code>nullable</code> — Allows the null type in addition to the
            field's original type, including enum schemas.
          </li>
          <li>
            <code>string</code>, <code>number</code>, <code>boolean</code>, and{" "}
            <code>array</code> — Converted to their corresponding JSON Schema
            types.
          </li>
          <li>
            <code>email</code> — Converted to a string with
            <code> format: email</code>.
          </li>
          <li>
            <code>url</code> — Converted to a string with URI format and an
            HTTP/HTTPS pattern.
          </li>
          <li>
            <code>enum</code> — Converted to a string enum.
          </li>
          <li>
            <code>minLength</code> and <code>maxLength</code> — Converted to
            their JSON Schema equivalents.
          </li>
          <li>
            <code>min</code> and <code>max</code> on numbers — Converted to{" "}
            <code>minimum</code> and <code>maximum</code>.
          </li>
          <li>
            <code>min</code> and <code>max</code> on strings — Converted to{" "}
            <code>minLength</code> and <code>maxLength</code>.
          </li>
          <li>
            <code>minItems</code> and <code>maxItems</code> — Converted to their
            JSON Schema equivalents.
          </li>
          <li>
            <code>confirmed</code> — Adds the corresponding
            <code>{"<field>Confirmation"}</code> property that the Validator
            compares against.
          </li>
        </ul>
        <Note title="Unsupported validation rules" type="warning">
          Rules that cannot be represented faithfully cause a validation error
          instead of being silently ignored. This includes unknown rules,
          incompatible type rules, limits applied to the wrong type, and{" "}
          <code>required</code> combined with <code>nullable</code>.
        </Note>
        <P>
          The current LykosJS Validator does not provide nested objects, integer
          types, array item schemas, or custom rules. These capabilities are not
          included in the generated schema.
        </P>
        <P>Schema conversion happens once in the manager constructor.</P>

        <H>Authentication and security schemes</H>
        <P>
          Define authentication schemes once using
          <code> securitySchemes</code>, then reference them from individual
          route definitions through <code>security</code>.
        </P>
        <Code>{`const openapi = new OpenAPIManager({
  info: {
    title: 'My API',
    version: '1.0.0',
  },

  securitySchemes: {
    BearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
    },

    ApiKeyAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'X-API-Key',
    },

    CookieAuth: {
      type: 'apiKey',
      in: 'cookie',
      name: 'session',
    },
  },

  routes: {
    getProfile: {
      method: 'GET',
      path: '/me',
      security: ['BearerAuth'],
      response: {
        200: {
          description: 'Profile retrieved',
        },
      },
    },
  },
})`}</Code>
        <P>Supported security scheme types include:</P>
        <ul className="docs-list">
          <li>HTTP Bearer authentication, including JWT bearer format.</li>
          <li>API keys passed through request headers.</li>
          <li>API keys passed through query parameters.</li>
          <li>Cookie-based authentication.</li>
        </ul>
        <P>
          A route without <code>security</code> is not marked as protected in
          the generated documentation. When multiple scheme names are listed,
          any one of them is accepted (OR).
        </P>
        <P>
          Referencing an undeclared security scheme causes a configuration
          error.
        </P>
        <Note title="Documentation only" type="info">
          Security schemes describe authentication requirements in OpenAPI. They
          do not authenticate requests, verify JWTs, or manage sessions.
          Implement actual authentication separately in your LykosJS
          application.
        </Note>

        <H>Swagger UI</H>
        <P>
          The package serves Swagger UI locally using
          <code> swagger-ui-dist</code>. It does not depend on an external CDN
          to load the documentation interface.
        </P>
        <P>Default endpoints and assets:</P>
        <ul className="docs-list">
          <li>
            <code>GET /docs</code> — Swagger UI.
          </li>
          <li>
            <code>GET /docs/json</code> — Generated OpenAPI document.
          </li>
          <li>
            <code>/docs/assets/swagger-ui.css</code> — Swagger styles.
          </li>
          <li>
            <code>/docs/assets/swagger-ui-bundle.js</code> — Swagger UI bundle.
          </li>
          <li>
            <code>/docs/assets/init.js</code> — Swagger UI initialization.
          </li>
        </ul>
        <P>
          These are the package's three static asset paths. Requests do not use
          arbitrary file paths to read files.
        </P>
        <P>
          Swagger UI is served with a strict Content Security Policy. It uses
          self-hosted scripts, disables the online validator badge, and does not
          require inline scripts or external requests. Descriptions are rendered
          by Swagger UI with its own sanitizer.
        </P>
        <P>You can customize the documentation paths:</P>
        <Code>{`const openapi = new OpenAPIManager({
  info,
  routes,

  docs: '/api-docs',
  json: '/api-docs/json',

  swaggerUI: {
    title: 'My API Documentation',
    persistAuthorization: true,
    docExpansion: 'list',
  },
})`}</Code>
        <P>
          Set <code>docs: false</code> to disable Swagger UI while keeping the
          JSON endpoint enabled.
        </P>

        <H>Protect documentation routes</H>
        <P>
          Use the <code>middlewares</code> option to apply middleware
          specifically to the documentation endpoints.
        </P>
        <Code>{`import type {
  Context,
  NextFunc,
  Reply,
} from 'lykosjs'

const docsGuard = (
  ctx: Context,
  reply: Reply,
  next: NextFunc,
) => {
  return ctx.headers.get('x-docs-key') === process.env.DOCS_KEY
    ? next()
    : new Response('Unauthorized', { status: 401 })
}

const openapi = new OpenAPIManager({
  info,
  routes,
  middlewares: [docsGuard],
})`}</Code>
        <P>
          These middleware functions protect the documentation routes without
          changing the middleware configuration of your application endpoints.
        </P>
        <P>
          Global middleware registered using <code>app.use()</code>
          before <code>setup()</code> also applies to the documentation routes
          because LykosJS attaches global middleware when a route is registered.
        </P>
        <Note title="Production deployments" type="warning">
          To hide API documentation entirely in production, do not call
          <code> openapi.setup(app)</code> in your production environment.
        </Note>

        <H>Generated OpenAPI document</H>
        <P>
          The package generates an OpenAPI <code>3.1.0</code> document. The
          document is generated once during <code>setup()</code>
          and serialized for the JSON endpoint.
        </P>
        <Code lang="json">{`{
  "openapi": "3.1.0",
  "info": {
    "title": "My API",
    "version": "1.0.0"
  },
  "paths": {
    "/users": {
      "get": {
        "summary": "List users",
        "tags": ["Users"],
        "operationId": "getUsers",
        "responses": {
          "200": {
            "description": "Users retrieved successfully"
          }
        }
      }
    }
  }
}`}</Code>
        <P>
          Documentation keys are used as operation IDs. They are never used as
          endpoint paths.
        </P>
        <P>
          The JSON endpoint responds with
          <code> application/json; charset=utf-8</code> and
          <code> X-Content-Type-Options: nosniff</code>. Requests send the
          previously generated document instead of regenerating it.
        </P>

        <H>Error handling</H>
        <P>
          Configuration, compatibility, and route validation failures throw{" "}
          <code>OpenAPIValidationError</code>.
        </P>
        <Code>{`import {
  OpenAPIManager,
  OpenAPIValidationError,
} from '@lykosjs/openapi'

try {
  openapi.setup(app)
} catch (error) {
  if (error instanceof OpenAPIValidationError) {
    console.error(error.message)
    console.error(error.issues)
  }

  throw error
}`}</Code>
        <P>
          The error exposes a formatted message and structured
          <code> issues</code>. Issue categories include:
        </P>
        <ul className="docs-list">
          <li>
            <code>config</code> — Invalid configuration.
          </li>
          <li>
            <code>missing-route</code> — Documented route is not registered.
          </li>
          <li>
            <code>docs-conflict</code> — Documentation path conflicts with an
            existing route.
          </li>
        </ul>
        <P>Error messages do not include environment variables or secrets.</P>

        <H>TypeScript support</H>
        <P>
          The package ships TypeScript declarations and provides strict types
          for its public configuration, schemas, and generated document. Its
          public API does not use <code>any</code>.
        </P>
        <P>Exported types include:</P>
        <ul className="docs-list">
          <li>
            <code>OpenAPIOptions</code>, <code>OpenAPIRoute</code>
          </li>
          <li>
            <code>OpenAPIRequest</code>, <code>OpenAPIResponse</code>,{" "}
            <code>OpenAPIResponses</code>
          </li>
          <li>
            <code>OpenAPIMethod</code>, <code>OpenAPIInfo</code>,{" "}
            <code>OpenAPIServer</code>
          </li>
          <li>
            <code>OpenAPISecurityScheme</code>, <code>OpenAPIDocument</code>
          </li>
          <li>
            <code>SwaggerUIOptions</code>
          </li>
          <li>
            <code>LykosJSSchema</code>, <code>JsonSchema</code>,{" "}
            <code>ValidationIssue</code>
          </li>
        </ul>

        <H>Limitations</H>
        <P>
          The integration documents the capabilities supported by LykosJS and
          its Validator. Keep these limitations in mind when designing your API
          documentation.
        </P>
        <ul className="docs-list">
          <li>
            Routes registered after <code>setup()</code> are not validated or
            documented.
          </li>
          <li>
            Nested objects, integer types, array item schemas, and custom
            validation rules are not supported by the current Validator
            integration.
          </li>
          <li>Response headers are not supported.</li>
          <li>
            Response <code>default</code> and wildcard status ranges are not
            supported.
          </li>
          <li>
            <code>OPTIONS</code> operations are not supported.
          </li>
          <li>
            OAuth2 and OpenID Connect security schemes are outside the current
            supported scope.
          </li>
          <li>
            Form URL-encoded and multipart form fields reach handlers as
            strings. Convert values before applying numeric, boolean, or array
            validation rules.
          </li>
          <li>
            Optional routes with mismatched methods or parameter names are
            treated as unregistered and omitted from the document.
          </li>
          <li>
            Cookie authentication is documented using an API key security scheme
            with <code>in: 'cookie'</code>.
          </li>
        </ul>

        <H>Examples</H>
        <P>
          The package includes a complete Orvexa API example demonstrating route
          documentation, Validator schemas, security schemes, optional routes,
          and deprecated operations.
        </P>
        <Code lang="bash">{`bun run examples/orvexa.ts`}</Code>

        <H>Development</H>
        <Code lang="bash">{`bun install
bun run check
bun run build`}</Code>
        <P>
          The development setup expects the LykosJS repository next to this
          package at <code>../lykosjs</code>, with the framework built. The
          package uses the local repository as its development dependency.
        </P>

        <H>Part of the LykosJS ecosystem</H>
        <P>
          <code>@lykosjs/openapi</code> connects your actual LykosJS routes with
          a validated OpenAPI specification and locally hosted Swagger UI.
          Document your endpoints in one place, reuse your validation schemas,
          and detect documentation mismatches before serving your API.
        </P>
      </>
    ),
  },

  testing: {
    title: "Testing",
    eyebrow: "PRODUCTION",
    description:
      "Test LykosJS applications with Bun's built-in test runner: unit tests, validation, middleware, authentication, GraphQL, real HTTP integration tests, databases and WebSockets.",
    body: (
      <>
        <H>Introduction</H>
        <P>
          Tests tell you whether your application still behaves correctly after
          every change. They catch regressions early, document the expected
          behavior of your code, and make refactoring safe.
        </P>
        <P>
          LykosJS applications are tested with Bun's built-in test runner. You
          do not need Jest or Vitest: <code>bun:test</code> provides{" "}
          <code>describe</code>, <code>test</code>, <code>expect</code>,
          lifecycle hooks, mocks, spies, fake timers and coverage out of the
          box, with native TypeScript support.
        </P>
        <P>
          This guide follows the structure that the official REST and GraphQL
          starters generate, and shows how to test each layer of a LykosJS
          application.
        </P>

        <div className="docs-feature-grid">
          <article>
            <b>01 / Unit tests</b>
            <p>
              Services, resolvers, validators and middleware in isolation, with
              dependencies replaced by mocks.
            </p>
          </article>
          <article>
            <b>02 / Integration tests</b>
            <p>
              A real LykosJS server on a local port, called with the standard
              fetch API.
            </p>
          </article>
          <article>
            <b>03 / Data tests</b>
            <p>
              Queries, constraints and transactions against an isolated test
              database.
            </p>
          </article>
        </div>

        <H>Setup</H>
        <P>
          Bun discovers every file whose name ends with <code>.test.ts</code>,{" "}
          <code>_test_.ts</code>, <code>.spec.ts</code> or{" "}
          <code>_spec_.ts</code>. Nothing needs to be installed or configured.
        </P>
        <P>
          The generated starters keep each feature's tests in a{" "}
          <code>tests/</code> folder beside the feature. Keep this convention so
          tests stay close to the code they verify.
        </P>
        <Code lang="text">{`src/
├── launch.ts
├── modules.ts
└── modules/
    ├── users/
    │   ├── tests/
    │   │   ├── users.controller.test.ts
    │   │   └── users.service.test.ts
    │   ├── users.controller.ts
    │   ├── users.module.ts
    │   ├── users.route.ts
    │   └── users.service.ts
    └── customers/
        ├── tests/
        │   └── customers.service.test.ts
        └── customers.service.ts`}</Code>
        <Note title="Generated tests" type="info">
          The CLI generates basic structure tests: they check that the class can
          be created and exposes its methods. They are a starting point, not a
          replacement for tests of real behavior.
        </Note>

        <H>Run your tests</H>
        <Code lang="bash">{`# Run every test file
bun test

# Run one file or one folder
bun test src/modules/users/tests/users.service.test.ts
bun test src/modules/users

# Run only tests whose name matches a pattern
bun test --test-name-pattern "should create"

# Re-run on every change
bun test --watch

# Print a coverage report
bun test --coverage`}</Code>
        <P>
          Add scripts to your package.json so the whole team uses the same
          commands:
        </P>
        <Code lang="json">{`{
  "scripts": {
    "test": "bun test",
    "test:watch": "bun test --watch",
    "test:coverage": "bun test --coverage"
  }
}`}</Code>

        <H>Write your first test</H>
        <P>
          <code>describe</code> groups related tests, <code>test</code> (or its
          alias <code>it</code>) defines one case, and <code>expect</code>{" "}
          checks the result.
        </P>
        <Code lang="typescript">{`import { describe, expect, test } from 'bun:test'
import { CustomersService } from '../customers.service'

describe('CustomersService', () => {
  const service = new CustomersService()

  test('should build the full name', () => {
    expect(service.getDisplayName('Zen', 'Allaham')).toBe('Zen Allaham')
  })

  test('should reject an underage customer', () => {
    expect(service.isAdult(16)).toBe(false)
  })
})`}</Code>

        <H>Lifecycle hooks</H>
        <P>
          Hooks prepare and clean up state around your tests. Create fresh
          objects in <code>beforeEach</code> so no test depends on another.
        </P>
        <Code lang="typescript">{`import { afterAll, afterEach, beforeAll, beforeEach, describe, test } from 'bun:test'

describe('lifecycle', () => {
  beforeAll(() => {
    // Once, before the first test (open a connection, start a server)
  })

  beforeEach(() => {
    // Before every test (create a fresh service, reset mocks)
  })

  afterEach(() => {
    // After every test (restore spies, clear data)
  })

  afterAll(() => {
    // Once, after the last test (close connections, stop the server)
  })

  test('runs between the hooks', () => {})
})`}</Code>
        <Note title="Keep tests independent" type="warning">
          A test must pass when it runs alone and in any order. Do not share
          mutable data between tests, and reset mocks and database rows in the
          hooks.
        </Note>

        <H>Unit test a service</H>
        <P>
          A service receives its dependencies through the constructor, so a test
          can pass a small fake instead of a real database. The service below
          reads a user through an injected model.
        </P>
        <Code lang="typescript">{`// src/modules/users/users.service.ts
import { NotFoundException } from 'lykosjs'

export interface UserRecord {
  id: string
  email: string
}

export interface UsersStore {
  findByPk(id: string): Promise<UserRecord | null>
}

export class UsersService {
  constructor(private readonly users: UsersStore) {}

  async findOne(id: string) {
    const user = await this.users.findByPk(id)

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user
  }
}`}</Code>
        <Code lang="typescript">{`// src/modules/users/tests/users.service.test.ts
import { beforeEach, describe, expect, mock, test } from 'bun:test'
import { NotFoundException } from 'lykosjs'
import { UsersService, type UserRecord } from '../users.service'

const user: UserRecord = { id: 'user-1', email: 'zen@example.com' }

describe('UsersService', () => {
  const findByPk = mock(async (id: string): Promise<UserRecord | null> =>
    id === user.id ? user : null,
  )

  let service: UsersService

  beforeEach(() => {
    findByPk.mockClear()
    service = new UsersService({ findByPk })
  })

  test('returns an existing user', async () => {
    await expect(service.findOne('user-1')).resolves.toEqual(user)
    expect(findByPk).toHaveBeenCalledWith('user-1')
  })

  test('throws NotFoundException for a missing user', async () => {
    await expect(service.findOne('missing')).rejects.toBeInstanceOf(
      NotFoundException,
    )
  })
})`}</Code>
        <Note title="Describe the dependency by what you use" type="tip">
          Typing the dependency with a small interface (like{" "}
          <code>UsersStore</code>) lets a test pass a plain object. When the
          real type is a large class, use{" "}
          <code>{"fake as unknown as RealType"}</code> once, at the single place
          where you build the service. Never use <code>any</code>.
        </Note>

        <H>Async code and errors</H>
        <P>
          Return or await every promise inside a test. Use <code>resolves</code>{" "}
          and <code>rejects</code> to assert on promises, and{" "}
          <code>toBeInstanceOf</code> to check the exception class.
        </P>
        <Code lang="typescript">{`test('rejects with a conflict', async () => {
  await expect(service.create(input)).rejects.toBeInstanceOf(ConflictException)
})

test('rejects with a message', async () => {
  await expect(service.findOne('missing')).rejects.toThrow('User not found')
})`}</Code>
        <Note title="Always await async assertions" type="warning">
          Without <code>await</code>, the test can finish before the assertion
          runs and pass even though the code is wrong.
        </Note>

        <H>Mocks and spies</H>
        <P>
          <code>mock()</code> creates a function that records its calls, and{" "}
          <code>spyOn()</code> wraps an existing method. Restore spies after
          each test so they do not leak.
        </P>
        <Code lang="typescript">{`import { afterEach, expect, mock, spyOn, test } from 'bun:test'

test('records calls and arguments', async () => {
  const send = mock(async (to: string) => ({ delivered: true, to }))

  const result = await send('zen@example.com')

  expect(result.delivered).toBe(true)
  expect(send).toHaveBeenCalledTimes(1)
  expect(send).toHaveBeenCalledWith('zen@example.com')
})

test('silences expected console errors', () => {
  const spy = spyOn(console, 'error').mockImplementation(() => {})

  console.error('expected failure')

  expect(spy).toHaveBeenCalled()
  spy.mockRestore()
})`}</Code>
        <ul className="docs-list">
          <li>
            <code>mockClear()</code> — resets recorded calls.
          </li>
          <li>
            <code>mockReset()</code> — resets calls and the implementation.
          </li>
          <li>
            <code>mockResolvedValue(value)</code> /{" "}
            <code>mockRejectedValue(error)</code> — fix the result of an async
            mock.
          </li>
          <li>
            <code>mockRestore()</code> — puts the original method back after{" "}
            <code>spyOn()</code>.
          </li>
        </ul>
        <Note title="Mock the boundaries" type="info">
          Replace databases, mail providers and external APIs. Do not mock the
          behavior that the test exists to verify.
        </Note>

        <H>Control time</H>
        <P>
          Tests that depend on the clock (expiry, TTL, token lifetime) should
          not wait for real time. <code>setSystemTime()</code> moves the clock
          instantly.
        </P>
        <Code lang="typescript">{`import { afterEach, beforeEach, expect, setSystemTime, test } from 'bun:test'

beforeEach(() => {
  setSystemTime(new Date('2026-01-01T00:00:00Z'))
})

afterEach(() => {
  setSystemTime() // back to the real clock
})

test('an entry expires after its TTL', async () => {
  await cache.set('key', 'value', 60)

  setSystemTime(new Date('2026-01-01T00:01:01Z'))

  expect(await cache.get('key')).toBeUndefined()
})`}</Code>

        <H>Test validation</H>
        <P>
          Validation is the boundary between untrusted input and your logic.
          Test valid data, every required field, and every rule that can fail.
          Always narrow the result with <code>result.valid</code> before reading{" "}
          <code>result.data</code>.
        </P>
        <Code lang="typescript">{`import { describe, expect, test } from 'bun:test'
import { defineSchema, Validator } from 'lykosjs'

const CreateCustomerRule = defineSchema({
  name: Validator.string(2, 100).required(),
  email: Validator.text().trim().lowercase().email().required(),
  age: Validator.number(18, 120).optional(),
})

describe('CreateCustomerRule', () => {
  test('accepts valid data and normalizes it', () => {
    const result = Validator.validate(
      { name: 'Zen', email: '  ZEN@Example.com ', age: 25 },
      CreateCustomerRule,
    )

    expect(result.valid).toBe(true)

    if (result.valid) {
      expect(result.data.email).toBe('zen@example.com')
    }
  })

  test('reports every failing field', () => {
    const result = Validator.validate(
      { name: 'Z', email: 'not-an-email' },
      CreateCustomerRule,
    )

    expect(result.valid).toBe(false)

    if (!result.valid) {
      expect(Object.keys(result.errors)).toEqual(['name', 'email'])
      expect(result.errors.email).toContain('email must be a valid email')
    }
  })

  test('rejects a missing required field', () => {
    const result = Validator.validate({ email: 'zen@example.com' }, CreateCustomerRule)

    expect(result.valid).toBe(false)

    if (!result.valid) {
      expect(result.errors.name).toContain('name is required')
    }
  })
})`}</Code>
        <Note title="Boundaries to cover" type="info">
          Check the minimum and maximum of every limit, blank strings, the{" "}
          <code>null</code> case for nullable fields, and nested object paths
          such as <code>address.city</code>.
        </Note>

        <H>Test middleware</H>
        <P>
          A middleware is a plain function <code>(ctx, reply, next)</code>, so
          you can call it directly with a minimal context and a mocked{" "}
          <code>next</code>. Build the fakes once in a small helper.
        </P>
        <Code lang="typescript">{`// src/testing/fakes.ts
import type { Context, Reply } from 'lykosjs'

export function fakeContext(partial: Partial<Context> = {}): Context {
  return { method: 'GET', path: '/', ...partial } as unknown as Context
}

export function fakeReply(): Reply {
  return {} as unknown as Reply
}`}</Code>
        <Code lang="typescript">{`import { describe, expect, mock, test } from 'bun:test'
import type { ContextMiddleware } from 'lykosjs'
import { fakeContext, fakeReply } from '../../testing/fakes'

const maintenance: ContextMiddleware = async (ctx, reply, next) => {
  if (process.env.MAINTENANCE === 'true') {
    return new Response('Service unavailable', { status: 503 })
  }

  return next()
}

describe('maintenance middleware', () => {
  test('continues the pipeline when maintenance is off', async () => {
    process.env.MAINTENANCE = 'false'

    const next = mock(async () => new Response('ok'))
    const response = await maintenance(fakeContext(), fakeReply(), next)

    expect(next).toHaveBeenCalledTimes(1)
    expect(response.status).toBe(200)
  })

  test('short-circuits when maintenance is on', async () => {
    process.env.MAINTENANCE = 'true'

    const next = mock(async () => new Response('ok'))
    const response = await maintenance(fakeContext(), fakeReply(), next)

    expect(next).not.toHaveBeenCalled()
    expect(response.status).toBe(503)

    process.env.MAINTENANCE = 'false'
  })
})`}</Code>
        <P>
          Cover three paths for every middleware: it lets the request through,
          it stops the request, and it behaves correctly when{" "}
          <code>next()</code> throws. Also test the order of several middlewares
          through a real request, because the order changes the result.
        </P>

        <H>Integration tests with a real server</H>
        <P>
          An integration test starts the application on a local port and calls
          it with <code>fetch</code>. This verifies routing, middleware, body
          parsing and responses together. <code>app.listen()</code> returns the
          Bun server, so you can stop it when the suite ends.
        </P>
        <Code lang="typescript">{`// src/testing/test-server.ts
import { Lykos } from 'lykosjs'

export function startTestServer(configure: (app: Lykos) => void, port: number) {
  const app = new Lykos()

  configure(app)

  const server = app.listen(port)

  return {
    baseUrl: 'http://localhost:' + port,
    stop: () => server.stop(true),
  }
}`}</Code>
        <Code lang="typescript">{`import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { startTestServer } from '../../testing/test-server'

interface CustomersBody {
  success: boolean
  data: { id: number; name: string }[]
}

describe('GET /customers', () => {
  const server = startTestServer((app) => {
    app.GET('/customers', async (ctx, reply) =>
      reply.json({ success: true, data: [{ id: 1, name: 'Zen' }] }),
    )
  }, 4101)

  afterAll(() => {
    server.stop()
  })

  test('returns the customers', async () => {
    const response = await fetch(server.baseUrl + '/customers')
    const body = (await response.json()) as CustomersBody

    expect(response.status).toBe(200)
    expect(body.data).toHaveLength(1)
    expect(body.data[0]?.name).toBe('Zen')
  })
})`}</Code>
        <Note title="One port per test file" type="warning">
          Bun can run test files in the same process. Give every file that
          starts a server its own port, and always stop the server in{" "}
          <code>afterAll</code>, or the next run fails with an address already
          in use error.
        </Note>

        <H>Test request bodies and methods</H>
        <P>
          Send the right <code>Content-Type</code> and check both the success
          and the failure responses. The handler below validates the body and
          returns <code>422</code> when it is invalid.
        </P>
        <Code lang="typescript">{`import { afterAll, describe, expect, test } from 'bun:test'
import { defineSchema, Validator } from 'lykosjs'
import { startTestServer } from '../../testing/test-server'

const CreateCustomerRule = defineSchema({
  name: Validator.string(2, 100).required(),
  email: Validator.text().trim().lowercase().email().required(),
})

describe('POST /customers', () => {
  const server = startTestServer((app) => {
    app.POST('/customers', async (ctx, reply) => {
      const body = await ctx.json<Record<string, unknown>>()
      const result = Validator.validate(body, CreateCustomerRule)

      if (!result.valid) {
        return reply.UnprocessableContent({ errors: result.errors })
      }

      return reply.Created({ data: result.data })
    })
  }, 4102)

  afterAll(() => {
    server.stop()
  })

  const post = (payload: unknown) =>
    fetch(server.baseUrl + '/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

  test('creates a customer', async () => {
    const response = await post({ name: 'Zen', email: 'zen@example.com' })

    expect(response.status).toBe(201)
  })

  test('rejects invalid data with 422', async () => {
    const response = await post({ name: '', email: 'invalid' })

    expect(response.status).toBe(422)
  })

  test('rejects malformed JSON with 400', async () => {
    const response = await fetch(server.baseUrl + '/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{ not json',
    })

    expect(response.status).toBe(400)
  })
})`}</Code>
        <P>
          Do the same for every method you expose: missing resources return{" "}
          <code>404</code>, a wrong method returns <code>405</code>, and a body
          that is too large returns <code>413</code>.
        </P>

        <H>Test authentication</H>
        <P>
          Protected routes must reject requests without valid credentials and
          accept requests with them. Build an <code>AuthMiddleware</code> with a
          fake verifier so the test does not need real tokens.
        </P>
        <Code lang="typescript">{`import { afterAll, describe, expect, test } from 'bun:test'
import { AuthMiddleware } from 'lykosjs'
import { startTestServer } from '../../testing/test-server'

const auth = new AuthMiddleware(
  async (token) => (token === 'valid-token' ? { id: 'user-1' } : null),
  { mode: 'bearer' },
)

describe('protected route', () => {
  const server = startTestServer((app) => {
    app.GET(
      '/profile',
      async (ctx, reply) => reply.OK({ id: ctx.user?.id }),
      auth.middleware,
    )
  }, 4103)

  afterAll(() => {
    server.stop()
  })

  const get = (headers: Record<string, string> = {}) =>
    fetch(server.baseUrl + '/profile', { headers })

  test('rejects a request without a token', async () => {
    expect((await get()).status).toBe(401)
  })

  test('rejects a malformed Authorization header', async () => {
    expect((await get({ authorization: 'Basic abc' })).status).toBe(401)
  })

  test('rejects an invalid token', async () => {
    expect((await get({ authorization: 'Bearer wrong' })).status).toBe(401)
  })

  test('accepts a valid token and exposes the user', async () => {
    const response = await get({ authorization: 'Bearer valid-token' })

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ id: 'user-1' })
  })
})`}</Code>
        <Note title="Use test credentials only" type="warning">
          Never put real tokens, secrets or production users in a test. Use
          fixed fake values, and cover expired tokens and users without the
          required role as well.
        </Note>

        <H>Test error handling</H>
        <P>
          Services throw HTTP exceptions, so assert on the exception class in a
          unit test. For the HTTP status, test the actual response of the
          running application.
        </P>
        <Code lang="typescript">{`import { expect, test } from 'bun:test'
import { ConflictException } from 'lykosjs'

test('exposes the status code and code of the exception', () => {
  const error = new ConflictException({ message: 'Email already exists', field: 'email' })

  expect(error.statusCode).toBe(409)
  expect(error.code).toBe('CONFLICT')
  expect(error.toJSON()).toMatchObject({ message: 'Email already exists', field: 'email' })
})

test('does not leak details of a 5xx exception', () => {
  const error = new InternalServerErrorException({ message: 'db password is hunter2' })

  expect(error.toJSON().message).toBe('Internal Server Error')
})`}</Code>
        <Note title="Check what your error handler really does" type="warning">
          The built-in <code>ErrorHandler</code> recognizes{" "}
          <code>HttpError</code>. Write an HTTP test for the status you expect
          from a thrown <code>HttpException</code> so you notice immediately if
          it produces a <code>500</code> instead.
        </Note>

        <H>Test GraphQL resolvers</H>
        <P>
          Resolvers are plain classes, so test them without running a GraphQL
          server. Mock the service, call the resolver method with its argument
          object, and verify the delegation. These tests live in{" "}
          <code>tests/users.resolver.test.ts</code>.
        </P>
        <Code lang="typescript">{`import { beforeEach, describe, expect, mock, test } from 'bun:test'
import { UsersResolver } from '../users.resolver'
import type { UsersService } from '../users.service'

const user = { id: 'user-1', name: 'Zen', email: 'zen@example.com' }

describe('UsersResolver', () => {
  const usersService = {
    findAll: mock(async () => [user]),
    findOne: mock(async (id: string) => (id === user.id ? user : undefined)),
    create: mock(async () => user),
  }

  let resolver: UsersResolver

  beforeEach(() => {
    usersService.findAll.mockClear()
    usersService.findOne.mockClear()
    usersService.create.mockClear()

    resolver = new UsersResolver(usersService as unknown as UsersService)
  })

  test('users returns the list from the service', async () => {
    await expect(resolver.users()).resolves.toEqual([user])
    expect(usersService.findAll).toHaveBeenCalledTimes(1)
  })

  test('user passes the id to the service', async () => {
    await resolver.user({ id: 'user-1' })

    expect(usersService.findOne).toHaveBeenCalledWith('user-1')
  })

  test('createUser passes the input to the service', async () => {
    const input = { name: 'Zen', email: 'zen@example.com', password: 'password123' }

    await resolver.createUser({ input })

    expect(usersService.create).toHaveBeenCalledWith(input)
  })

  test('propagates service errors', async () => {
    usersService.findAll.mockRejectedValueOnce(new Error('database down'))

    await expect(resolver.users()).rejects.toThrow('database down')
  })
})`}</Code>
        <P>
          The request handler is also easy to test alone: give it a mocked
          executor and check how it treats an empty query.
        </P>
        <Code lang="typescript">{`import { describe, expect, mock, test } from 'bun:test'
import { GraphQLHandler } from '../../../graphql/graphql.handler'
import type { GraphQLExecutor } from '../../../graphql/graphql.executor'

describe('GraphQLHandler', () => {
  const execute = mock(async () => ({ data: { users: [] } }))
  const handler = new GraphQLHandler({ execute } as unknown as GraphQLExecutor)

  test('rejects an empty query without calling the executor', async () => {
    const result = await handler.handle({ query: '   ' })

    expect(result).toEqual({ errors: [{ message: 'GraphQL query is required' }] })
    expect(execute).not.toHaveBeenCalled()
  })

  test('forwards the query and variables', async () => {
    await handler.handle({ query: 'query { users { id } }', variables: { page: 1 } })

    expect(execute).toHaveBeenCalledWith('query { users { id } }', { page: 1 })
  })
})`}</Code>
        <Note title="Keep resolver and service names aligned" type="info">
          The examples follow the generated starter: the service exposes{" "}
          <code>findAll</code>, <code>findOne</code>, <code>create</code>,{" "}
          <code>update</code> and <code>delete</code>. Adjust the names if your
          service differs.
        </Note>

        <H>What to verify in a resolver test</H>
        <List>
          <li>
            <b>Arguments:</b> the resolver forwards its arguments to the correct
            service method.
          </li>
          <li>
            <b>Return value:</b> the service result is returned unchanged.
          </li>
          <li>
            <b>Errors:</b> a failing service rejects the resolver call.
          </li>
          <li>
            <b>Boundaries:</b> test the full endpoint separately with an
            integration test against <code>POST /graphql</code>.
          </li>
        </List>

        <H>Test database operations</H>
        <P>
          A mock cannot tell you whether a query is valid, so test the data
          layer against a real but isolated database: a dedicated test database,
          an in-memory MongoDB server, or SQLite.
        </P>
        <Code lang="typescript">{`import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'bun:test'
import { database, pool } from '../../../config/db/drizzle'
import { UserSchema } from '../schemas/user.schema'

describe('users table', () => {
  beforeAll(async () => {
    // Run migrations against the TEST database here
  })

  beforeEach(async () => {
    await database.delete(UserSchema) // start every test from an empty table
  })

  afterAll(async () => {
    await pool.end()
  })

  test('enforces a unique email', async () => {
    const row = { firstName: 'Zen', lastName: 'Allaham', username: 'zen', email: 'zen@example.com', password: 'hash' }

    await database.insert(UserSchema).values(row)

    await expect(
      database.insert(UserSchema).values({ ...row, username: 'zen-2' }),
    ).rejects.toThrow()
  })
})`}</Code>
        <ul className="docs-list">
          <li>Verify create, read, update and delete.</li>
          <li>Verify constraints and invalid operations.</li>
          <li>Verify that a failed transaction rolls everything back.</li>
          <li>Clean the data before each test, not only after the suite.</li>
        </ul>
        <Note title="Never test against production" type="warning">
          Point the tests at a dedicated database through a separate environment
          variable, and make destructive cleanup impossible to run elsewhere.
        </Note>

        <H>Test WebSockets</H>
        <P>
          Start the server with Socket.IO, connect a real client, and wait for
          the event with a promise. Always disconnect the client and stop the
          server at the end.
        </P>
        <Code lang="bash">{`bun add -d socket.io-client`}</Code>
        <Code lang="typescript">{`import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { io as connect, type Socket } from 'socket.io-client'
import { Lykos } from 'lykosjs'

describe('socket events', () => {
  const app = new Lykos()
  const server = (() => {
    const socketServer = app.socketIO()

    socketServer.on('connection', (socket) => {
      socket.emit('ready', { ok: true })
    })

    return app.listen(4104)
  })()

  let client: Socket

  beforeAll(() => {
    client = connect('http://localhost:4104', { transports: ['websocket'] })
  })

  afterAll(() => {
    client.disconnect()
    server.stop(true)
  })

  test('receives the ready event after connecting', async () => {
    const payload = await new Promise<{ ok: boolean }>((resolve) => {
      client.on('ready', resolve)
    })

    expect(payload.ok).toBe(true)
  })
})`}</Code>
        <P>
          Also test rejected connections when authentication is required,
          broadcasts to the right room, and cleanup after a client disconnects.
        </P>

        <H>Coverage</H>
        <P>Bun reports which lines and functions your tests execute:</P>
        <Code lang="bash">{`bun test --coverage`}</Code>
        <P>
          Use the report to find code that no test reaches, especially error
          branches. A high percentage does not prove correctness, so write tests
          for behavior and edge cases rather than for the number.
        </P>

        <H>Continuous integration</H>
        <P>
          Run the suite on every push and pull request so regressions are caught
          before merging.
        </P>
        <Code lang="yaml">{`name: Tests

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: oven-sh/setup-bun@v2

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Run tests
        run: bun test --coverage`}</Code>

        <H>Troubleshooting</H>
        <ul className="docs-list">
          <li>
            <b>Address already in use:</b> a previous test did not stop its
            server, or two files share a port. Stop servers in{" "}
            <code>afterAll</code> and give each file its own port.
          </li>
          <li>
            <b>The test passes but should fail:</b> an assertion on a promise
            was not awaited.
          </li>
          <li>
            <b>The process never exits:</b> an open database connection, timer
            or socket. Close it in <code>afterAll</code>, or call{" "}
            <code>unref()</code> on timers.
          </li>
          <li>
            <b>A mock keeps old calls:</b> call <code>mockClear()</code> in{" "}
            <code>beforeEach</code>.
          </li>
          <li>
            <b>Handler returns 500 in a test:</b> the handler did not return a{" "}
            <code>Response</code>. Return the result of the reply helper.
          </li>
        </ul>

        <H>Best practices</H>
        <List>
          <li>Test behavior and results, not internal implementation.</li>
          <li>Give tests names that describe the expected behavior.</li>
          <li>Create fresh objects in beforeEach to keep tests independent.</li>
          <li>
            Cover failures as carefully as successes: invalid input, missing
            resources, unauthorized users, unexpected errors.
          </li>
          <li>
            Mock external boundaries, and use real databases for data tests.
          </li>
          <li>Close servers, connections and timers after the suite.</li>
          <li>Never use production data, credentials or databases.</li>
          <li>Run the suite in CI on every pull request.</li>
        </List>

        <Note title="Start with what matters most" type="tip">
          Begin with business logic in services, validation rules and
          authentication. Then add integration tests for your critical
          endpoints. A small, reliable suite is worth more than a large one that
          nobody trusts.
        </Note>
      </>
    ),
  },

  devtools: {
  title: "Overview",
  eyebrow: "DEVELOPER TOOLS",
  description:
    "Explore the tools and automation workflows that support LykosJS development, maintain project quality, and simplify contributions.",
  body: (
    <>
      <H>Tools That Support Development</H>
      <P>
        Developing LykosJS goes beyond writing code. It involves a set of
        tools and workflows designed to organize development, verify code
        quality, and make collaboration and contributions easier.
      </P>

      <P>
        The project provides a foundation for development tooling and
        automation, including GitHub integrations that help manage
        development workflows and validate changes consistently.
      </P>

      <H>What This Section Covers</H>
      <div className="docs-feature-grid">
        <div>
          <b>Development Workflow</b>
          <p>
            Organizing development processes and tools that support everyday
            work.
          </p>
        </div>
        <div>
          <b>Automation</b>
          <p>
            Using automation to reduce manual tasks and improve development
            workflow reliability.
          </p>
        </div>
        <div>
          <b>Code Quality</b>
          <p>
            Maintaining code quality and validating changes before they are
            merged.
          </p>
        </div>
        <div>
          <b>CI/CD Integration</b>
          <p>
            Exploring GitHub Actions and continuous integration and
            deployment workflows.
          </p>
        </div>
      </div>

      <H>Explore the Tooling</H>
      <P>
        Continue to the GitHub Actions & CI/CD page to learn about the
        automation setup and workflows used in LykosJS development.
      </P>

      <Note title="Built for Reliable Development">
        These tools aim to make contributing to LykosJS more organized
        while maintaining project quality as the framework evolves.
      </Note>
    </>
  ),
},



  "github-actions": {
    title: "GitHub Actions & CI/CD",
    eyebrow: "DEVELOPER TOOLS",
    description:
      "Automate testing and builds with GitHub Actions. Understand the default LykosJS CI workflow, extend it with additional checks, and prepare your project for automated deployment.",
    body: (
      <>
        <H>Overview</H>
        <P>GitHub Actions is the automation platform built into GitHub. It runs workflows defined in your repository in response to events such as a push or a pull request, and it is commonly used to run tests, build applications, enforce code quality and deploy releases.</P>
        <P>LykosJS includes a preconfigured workflow at <code>.github/workflows/ci.yml</code>. It is a starting point for Continuous Integration (CI): whenever code is pushed to <code>main</code>, or a pull request targets it, the workflow installs dependencies, runs the test suite and builds the project.</P>
        <Note title="CI and CD are different stages" type="info">
          Continuous Integration verifies every change automatically through tests and builds. Continuous Deployment (CD) goes one step further and releases verified changes. The default LykosJS workflow covers CI only. Deployment is added separately, as described later in this page.
        </Note>

        <H>The default workflow</H>
        <P>GitHub detects every YAML file inside <code>.github/workflows/</code> and runs it whenever one of its configured events occurs. This is the workflow LykosJS provides:</P>
        <Code lang="yaml">{`# .github/workflows/ci.yml

# GitHub Actions workflow for running tests and building the project on every push and pull request.
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    name: Test & Build
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Bun
        uses: oven-sh/setup-bun@v2

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Run tests
        run: bun test

      - name: Build project
        run: bun run build`}</Code>

        <H>Workflow anatomy</H>
        <P>The file is made of four building blocks: a name, the events that trigger it, one or more jobs, and the steps that each job executes.</P>

        <H>1. Name</H>
        <Code lang="yaml">{`name: CI`}</Code>
        <P>The name is what GitHub displays in the Actions tab and in the checks list of a pull request.</P>

        <H>2. Triggers</H>
        <Code lang="yaml">{`on:
  push:
    branches: [main]
  pull_request:
    branches: [main]`}</Code>
        <P>The <code>on</code> key defines which events start the workflow.</P>
        <List>
          <li><b>push:</b> runs when commits are pushed to <code>main</code>. Pushes to other branches do not trigger the workflow.</li>
          <li><b>pull_request:</b> runs when a pull request that targets <code>main</code> is opened, or updated with new commits.</li>
        </List>
        <Note title="The pull_request branch is the destination" type="info">
          The branch listed under <code>pull_request</code> is the branch the pull request merges into, not the branch where the changes were written. A feature branch is checked as soon as a pull request to <code>main</code> exists.
        </Note>

        <H>3. Jobs and runners</H>
        <Code lang="yaml">{`jobs:
  test:
    name: Test & Build
    runs-on: ubuntu-latest`}</Code>
        <P>A workflow contains one or more jobs. The default workflow defines a single job with the identifier <code>test</code>, displayed as <code>Test &amp; Build</code>. This display name is also the name of the status check that appears on pull requests.</P>
        <P>The <code>runs-on</code> key selects the machine that executes the job. <code>ubuntu-latest</code> is a GitHub-hosted runner with the latest Ubuntu image. Every job starts on a fresh runner, so nothing is shared between jobs unless you pass it explicitly.</P>

        <H>4. Steps</H>
        <P>Steps run sequentially inside a job. If a step fails, the remaining steps are skipped by default and the job is marked as failed.</P>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>Command</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Checkout repository</td>
              <td><code>actions/checkout@v4</code></td>
              <td>Downloads the repository source code into the runner workspace so later steps can use it.</td>
            </tr>
            <tr>
              <td>Setup Bun</td>
              <td><code>oven-sh/setup-bun@v2</code></td>
              <td>Installs Bun on the runner. You can pin the version with the <code>bun-version</code> input.</td>
            </tr>
            <tr>
              <td>Install dependencies</td>
              <td><code>bun install --frozen-lockfile</code></td>
              <td>Installs exactly the versions recorded in the lockfile, and fails if the lockfile and <code>package.json</code> disagree.</td>
            </tr>
            <tr>
              <td>Run tests</td>
              <td><code>bun test</code></td>
              <td>Runs the project's test suite with Bun's built-in test runner. A failing test returns a non-zero exit code and fails the workflow.</td>
            </tr>
            <tr>
              <td>Build project</td>
              <td><code>bun run build</code></td>
              <td>Runs the <code>build</code> script from <code>package.json</code> to confirm the project builds successfully.</td>
            </tr>
          </tbody>
        </table>
        <Note title="A build script is required" type="warning">
          The build step runs the <code>build</code> script of your <code>package.json</code>. If the script does not exist, the step fails. Define it, or remove the step.
        </Note>

        <H>Execution flow</H>
        <Code lang="text">{`Push / Pull Request
        |
        v
Checkout Repository
        |
        v
Setup Bun
        |
        v
Install Dependencies
        |
        v
Run Tests
        |
        v
Build Project
        |
        v
Workflow Success`}</Code>
        <P>GitHub reports the result of every step and of the job as a whole. A green check means that all steps completed successfully. A failure at any point stops the job and marks the pull request check as failed.</P>

        <H>Extending the workflow</H>
        <P>The default workflow is intentionally minimal. The following sections describe the most useful additions, from reproducible runtimes to safer defaults.</P>

        <H>Pin the Bun version</H>
        <P>Without an explicit version, a new Bun release can change CI behavior without any change in your repository. Pin the version your project targets so local development and CI stay aligned.</P>
        <Code lang="yaml">{`- name: Setup Bun
  uses: oven-sh/setup-bun@v2
  with:
    bun-version: "1.4.0"`}</Code>
        <P>LykosJS requires Bun 1.4 or newer, so never pin a version below that.</P>

        <H>Test multiple Bun versions</H>
        <P>A matrix strategy runs the same job once for each value you list. It is useful for verifying compatibility with the minimum supported version and with the latest release.</P>
        <Code lang="yaml">{`jobs:
  test:
    name: Test & Build
    runs-on: ubuntu-latest

    strategy:
      fail-fast: false
      matrix:
        bun-version: ["1.4.0", "latest"]

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Bun
        uses: oven-sh/setup-bun@v2
        with:
          bun-version: \${{ matrix.bun-version }}

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Run tests
        run: bun test

      - name: Build project
        run: bun run build`}</Code>
        <P>With <code>fail-fast: false</code>, a failure in one version does not cancel the others, so you see the full compatibility picture in a single run.</P>
        <Note title="Test only supported versions" type="tip">
          Replace the example values with the Bun versions your project officially supports. Testing unsupported versions only produces noise.
        </Note>

        <H>Add type checking and linting</H>
        <P>Run additional validation before the build so that problems are reported as early as possible.</P>
        <Code lang="yaml">{`- name: Type check
  run: bun run typecheck

- name: Lint
  run: bun run lint`}</Code>
        <P>These commands are examples. Add them only if the matching scripts exist in your <code>package.json</code>.</P>

        <H>Cancel outdated runs and set a time limit</H>
        <P>When several commits are pushed in a row, older runs are no longer useful. The <code>concurrency</code> key cancels them, and <code>timeout-minutes</code> prevents a stuck job from consuming runner time.</P>
        <Code lang="yaml">{`concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10`}</Code>

        <H>Require CI before merging</H>
        <P>A workflow only protects your branch if merging is blocked when it fails. In your repository, open <b>Settings</b>, go to <b>Branches</b> (or <b>Rules</b>), create a rule for <code>main</code>, enable <b>Require status checks to pass before merging</b> and select the <code>Test &amp; Build</code> check.</P>
        <Note title="The check must have run at least once" type="info">
          GitHub only offers a status check in this list after the workflow has run in the repository, so open a pull request first and then configure the rule.
        </Note>

        <H>A recommended baseline</H>
        <P>This version combines the practices above in a single workflow.</P>
        <Code lang="yaml">{`name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    name: Test & Build
    runs-on: ubuntu-latest
    timeout-minutes: 10

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Bun
        uses: oven-sh/setup-bun@v2
        with:
          bun-version: "1.4.0"

      - name: Install dependencies
        run: bun install --frozen-lockfile

      - name: Run tests
        run: bun test

      - name: Build project
        run: bun run build`}</Code>

        <H>Continuous deployment</H>
        <P>Continuous deployment releases your application automatically after the required checks pass. Define it as a separate job that depends on the test job, so a failed test can never reach production.</P>
        <Code lang="yaml">{`jobs:
  deploy:
    name: Deploy
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    environment: production

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Deploy application
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
        run: ./scripts/deploy.sh # replace with your platform's deploy command`}</Code>
        <List>
          <li><code>needs: test</code> runs the job only after the <code>test</code> job succeeds.</li>
          <li>The <code>if</code> condition limits deployment to pushes on <code>main</code>, so pull requests never deploy.</li>
          <li><code>environment: production</code> links the job to a GitHub environment, where you can require manual approval and store environment-specific secrets (<b>Settings</b>, then <b>Environments</b>).</li>
        </List>
        <Note title="Deployment is optional and platform-agnostic" type="info">
          LykosJS does not require a specific hosting provider. Replace the placeholder command with the action or script your platform provides.
        </Note>

        <H>Secrets and variables</H>
        <P>Workflows often need credentials for deployment platforms or external services. Store sensitive values as GitHub Secrets instead of writing them in workflow files.</P>
        <List>
          <li>Open your repository and go to <b>Settings</b>.</li>
          <li>Select <b>Secrets and variables</b>, then <b>Actions</b>.</li>
          <li>Choose <b>New repository secret</b>, then enter its name and value.</li>
        </List>
        <P>Reference the secret through the <code>secrets</code> context. Non-sensitive configuration belongs in <b>Variables</b> on the same page and is read through the <code>vars</code> context.</P>
        <Code lang="yaml">{`- name: Deploy application
  env:
    DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
  run: ./scripts/deploy.sh`}</Code>
        <Note title="Secrets and forked pull requests" type="warning">
          For security reasons, workflows triggered by pull requests from forks do not receive repository secrets. Steps that need a secret will fail there, so keep them out of the CI workflow or run them only on trusted events.
        </Note>
        <Note title="Protect your credentials" type="warning">
          Never commit API keys, passwords or access tokens to the repository, and never print them in workflow logs. Grant each credential only the access it needs.
        </Note>

        <H>Workflow permissions</H>
        <P>Every run receives a temporary <code>GITHUB_TOKEN</code> for interacting with your repository. Declare the permissions it needs at the top level of the workflow file, next to <code>on</code> and <code>jobs</code>.</P>
        <Code lang="yaml">{`permissions:
  contents: read`}</Code>
        <P>Read-only access to the contents is enough for a workflow that only checks out code. If a workflow needs to publish packages, create releases or modify repository resources, grant only the additional permission required, for example <code>packages: write</code> or <code>contents: write</code>.</P>

        <H>Keep actions up to date</H>
        <P>Actions such as <code>actions/checkout</code> and <code>oven-sh/setup-bun</code> are third-party code that runs in your pipeline. Dependabot can open pull requests whenever a newer version is available.</P>
        <Code lang="yaml">{`# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly`}</Code>
        <Note title="Stricter supply-chain security" type="tip">
          Version tags such as <code>@v4</code> can move. For maximum protection, pin third-party actions to a full commit SHA and let Dependabot update it.
        </Note>

        <H>Troubleshooting</H>
        <P>Most CI failures come from lockfile mismatches, missing scripts or differences between your machine and the runner. Use this table to identify the cause quickly.</P>
        <table>
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Likely cause</th>
              <th>Resolution</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>bun install --frozen-lockfile</code> fails</td>
              <td>The lockfile is missing, or it does not match <code>package.json</code>.</td>
              <td>Run <code>bun install</code> locally and commit the updated <code>bun.lock</code> together with <code>package.json</code>.</td>
            </tr>
            <tr>
              <td>The build step cannot find a script</td>
              <td><code>package.json</code> does not define <code>build</code>.</td>
              <td>Add the script, or change the workflow to use the correct command.</td>
            </tr>
            <tr>
              <td>Tests pass locally but fail in CI</td>
              <td>Different runtime versions, missing environment variables, dependence on local files or services, case-sensitive file names on Linux, or tests that depend on execution order.</td>
              <td>Read the failing log, pin the Bun version, and make tests independent of machine-specific state.</td>
            </tr>
            <tr>
              <td>Permission denied or HTTP 403</td>
              <td>The <code>GITHUB_TOKEN</code> lacks a permission, or repository settings restrict it.</td>
              <td>Declare the minimal required <code>permissions</code> and review <b>Settings</b>, <b>Actions</b>, <b>General</b>.</td>
            </tr>
            <tr>
              <td>The workflow does not run</td>
              <td>The file is not inside <code>.github/workflows/</code>, the branch filter does not match, the YAML is invalid, or Actions is disabled.</td>
              <td>Check the path, branch filters and YAML syntax, and confirm Actions is enabled for the repository.</td>
            </tr>
            <tr>
              <td>A package behaves differently than locally</td>
              <td>Dependency or runtime drift between environments.</td>
              <td>Commit the lockfile and pin the Bun version.</td>
            </tr>
          </tbody>
        </table>

        <H>Debug a failed run</H>
        <P>GitHub stores a detailed log for every step. Use it to find the exact command and error that caused the failure.</P>
        <List>
          <li>Open the repository on GitHub and select the <b>Actions</b> tab.</li>
          <li>Open the failed workflow run, then the failed job.</li>
          <li>Expand the failed step and read its log.</li>
          <li>If the cause is unclear, choose <b>Re-run jobs</b> and enable <b>debug logging</b> for more detail.</li>
          <li>Fix the issue and push a new commit to trigger another run.</li>
        </List>

        <H>Best practices</H>
        <List>
          <li><b>Commit the lockfile:</b> it keeps dependency versions identical across environments.</li>
          <li><b>Pin runtime versions:</b> avoid unexpected differences between local development and CI.</li>
          <li><b>Keep jobs focused:</b> split unrelated tasks into separate jobs when it improves clarity and speed.</li>
          <li><b>Protect credentials:</b> store them in GitHub Secrets and never print them.</li>
          <li><b>Apply least privilege:</b> declare the minimal <code>permissions</code> each workflow needs.</li>
          <li><b>Block merges on failure:</b> require the CI check on important branches.</li>
          <li><b>Update actions regularly:</b> use Dependabot and review release notes.</li>
          <li><b>Investigate failures:</b> fix flaky or failing checks instead of bypassing them.</li>
        </List>

        <H>Conclusion</H>
        <P>The default workflow verifies that tests pass and that the project builds on every push and pull request that targets the main branch. From this foundation you can add type checking, security scans and automated deployment to build a pipeline that fits your application.</P>
        <Note title="Aim for fast, reliable feedback" type="tip">
          A good CI pipeline gives quick, consistent results and catches problems before they reach production. If a check is slow or unreliable, developers learn to ignore it, so keep it fast and trustworthy.
        </Note>
      </>
    ),
  },

deployment: {
  title: "Deployment",
  eyebrow: "PRODUCTION",
  description:
    "Learn how to prepare, build, configure, and deploy your LykosJS application in a production environment.",
  body: (
    <>
      <H>Introduction</H>
      <P>
        Deploying a LykosJS application means preparing your project for a
        production environment, building the application, configuring its
        runtime settings, and making it accessible to users.
      </P>
      <P>
        LykosJS applications run on Bun, so your production environment must
        provide a compatible Bun runtime. This guide covers the deployment
        process, from preparing your project to running and maintaining your
        application in production.
      </P>

      <H>Production Requirements</H>
      <P>
        Before deploying your application, make sure your environment meets
        the following requirements:
      </P>
      <List>
        <li>
          <b>Bun:</b> A compatible Bun runtime must be installed on your
          production server.
        </li>
        <li>
          <b>Dependencies:</b> All required production dependencies must be
          installed.
        </li>
        <li>
          <b>Environment Variables:</b> Production configuration and secrets
          must be provided securely.
        </li>
        <li>
          <b>Network Access:</b> Your application must listen on an accessible
          host and port.
        </li>
        <li>
          <b>Database and External Services:</b> Any required databases,
          caches, or external services must be available.
        </li>
      </List>

      <H>Preparing Your Application</H>
      <P>
        Before building your application, verify that your project is
        correctly configured for production.
      </P>
      <P>
        A typical LykosJS project includes the following scripts in its
        <code> package.json</code>:
      </P>
      <Code lang="package.json">{`{
  "scripts": {
    "dev": "bun run --watch src/launch.ts",
    "build": "bun build src/launch.ts --outdir dist --target=bun --minify",
    "start": "bun run dist/launch.js",
    "typecheck": "tsc --noEmit"
  }
}`}</Code>
      <Note title="Production start command">
        The <code>start</code> script should execute the generated production
        entry point instead of running the source file directly. The example
        above assumes the build generates <code>dist/launch.js</code>.
      </Note>

      <H>Checking Your Application</H>
      <P>
        Run your type checker before building to catch TypeScript errors
        early.
      </P>
      <Code lang="bash">{`bun run typecheck`}</Code>
      <P>
        You should also run your test suite before deploying, especially
        when your application contains authentication, database operations,
        or other critical business logic.
      </P>
      <Code lang="bash">{`bun test`}</Code>

      <H>Building for Production</H>
      <P>
        LykosJS projects can use Bun's built-in bundler to generate a
        production build. The build command bundles your application,
        targets the Bun runtime, and enables minification.
      </P>
      <Code lang="bash">{`bun run build`}</Code>
      <P>
        After a successful build, your project will contain a
        <code> dist</code> directory with the generated application files.
      </P>
      <Code lang="text">{`project/
├── src/
│   └── launch.ts
├── dist/
│   └── launch.js
├── package.json
├── bun.lock
└── tsconfig.json`}</Code>
      <Note title="Build output">
        The exact generated files depend on your entry points and Bun build
        configuration. Make sure your production start command points to the
        actual generated entry file.
      </Note>

      <H>Installing Production Dependencies</H>
      <P>
        On your production server, install the dependencies required by your
        application.
      </P>
      <Code lang="bash">{`bun install --frozen-lockfile`}</Code>
      <P>
        The <code>--frozen-lockfile</code> option ensures that Bun uses the
        existing lockfile without modifying it. This helps keep dependency
        versions consistent between development and production.
      </P>
      <Note title="Lockfile">
        Commit your <code>bun.lock</code> file to version control and keep it
        synchronized with your <code>package.json</code>.
      </Note>

      <H>Running in Production</H>
      <P>
        Once the application has been built and its dependencies are
        installed, start it using the production script.
      </P>
      <Code lang="bash">{`bun run start`}</Code>
      <P>
        This command executes the production entry point configured in your
        <code> package.json</code>.
      </P>
      <P>
        Avoid using the development command in production. The
        <code> --watch</code> option is intended for development workflows,
        not for running a production application.
      </P>

      <H>Environment Variables</H>
      <P>
        Production applications commonly require environment variables for
        database connections, authentication secrets, external services,
        and server configuration.
      </P>
      <P>
        Keep sensitive values outside your source code and provide them
        through your hosting platform or server environment.
      </P>
      <Code lang="env">{`# Example production environment variables

NODE_ENV=production
PORT=4000
DATABASE_URL=your_database_connection
JWT_SECRET=your_secure_secret`}</Code>
      <Note title="Application configuration">
        These are example environment variables, not built-in LykosJS
        settings. Your application must explicitly read and use the
        variables it requires.
      </Note>
      <P>
        Never commit production secrets, API keys, or database credentials
        to your Git repository.
      </P>

      <H>Configuring the Server Port</H>
      <P>
        Many hosting providers assign a port dynamically through the
        <code> PORT</code> environment variable. Your application should
        read that value when starting its HTTP server.
      </P>
      <Code>{`const port = Number(process.env.PORT ?? 4000);

await app.listen(port);`}</Code>
      <P>
        If your hosting provider requires a specific host binding, configure
        the server to listen on the appropriate network interface according
        to your deployment environment.
      </P>
      <Note title="Important">
        The example assumes your application uses an <code>app</code>
        instance with a compatible <code>listen()</code> method. Configure
        the port in your actual application entry point.
      </Note>

      <H>Deploying to a VPS</H>
      <P>
        A Virtual Private Server (VPS) gives you direct control over your
        production environment. You can install Bun, configure your
        application, and manage its runtime independently.
      </P>

      <H>1. Connect to Your Server</H>
      <P>
        Connect to your VPS using SSH:
      </P>
      <Code lang="bash">{`ssh username@your-server-ip`}</Code>

      <H>2. Install Bun</H>
      <P>
        Install Bun using its official installation instructions, then
        verify that it is available:
      </P>
      <Code lang="bash">{`bun --version`}</Code>

      <H>3. Clone Your Repository</H>
      <P>
        Clone your project and navigate to its directory:
      </P>
      <Code lang="git">{`git clone https://github.com/username/my-lykosjs-app.git
cd my-lykosjs-app`}</Code>

      <H>4. Install Dependencies</H>
      <Code lang="bash">{`bun install --frozen-lockfile`}</Code>

      <H>5. Build the Application</H>
      <Code lang="bash">{`bun run typecheck
bun test
bun run build`}</Code>

      <H>6. Start the Application</H>
      <Code lang="bash">{`bun run start`}</Code>
      <P>
        Your application should now be running on the configured port.
        Verify that the server starts successfully and that its endpoints
        are accessible.
      </P>

      <H>Keeping the Application Running</H>
      <P>
        A production application should continue running even after an SSH
        session is closed. Use a process manager or a system service to
        manage the application lifecycle.
      </P>
      <P>
        For example, you can use <code>systemd</code> on Linux to start your
        application automatically and restart it if the process exits.
      </P>
      <Code lang="text">{`[Unit]
Description=LykosJS Application
After=network.target

[Service]
Type=simple
User=app
WorkingDirectory=/var/www/my-lykosjs-app
ExecStart=/home/app/.bun/bin/bun run start
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=4000

[Install]
WantedBy=multi-user.target`}</Code>
      <P>
        Save the configuration as a service file, for example:
        <code> /etc/systemd/system/lykosjs.service</code>.
      </P>
      <Code lang="bash">{`sudo systemctl daemon-reload
sudo systemctl enable lykosjs
sudo systemctl start lykosjs
sudo systemctl status lykosjs`}</Code>
      <P>
        You can inspect application logs using:
      </P>
      <Code lang="bash">{`sudo journalctl -u lykosjs -f`}</Code>
      <Note title="Adjust the service configuration">
        Update the working directory, service user, Bun executable path,
        and environment variables to match your server.
      </Note>

      <H>Reverse Proxy and HTTPS</H>
      <P>
        In a typical VPS deployment, a reverse proxy such as Nginx sits in
        front of your LykosJS application.
      </P>
      <P>
        The reverse proxy receives public HTTP and HTTPS traffic and
        forwards requests to the application running on its internal port.
        It can also handle TLS termination and domain-based routing.
      </P>
      <Code lang="text">{`server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`}</Code>
      <P>
        Configure HTTPS using a trusted TLS certificate and redirect
        incoming HTTP traffic to HTTPS.
      </P>
      <Note title="WebSocket connections">
        If your application uses Socket.IO, configure your reverse proxy
        to support WebSocket upgrades. Otherwise, real-time connections
        may fail when requests pass through the proxy.
      </Note>

      <H>Deploying with Docker</H>
      <P>
        Docker is another option for packaging your LykosJS application
        together with its runtime environment. This makes deployments
        more consistent across different machines.
      </P>
      <P>
        The following is an example Dockerfile for a project that builds
        its application using Bun:
      </P>
      <Code lang="text">{`FROM oven/bun:1 AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build

FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production

EXPOSE 4000

CMD ["bun", "run", "dist/launch.js"]`}</Code>
      <P>
        Build the Docker image and run a container:
      </P>
      <Code lang="docker">{`docker build -t my-lykosjs-app .
docker run -d \
  --name my-lykosjs-app \
  -p 4000:4000 \
  --env-file .env \
  my-lykosjs-app`}</Code>
      <Note title="Docker build configuration">
        This example assumes your application is bundled into
        <code> dist/launch.js</code> and that all required runtime
        dependencies are available in the production image. Adjust the
        Dockerfile if your application requires additional files or
        runtime assets.
      </Note>
      <P>
        Do not copy your local <code>.env</code> file into the Docker image.
        Supply production secrets at runtime instead.
      </P>

      <H>Deploying GraphQL Applications</H>
      <P>
        If your project uses the GraphQL template, deployment follows the
        same process as any other LykosJS application.
      </P>
      <P>
        Make sure your GraphQL endpoint is reachable through your public
        domain and that your production environment has the required
        database and service configuration.
      </P>
      <P>
        If you use WebSocket-based GraphQL subscriptions, verify that your
        hosting environment and reverse proxy support the required
        WebSocket connections.
      </P>

      <H>Continuous Deployment</H>
      <P>
        Continuous Deployment (CD) automates the process of releasing
        application updates after changes are pushed to your repository.
        It can be added to your existing GitHub Actions workflow.
      </P>
      <P>
        A typical deployment pipeline may include:
      </P>
      <List>
        <li>Check out the repository.</li>
        <li>Set up the required Bun version.</li>
        <li>Install dependencies.</li>
        <li>Run type checks and tests.</li>
        <li>Build the production application.</li>
        <li>Deploy the generated application to your hosting environment.</li>
        <li>Restart the production service when necessary.</li>
      </List>
      <Note title="Deployment is not enabled by default">
        The default LykosJS CI workflow checks and builds the project.
        It does not automatically deploy your application. You must
        configure a deployment provider and add the required deployment
        steps and credentials yourself.
      </Note>

      <H>Production Security</H>
      <P>
        Before making your application publicly accessible, review the
        following production security practices:
      </P>
      <List>
        <li>Use HTTPS for all public application traffic.</li>
        <li>Store secrets in secure environment variables.</li>
        <li>Never expose database credentials or private API keys.</li>
        <li>Use a dedicated, non-root user to run your application.</li>
        <li>Keep Bun and project dependencies updated.</li>
        <li>Restrict public access to internal services and database ports.</li>
        <li>Configure appropriate CORS and authentication policies.</li>
        <li>Keep production logs free of sensitive information.</li>
        <li>Back up important application data regularly.</li>
      </List>

      <H>Monitoring and Maintenance</H>
      <P>
        Deployment does not end when your application starts. Production
        applications require ongoing monitoring and maintenance to remain
        reliable.
      </P>
      <List>
        <li>
          <b>Application Logs:</b> Monitor errors, warnings, and unexpected
          application behavior.
        </li>
        <li>
          <b>Resource Usage:</b> Monitor CPU, memory, and server resource
          consumption.
        </li>
        <li>
          <b>Availability:</b> Monitor whether your application is reachable
          and responding correctly.
        </li>
        <li>
          <b>Dependencies:</b> Regularly review dependency updates and
          security advisories.
        </li>
        <li>
          <b>Backups:</b> Maintain reliable backups of critical production
          data.
        </li>
      </List>

      <H>Troubleshooting</H>

      <H>Application Does Not Start</H>
      <P>
        If the application fails to start, verify that Bun is installed,
        dependencies are available, and the production entry point exists.
      </P>
      <Code lang="bash">{`bun --version
bun install --frozen-lockfile
bun run build
bun run start`}</Code>

      <H>Build Output Cannot Be Found</H>
      <P>
        Make sure the build command completed successfully and that your
        start script points to the generated entry file.
      </P>

      <H>Port Already in Use</H>
      <P>
        Another process may already be listening on the configured port.
        Check the port configuration and ensure that your application
        uses the port provided by your hosting environment when required.
      </P>

      <H>Application Works Locally but Fails in Production</H>
      <P>
        Differences between local and production environments can cause
        unexpected failures. Check environment variables, dependency
        versions, filesystem permissions, network access, and external
        service availability.
      </P>

      <H>WebSocket Connections Fail</H>
      <P>
        If Socket.IO connections fail after deployment, verify that your
        reverse proxy supports WebSocket upgrades and that your hosting
        provider allows persistent connections.
      </P>

      <H>Deployment Best Practices</H>
      <List>
        <li>Always build and test your application before deployment.</li>
        <li>Use the same Bun version across development and production.</li>
        <li>Keep your lockfile committed and synchronized.</li>
        <li>Use production-specific environment variables.</li>
        <li>Run your application with a process manager.</li>
        <li>Use a reverse proxy and HTTPS for public deployments.</li>
        <li>Automate testing and deployment where appropriate.</li>
        <li>Monitor your application after every release.</li>
        <li>Keep a reliable rollback strategy for production updates.</li>
      </List>

      <H>Conclusion</H>
      <P>
        Deploying a LykosJS application is straightforward when your
        production environment is properly configured. Use Bun to install
        dependencies and build your application, configure the required
        environment variables, and run the generated production entry point.
      </P>
      <P>
        By combining reliable deployment practices, process management,
        secure configuration, and continuous monitoring, you can run your
        LykosJS application confidently in production.
      </P>
    </>
  ),
},




  "mit-license": {
    title: "MIT License",
    eyebrow: "COMMUNITY",
    description:
      "LykosJS is open-source software licensed under the MIT License.",
    body: (
      <>
        <P>Copyright (c) 2026 Zen Allaham — LykosJS</P>
        <Code lang="text">
          {`Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}
        </Code>
      </>
    ),
  },

  "code-of-conduct": {
    title: "Code of Conduct",
    eyebrow: "COMMUNITY",
    description:
      "Our standards for maintaining a respectful, welcoming, and constructive LykosJS community.",
    body: (
      <>
        <H>Our Pledge</H>
        <P>
          We are committed to making participation in the LykosJS community a
          respectful, welcoming, and harassment-free experience for everyone,
          regardless of age, background, experience level, identity, or
          technical expertise.
        </P>
        <P>
          LykosJS is an open-source project built around learning, engineering
          excellence, collaboration, and the continuous improvement of software.
        </P>
        <P>
          We expect all community members to contribute in ways that promote a
          positive and professional environment.
        </P>

        <H>Our Standards</H>
        <P>
          Examples of behavior that contributes to a positive environment
          include:
        </P>
        <ul>
          <li>
            Being respectful, professional, and considerate toward others.
          </li>
          <li>
            Providing constructive feedback on code, architecture, and technical
            decisions.
          </li>
          <li>
            Accepting criticism and differing technical opinions gracefully.
          </li>
          <li>Welcoming newcomers and helping them understand the project.</li>
          <li>
            Focusing discussions on ideas, implementation details, and technical
            merit.
          </li>
          <li>
            Respecting the time and effort of maintainers and contributors.
          </li>
        </ul>

        <P>Examples of unacceptable behavior include:</P>
        <ul>
          <li>Harassment, discrimination, threats, or personal attacks.</li>
          <li>
            Insulting, humiliating, or deliberately intimidating other community
            members.
          </li>
          <li>Publishing private information without permission.</li>
          <li>
            Trolling, sustained disruption, or intentionally hostile
            discussions.
          </li>
          <li>
            Any other conduct that is inappropriate in a professional
            open-source community.
          </li>
        </ul>

        <H>Scope</H>
        <P>
          This Code of Conduct applies to all LykosJS community spaces,
          including:
        </P>
        <ul>
          <li>GitHub Issues and Pull Requests.</li>
          <li>Code reviews and project discussions.</li>
          <li>Community communication channels related to LykosJS.</li>
          <li>
            Other situations where someone is officially representing the
            project.
          </li>
        </ul>

        <H>Reporting Issues</H>
        <P>
          If you experience or witness unacceptable behavior, report it
          privately to the project maintainer through the contact information
          provided in the repository.
        </P>
        <P>
          Please include relevant details, such as links to discussions,
          screenshots when appropriate, and a description of the incident.
        </P>
        <P>
          Reports will be reviewed as fairly and confidentially as reasonably
          possible. Information will only be shared when necessary to
          investigate or address the issue.
        </P>

        <H>Enforcement</H>
        <P>
          Project maintainers are responsible for clarifying and enforcing this
          Code of Conduct.
        </P>
        <P>
          Depending on the severity and circumstances of a violation,
          maintainers may:
        </P>
        <ol>
          <li>Issue a warning and request that the behavior stop.</li>
          <li>Remove inappropriate comments or contributions.</li>
          <li>Temporarily restrict participation in project discussions.</li>
          <li>
            Reject Pull Requests or close Issues that violate these standards.
          </li>
          <li>
            Remove a person from project spaces for repeated or severe
            violations.
          </li>
        </ol>
        <P>
          Maintainers will use their judgment to determine the appropriate
          response to each incident.
        </P>

        <H>Technical Disagreements</H>
        <P>
          Technical disagreement is a normal and valuable part of software
          engineering.
        </P>
        <P>
          Contributors are encouraged to challenge implementations, suggest
          alternatives, discuss trade-offs, and question architectural
          decisions.
        </P>
        <P>
          However, criticism should focus on the code and ideas rather than
          attacking the people behind them.
        </P>
        <Note type="tip" title="Community Principle">
          <strong>Disagreement is welcome. Disrespect is not.</strong>
        </Note>

        <H>Contributor Responsibilities</H>
        <P>All contributors are expected to:</P>
        <ul>
          <li>Follow the project's contribution guidelines.</li>
          <li>Submit changes that are relevant to the project's goals.</li>
          <li>Communicate clearly and respectfully.</li>
          <li>Respect review decisions and project standards.</li>
          <li>
            Help maintain a safe, constructive, and collaborative community.
          </li>
        </ul>

        <H>Attribution</H>
        <P>
          This Code of Conduct is inspired by the{" "}
          <a
            href="https://www.contributor-covenant.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contributor Covenant
          </a>
          , a widely used standard for open-source communities.
        </P>
        <P>
          By participating in the LykosJS project, you agree to follow this Code
          of Conduct.
        </P>
      </>
    ),
  },

  contributing: {
    title: "Contributing",
    eyebrow: "COMMUNITY",
    description:
      "Learn how to contribute to LykosJS, report issues, propose improvements, and submit changes to the project.",
    body: (
      <>
        <P>
          Thank you for your interest in improving LykosJS! This guide explains
          how to report issues, propose changes, and submit code.
        </P>
        <P>
          Please read the <a href="/docs/code-of-conduct">Code of Conduct</a>{" "}
          before participating, and carefully review the{" "}
          <a href="/docs/license-and-contributions">
            License and Contributions
          </a>{" "}
          section. LykosJS is distributed under the MIT License, which allows
          open-source contributions and redistribution under its license terms.
        </P>

        <H>Ways to Contribute</H>
        <P>There are several ways to contribute to LykosJS:</P>
        <ul>
          <li>Report bugs and unexpected behavior.</li>
          <li>Suggest features or improvements.</li>
          <li>Improve documentation.</li>
          <li>Add or improve tests.</li>
          <li>Fix bugs or implement approved features.</li>
        </ul>

        <H>Reporting Bugs</H>
        <P>
          If you encounter a bug or unexpected behavior, open a GitHub Issue and
          include the following information:
        </P>
        <ul>
          <li>A clear title and description of the problem.</li>
          <li>Steps to reproduce it.</li>
          <li>Expected behavior versus actual behavior.</li>
          <li>
            Your environment, including OS, Bun version, and LykosJS version.
          </li>
          <li>Relevant logs, error output, or a minimal code sample.</li>
        </ul>
        <P>
          Providing clear reproduction steps and relevant details helps
          maintainers investigate and resolve issues more efficiently.
        </P>

        <H>Suggesting Features</H>
        <P>
          Open an Issue describing the problem you want to solve, your proposed
          solution, and any alternatives you considered.
        </P>
        <Note type="warning" title="Before Starting Large Changes">
          Please wait for maintainer feedback before starting work on a large
          change, so your effort is not wasted on an approach that may not fit
          the project's direction.
        </Note>

        <H>Development Setup</H>
        <P>
          LykosJS uses Bun as its JavaScript runtime and package manager. Make
          sure Bun is installed before setting up the project.
        </P>
        <Code lang="bash">
          {`# Install dependencies
bun install

# Run the full test suite
bun test`}
        </Code>

        <H>Project Structure</H>
        <P>
          The project is organized into source code and test directories. The
          test structure mirrors the source layout where applicable.
        </P>
        <Code lang="text">
          {`src/
  application/   Application class
  errors/        HttpError and ErrorHandler
  http/          Response helpers
  middleware/    Middleware pipeline and built-in middleware
  routing/       Router
  server/        HTTP server
  types/         Shared types
  validation/    Validator

test/
  unit/          Unit tests, mirroring the src/ layout
  e2e/           End-to-end tests against a real server`}
        </Code>

        <H>Coding Guidelines</H>
        <P>
          To keep the codebase consistent and maintainable, all contributions
          should follow these guidelines:
        </P>
        <ul>
          <li>
            Write TypeScript with strict, explicit types. Avoid <code>any</code>
            .
          </li>
          <li>
            Follow the existing style: tabs for indentation, single quotes, and
            no semicolons.
          </li>
          <li>
            Follow the naming conventions and public APIs established by
            LykosJS.
          </li>
          <li>
            Keep functions small and focused, and prefer clear code over clever
            code.
          </li>
          <li>
            Do not introduce new dependencies without discussing them in an
            Issue first.
          </li>
          <li>
            Keep user-facing error messages consistent with the existing project
            tone.
          </li>
          <li>
            Preserve existing architecture and public interfaces unless the
            proposed change requires otherwise.
          </li>
        </ul>

        <H>Testing Requirements</H>
        <P>
          Tests are an essential part of maintaining LykosJS reliability. All
          contributions must follow these testing requirements:
        </P>
        <ul>
          <li>Every bug fix must include a test that fails without the fix.</li>
          <li>
            Every new feature must include unit tests, and end-to-end tests
            where it affects server behavior.
          </li>
          <li>All tests must pass before you open a Pull Request.</li>
        </ul>
        <Code lang="bash">{`bun test`}</Code>
        <P>
          Tests that intentionally trigger errors should silence expected
          <code>console.error</code> or <code>console.warn</code> output with a
          spy, and restore it afterward.
        </P>

        <H>Commit Messages</H>
        <P>
          Use short, descriptive commit messages written in the imperative mood.
          Messages should clearly describe the change.
        </P>
        <Code lang="text">
          {`Fix Allow header missing on 405 responses
Add maxLength rule to Validator
Update auth middleware to throw HttpError`}
        </Code>

        <H>Pull Request Process</H>
        <P>Follow these steps when submitting a Pull Request:</P>
        <ol>
          <li>
            Make sure an Issue exists, or open one, and the maintainers have
            agreed on the proposed approach.
          </li>
          <li>
            Create a branch from <code>main</code> with a descriptive name.
          </li>
          <li>
            Make your changes, keeping each Pull Request focused on one concern.
          </li>
          <li>
            Run <code>bun test</code> and confirm that all tests pass.
          </li>
          <li>
            Open a Pull Request describing what changed and why, and link the
            related Issue.
          </li>
          <li>
            Respond to review feedback respectfully. Maintainers may request
            changes or decline contributions that do not fit the project's
            goals.
          </li>
        </ol>
        <P>Example branch name:</P>
        <Code lang="bash">{`git checkout -b fix/405-allow-header`}</Code>

        <H>License and Contributions</H>
        <P>
          LykosJS is released under the <strong>MIT License</strong>.
        </P>
        <P>By contributing to LykosJS, you agree that:</P>
        <ol>
          <li>
            <strong>Your contributions are voluntary.</strong> You retain the
            copyright to your original contributions.
          </li>
          <li>
            <strong>MIT licensing.</strong> By submitting a contribution to the
            official LykosJS repository, you agree that your contribution will
            be distributed as part of LykosJS under the project's MIT License.
          </li>
          <li>
            <strong>Contribution rights.</strong> You confirm that you have the
            legal right to submit the code, tests, documentation, or other
            materials you contribute.
          </li>
          <li>
            <strong>No guarantee of acceptance.</strong> Submitting a
            contribution does not guarantee that it will be reviewed, accepted,
            or merged.
          </li>
          <li>
            <strong>Third-party materials.</strong> Do not submit code or
            materials that you do not have permission to contribute under the
            MIT License.
          </li>
        </ol>
        <P>
          Contributors retain the copyright to their original work while
          allowing it to be used, modified, and redistributed under the MIT
          License as part of LykosJS.
        </P>
        <P>
          Your own applications built with LykosJS remain yours. The MIT License
          does not require you to open-source your applications simply because
          they use LykosJS.
        </P>
        <P>
          For the complete license terms, see the{" "}
          <a href="/docs/mit-license">MIT License</a> page or the{" "}
          <code>LICENSE</code> file in the repository.
        </P>

        <H>Questions</H>
        <P>
          If something is unclear, open an Issue or contact the project
          maintainer through the contact information provided in the repository.
        </P>
        <Note type="tip" title="Thank You">
          Thank you for helping make LykosJS better. Every bug report,
          improvement, test, and contribution helps the project grow.
        </Note>
      </>
    ),
  },

  security: {
    title: "Security Policy",
    eyebrow: "COMMUNITY",
    description:
      "Learn how to report security vulnerabilities and understand the security support policy for LykosJS.",
    body: (
      <>
        <P>
          The security of LykosJS and the applications built with it is
          important to us. This policy explains which versions receive security
          updates and how to responsibly report potential vulnerabilities.
        </P>

        <H>Supported Versions</H>
        <P>
          Security updates are provided for versions that are actively
          maintained.
        </P>
        <table>
          <thead>
            <tr>
              <th>Version</th>
              <th>Supported</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Latest release</td>
              <td>Yes</td>
            </tr>
            <tr>
              <td>Older releases</td>
              <td>No</td>
            </tr>
          </tbody>
        </table>
        <P>Support status may change as the project evolves.</P>

        <H>Reporting a Vulnerability</H>
        <P>
          If you discover a potential security vulnerability in LykosJS, please
          report it privately.
        </P>
        <Note type="warning" title="Do Not Disclose Vulnerabilities Publicly">
          Do not disclose security vulnerabilities publicly through GitHub
          Issues or Pull Requests before they have been reviewed.
        </Note>
        <P>
          You can report a vulnerability through GitHub's private vulnerability
          reporting feature, if enabled for this repository.
        </P>
        <P>Please include the following information when possible:</P>
        <ul>
          <li>A description of the vulnerability.</li>
          <li>Steps to reproduce the issue.</li>
          <li>The potential security impact.</li>
          <li>A minimal proof of concept.</li>
          <li>Any suggested mitigation or fix.</li>
        </ul>
        <P>
          Please avoid including real credentials, personal data, or sensitive
          production information.
        </P>

        <H>Response Process</H>
        <P>
          The project maintainer will review the report, assess its severity,
          and determine the appropriate remediation.
        </P>
        <P>
          We will aim to acknowledge reports within <strong>7 days</strong> and
          provide updates as the investigation progresses.
        </P>
        <Note type="info" title="Response Time">
          These response times are goals, not guaranteed deadlines.
        </Note>
        <P>
          Once a fix is available, the maintainer will coordinate an appropriate
          disclosure and release process.
        </P>

        <H>Security Best Practices</H>
        <P>When using LykosJS, follow these security practices:</P>
        <ul>
          <li>Keep dependencies updated.</li>
          <li>Validate untrusted input.</li>
          <li>Avoid exposing internal error details to clients.</li>
          <li>Never commit secrets, API keys, or credentials.</li>
          <li>Apply authentication and authorization where required.</li>
          <li>Review middleware and route configurations carefully.</li>
        </ul>

        <H>Scope</H>
        <P>
          This policy applies to security vulnerabilities in LykosJS itself,
          including its request handling, routing, middleware, and other
          maintained components.
        </P>
        <P>
          Vulnerabilities in third-party dependencies may need to be reported to
          their respective maintainers.
        </P>

        <Note type="tip" title="Thank You ❤️">
          Thank you for helping keep LykosJS and its users secure.
        </Note>
      </>
    ),
  },


 developer: {
  title: "About the Developer",
  eyebrow: "The Creator",
  description:
    "Get to know the developer behind LykosJS, their technical background, and their journey in software development.",
  body: (
    <div>
      <>
        <H>The Developer</H>
        <div className="developer-profile">
          <img
            src="/images/image.png"
            alt="Zen Allaham"
            className="w-full max-w-md aspect-square rounded-2xl object-cover"
          />
          <H>Zen Allaham</H>
          <P>Backend Engineer</P>
          <P>Age: 18</P>
        </div>

        <H>About Me</H>
        <P>
          I am Zen Eddin Allaham, an 18-year-old Backend Engineer from Syria,
          currently based in Türkiye. I focus on systems engineering and
          designing scalable, reliable software architectures. My work
          involves building comprehensive backend systems, including REST
          APIs, Multi-Tenant Architecture, real-time systems, authentication,
          and asynchronous task processing. I am the creator of **LykosJS**,
          an open-source Backend framework built from scratch using Bun and
          TypeScript. It aims to combine performance, resource efficiency,
          and engineering flexibility while providing a comprehensive
          environment for building real-world, scalable applications.
          Alongside systems engineering, I am passionate about sharing
          technical knowledge and experience in Backend Development,
          Node.js, TypeScript, PHP, and Laravel, with a continuous focus
          on software architecture and quality.
        </P>

        <H>My Development Journey</H>
        <P>
          Read my full story on my{" "}
          <a href="https://zenallaham.com/my-story">personal website</a>.
        </P>

        <H>Technical Interests</H>
        <ul>
          <li>Backend Engineering.</li>
          <li>System Design and Architecture.</li>
          <li>Open-Source Development.</li>
          <li>Performance and Scalability.</li>
          <li>Distributed Systems and Real-Time Applications.</li>
        </ul>

        <H>Connect With Me</H>
        <ul>
          <li>
            <a
              href="https://github.com/ZenZN99"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/zen-allaham/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://x.com/zen_allaham"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
          </li>
          <li>
            <a
              href="https://youtube.com/@zen011s"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
          </li>
          <li>
            <a
              href="https://zenallaham.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Personal Website
            </a>
          </li>
        </ul>

        <Note type="tip" title="Developer's Vision">
          LykosJS was created to solve the problem of having to choose between
          multiple backend frameworks just to get different advantages. It
          brings four philosophies together in one framework: **NestJS
          organization, Express flexibility, Elysia-level performance, and
          Laravel's comprehensive built-in tools.** But the vision goes
          further. LykosJS is designed to be AI-friendly and ready for the
          future of software development, where developers, tools, and AI
          agents work together.

          **One framework. Four philosophies. Built for Developers. Ready for AI.**
        </Note>
      </>
    </div>
  ),
},
};

export function getDocSlugs() {
  return sections.flatMap((section) => section.items.map((item) => item.slug));
}
