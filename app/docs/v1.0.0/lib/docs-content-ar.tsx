import React from "react";
import Code from "../components/Code";
import {
  docs,
  sections,
  Note,
  H,
  P,
  List,
  type DocSection,
} from "./docs-content";

export type Locale = "en" | "ar";
export const LOCALE_COOKIE = "lykos-lang";
export const readLocale = (value?: string | null): Locale =>
  value === "ar" ? "ar" : "en";
export type DocEntry = {
  title: string;
  eyebrow: string;
  description: string;
  body: React.ReactNode;
};

/* ------------------------------------------------------------------ */
/* Sidebar (same slugs, translated titles)                             */
/* ------------------------------------------------------------------ */
export const sectionsAr: DocSection[] = [
  {
    title: "البدء",
    items: [
      { title: "مقدمة", slug: "introduction" },
      { title: "التثبيت", slug: "installation" },
      { title: "بنية المشروع", slug: "project-structure" },
      { title: "البداية السريعة", slug: "quick-start" },
    ],
  },
  {
    title: "المفاهيم الأساسية",
    items: [
      { title: "التطبيق والخادم", slug: "application" },
      { title: "التوجيه والمجموعات", slug: "routing" },
      { title: "سياق الطلب والاستجابات", slug: "context-replies" },
      { title: "REST API", slug: "rest" },
      { title: "GraphQL", slug: "graphql" },
      { title: "التحقق من صحة البيانات", slug: "validation" },
      { title: "معالجة الأخطاء", slug: "errors" },
    ],
  },
  {
    title: "الوسائط البرمجية",
    items: [
      { title: "نظرة عامة", slug: "middleware" },
      { title: "خط أنابيب الوسائط البرمجية", slug: "middleware-pipeline" },
      { title: "CORS", slug: "cors" },
      { title: "المسجّل", slug: "logger" },
      { title: "المصادقة", slug: "auth-middleware" },
    ],
  },
  {
    title: "البنية المعمارية",
    items: [
      { title: "البنية المعيارية", slug: "modular" },
      { title: "حقن الاعتماديات", slug: "di" },
      { title: "مولّدات CLI", slug: "cli" },
    ],
  },
  {
    title: "الاتصالات الآنية",
    items: [{ title: "WebSockets", slug: "websockets" }],
  },
  {
    title: "قواعد البيانات والتخزين المؤقت",
    items: [
      { title: "Sequelize", slug: "sequelize" },
      { title: "Drizzle", slug: "drizzle" },
      { title: "Mongoose", slug: "mongoose" },
      { title: "التخزين المؤقت", slug: "caching" },
    ],
  },
  {
    title: "الأمان",
    items: [
      { title: "JWT", slug: "jwt" },
      { title: "ملفات تعريف الارتباط", slug: "cookies" },
    ],
  },
  {
    title: "التكاملات",
    items: [
      { title: "Cloudinary", slug: "cloudinary" },
      { title: "OpenAPI وSwagger", slug: "openapi" },
    ],
  },
  {
    title: "بيئة الإنتاج",
    items: [
      { title: "الاختبارات", slug: "testing" },
      { title: "الإعدادات ومتغيرات البيئة", slug: "configuration" },
      { title: "النشر", slug: "deployment" },
    ],
  },
  {
    title: "أدوات التطوير",
    items: [
      { title: "نظرة عامة", slug: "devtools" },
      { title: "GitHub Actions وCI/CD", slug: "github-actions" },
    ],
  },
  {
    title: "المجتمع",
    items: [
      { title: "رخصة MIT", slug: "mit-license" },
      { title: "مدونة السلوك", slug: "code-of-conduct" },
      { title: "المساهمة", slug: "contributing" },
      { title: "الأمان", slug: "security" },
      { title: "المطور", slug: "developer" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Translated pages. Any slug missing here falls back to English.      */
/* Code blocks are intentionally kept identical to the English source. */
/* ------------------------------------------------------------------ */
export const docsAr: Partial<Record<string, DocEntry>> = {
  introduction: {
    title: "ابنِ بغريزة الذئب.",
    eyebrow: "مرحبًا بك في LYKOSJS",
    description:
      "إطار عمل خلفي (backend) خفيف ومعياري، مبني للسرعة وتجربة المطوّر — مدعوم بـ Bun وTypeScript.",
    body: (
      <>
        <div className="docs-hero-art">
          <img src="/images/image-1.png" alt="هوية LykosJS (الذئب)" />
        </div>
        <H>ما هو LykosJS؟</H>
        <P>
          LykosJS هو إطار عمل خلفي يعتمد TypeScript أولًا، بنواة HTTP خفيفة،
          وتوجيه (routing) صريح، وبنية تطبيق معيارية، وخطوط معالجة للـ
          middleware، وتحقق من المدخلات (validation)، وحقن اعتمادية (dependency
          injection). صُمّم ليُبقي سطح التطبيق مفهومًا، مع إتاحة مساحة أوسع
          للنمو في قواعد الشيفرة الكبيرة.
        </P>
        <div className="docs-feature-grid">
          <article>
            <b>01 / أساس سريع</b>
            <p>بيئة تشغيل Bun وواجهات Request / Response القياسية للويب.</p>
          </article>
          <article>
            <b>02 / معياري بالتصميم</b>
            <p>
              جمّع المتحكمات (controllers) والموجّهات (routers) والمزوّدات
              (providers) والخدمات (services) في وحدات (modules) مركّزة.
            </p>
          </article>
          <article>
            <b>03 / تجربة مطوّر واعية بالأنواع</b>
            <p>
              سياق (context) مُنمّط، وتحقق سلس (fluent)، وواجهات يمكن توقّعها.
            </p>
          </article>
        </div>
        <H>ماذا يتضمن الإصدار v1.0.0؟</H>
        <List>
          <li>تطبيق HTTP وموجّه (router) يدعم المسارات الثابتة والمعاملية.</li>
          <li>قوالب REST وGraphQL الجاهزة من أداة التوليد الرسمية.</li>
          <li>
            خط معالجة middleware، وCORS، وlogger، ومصادقة بالرموز (tokens).
          </li>
          <li>وحدات حقن الاعتمادية، والمزوّدات، والمتحكمات، والموجّهات.</li>
          <li>
            تحقق سلس (fluent validation)، وأخطاء HTTP منظّمة، ودوال مساعدة
            للردود.
          </li>
          <li>
            حزم اختيارية ضمن المنظومة لـ JWT والكوكيز وCloudinary وOpenAPI.
          </li>
        </List>
        <Note title="متطلبات بيئة التشغيل" type="info">
          يحدد ملف{" "}
          <a href="https://github.com/lykosjs/lykos/blob/main/README.md">
            README
          </a>{" "}
          الخاص بالإطار Bun 1.4 أو أحدث. استخدم إصدار Bun متوافقًا قبل إنشاء
          المشروع أو تشغيله.
        </Note>
        <H>اختر مسارك</H>
        <p className="docs-p">
          ابدأ بـ <a href="/docs/v1.0.0/installation">التثبيت</a>، ثم اتبع دليل
          REST أو GraphQL بحسب القالب الذي اخترته.
        </p>
      </>
    ),
  },

  installation: {
    title: "التثبيت",
    eyebrow: "البدء",
    description:
      "أنشئ تطبيق LykosJS جديدًا باستخدام أداة CLI الرسمية، واختر بين REST وGraphQL، وشغّل مشروعك الخلفي خلال دقائق.",
    body: (
      <>
        <H>المتطلبات المسبقة</H>
        <P>
          قبل إنشاء تطبيق LykosJS، تأكد من تثبيت Bun على جهازك. يستخدم LykosJS
          بيئة Bun كبيئة تشغيل ومدير حزم.
        </P>
        <div dir="ltr">
          <Code lang="bash">{`bun --version`}</Code>
        </div>
        <Note title="Bun مطلوب" type="info">
          تطبيقات LykosJS مصمَّمة للعمل على Bun. تأكد من تثبيت Bun وإتاحته في
          الطرفية (terminal) قبل المتابعة.
        </Note>

        <H>إنشاء مشروع جديد</H>
        <P>
          الطريقة الموصى بها للبدء هي عبر أداة CLI الرسمية{" "}
          <code>create-lykosjs</code>. تجهّز لك تطبيقًا جاهزًا للاستخدام ببنية
          مشروع معيارية.
        </P>
        <div dir="ltr">
          <Code lang="bash">{`bun create lykosjs my-app`}</Code>
        </div>
        <P>
          استبدل <code>my-app</code> باسم المشروع الذي تفضّله. ستطلب منك الأداة
          اختيار نمط الـ API لتطبيقك.
        </P>

        <div dir="ltr">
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
        </div>

        <P>
          اختر نمط الـ API باستخدام مفاتيح الأسهم ثم اضغط Enter. ستولّد الأداة
          القالب المناسب.
        </P>

        <H>اختر قالب الـ API</H>
        <P>يوفّر LykosJS قالبَي مشروع مستقلَّين. اختر الأنسب لبنية تطبيقك.</P>

        <H>REST API</H>
        <P>
          يوفّر قالب REST بنية معيارية لبناء واجهات HTTP، مع المتحكمات
          (controllers) والمسارات (routes) والخدمات (services) وقواعد التحقق
          (validation rules) والمخططات (schemas) والاختبارات.
        </P>
        <div dir="ltr">
          <Code lang="bash">{`bun create lykosjs my-app --template rest`}</Code>
        </div>

        <H>GraphQL API</H>
        <P>
          يتضمن قالب GraphQL إعدادًا يعتمد المخطط أولًا (schema-first) مع
          resolvers، ومنفّذ GraphQL (executor)، ومعالج طلبات (request handler)،
          وتنظيمًا قائمًا على الوحدات.
        </P>
        <div dir="ltr">
          <Code lang="bash">{`bun create lykosjs my-app --template graphql`}</Code>
        </div>

        <P>يمكنك أيضًا استخدام الاختصارات:</P>
        <div dir="ltr">
          <Code lang="bash">{`# Create a REST application
bun create lykosjs my-app --rest

# Create a GraphQL application
bun create lykosjs my-app --graphql`}</Code>
        </div>

        <H>هيكل المشروع</H>
        <P>
          تولّد الأداة بنية تطبيق معيارية. تعتمد الملفات الدقيقة على القالب
          المختار.
        </P>

        <img
          className="docs-inline-image"
          src="/images/image-6.png"
          alt="LykosJS REST GraphQL project structure"
        />

        <H>مشروع REST</H>
        <div dir="ltr">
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
        </div>

        <H>مشروع GraphQL</H>
        <div dir="ltr">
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
        </div>

        <H>تثبيت الاعتماديات</H>
        <P>انتقل إلى مجلد مشروعك الجديد وثبّت اعتمادياته.</P>
        <div dir="ltr">
          <Code lang="bash">{`cd my-app
bun install`}</Code>
        </div>

        <H>تشغيل التطبيق</H>
        <P>شغّل خادم التطوير باستخدام السكربت الذي يوفّره المشروع المولَّد.</P>
        <div dir="ltr">
          <Code lang="bash">{`bun run dev`}</Code>
        </div>

        <P>
          يستمع التطبيق المولَّد على المنفذ <code>4000</code>. افتح المتصفح أو
          عميل الـ API وزُر:
        </P>
        <div dir="ltr">
          <Code lang="text">{`http://localhost:4000`}</Code>
        </div>

        <Note title="نقطة نهاية GraphQL" type="info">
          يسجّل قالب GraphQL نقطة النهاية الخاصة به على{" "}
          <code>POST /graphql</code> ويستمع على المنفذ <code>4000</code>{" "}
          افتراضيًا.
        </Note>

        <H>تثبيت LykosJS في مشروع موجود</H>
        <P>
          إذا كان لديك مشروع Bun بالفعل، يمكنك تثبيت حزمة الإطار مباشرة بدل
          استخدام CLI.
        </P>
        <div dir="ltr">
          <Code lang="bash">{`bun init
bun add lykosjs`}</Code>
        </div>

        <P>
          استورد الصنف <code>Lykos</code> من الحزمة <code>lykosjs</code> لإنشاء
          تطبيقك.
        </P>
        <div dir="ltr">
          <Code lang="typescript">{`import { Lykos } from "lykosjs";

const app = new Lykos();

app.GET("/", async (ctx, reply) => {
  return reply.send("Welcome to LykosJS 🐺");
});

app.listen(4000, () => {
  console.log("LykosJS is running at http://localhost:4000");
});`}</Code>
        </div>
      </>
    ),
  },

  "project-structure": {
    title: "بنية المشروع",
    eyebrow: "البدء",
    description:
      "استكشف بنية مشاريع REST وGraphQL التي تنشئها أداة LykosJS CLI، وتعرّف على وظيفة كل ملف، وافهم كيفية ترابط الوحدات وحقن الاعتماديات ومعالجة الطلبات.",
    body: (
      <div dir="rtl">
        <P>
          يوفّر LykosJS قالبَي بداية: REST وGraphQL. يتبع كلا القالبين بنية
          معيارية تتيح لك تنظيم ميزات التطبيق بشكل مستقل، مع الحفاظ على بساطة
          نقطة الدخول الرئيسية للتطبيق.
        </P>

        <H>بنية REST</H>
        <P>
          ينظّم قالب REST كل ميزة داخل وحدة مستقلة. وتتضمن الميزة النموذجية
          متحكماً (Controller)، وموجّهاً (Router)، وخدمة (Service)، وقواعد
          التحقق (Validation Rules)، ومخططات (Schemas)، واختبارات (Tests).
        </P>

        <img
          className="docs-inline-image"
          src="/images/image-2.png"
          alt="بنية مشروع REST في LykosJS"
        />

        <H>بنية المجلدات</H>
        <div dir="ltr">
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
        </div>

        <H>نقطة دخول التطبيق</H>
        <P>
          يُعد ملف <code>launch.ts</code> نقطة الدخول الرئيسية للتطبيق. يقوم
          بإنشاء نسخة LykosJS، وتسجيل وحدات التطبيق، وتعريف المسار الرئيسي، ثم
          تشغيل خادم HTTP.
        </P>
        <div dir="ltr">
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
        </div>

        <H>تسجيل الوحدات</H>
        <P>
          يوفّر ملف <code>modules.ts</code> سجلاً مركزياً لوحدات التطبيق. أضف كل
          وحدة من وحدات الميزات إلى المصفوفة المُصدَّرة حتى يتم تسجيلها داخل
          التطبيق.
        </P>
        <div dir="ltr">
          <Code lang="typescript">{`import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>
        </div>

        <H>وحدة الميزة</H>
        <P>
          ترث كل وحدة ميزة من <code>DIModule</code>، وتُعرّف الاعتماديات
          (Providers)، والمتحكمات (Controllers)، والموجّهات (Routers)، وإعدادات
          المصادقة الخاصة بها.
        </P>
        <P>
          تربط الدالة <code>bind()</code> الأصناف باعتمادياتها في المُنشئ
          (Constructor)، بينما تحدد <code>defineAuth()</code> إعدادات المصادقة
          الخاصة بالوحدة.
        </P>
        <div dir="ltr">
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
        </div>

        <H>المتحكم (Controller)</H>
        <P>
          تحتوي المتحكمات على معالجات الطلبات الخاصة بالميزة. تستقبل اعتمادياتها
          من خلال حقن الاعتماديات في المُنشئ (Constructor Injection)، وتفوض
          العمليات الخاصة بالتطبيق إلى الخدمات (Services).
        </P>
        <P>
          يستخدم قالب REST النوع <code>ContextHandler</code> لتحديد أنواع
          معالجات المسارات.
        </P>
        <div dir="ltr">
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
        </div>
        <Note title="تنفيذ القالب" type="info">
          الدوال التي ينشئها المتحكم افتراضياً هي دوال أولية (Placeholders).
          عليك تنفيذ معالجة الطلبات، واستخراج المدخلات، والتعامل مع الاستجابات
          بما يتناسب مع تطبيقك. كما يجب تنفيذ الدالة <code>verifyToken()</code>
          قبل أن تتمكن من التحقق من رموز المصادقة.
        </Note>

        <H>الموجّه (Router)</H>
        <P>
          يسجّل الموجّه نقاط نهاية HTTP ويربطها بمعالجات المتحكم. كما يوضّح
          كيفية تنظيم المسارات العامة والمحمية باستخدام مجموعات المسارات (Route
          Groups) والوسيط الخاص بالمصادقة (Authentication Middleware).
        </P>
        <div dir="ltr">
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
        </div>

        <H>الخدمة (Service)</H>
        <P>
          تحتوي الخدمات على العمليات والمنطق الخاص بالتطبيق (Business Logic).
          يفوّض المتحكم مهامه إلى الخدمة بدلاً من وضع منطق التطبيق مباشرة داخل
          معالجات الطلبات.
        </P>
        <div dir="ltr">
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
        </div>

        <H>قواعد التحقق (Validation Rules)</H>
        <P>
          يحتوي المجلد <code>rules/</code> على تعريفات التحقق الخاصة بمدخلات
          الميزة. يوضّح قالب REST استخدام واجهتَي الإطار{" "}
          <code>defineSchema()</code> و<code>Validator</code>.
        </P>
        <P>
          على سبيل المثال، يعرّف الملف <code>create.ts</code> قواعد الإنشاء،
          بينما يعيد الملف <code>update.ts</code> استخدام التعريف نفسه.
        </P>
        <div dir="ltr">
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
        </div>
        <Note title="تخصيص قواعد التحقق" type="info">
          حقول التحقق التي ينشئها القالب تكون معلّقة داخل التعليقات. أضف قواعد
          التحقق التي يحتاجها تطبيقك إلى المدخلات قبل استخدام هذه المخططات
          للتحقق من البيانات.
        </Note>

        <H>مخطط البيانات (Data Schema)</H>
        <P>
          تم تخصيص المجلد <code>schemas/</code> لتعريف مخططات قاعدة البيانات
          الخاصة بكل ميزة، والتي تُستخدم مع ORM لتنظيم بنية البيانات وتحديد
          الحقول وأنواعها. يتضمن القالب حالياً صنفاً باسم{" "}
          <code>UserSchema</code> لتعريف مخطط المستخدم.
        </P>
        <div dir="ltr">
          <Code lang="typescript">{`// schemas/user.schema.ts
export class UserSchema {}`}</Code>
        </div>

        <H>الاختبارات (Tests)</H>
        <P>
          يتضمن قالب REST اختبارات منفصلة للمتحكم والخدمة، باستخدام مشغّل
          الاختبارات الخاص بـ Bun. تتحقق الاختبارات المُنشأة من إمكانية إنشاء
          نسخ من الأصناف واحتوائها على الدوال المتوقعة.
        </P>
        <div dir="ltr">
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
        </div>

        <H>بنية GraphQL</H>
        <P>
          يتبع قالب GraphQL التنظيم نفسه القائم على الميزات، لكنه يستخدم
          المستجيبات (Resolvers) بدلاً من متحكمات REST وموجّهاته.
        </P>
        <P>
          يتضمن القالب أيضاً طبقة تنفيذ GraphQL تجمع مستجيبات الوحدات، وتبني
          مخططاً موحداً من ملفات GraphQL، وتعالج طلبات GraphQL الواردة.
        </P>

        <img
          className="docs-inline-image"
          src="/images/image-3.png"
          alt="بنية مشروع GraphQL في LykosJS"
        />

        <H>بنية المجلدات</H>
        <div dir="ltr">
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
        </div>

        <H>نقطة دخول التطبيق</H>
        <P>
          تهيّئ نقطة دخول GraphQL وحدات التطبيق، وتنشئ نسخ المستجيبات من خلال
          حقن الاعتماديات (Dependency Injection)، وتبني مخطط GraphQL، ثم تسجّل
          نقطة النهاية <code>POST /graphql</code>.
        </P>
        <div dir="ltr">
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
        </div>

        <H>تسجيل الوحدات</H>
        <P>
          مثل قالب REST تماماً، يستخدم GraphQL سجلاً مركزياً لتسجيل وحدات
          التطبيق.
        </P>
        <div dir="ltr">
          <Code lang="typescript">{`// modules.ts
import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>
        </div>

        <H>وحدة الميزة</H>
        <P>
          تسجّل وحدة ميزة GraphQL الخدمة والمستجيب (Resolver) ضمن الاعتماديات
          (Providers). ويستقبل المستجيب الخدمة الخاصة به من خلال حقن الاعتماديات
          (Dependency Injection).
        </P>
        <div dir="ltr">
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
        </div>

        <H>الخدمة (Service)</H>
        <P>
          تحتوي الخدمة على العمليات التي تستخدمها مستجيبات GraphQL. وعلى عكس
          قالب REST، يعرّف قالب GraphQL أنواع المدخلات بشكل صريح، ويستقبل
          المعاملات المناسبة لكل عملية.
        </P>
        <div dir="ltr">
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
        </div>

        <H>المستجيب (Resolver)</H>
        <P>
          تربط المستجيبات حقول GraphQL بعمليات التطبيق. وتفوض كل دالة داخل
          المستجيب تنفيذ العملية المقابلة لها إلى الخدمة.
        </P>
        <P>تتطابق أسماء الدوال مع أسماء الحقول المعرّفة في مخطط GraphQL.</P>
        <div dir="ltr">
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
        </div>

        <H>مخطط GraphQL</H>
        <P>
          يمكن لكل ميزة تعريف ملف <code>.graphql</code> خاص بها داخل مجلد
          <code> graphql-schema/</code>. يعرّف مخطط Users نوع المستخدم (User)،
          وأنواع المدخلات (Input Types)، والاستعلامات (Queries)، والتعديلات
          (Mutations).
        </P>
        <div dir="ltr">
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
        </div>

        <H>تسجيل المستجيبات</H>
        <P>
          ينشئ الملف <code>graphql.resolvers.ts</code> نسخ المستجيبات من خلال
          حاوية حقن الاعتماديات الخاصة بالتطبيق باستخدام{" "}
          <code>app.resolve()</code>. سجّل مستجيب كل ميزة في هذا الملف.
        </P>
        <div dir="ltr">
          <Code lang="typescript">{`import type { Lykos } from 'lykosjs'
import { UsersModule } from '../modules/users/users.module'
import { UsersResolver } from '../modules/users/users.resolver'

export function createResolvers(app: Lykos): object[] {
  return [
    app.resolve(UsersModule, UsersResolver),
  ]
}`}</Code>
        </div>

        <H>منشئ مخطط GraphQL</H>
        <P>
          يقرأ منشئ المخطط جميع ملفات <code>.graphql</code> بشكل تكراري من مجلد
          الوحدات. ثم يجمع تعريفاتها في مخطط واحد، ويدمج الحقول التي تنتمي إلى
          أنواع الجذر:
          <code> Query</code> و<code>Mutation</code> و<code>Subscription</code>.
        </P>
        <P>
          تؤدي الحقول المكررة ضمن نوع الجذر نفسه إلى فشل عملية إنشاء المخطط مع
          ظهور خطأ.
        </P>
        <div dir="ltr">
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
        </div>

        <H>منفّذ GraphQL (GraphQL Executor)</H>
        <P>
          يهيّئ المنفّذ المخطط الموحّد، ويجمع دوال المستجيبات المسجّلة ضمن قيمة
          الجذر (Root Value). بعد ذلك، يمرّر العمليات الواردة والمتغيرات إلى
          دالة تنفيذ GraphQL.
        </P>
        <div dir="ltr">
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
        </div>

        <H>معالج طلبات GraphQL</H>
        <P>
          يتحقق المعالج من صحة جسم الطلب الوارد قبل تمرير الاستعلام (Query)
          والمتغيرات الاختيارية (Variables) إلى المنفّذ.
        </P>
        <div dir="ltr">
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
        </div>

        <H>الاختبارات (Tests)</H>
        <P>
          يتضمن قالب GraphQL اختبارات للخدمات والمستجيبات باستخدام مشغّل
          الاختبارات الخاص بـ Bun.
        </P>
        <P>
          تتحقق اختبارات الخدمة من أن الدوال الأولية الحالية تُنفّذ وتُرجع
          القيمة <code>undefined</code>. أما اختبارات المستجيبات فتستخدم دوال
          خدمة وهمية (Mocked Service Methods) للتحقق من أن الاستعلامات
          والتعديلات تمرّر المعاملات المتوقعة إلى الخدمة، وتُرجع نتائجها، وتنقل
          الأخطاء الصادرة عنها.
        </P>
        <div dir="ltr">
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
        </div>

        <Note title="نقطة نهاية GraphQL" type="info">
          يسجّل تطبيق GraphQL المُنشأ نقطة النهاية الخاصة به على
          <code> POST /graphql</code>، ويستمع افتراضياً على المنفذ
          <code> 4000</code>.
        </Note>

        <H>مقارنة REST وGraphQL</H>
        <P>
          يستخدم كلا القالبين وحدات LykosJS وحقن الاعتماديات، لكنهما يختلفان في
          طريقة تنظيم معالجة الطلبات.
        </P>
        <List>
          <li>
            <b>REST:</b> يستخدم المتحكمات (Controllers) والموجّهات (Routers)
            لتسجيل نقاط نهاية HTTP ومعالجة الطلبات.
          </li>
          <li>
            <b>GraphQL:</b> يستخدم المستجيبات (Resolvers) لربط حقول GraphQL
            بعمليات الخدمات.
          </li>
          <li>
            <b>المفهوم المشترك:</b> ينظّم كلا القالبين وظائف التطبيق ضمن وحدات
            مستقلة، ويفوّضان العمليات الخاصة بالتطبيق إلى الخدمات (Services).
          </li>
        </List>

        <Note title="حافظ على فصل المسؤوليات" type="tip">
          اجعل معالجة الطلبات ضمن متحكمات REST أو مستجيبات GraphQL، وتسجيل
          المسارات ضمن موجّهات REST، والعمليات القابلة لإعادة الاستخدام ضمن
          الخدمات. يساعد هذا الفصل على جعل كل ميزة أسهل في الصيانة والاختبار.
        </Note>
      </div>
    ),
  },

  "quick-start": {
    title: "خادمك الأول",
    eyebrow: "البدء",
    description: "أنشئ تطبيقًا، وسجّل أول مسار (route) لك، وشغّل خادم HTTP.",
    body: (
      <>
        <div dir="ltr">
          <Code>{`import { Lykos } from 'lykosjs'

const app = new Lykos()

app.GET('/', async (ctx, reply) => reply.send('Welcome to LykosJS 🐺'))

app.listen(4000, () => console.log('LykosJS running at http://localhost:4000'))`}</Code>
        </div>
        <P>
          شغّل ملف الدخول الخاص بك باستخدام Bun. يستقبل كل معالج مسار (route
          handler) سياق الطلب (request context) ومساعد الرد (response helper).
          يجب أن يُرجع المعالج كائن <code>Response</code> قياسيًا، إما مباشرة أو
          عبر إحدى دوال الرد المدمجة.
        </P>
        <div dir="ltr">
          <Code lang="bash">{`bun run src/launch.ts`}</Code>
        </div>
        <H>إضافة مجموعة وحدات</H>
        <P>
          يتضمن LykosJS نظام حقن اعتمادية يتيح لك تنظيم تطبيقك في وحدات
          (modules). سجّل مجموعة الوحدات باستخدام <code>app.modules()</code> قبل
          تشغيل الخادم.
        </P>
        <div dir="ltr">
          <Code>{`import { Lykos } from 'lykosjs'
import { Modules } from './modules'

const app = new Lykos()

app.modules(Modules)

app.listen(4000)`}</Code>
        </div>
        <Note title="عقد المعالج المهم" type="warning">
          يجب أن يُرجع كل معالج مسار كائن <code>Response</code> قياسيًا. إرجاع
          كائن عادي أو ترك المعالج بلا رد يؤدي إلى خطأ HTTP 500. استخدم{" "}
          <code>reply.json()</code> أو <code>reply.send()</code> أو دالة حالة
          مثل <code>reply.OK()</code>، أو أرجع كائن <code>Response</code>{" "}
          قياسيًا آخر.
        </Note>
      </>
    ),
  },

  application: {
    title: "التطبيق والخادم",
    eyebrow: "المفاهيم الأساسية",
    description:
      "يُعدّ الصنف Lykos نقطة الدخول إلى التطبيق. فهو يدير تسجيل المسارات، والوسائط البرمجية، وحقن الاعتماديات، وتكامل Socket.IO، وتشغيل خادم HTTP.",
    body: (
      <div dir="rtl">
        <H>إنشاء نسخة التطبيق</H>
        <P>
          يبدأ كل تطبيق Lykos بإنشاء نسخة جديدة من الصنف
          <code> Lykos</code>. تتولى هذه النسخة إدارة موجّه المسارات، وسجل
          الوسائط البرمجية، وحاوية حقن الاعتماديات، ومحمّل الوحدات.
        </P>
        <div dir="ltr">
          <Code>{`import { Lykos } from 'lykosjs'

const app = new Lykos()`}</Code>
        </div>
        <P>
          أنشئ التطبيق مرة واحدة، واستخدم النسخة نفسها لتسجيل المسارات، وإعداد
          الوسائط البرمجية، وتحميل الوحدات، وتشغيل خادم HTTP.
        </P>

        <H>تسجيل الوسائط البرمجية العامة</H>
        <P>
          استخدم <code>app.use()</code> لتسجيل الوسائط البرمجية التي يجب تشغيلها
          مع مسارات التطبيق. تتم إضافة الوسائط البرمجية العامة إلى سلسلة تنفيذ
          الوسائط عند تسجيل المسار.
        </P>
        <div dir="ltr">
          <Code>{`app.use(async (ctx, reply, next) => {
  console.log(\`[Request] \${ctx.method} \${ctx.path}\`)
  return next()
})`}</Code>
        </div>
        <Note title="ترتيب تسجيل الوسائط البرمجية" type="warning">
          سجّل الوسائط البرمجية العامة قبل تعريف المسارات. الوسائط البرمجية التي
          يتم تسجيلها لاحقاً لا تُضاف تلقائياً إلى المسارات التي سبق تسجيلها.
        </Note>

        <H>تسجيل المسارات</H>
        <P>
          يوفر التطبيق دوالاً لتسجيل مسارات HTTP. تقبل كل دالة مساراً، ومعالجاً
          للطلب، بالإضافة إلى وسائط برمجية اختيارية خاصة بالمسار.
        </P>
        <div dir="ltr">
          <Code>{`app.GET('/', async (ctx, reply) => {
  return reply.OK({
    message: 'Welcome to LykosJS'
  })
})

app.POST('/users', createUserHandler)
app.PUT('/users/:id', updateUserHandler)
app.PATCH('/users/:id', patchUserHandler)
app.DELETE('/users/:id', deleteUserHandler)`}</Code>
        </div>
        <P>
          تستقبل معالجات المسارات كائن سياق الطلب وكائن الاستجابة. ويجب أن تُعيد
          كائن <code>Response</code> قياسياً. أما إرجاع
          <code>undefined</code> أو أي قيمة أخرى فيؤدي إلى استجابة HTTP برمز
          الحالة 500.
        </P>

        <H>تنظيم المسارات باستخدام المجموعات</H>
        <P>
          استخدم <code>app.group()</code> لتنظيم المسارات المرتبطة ضمن بادئة URL
          مشتركة. يمكنك أيضاً تمرير وسائط برمجية تُطبّق على المسارات التي يتم
          تسجيلها داخل المجموعة.
        </P>
        <div dir="ltr">
          <Code>{`app.group('/api/users', (group) => {
  group.GET('/', getUsersHandler)
  group.GET('/:id', getUserHandler)
}, authMiddleware)`}</Code>
        </div>
        <P>
          يتم دمج بادئة المجموعة مع مسار كل مسار مسجّل، بينما تُضاف الوسائط
          البرمجية الخاصة بالمجموعة إلى سلسلة تنفيذ الوسائط البرمجية للمسارات
          المسجّلة داخلها.
        </P>

        <H>تحميل وحدات التطبيق</H>
        <P>
          تقوم الدالة <code>modules()</code> بتحميل وحدات حقن الاعتماديات
          (Dependency Injection) والـ Providers والـ Controllers والـ Routers
          المسجّلة فيها. كما تتيح نسخة التطبيق من خلال حاوية حقن الاعتماديات.
        </P>
        <div dir="ltr">
          <Code>{`app.modules([
  UsersModule,
  AuthModule,
])`}</Code>
        </div>
        <P>
          حمّل الوحدات قبل تشغيل الخادم، حتى تصبح المسارات والاعتماديات المسجّلة
          فيها متاحة للتطبيق.
        </P>

        <H>تهيئة Socket.IO</H>
        <P>
          يوفر Lykos تكاملاً مع Socket.IO من خلال
          <code> app.socketIO()</code>. تقوم هذه الدالة بتهيئة خادم Socket.IO
          باستخدام محرك Socket.IO الخاص بـ Bun، ثم تُعيد نسخة خادم Socket.IO.
        </P>
        <div dir="ltr">
          <Code>{`const io = app.socketIO({
  cors: {
    origin: 'https://app.example.com'
  }
})`}</Code>
        </div>
        <P>
          عند استدعاء <code>socketIO()</code> مرة أخرى، تُعيد الدالة نسخة
          Socket.IO الموجودة بدلاً من إنشاء نسخة جديدة. ويمكنك أيضاً تمرير هذه
          النسخة من خلال سياق الوحدة عند تحميل الوحدات.
        </P>

        <H>استعراض المسارات المسجّلة</H>
        <P>
          استخدم <code>readRoutes()</code> للحصول على بيانات المسارات المسجّلة
          في التطبيق. تُعيد الدالة مصفوفة للقراءة فقط تحتوي على المسارات
          المسجّلة.
        </P>
        <div dir="ltr">
          <Code>{`const routes = app.readRoutes()

console.log(routes)`}</Code>
        </div>

        <H>تشغيل خادم HTTP</H>
        <P>
          بعد الانتهاء من إعداد التطبيق، استدعِ
          <code> listen()</code> لتشغيل خادم HTTP. يستخدم Lykos الدالة{" "}
          <code> Bun.serve()</code> داخلياً.
        </P>
        <div dir="ltr">
          <Code>{`const server = app.listen(4000, () => {
  console.log('Server ready at http://localhost:4000')
})`}</Code>
        </div>
        <P>
          المنفذ الافتراضي هو <code>4000</code>. دالة Callback اختيارية، ويتم
          تنفيذها بعد إنشاء الخادم. تُعيد الدالة نسخة خادم Bun.
        </P>

        <H>مرجع واجهة Application API</H>
        <P>تتوفر الدوال التالية على نسخة التطبيق المنشأة من الصنف Lykos:</P>
        <ul className="docs-list">
          <li>
            <code>GET(path, handler, ...middlewares)</code> — تسجيل مسار من نوع
            GET.
          </li>
          <li>
            <code>POST(path, handler, ...middlewares)</code> — تسجيل مسار من نوع
            POST.
          </li>
          <li>
            <code>PUT(path, handler, ...middlewares)</code> — تسجيل مسار من نوع
            PUT.
          </li>
          <li>
            <code>PATCH(path, handler, ...middlewares)</code> — تسجيل مسار من
            نوع PATCH.
          </li>
          <li>
            <code>DELETE(path, handler, ...middlewares)</code> — تسجيل مسار من
            نوع DELETE.
          </li>
          <li>
            <code>HEAD(path, handler, ...middlewares)</code> و
            <code> OPTIONS(path, handler, ...middlewares)</code> — تسجيل مسارات
            HEAD وOPTIONS.
          </li>
          <li>
            <code>use(middleware)</code> — تسجيل وسيط برمجي عام.
          </li>
          <li>
            <code>group(prefix, callback, ...middlewares)</code> — تسجيل مجموعة
            من المسارات ضمن بادئة مشتركة.
          </li>
          <li>
            <code>modules(classes, context?)</code> — تحميل وحدات حقن
            الاعتماديات.
          </li>
          <li>
            <code>resolve(moduleClass, token)</code> — الحصول على اعتماد مسجّل
            داخل وحدة محمّلة.
          </li>
          <li>
            <code>socketIO(options?)</code> — تهيئة تكامل Socket.IO أو الحصول
            على نسخته الحالية.
          </li>
          <li>
            <code>readRoutes()</code> — استعراض بيانات المسارات المسجّلة.
          </li>
          <li>
            <code>listen(port?, callback?)</code> — تشغيل خادم HTTP.
          </li>
        </ul>

        <Note title="أكمل الإعداد أولاً، وشغّل الخادم أخيراً" type="tip">
          سجّل الوسائط البرمجية العامة والمسارات والمجموعات والوحدات وتكامل
          Socket.IO قبل استدعاء <code>listen()</code>. يضمن ذلك اكتمال إعداد
          التطبيق قبل البدء باستقبال الطلبات.
        </Note>
      </div>
    ),
  },

  rest: {
    title: "REST API",
    eyebrow: "المفاهيم الأساسية",
    description:
      "أنشئ واجهات REST API منظمة باستخدام الوحدات، والموجّهات، ووحدات التحكم، والخدمات، والمصادقة، والوسائط البرمجية، ومخططات التحقق.",
    body: (
      <div dir="rtl">
        <H>فهم معمارية REST</H>
        <P>
          يوفر LykosJS معمارية REST قائمة على الوحدات، تفصل بين توجيه HTTP،
          ومعالجة الطلبات، ومنطق الأعمال، وإدارة الاعتماديات. وبدلاً من وضع جميع
          العمليات داخل معالجات المسارات، ينظم قالب REST الميزات ضمن أصناف مخصصة
          لكل منها.
        </P>
        <P>تتبع ميزة REST النموذجية البنية التالية:</P>
        <div dir="ltr">
          <Code>{`UsersModule
 ├── UsersRouter
 ├── UsersController
 ├── UsersService
 ├── UserSchema
 └── rules/
     ├── create.ts
     └── update.ts`}</Code>
        </div>
        <P>لكل طبقة مسؤولية محددة:</P>
        <List>
          <li>
            <code>Module</code> — يعرّف الاعتماديات، والـ Providers، والـ
            Controllers، والـ Routers، وإعدادات المصادقة.
          </li>
          <li>
            <code>Router</code> — يسجّل أساليب HTTP والمسارات والوسائط البرمجية
            الخاصة بالمسارات.
          </li>
          <li>
            <code>Controller</code> — يتعامل مع الطلبات الواردة وينسّق عمليات
            الميزة.
          </li>
          <li>
            <code>Service</code> — يحتوي على عمليات منطق الأعمال القابلة لإعادة
            الاستخدام.
          </li>
          <li>
            <code>Schema</code> — يمثّل تعريف المخطط الخاص بقاعد البيانات.
          </li>
          <li>
            <code>Rules</code> — يعرّف مخططات التحقق من صحة البيانات الواردة.
          </li>
        </List>

        <H>كيف ينتقل طلب REST عبر التطبيق</H>
        <P>
          يدخل الطلب إلى خادم HTTP، ثم يطابق مساراً مسجّلاً ويمر عبر سلسلة تنفيذ
          الوسائط البرمجية الخاصة به قبل الوصول إلى معالج المسار. في معمارية
          REST، يربط الموجّه الطلب بدالة داخل وحدة التحكم، والتي بدورها تفوّض
          العمليات إلى الخدمة.
        </P>
        <img
          className="docs-inline-image"
          src="/images/image-4.png"
          alt="تدفق طلب REST في LykosJS"
        />
        <List>
          <li>يستقبل خادم HTTP الطلب الوارد.</li>
          <li>يطابق الموجّه طريقة HTTP ومسار URL.</li>
          <li>
            تُنفّذ الوسائط البرمجية العامة ووسائط المجموعات والمسارات عبر سلسلة
            تنفيذ الوسائط البرمجية.
          </li>
          <li>تتولى وحدة التحكم معالجة الطلب وتنسيق العملية.</li>
          <li>تنفّذ الخدمة عملية الأعمال المطلوبة.</li>
          <li>تُعيد وحدة التحكم استجابة Response إلى العميل.</li>
        </List>

        <H>1. الوحدات: تنظيم ميزات REST</H>
        <P>
          تُعد الوحدات وحدة التنظيم الأساسية في تطبيقات LykosJS. تحدد الوحدة
          الأصناف التي تنتمي إلى ميزة معينة، وكيفية مشاركتها في نظام حقن
          الاعتماديات.
        </P>
        <P>
          يستخدم قالب REST الصنف <code>DIModule</code> لتعريف وحدات الميزات. على
          سبيل المثال، يمكن لوحدة المستخدمين تسجيل الخدمة ووحدة التحكم والموجّه
          الخاص بها:
        </P>
        <div dir="ltr">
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
        </div>
        <P>تستخدم الوحدة عدة خصائص للتسجيل:</P>
        <List>
          <li>
            <code>imports</code> — الوحدات التي تحتاج إليها هذه الوحدة.
          </li>
          <li>
            <code>providers</code> — الأصناف المسجّلة كمزوّدات لحقن الاعتماديات.
          </li>
          <li>
            <code>controllers</code> — أصناف وحدات التحكم والاعتماديات الخاصة
            بها.
          </li>
          <li>
            <code>routers</code> — أصناف الموجّهات المسؤولة عن تسجيل المسارات.
          </li>
          <li>
            <code>auth</code> — إعدادات المصادقة الخاصة بالوحدة.
          </li>
        </List>
        <P>
          يحدد المساعد <code>bind()</code> الاعتماديات التي يحتاج إليها الصنف.
          يقوم محمّل الوحدات بحل هذه الاعتماديات عند تحميل الوحدة وتسجيل الموجّه
          الخاص بها.
        </P>
        <P>
          يحدد إعداد <code>defineAuth()</code> في هذا المثال وضع المصادقة
          باستخدام Bearer، ويستخدم <code>UsersController</code> للتحقق من صحة
          الرمز.
        </P>
        <Note title="حافظ على استقلالية الميزات" type="tip">
          أنشئ وحدات منفصلة لميزات التطبيق المستقلة. يساعد ذلك على تنظيم الـ
          Providers والـ Controllers والـ Routers وإعدادات المصادقة الخاصة بكل
          ميزة.
        </Note>

        <H>2. الموجّهات: تعريف نقاط نهاية HTTP</H>
        <P>
          يربط صنف الموجّه نقاط نهاية HTTP بدوال وحدات التحكم. وتتمثل مسؤوليته
          في تعريف المسارات وطرق HTTP والوسائط البرمجية، بدلاً من تنفيذ عمليات
          منطق الأعمال.
        </P>
        <P>
          يستخدم قالب REST نسخة <code>Lykos</code> ووحدة التحكم ووسيط المصادقة
          كاعتماديات للموجّه.
        </P>
        <div dir="ltr">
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
        </div>
        <P>يفصل هذا المثال نقاط نهاية المستخدمين إلى مجموعتين:</P>
        <List>
          <li>
            نقاط النهاية العامة: جلب جميع المستخدمين وجلب مستخدم باستخدام
            المعرّف الخاص به.
          </li>
          <li>نقاط النهاية المحمية: إنشاء المستخدمين وتحديثهم وحذفهم.</li>
        </List>
        <P>
          تطبّق الدالة <code>group()</code> بادئة URL مشتركة على المسارات
          المسجّلة داخل دالة Callback الخاصة بها. أما الوسائط البرمجية التي يتم
          تمريرها كوسيط ثالث، فتُضاف إلى سلسلة تنفيذ الوسائط البرمجية للمسارات
          المسجّلة.
        </P>
        <P>
          يمثّل معامل المسار <code>:id</code> جزءاً ديناميكياً من URL. ويمكن
          الوصول إليه من خلال كائن <code>params</code> الموجود في سياق الطلب.
        </P>
        <Note title="حافظ على تركيز الموجّهات" type="tip">
          يجب أن تصف الموجّهات كيفية وصول الطلبات إلى وحدات التحكم. احرص على
          إبقاء عمليات منطق الأعمال خارج كود تسجيل المسارات.
        </Note>

        <H>3. وحدات التحكم: معالجة الطلبات</H>
        <P>
          تتحمل وحدات التحكم مسؤولية معالجة الطلبات الواردة. فهي تستقبل سياق
          الطلب وكائن الاستجابة، ثم تستدعي دالة الخدمة المناسبة.
        </P>
        <P>
          في قالب REST، يتم تعريف معالجات وحدات التحكم كخصائص من النوع
          <code>ContextHandler</code>. وهذا يسمح بتمريرها مباشرة إلى دوال تسجيل
          المسارات في الموجّه.
        </P>
        <div dir="ltr">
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
        </div>
        <P>
          يمكن لوحدة التحكم الوصول إلى معلومات الطلب من خلال
          <code> ctx</code> وإنشاء الاستجابات باستخدام
          <code> reply</code>. فعلى سبيل المثال، يوفّر السياق معاملات الطلب،
          ومعاملات الاستعلام، والترويسات، ودوال تحليل جسم الطلب.
        </P>
        <div dir="ltr">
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
        </div>
        <P>
          هذه هي واجهات الطلب والاستجابة المتاحة. أما منطق الأعمال الفعلي وبنية
          الاستجابة، فيتم تحديدهما من خلال تطبيقك.
        </P>
        <Note title="يجب أن تُعيد المعالجات كائن Response" type="warning">
          يجب على كل معالج مسار إرجاع كائن <code>Response</code> قياسي. استدعاء
          الخدمة وتخزين نتيجتها في متغير لا يكفي. إرجاع
          <code>undefined</code> أو كائن عادي يؤدي إلى استجابة HTTP برمز الحالة
          500.
        </Note>

        <H>4. الخدمات: عزل منطق الأعمال</H>
        <P>
          تحتوي الخدمات على العمليات التي تستخدمها وحدات التحكم. وهي تساعد على
          فصل منطق الأعمال عن معالجة طلبات HTTP، كما تسمح بإعادة استخدام
          العمليات في أجزاء مختلفة من التطبيق.
        </P>
        <P>
          ينشئ قالب REST صنف خدمة يحتوي على قوالب أولية لعمليات CRUD الشائعة:
        </P>
        <div dir="ltr">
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
        </div>
        <P>
          هذه الدوال هي قوالب أولية في المشروع. أنت المسؤول عن تنفيذ عملياتها
          الفعلية، مثل التفاعل مع قاعدة البيانات أو تطبيق قواعد منطق الأعمال.
        </P>
        <P>
          تستدعي وحدات التحكم هذه الدوال من خلال حقن الاعتماديات عبر
          Constructor. وهذا يحافظ على استقلال وحدة التحكم عن التفاصيل الداخلية
          لتنفيذ الخدمة.
        </P>

        <H>5. المصادقة والمسارات المحمية</H>
        <P>
          يمكن لقالب REST إعداد المصادقة على مستوى الوحدة باستخدام
          <code>defineAuth()</code>. في مثال المستخدمين، تعرّف الوحدة المصادقة
          باستخدام Bearer وتحدد وحدة التحكم المستخدمة للتحقق من صحة الرمز.
        </P>
        <div dir="ltr">
          <Code lang="ts">{`override auth = defineAuth({ verifier: UsersController, mode: 'bearer' })`}</Code>
        </div>
        <P>
          يستقبل الموجّه <code>AuthMiddleware</code> من خلال حقن الاعتماديات،
          ويطبّق الخاصية <code> middleware</code> الخاصة به على مجموعات المسارات
          المحمية.
        </P>
        <div dir="ltr">
          <Code lang="ts">{`this.app.group(
  '/api/users',
  (auth) => {
    auth.POST('/', this.controller.create)
    auth.PUT('/:id', this.controller.update)
    auth.DELETE('/:id', this.controller.delete)
  },
  this.authMiddleware.middleware,
)`}</Code>
        </div>
        <P>
          توفّر وحدة التحكم دالة <code>verifyToken()</code> في القالب كنقطة دخول
          للتحقق من الرمز. ويجب عليك تنفيذ منطق التحقق من صحة الرمز بما يتناسب
          مع نظام المصادقة الخاص بتطبيقك.
        </P>
        <Note title="المصادقة تحتاج إلى تنفيذ فعلي" type="warning">
          يوفّر القالب المُنشأ إعدادات المصادقة وربط الوسائط البرمجية. لكن
          التحقق من صحة الرمز يظل مسؤولية التطبيق عندما يحتوي معالج التحقق
          المُنشأ على عنصر نائب TODO.
        </Note>

        <H>6. مخططات التحقق من صحة البيانات</H>
        <P>
          يوفر LykosJS الدالتين <code>defineSchema()</code> و
          <code>Validator</code> لتعريف قواعد التحقق من صحة البيانات. يفصل قالب
          REST قواعد الإنشاء والتحديث في ملفات مخصصة لكل منها.
        </P>
        <P>يمكن لمخطط إنشاء مستخدم تعريف قواعد التحقق لكل حقل:</P>
        <div dir="ltr">
          <Code lang="ts">{`import { defineSchema, Validator } from 'lykosjs'

export const CreateUserRule = defineSchema({
  name: Validator.string(3, 50).required(),
  email: Validator.string(3, 255).email().required(),
  password: Validator.string(8, 40).required().confirmed(),
})`}</Code>
        </div>
        <P>توضح الأمثلة المتاحة عمليات التحقق التالية:</P>
        <List>
          <li>
            <code>Validator.string(min, max)</code> — تحديد قيود طول النص.
          </li>
          <li>
            <code>.required()</code> — تحديد الحقل كحقل مطلوب.
          </li>
          <li>
            <code>.email()</code> — تطبيق التحقق من صحة البريد الإلكتروني.
          </li>
          <li>
            <code>.confirmed()</code> — تفعيل قاعدة التحقق من التأكيد.
          </li>
        </List>
        <P>يمكنك إعادة استخدام مخطط الإنشاء عند تعريف قواعد التحديث:</P>
        <div dir="ltr">
          <Code lang="ts">{`import { CreateUserRule } from './create'

export const UpdateUserRule = CreateUserRule`}</Code>
        </div>
        <P>
          يصدّر هذا المثال المخطط نفسه تحت اسم منفصل خاص بقواعد التحديث. إذا
          كانت عملية التحديث تحتاج إلى قواعد تحقق مختلفة، فعرّف مخططاً منفصلاً
          بدلاً من ذلك.
        </P>
        <Note title="عرّف القواعد ثم طبّقها" type="info">
          يصف تعريف المخطط قواعد التحقق من صحة البيانات. الأمثلة المعلّقة في
          القالب المُنشأ لا توضّح تطبيق التحقق تلقائياً داخل وحدات التحكم. تأكد
          من أن مسار معالجة الطلب يطبّق المخطط فعلياً قبل الاعتماد على قواعده.
        </Note>

        <H>7. تنظيم المخططات</H>
        <P>
          يوفر القالب أيضاً ملف مخطط مخصصاً لتعريفات البيانات على مستوى الميزة.
          على سبيل المثال:
        </P>
        <div dir="ltr">
          <Code lang="ts">{`export class UserSchema {}`}</Code>
        </div>
        <P>
          هذا الصنف المُنشأ فارغ حالياً. يمكنك استخدام الملف كنقطة بداية لتنفيذ
          مخططك الخاص بالبيانات المتعلقة بالمستخدمين. أما نموذج قاعدة البيانات
          الفعلي وسلوك تخزين البيانات، فيعتمدان على التنفيذ الذي ستضيفه.
        </P>

        <H>8. اختبار وحدات التحكم والخدمات</H>
        <P>
          يتضمن قالب REST اختبارات مكتوبة باستخدام
          <code> bun:test</code>. تتحقق الاختبارات الأولية من إمكانية إنشاء نسخ
          من وحدات التحكم والخدمات، ومن توفر الدوال المتوقعة فيها.
        </P>
        <P>يمكن لاختبار وحدة التحكم إنشاء نسخة منها مع تمرير اعتماد الخدمة:</P>
        <div dir="ltr">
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
        </div>
        <P>
          يتبع اختبار الخدمة النهج نفسه، إذ يتحقق من وجود نسخة الخدمة ودوال CRUD
          الخاصة بها. هذه الاختبارات المُنشأة هي اختبارات أساسية للتحقق من
          البنية، وليست اختبارات كاملة لعمليات قاعدة البيانات أو المصادقة أو
          التحقق من الطلبات.
        </P>
        <P>شغّل اختبارات المشروع باستخدام:</P>
        <div dir="ltr">
          <Code lang="bash">{`bun test`}</Code>
        </div>

        <H>9. تسجيل وحدات التطبيق</H>
        <P>
          بعد تعريف وحدات الميزات، اجمعها في سجل مركزي للوحدات. يساعدك ذلك على
          تحميل ميزات التطبيق من مكان واحد.
        </P>
        <div dir="ltr">
          <Code lang="ts">{`import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>
        </div>
        <P>
          تنشئ نقطة دخول التطبيق نسخة Lykos، وتسجّل الوحدات، ثم تشغّل الخادم.
        </P>
        <div dir="ltr">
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
        </div>
        <P>
          يؤدي استدعاء <code>app.modules(Modules)</code> إلى تحميل الوحدات
          المحددة، وحل اعتمادياتها، وتسجيل الموجّهات الخاصة بها. بعد ذلك يبدأ
          الخادم باستخدام <code>app.listen()</code>.
        </P>

        <H>10. سير عمل تطوير REST</H>
        <P>
          يوفر المشروع المُنشأ البنية الأولية، لكن تنفيذ الميزات يبقى مسؤوليتك.
          يتبع سير التطوير المعتاد الخطوات التالية:
        </P>
        <List>
          <li>أنشئ مشروع REST باستخدام أداة LykosJS CLI.</li>
          <li>عرّف وحدة الميزة وسجّل اعتمادياتها.</li>
          <li>أنشئ نقاط نهاية الموجّه ونظّم المسارات العامة والمحميّة.</li>
          <li>نفّذ معالجات وحدات التحكم وآلية التعامل مع الاستجابات.</li>
          <li>نفّذ دوال الخدمات وعمليات منطق الأعمال.</li>
          <li>عرّف قواعد التحقق من صحة البيانات الواردة.</li>
          <li>أعدّ المصادقة ونفّذ التحقق من صحة الرموز عند الحاجة.</li>
          <li>اكتب اختبارات للسلوك الذي تم تنفيذه.</li>
          <li>سجّل الوحدات وشغّل التطبيق.</li>
        </List>

        <H>أفضل ممارسات معمارية REST</H>
        <List>
          <li>اجعل تسجيل المسارات داخل أصناف الموجّهات.</li>
          <li>اجعل معالجة الطلبات وإنشاء الاستجابات داخل وحدات التحكم.</li>
          <li>ضع عمليات منطق الأعمال القابلة لإعادة الاستخدام داخل الخدمات.</li>
          <li>استخدم الوحدات لتنظيم اعتماديات الميزات.</li>
          <li>طبّق وسائط المصادقة فقط على المسارات التي تحتاج إلى الحماية.</li>
          <li>عرّف قواعد التحقق بشكل منفصل عن تنفيذ وحدات التحكم.</li>
          <li>
            أعد دائماً كائن <code>Response</code> صالحاً من معالجات المسارات.
          </li>
          <li>
            اختبر سلوك الميزات الفعلي، بالإضافة إلى التحقق من وجود الأصناف
            والدوال.
          </li>
        </List>

        <Note title="ابدأ ببساطة، وتوسّع حسب الميزات" type="tip">
          لست بحاجة إلى إنشاء وحدة وموجّه ووحدة تحكم وخدمة لكل نقطة نهاية صغيرة.
          استخدم المعالجات المباشرة للمسارات البسيطة، ثم أدخل بنية REST عندما
          يبدأ تطبيقك بالنمو.
        </Note>
      </div>
    ),
  },

  graphql: {
    title: "GraphQL",
    eyebrow: "المفاهيم الأساسية",
    description:
      "أنشئ واجهات GraphQL API بأسلوب Schema-first، مع تعريفات مخططات معيارية، وResolvers تعتمد على حقن التبعيات، وخدمات مستقلة لكل ميزة، ومسار مخصص لتنفيذ العمليات.",
    body: (
      <div dir="rtl">
        <>
          <H>فهم GraphQL في LykosJS</H>
          <P>
            يوفر LykosJS قالب GraphQL يعتمد على نهج Schema-first ومبني على حزمة{" "}
            <code>graphql</code>. بدلاً من تعريف حقول API مباشرةً باستخدام
            TypeScript، يمكنك وصف واجهة API باستخدام لغة تعريف مخططات GraphQL
            (SDL)، ثم تنفيذ دوال Resolver المقابلة لها باستخدام TypeScript.
          </P>
          <P>
            يفصل القالب بين بيئة تشغيل GraphQL وميزات التطبيق. تتولى بيئة
            التشغيل بناء المخطط وتسجيل Resolvers وتنفيذ الاستعلامات، بينما تحتوي
            وحدات الميزات على المخططات الخاصة بها وResolvers والخدمات التابعة
            لها.
          </P>
          <img
            className="docs-inline-image"
            src="/images/image-5.png"
            alt="معمارية GraphQL في LykosJS"
          />
          <div dir="ltr">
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
          </div>
          <P>
            تسمح هذه المعمارية لوحدات التطبيق المختلفة بإضافة حقول إلى مخطط
            GraphQL مشترك، دون الحاجة إلى وضع جميع الأنواع وResolvers داخل ملف
            واحد كبير.
          </P>

          <H>1. إنشاء مشروع GraphQL</H>
          <P>ابدأ بتشغيل أمر إنشاء مشروع LykosJS:</P>
          <div dir="ltr">
            <Code lang="bash">{`bun create lykosjs my-app`}</Code>
          </div>
          <P>
            أثناء الإعداد التفاعلي، اختر{" "}
            <code> GraphQL — schema-first with resolvers</code>. يمكنك أيضاً
            اختيار قالب GraphQL مباشرةً دون استخدام الاختيار التفاعلي:
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun create lykosjs my-app --template graphql`}</Code>
          </div>
          <P>
            يتضمن المشروع المُنشأ بيئة تشغيل GraphQL، ووحدة ميزات تجريبية،
            وملفات Resolver وService، ونقطة دخول للتطبيق جاهزة للتهيئة.
          </P>

          <H>2. فهم بيئة تشغيل GraphQL</H>
          <P>
            تتكون بيئة تشغيل GraphQL من أربعة ملفات مخصصة. يتولى كل ملف جزءاً
            مختلفاً من دورة حياة الطلب.
          </P>
          <List>
            <li>
              <code>graphql.schema.ts</code> — يكتشف ملفات مخططات GraphQL الخاصة
              بالميزات ويدمجها، ثم يبني مخطط GraphQL قابلاً للتنفيذ.
            </li>
            <li>
              <code>graphql.resolvers.ts</code> — يستخرج مثيلات Resolver الخاصة
              بالميزات من خلال حاوية حقن التبعيات في Lykos.
            </li>
            <li>
              <code>graphql.executor.ts</code> — يهيئ المخطط، ويجمع دوال
              Resolver، وينفذ عمليات GraphQL.
            </li>
            <li>
              <code>graphql.handler.ts</code> — يتحقق من جسم طلب GraphQL الوارد،
              ثم يفوض عملية التنفيذ إلى Executor.
            </li>
          </List>

          <H>3. تعريف المخططات باستخدام GraphQL SDL</H>
          <P>
            يتبع LykosJS نهج Schema-first. يمكنك تعريف أنواع GraphQL
            والاستعلامات والعمليات والتعريفات المدخلة (Input Objects) داخل ملفات{" "}
            <code>.graphql</code> بدلاً من إنشاء المخطط باستخدام أصناف
            TypeScript.
          </P>
          <P>
            على سبيل المثال، تحدد ميزة المستخدمين نوع البيانات والعمليات المتاحة
            داخل الملف <code> users.graphql</code>:
          </P>
          <div dir="ltr">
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
          </div>
          <P>يصف هذا المخطط عقد واجهة GraphQL API:</P>
          <List>
            <li>
              <code>User</code> يحدد الحقول التي تُرجعها العمليات المتعلقة
              بالمستخدمين.
            </li>
            <li>
              <code>CreateUserInput</code> يصف البيانات المطلوبة لإنشاء مستخدم.
            </li>
            <li>
              <code>UpdateUserInput</code> يصف الحقول الاختيارية المقبولة عند
              تحديث مستخدم.
            </li>
            <li>
              <code>Query</code> يحدد عمليات قراءة البيانات.
            </li>
            <li>
              <code>Mutation</code> يحدد العمليات التي تعدّل بيانات التطبيق.
            </li>
          </List>
          <P>
            تحدد أنواع GraphQL شكل واجهة API، بينما توفر دوال Resolver التنفيذ
            الفعلي للحقول التي يكشف عنها المخطط.
          </P>

          <H>4. تنظيم المخططات حسب الميزات</H>
          <P>
            يمكن لكل ميزة الاحتفاظ بملف <code> .graphql</code> خاص بها داخل مجلد
            الوحدة التابعة لها. يقوم Schema Builder باكتشاف هذه الملفات بشكل
            متكرر داخل <code>src/modules</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يقرأ Schema Builder الملفات التي تم اكتشافها، ويحلل تعريفاتها، ثم
            يدمجها في مخطط GraphQL واحد.
          </P>
          <P>
            تخضع أنواع العمليات الجذرية لمعالجة خاصة. إذ يتم دمج الحقول القادمة
            من تعريفات <code>Query</code> و<code> Mutation</code> و
            <code> Subscription</code> المنفصلة داخل أنواعها الجذرية المقابلة.
          </P>
          <div dir="ltr">
            <Code lang="graphql">{`# users.graphql
type Query {
 users: [User!]!
}

# posts.graphql
type Query {
 posts: [Post!]!
}`}</Code>
          </div>
          <P>
            يضيف كلا الملفين حقولاً إلى النوع الجذري المشترك <code> Query</code>
            . وبالتالي، سيكشف المخطط الناتج عن عمليتي <code>users</code> و
            <code>posts</code>.
          </P>
          <Note title="يتم رفض الحقول الجذرية المكررة" type="warning">
            إذا عرّف ملفا مخطط الحقل نفسه تحت النوع الجذري نفسه، فسيؤدي بناء
            المخطط إلى إطلاق خطأ. على سبيل المثال، لا يُسمح بتعريف{" "}
            <code> Query.users</code> في ملفين مختلفين.
          </Note>
          <P>
            يتم جمع تعريفات المخططات الأخرى وتمريرها إلى Schema Builder الخاص بـ
            GraphQL. تأكد من توافق تعريفات الأنواع وعدم احتوائها على تعريفات
            متعارضة.
          </P>

          <H>5. تنفيذ أصناف Resolver</H>
          <P>
            يربط Resolver أحد حقول GraphQL بالعملية المسؤولة عن معالجته. يستخدم
            LykosJS أصناف TypeScript عادية لإنشاء Resolvers، مما يسمح لها
            باستقبال التبعيات من خلال الحقن عبر Constructor.
          </P>
          <P>
            يستقبل Resolver الخاص بالمستخدمين الخدمة التابعة له، ويعرض دوالاً
            تتوافق مع الحقول الموجودة في المخطط:
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            أسماء دوال Resolver مهمة. إذ يجمع Executor الدوال من مثيلات Resolver
            ويستخدم أسماءها باعتبارها أسماء الحقول الجذرية في GraphQL.
          </P>
          <P>
            على سبيل المثال، تتولى دالة <code>users</code> معالجة الحقل{" "}
            <code>Query.users</code>، بينما تتولى دالة <code> createUser</code>{" "}
            معالجة الحقل <code> Mutation.createUser</code>.
          </P>
          <P>
            تستقبل دوال Resolver الوسائط الخاصة بها باعتبارها المعامل الأول. على
            سبيل المثال، حقل GraphQL المعرّف بالشكل <code>user(id: ID!)</code>{" "}
            يستقبل كائن وسائط يحتوي على الحقل <code>id</code>.
          </P>
          <Note
            title="يجب أن تتطابق أسماء Resolver مع حقول المخطط"
            type="warning"
          >
            يقوم Executor بتسجيل الدوال باستخدام أسمائها. لذلك يجب أن تستخدم
            دالة Resolver الاسم نفسه للحقل المقابل لها في GraphQL. كما أن تكرار
            أسماء الدوال بين مثيلات Resolver مختلفة يؤدي إلى فشل تهيئة Executor.
          </Note>

          <H>6. إبقاء منطق العمل داخل الخدمات</H>
          <P>
            ينبغي أن تنسق Resolvers عمليات GraphQL بدلاً من احتوائها على منطق
            العمل الخاص بالتطبيق. تتولى خدمة الميزة تنفيذ العمليات التي يستدعيها
            Resolver.
          </P>
          <P>تحدد خدمة المستخدمين المُنشأة هياكل الإدخال ودوال CRUD:</P>
          <div dir="ltr">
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
          </div>
          <P>
            تستقبل الخدمة بيانات الإدخال أو المعرّف الذي يمرره Resolver، ثم تنفذ
            العملية المقابلة.
          </P>
          <P>
            يجعل هذا الفصل الخدمة مستقلة عن تنفيذ طلبات GraphQL. ويمكن للخدمة
            احتواء عمليات الميزة دون الحاجة إلى معرفة الطريقة التي تم بها
            استقبال استعلام GraphQL.
          </P>
          <Note title="القالب يوفر دوالاً أولية فقط" type="info">
            تحتوي دوال الخدمة المُنشأة على تعليقات TODO. وهي لا تنفذ الوصول إلى
            قاعدة البيانات أو تخزين البيانات تلقائياً. أضف منطق التطبيق الخاص بك
            قبل توقع الحصول على بيانات فعلية من هذه العمليات.
          </Note>

          <H>7. تسجيل وحدات ميزات GraphQL</H>
          <P>
            تستخدم وحدات ميزات GraphQL نظام الوحدات نفسه الخاص بحقن التبعيات في
            LykosJS. تسجل الوحدة الخدمة وResolver التابع لها باعتبارهما
            Providers.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`import { UsersService } from './users.service'
import { UsersResolver } from './users.resolver'
import { DIModule, bind } from 'lykosjs'

export class UsersModule extends DIModule {
 override imports = []
 override providers = [UsersService, bind(UsersResolver, UsersService)]
}`}</Code>
          </div>
          <P>
            يوضح المساعد <code>bind()</code> كيفية استقبال Resolver للتبعية
            الخاصة بالخدمة. وعند تحميل الوحدة، يستطيع نظام حقن التبعيات إنشاء
            Resolver باستخدام Provider المسجل.
          </P>
          <P>اجمع وحدات الميزات الخاصة بك داخل سجل الوحدات المركزي:</P>
          <div dir="ltr">
            <Code lang="ts">{`import { UsersModule } from './modules/users/users.module'

export const Modules = [UsersModule]`}</Code>
          </div>
          <P>
            عند إضافة ميزة GraphQL جديدة، سجّل وحدتها هنا وأضف Resolver الخاص
            بها إلى سجل Resolvers في GraphQL.
          </P>

          <H>8. تسجيل مثيلات Resolver</H>
          <P>
            يربط سجل GraphQL Resolvers بين الوحدات المحمّلة في التطبيق ومثيلات
            Resolver التابعة لها. يستخدم القالب <code>app.resolve()</code>{" "}
            لاسترجاع كل Resolver من خلال حقن التبعيات.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`import type { Lykos } from 'lykosjs'

import { UsersModule } from '../modules/users/users.module'
import { UsersResolver } from '../modules/users/users.resolver'

export function createResolvers(app: Lykos): object[] {
 return [
   app.resolve(UsersModule, UsersResolver),
 ]
}`}</Code>
          </div>
          <P>
            لكل وحدة ميزة جديدة، أضف Resolver الخاص بها إلى هذا السجل. على سبيل
            المثال، ستحتاج وحدة posts إلى استيراد Resolver الخاص بها وإضافة
            استدعاء <code>app.resolve()</code> المقابل.
          </P>
          <Note
            title="تسجيل الوحدات وتسجيل Resolvers عمليتان منفصلتان"
            type="info"
          >
            يؤدي تحميل الوحدة إلى تسجيل التبعيات الخاصة بها، لكن سجل GraphQL
            Resolvers المُنشأ يسترجع مثيلات Resolver التي سيستخدمها Executor
            بشكل صريح. أضف كل Resolver خاص بميزة إلى{" "}
            <code> createResolvers()</code>.
          </Note>

          <H>9. بناء مخطط GraphQL</H>
          <P>
            يتولى Schema Builder اكتشاف ملفات مخططات الميزات ودمجها. ويقرأ ملفات{" "}
            <code>.graphql</code> بشكل متكرر من مجلد الوحدات.
          </P>
          <P>
            يحلل كل ملف، ويجمع تعريفاته، ويدمج حقول العمليات الجذرية. ثم يتم
            تمرير التعريفات النهائية إلى <code> buildASTSchema()</code> لإنشاء
            مخطط GraphQL.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            هذا مثال مبسط لعملية بناء المخطط. أما التنفيذ الفعلي للقالب فيتحقق
            أيضاً من عدم وجود حقول جذرية مكررة قبل بناء المخطط.
          </P>

          <H>10. تهيئة GraphQL Executor</H>
          <P>
            يربط <code>GraphQLExecutor</code> بين المخطط القابل للتنفيذ ومثيلات
            Resolver المسجلة. ولديه مسؤوليتان أساسيتان: تهيئة بيئة تشغيل GraphQL
            وتنفيذ العمليات.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`const resolvers = createResolvers(app)

const executor = new GraphQLExecutor(resolvers)

await executor.initialize()`}</Code>
          </div>
          <P>أثناء التهيئة، يقوم Executor بما يلي:</P>
          <List>
            <li>
              يبني مخطط GraphQL المشترك باستخدام <code> buildSchema()</code>.
            </li>
            <li>يجمع الدوال من مثيلات Resolver المقدمة.</li>
            <li>يربط كل دالة Resolver بمثيل Resolver الأصلي الخاص بها.</li>
            <li>
              يخزن الربط الناتج بين الحقول والدوال باعتباره كائن Root Resolver.
            </li>
            <li>
              يرفض أسماء دوال Resolver المكررة بين مثيلات Resolver المختلفة.
            </li>
          </List>
          <P>
            يضمن ربط الدوال بمثيلاتها الأصلية أن تستمر مراجع <code>this</code>{" "}
            بالإشارة إلى كائن Resolver الصحيح عندما يستدعيها GraphQL.
          </P>
          <Note title="يجب إتمام التهيئة قبل معالجة الطلبات" type="warning">
            يتم تعيين مخطط Executor أثناء تنفيذ <code> initialize()</code>. أكمل
            التهيئة قبل تسجيل معالج طلبات GraphQL وتشغيل الخادم.
          </Note>

          <H>11. فهم آلية ربط دوال Resolver</H>
          <P>
            ينشئ Executor كائن Root Resolver، حيث يمثل كل مفتاح اسم دالة
            Resolver وتمثل كل قيمة الدالة المرتبطة بالمثيل الخاص بها.
          </P>
          <div dir="ltr">
            <Code lang="text">{`GraphQL schema field       Resolver method

Query.users          →    UsersResolver.users
Query.user           →    UsersResolver.user

Mutation.createUser  →    UsersResolver.createUser
Mutation.updateUser  →    UsersResolver.updateUser
Mutation.deleteUser  →    UsersResolver.deleteUser`}</Code>
          </div>
          <P>
            لهذا السبب يجب أن تتوافق أسماء دوال Resolver مع أسماء الحقول الجذرية
            في GraphQL.
          </P>
          <P>
            يتنقل Executor أيضاً عبر سلسلة النماذج الأولية لمثيلات Resolver لجمع
            الدوال، مع تجنب النموذج الأولي الأساسي <code>Object.prototype</code>
            . وعندما يتجاوز صنف فرعي إحدى الدوال، يتم استخدام التنفيذ الذي أعاد
            تعريفها داخل مثيل Resolver ذلك.
          </P>
          <Note title="تجنب تكرار أسماء دوال Resolver" type="warning">
            تشترك دوال Resolver في خريطة جذرية واحدة. إذا عرض مثيلا Resolver
            مختلفان دالة بالاسم نفسه، فستؤدي التهيئة إلى إطلاق خطأ. استخدم أسماء
            دوال مختلفة بين Resolvers الخاصة بالميزات.
          </Note>

          <H>12. معالجة طلبات GraphQL الواردة</H>
          <P>
            يوفر <code>GraphQLHandler</code> طبقة صغيرة لمعالجة الطلبات بين مسار
            HTTP وExecutor.
          </P>
          <P>يأخذ جسم الطلب المُنشأ الشكل التالي:</P>
          <div dir="ltr">
            <Code lang="ts">{`export interface GraphQLBody {
 query: string
 variables?: Record<string, unknown>
}`}</Code>
          </div>
          <P>
            يتحقق Handler من أن الطلب يحتوي على استعلام نصي غير فارغ. إذا كان
            الاستعلام مفقوداً أو غير صالح، فإنه يعيد كائن خطأ خاصاً بـ GraphQL.
            وإلا فإنه يفوض عملية التنفيذ إلى Executor.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يستدعي Executor بعد ذلك دالة GraphQL <code> graphql()</code> مع
            المخطط الذي تمت تهيئته ومصدر الاستعلام والمتغيرات الاختيارية.
          </P>

          <H>13. تسجيل نقطة اتصال GraphQL عبر HTTP</H>
          <P>
            يتيح القالب استخدام GraphQL من خلال مسار POST عادي في LykosJS. يقوم
            المسار بتحليل جسم JSON الوارد، ويمرره إلى Handler، ثم يعيد نتيجة
            التنفيذ بصيغة JSON.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.POST('/graphql', async (ctx, reply) => {
 const body = await ctx.json<GraphQLBody>()

 const result = await graphqlHandler.handle(body)

 return reply.json(result)
})`}</Code>
          </div>
          <P>
            نقطة الاتصال المُنشأة هي <code> POST /graphql</code>. وهي تستقبل جسم
            طلب JSON يحتوي على استعلام GraphQL، ويمكن أن يتضمن أيضاً كائن
            variables بشكل اختياري.
          </P>
          <P>
            وبما أن نقطة الاتصال هذه مسجلة من خلال Router العادي في LykosJS،
            فإنها تستخدم خادم HTTP نفسه ومسار Middleware نفسه المستخدم في بقية
            مسارات التطبيق.
          </P>

          <H>14. إعداد التطبيق بالكامل</H>
          <P>
            تجمع نقطة دخول التطبيق جميع مكونات GraphQL معاً. ويُعد ترتيب التهيئة
            مهماً: تحميل الوحدات، واسترجاع Resolvers، وتهيئة Executor، وإنشاء
            Handler، وتسجيل المسارات، وأخيراً تشغيل خادم HTTP.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يحافظ هذا الإعداد على تهيئة GraphQL خارج معالج الطلبات. إذ يتم تجهيز
            المخطط وربط Resolvers مرة واحدة أثناء بدء تشغيل التطبيق، بدلاً من
            إعادة بنائه مع كل طلب.
          </P>

          <H>15. تنفيذ استعلامات GraphQL</H>
          <P>
            تُستخدم Queries لاسترجاع البيانات من GraphQL API. توفر ميزة
            المستخدمين استعلام <code> users</code> الذي يعيد قائمة بالمستخدمين.
          </P>
          <div dir="ltr">
            <Code lang="graphql">{`query {
 users {
   id
   name
   email
   createdAt
 }
}`}</Code>
          </div>
          <P>يمكنك أيضاً طلب مستخدم واحد باستخدام المعرّف الخاص به:</P>
          <div dir="ltr">
            <Code lang="graphql">{`query GetUser($id: ID!) {
 user(id: $id) {
   id
   name
   email
 }
}`}</Code>
          </div>
          <P>
            تتيح GraphQL للعميل تحديد الحقول التي يحتاج إليها في الاستجابة. ويجب
            أن تكون هذه الحقول موجودة ضمن النوع المقابل لها في المخطط.
          </P>

          <H>16. تنفيذ عمليات GraphQL</H>
          <P>
            تمثل Mutations العمليات التي تعدّل بيانات التطبيق. ويكشف مخطط
            المستخدمين عن عمليات الإنشاء والتحديث والحذف.
          </P>
          <P>إنشاء مستخدم:</P>
          <div dir="ltr">
            <Code lang="graphql">{`mutation CreateUser($input: CreateUserInput!) {
 createUser(input: $input) {
   id
   name
   email
 }
}`}</Code>
          </div>
          <P>تحديث مستخدم موجود:</P>
          <div dir="ltr">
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
          </div>
          <P>حذف مستخدم:</P>
          <div dir="ltr">
            <Code lang="graphql">{`mutation DeleteUser($id: ID!) {
 deleteUser(id: $id) {
   id
   name
 }
}`}</Code>
          </div>
          <P>
            يستقبل Resolver وسائط العملية، ثم يفوض الإجراء المطلوب إلى دالة
            الخدمة المقابلة.
          </P>

          <H>17. إرسال الطلبات عبر HTTP</H>
          <P>
            تستقبل نقطة اتصال GraphQL طلبات POST تحتوي على جسم JSON. يمكنك
            اختبارها باستخدام curl:
          </P>
          <div dir="ltr">
            <Code lang="bash">{`curl -X POST http://localhost:4000/graphql \\
 -H 'content-type: application/json' \\
 -d '{
   "query": "query { users { id name email } }"
 }'`}</Code>
          </div>
          <P>
            لإرسال المتغيرات، أضف كائن <code> variables</code> إلى جانب
            الاستعلام:
          </P>
          <div dir="ltr">
            <Code lang="bash">{`curl -X POST http://localhost:4000/graphql \\
 -H 'content-type: application/json' \\
 -d '{
   "query": "query GetUser($id: ID!) { user(id: $id) { id name } }",
   "variables": {
     "id": "user-1"
   }
 }'`}</Code>
          </div>
          <P>
            يمرر Handler الاستعلام والمتغيرات إلى Executor، الذي يعيد نتيجة
            تنفيذ GraphQL.
          </P>

          <H>18. اختبار GraphQL Resolvers والخدمات</H>
          <P>
            يستخدم القالب <code>bun:test</code> لإجراء الاختبارات. ويوفر ملفات
            اختبار منفصلة لخدمة الميزة وResolver الخاص بها.
          </P>
          <P>
            تتحقق اختبارات الخدمة من دوال الخدمة المُنشأة وسلوكها الأولي الحالي.
            أما اختبارات Resolver فتستخدم دوال خدمة وهمية (Mocked) للتحقق من أن
            عمليات Resolver تمرر الوسائط الصحيحة وتعيد نتائج الخدمة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يوضح المثال أسلوب اختبار Resolver. كما تغطي الاختبارات المُنشأة
            عمليات Mutations والسجلات المفقودة وأخطاء الخدمة. لكنها لا تستبدل
            اختبارات نقطة اتصال HTTP بالكامل أو اختبارات التنفيذ الفعلي لقاعدة
            البيانات.
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun test`}</Code>
          </div>

          <H>19. سير عمل تطوير GraphQL</H>
          <P>عند إضافة ميزة GraphQL جديدة، اتبع سير العمل المعياري نفسه:</P>
          <List>
            <li>أنشئ وحدة الميزة والخدمة الخاصة بها.</li>
            <li>
              عرّف أنواع GraphQL والاستعلامات والعمليات الخاصة بالميزة داخل ملف{" "}
              <code>.graphql</code>.
            </li>
            <li>
              نفّذ دالة Resolver لكل حقل جذري تريد أن تتولى الميزة معالجته.
            </li>
            <li>سجّل الخدمة وResolver داخل وحدة الميزة.</li>
            <li>
              أضف وحدة الميزة إلى سجل <code> Modules</code> المركزي.
            </li>
            <li>
              أضف مثيل Resolver إلى <code> createResolvers()</code>.
            </li>
            <li>هيئ Executor بعد تحميل الوحدات.</li>
            <li>اختبر تفويض Resolver وسلوك الخدمة.</li>
          </List>

          <H>حدود التنفيذ المهمة</H>
          <P>
            يوفر قالب GraphQL اكتشاف المخططات ودمج الحقول الجذرية وتسجيل
            Resolvers باستخدام حقن التبعيات وتنفيذ عمليات GraphQL. لكن بعض
            الإمكانات على مستوى التطبيق لا تزال بحاجة إلى تنفيذ.
          </P>
          <List>
            <li>
              يجب تنفيذ تخزين البيانات في قاعدة البيانات داخل خدمات الميزات
              الخاصة بك.
            </li>
            <li>يجب تنفيذ دوال Resolver للحقول التي تريد تشغيلها.</li>
            <li>
              لم يتم إعداد المصادقة والتفويض بواسطة كود قالب GraphQL الموضح هنا.
            </li>
            <li>
              لا يتم تطبيق التحقق من صحة المدخلات تلقائياً بواسطة معالج GraphQL
              الموضح هنا.
            </li>
            <li>
              يقبل Handler المُنشأ استعلاماً ومتغيرات اختيارية، ولا يعرض دعماً
              للاشتراكات أو لنقل GraphQL عبر WebSocket.
            </li>
          </List>

          <Note title="Schema-first وتنظيم يعتمد على الميزات" type="tip">
            احتفظ بمخطط GraphQL وResolver والخدمة الخاصة بكل ميزة معاً. ودع بيئة
            تشغيل GraphQL المشتركة تكتشف المخططات، وتسترجع تبعيات الميزات، وتنفذ
            العمليات من خلال نقطة اتصال واحدة.
          </Note>
        </>
      </div>
    ),
  },

  routing: {
    title: "التوجيه والمجموعات",
    eyebrow: "المفاهيم الأساسية",
    description:
      "أنشئ واجهات HTTP API منظمة باستخدام المسارات الثابتة والديناميكية، والمطابقة حسب HTTP method، ومجموعات المسارات المتداخلة، والوسائط البرمجية القابلة للتركيب.",
    body: (
      <div dir="rtl">
        <>
          <H>فهم نظام التوجيه في LykosJS</H>
          <P>
            يحدد نظام التوجيه كيفية مطابقة طلبات HTTP الواردة مع المعالجات
            المسؤولة عن تنفيذها. في LykosJS، يطابق موجّه الطلبات الطلبات
            باستخدام HTTP method ومسار URL، ثم يوفّر للمعالج المطابق معاملات
            المسار من خلال سياق الطلب.
          </P>
          <P>
            يدعم LykosJS المسارات الثابتة، والمسارات ذات المعاملات، ومجموعات
            المسارات، والمجموعات المتداخلة. يمكنك أيضاً إرفاق الوسائط البرمجية
            بشكل عام، أو بمجموعة مسارات، أو مباشرةً بمسار فردي.
          </P>
          <P>
            يتم تسجيل المسارات من خلال نسخة التطبيق <code>Lykos</code>. وتوفّر
            مجموعات المسارات طريقة لتنظيم نقاط النهاية المرتبطة ببعضها دون
            الحاجة إلى تكرار بادئات URL والوسائط البرمجية المشتركة بينها.
          </P>

          <H>1. تسجيل أول مسار لك</H>
          <P>
            أبسط طريقة لتسجيل نقطة نهاية هي استدعاء إحدى دوال HTTP method على
            نسخة التطبيق، وتمرير المسار والمعالج المسؤول عن تنفيذه.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`import { Lykos } from 'lykosjs'

const app = new Lykos()

app.GET('/', async (ctx, reply) => {
  return reply.OK({ message: 'Welcome to LykosJS 🐺' })
})

app.listen(4000)`}</Code>
          </div>
          <P>يتكوّن تسجيل كل مسار من ثلاثة أجزاء رئيسية:</P>
          <List>
            <li>
              <code>method</code> — طريقة HTTP المستخدمة لتحديد المسار.
            </li>
            <li>
              <code>path</code> — مسار URL الذي يجب أن يطابقه المسار.
            </li>
            <li>
              <code>handler</code> — الدالة التي يتم تنفيذها عندما يطابق طلب
              وارد هذا المسار.
            </li>
          </List>
          <P>
            تستقبل معالجات المسارات سياق الطلب وكائن <code>reply</code>. ويجب
            على المعالج إرجاع <code>Response</code> لإكمال الطلب.
          </P>

          <H>2. طرق HTTP المدعومة</H>
          <P>
            يوفر LykosJS دوالاً مخصصة لتسجيل طرق HTTP القياسية التي يدعمها موجّه
            الطلبات.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users', listUsers)
app.POST('/users', createUser)
app.PUT('/users/:id', replaceUser)
app.PATCH('/users/:id', updateUser)
app.DELETE('/users/:id', deleteUser)
app.HEAD('/users', checkUsers)
app.OPTIONS('/users', getUserOptions)`}</Code>
          </div>
          <P>الطرق المتاحة هي:</P>
          <List>
            <li>
              <code>GET</code> — تسجيل مسار لاسترجاع الموارد.
            </li>
            <li>
              <code>POST</code> — تسجيل مسار لإرسال البيانات أو إنشاء الموارد.
            </li>
            <li>
              <code>PUT</code> — تسجيل مسار لاستبدال مورد.
            </li>
            <li>
              <code>PATCH</code> — تسجيل مسار لإجراء تحديث جزئي على مورد.
            </li>
            <li>
              <code>DELETE</code> — تسجيل مسار لحذف مورد.
            </li>
            <li>
              <code>HEAD</code> — تسجيل مسار للتعامل مع طلبات HEAD.
            </li>
            <li>
              <code>OPTIONS</code> — تسجيل مسار للتعامل مع طلبات OPTIONS.
            </li>
          </List>
          <P>
            تتوفر هذه الطرق على كل من نسخة التطبيق الرئيسية
            <code> Lykos</code> ونسخ <code>RouteGroup</code>.
          </P>
          <Note title="كل مسار مرتبط بطريقة HTTP محددة" type="info">
            يُعد المسار <code>GET /users</code> والمسار
            <code> POST /users</code> تسجيلين منفصلين. يستخدم موجّه الطلبات كلاً
            من HTTP method والمسار بعد توحيده لتحديد المسار المسجل.
          </Note>

          <H>3. تسجيل المسارات الثابتة</H>
          <P>
            يحتوي المسار الثابت على مسار URL محدد مسبقاً. ويجب أن تتطابق أجزاء
            مساره تماماً مع مسار الطلب الوارد بعد تطبيق عملية توحيد المسارات
            الثابتة التي ينفذها موجّه الطلبات.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users', async (_ctx, reply) => {
  return reply.OK([
    { id: 'user-1', name: 'Zen' },
    { id: 'user-2', name: 'Alex' },
  ])
})

app.GET('/health', async (_ctx, reply) => {
  return reply.OK({ status: 'healthy' })
})`}</Code>
          </div>
          <P>
            يتم تخزين المسارات الثابتة بشكل منفصل عن المسارات الديناميكية. وعند
            مطابقة طلب، يفحص موجّه الطلبات مجموعة المسارات الثابتة أولاً.
          </P>
          <P>
            هذا يعني أن المسار الثابت المطابق يتم اختياره قبل أن يحاول موجّه
            الطلبات مطابقة المسارات ذات المعاملات المسجلة لطريقة HTTP نفسها.
          </P>

          <H>4. تسجيل المسارات الديناميكية</H>
          <P>
            تسمح المسارات الديناميكية لجزء من URL بتمثيل قيمة متغيرة. عرّف
            المعامل بوضع نقطتين رأسيتين قبل اسمه داخل مسار المسار.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users/:id', async (ctx, reply) => {
  const id = ctx.params.id

  return reply.OK({ id })
})`}</Code>
          </div>
          <P>
            في هذا المثال، يُعد <code>:id</code> جزءاً ديناميكياً. الطلبات
            التالية، على سبيل المثال، تطابق المسار نفسه:
          </P>
          <div dir="ltr">
            <Code lang="text">{`GET /users/123
GET /users/user-1
GET /users/abc`}</Code>
          </div>
          <P>
            يتم إسناد الجزء المطابق إلى <code>ctx.params.id</code>. ويأتي اسم
            المعامل من الاسم المحدد في مسار المسار.
          </P>
          <P>يمكنك تعريف عدة معاملات ضمن المسار الواحد:</P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users/:userId/posts/:postId', async (ctx, reply) => {
    const { userId, postId } = ctx.params

    return reply.OK({ userId, postId })
  },
)`}</Code>
          </div>
          <P>
            عند إرسال طلب إلى
            <code> /users/user-1/posts/post-5</code>، ستكون المعاملات الناتجة:
          </P>
          <div dir="ltr">
            <Code lang="json">{`{
  "userId": "user-1",
  "postId": "post-5"
}`}</Code>
          </div>
          <Note
            title="المعاملات الديناميكية تشغل أجزاء كاملة من المسار"
            type="info"
          >
            يتم التعرف على المعامل عندما يبدأ الجزء الخاص به بالرمز
            <code> :</code>. لا يطبّق موجّه الطلبات صيغة المسارات الشاملة
            (Wildcard) أو صيغة المعاملات الاختيارية في التنفيذ الموضح هنا.
          </Note>

          <H>5. قراءة معاملات المسار</H>
          <P>
            يستخرج موجّه الطلبات قيم المعاملات من URL الوارد ويتيح الوصول إليها
            من خلال <code>ctx.params</code>.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/products/:productId', async (ctx, reply) => {
  const productId = ctx.params.productId

  return reply.OK({ productId })
})`}</Code>
          </div>
          <P>
            داخلياً، يقارن موجّه الطلبات أجزاء المسار مع أجزاء الطلب الوارد.
            وعندما يجد جزءاً يبدأ بالرمز <code>:</code>، يستخرج جزء الطلب
            المقابل ويسنده إلى اسم المعامل.
          </P>
          <P>
            يتم فك ترميز قيم المعاملات باستخدام
            <code> decodeURIComponent()</code>. وهذا يسمح بإظهار أجزاء URL
            المشفرة على شكل قيم معاملات مفكوكة الترميز.
          </P>
          <div dir="ltr">
            <Code lang="text">{`Route:
/users/:name

Request:
/users/Zen%20Allaham

Parameter:
ctx.params.name === 'Zen Allaham'`}</Code>
          </div>
          <P>
            إذا احتوت قيمة أحد المعاملات على ترميز مئوي غير صالح، يتعامل موجّه
            الطلبات مع ذلك المسار على أنه غير مطابق، ثم يواصل البحث عن مسار
            ديناميكي آخر مطابق.
          </P>

          <H>6. قراءة معاملات Query String</H>
          <P>
            تختلف معاملات Query String عن معاملات المسار. ويمكن الوصول إليها من
            خلال <code>ctx.query</code>، وهو كائن من نوع
            <code> URLSearchParams</code>.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users', async (ctx, reply) => {
  const page = Number(ctx.query.get('page') ?? 1)
  const limit = Number(ctx.query.get('limit') ?? 10)

  return reply.OK({ page, limit })
})`}</Code>
          </div>
          <P>لطلب مثل الطلب التالي:</P>
          <div dir="ltr">
            <Code lang="text">{`GET /users?page=2&limit=20`}</Code>
          </div>
          <P>
            يمكنك استرجاع كل معامل من معاملات Query باستخدام
            <code> ctx.query.get()</code>.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`const page = ctx.query.get('page')
const limit = ctx.query.get('limit')
const search = ctx.query.get('search')`}</Code>
          </div>
          <P>
            توفر واجهة <code>URLSearchParams</code> أيضاً دوالاً مثل
            <code> has()</code> و<code> getAll()</code> و<code>entries()</code>.
          </P>
          <Note title="معاملات المسار ومعاملات Query نوعان مختلفان" type="info">
            يتم استخراج معاملات المسار من URL path، مثل
            <code> /users/:id</code>. أما معاملات Query فتُقرأ من Query String،
            مثل <code>?page=2</code>. يتيح LykosJS الوصول إليهما من خلال{" "}
            <code>ctx.params</code> و<code>ctx.query</code> على التوالي.
          </Note>

          <H>7. توحيد مسارات URL</H>
          <P>
            يوحّد موجّه الطلبات المسارات قبل تخزين تسجيلات المسارات ومطابقة
            المسارات الثابتة. تقسم عملية التوحيد المسار باستخدام <code>/</code>،
            وتزيل الأجزاء الفارغة، ثم تعيد وصل الأجزاء المتبقية باستخدام شرطة
            مائلة واحدة.
          </P>
          <div dir="ltr">
            <Code lang="text">{`Input path       Normalized path

/users           /users
//users          /users
/users/          /users
/users//active   /users/active
/                /`}</Code>
          </div>
          <P>
            يتم تنفيذ هذا السلوك من خلال الدالة
            <code> normalizePath()</code> داخل موجّه الطلبات:
          </P>
          <div dir="ltr">
            <Code lang="ts">{`private normalizePath(path: string): string {
  const parts = path.split('/').filter(Boolean)

  return '/' + parts.join('/')
}`}</Code>
          </div>
          <P>
            تُستخدم عملية التوحيد عند تسجيل المسارات وعند التحقق من تطابق
            المسارات الثابتة. كما تقسم مطابقة المسارات الديناميكية المسارات إلى
            أجزاء وتزيل الأجزاء الفارغة قبل المقارنة بينها.
          </P>
          <Note title="توحيد المسار لا يغيّر قيم المعاملات" type="info">
            تزيل عملية توحيد المسار الأجزاء الفارغة منه. أما قيم المعاملات
            الديناميكية فيتم فك ترميزها بشكل منفصل أثناء مطابقة المسارات.
          </Note>

          <H>8. متطلبات مسارات URL</H>
          <P>
            يجب أن تبدأ مسارات المسارات المسجلة من خلال تطبيق
            <code> Lykos</code> ومجموعات المسارات بالرمز
            <code> /</code>.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`// Valid
app.GET('/users', listUsers)
app.GET('/users/:id', getUser)

// Invalid
app.GET('users', listUsers)
app.GET('users/:id', getUser)`}</Code>
          </div>
          <P>
            تطبّق مجموعات المسارات المتطلب نفسه على البادئات ومسارات المسارات
            الفرعية. عند دمج بادئة المجموعة مع مسار فرعي، يجب أن تبدأ كلتا
            القيمتين بشرطة مائلة.
          </P>
          <P>
            يزيل منطق دمج مسارات المجموعات الشرطات المائلة الموجودة في نهاية
            البادئة، والشرطات المائلة الموجودة في بداية المسار الفرعي، قبل
            دمجهما.
          </P>
          <div dir="ltr">
            <Code lang="text">{`Prefix:      /api/users/
Child path:  /:id

Combined:    /api/users/:id`}</Code>
          </div>

          <H>9. منع تسجيل المسار نفسه أكثر من مرة</H>
          <P>
            يحتفظ موجّه الطلبات بخريطة للمسارات المسجلة. ويتم تحديد كل تسجيل
            باستخدام مفتاح مكوّن من HTTP method والمسار بعد توحيده.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`const key = \`\${method} \${normalizedPath}\`

if (this.routes.has(key)) {
  throw new Error(
    \`Route "\${key}" is already registered.\`,
  )
}

this.routes.set(key, handler)`}</Code>
          </div>
          <P>
            إذا تم تسجيل HTTP method والمسار الموحّد نفسيهما أكثر من مرة، يرمي
            موجّه الطلبات خطأً بدلاً من استبدال المعالج السابق بصمت.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users', listUsers)

// Throws a duplicate registration error:
app.GET('/users/', anotherListUsers)`}</Code>
          </div>
          <P>ومع ذلك، يُسمح بتسجيل المسار نفسه باستخدام HTTP method مختلف:</P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users', listUsers)
app.POST('/users', createUser)
app.DELETE('/users', deleteUsers)`}</Code>
          </div>
          <Note title="اكتشاف التكرار يعتمد على المسارات الموحّدة" type="info">
            المسارات مثل <code>/users</code> و<code> /users/</code> تصبح لها
            قيمة مفتاح التسجيل نفسها بعد التوحيد، عند استخدامها مع HTTP method
            نفسها.
          </Note>

          <H>10. فهم مطابقة المسارات الثابتة والديناميكية</H>
          <P>
            يستخدم موجّه الطلبات مجموعات منفصلة للمسارات الثابتة والديناميكية:
          </P>
          <List>
            <li>
              تخزّن <code>routes</code> جميع معالجات المسارات المسجلة، وتُستخدم
              لاكتشاف التسجيلات المكررة وعرض قائمة المسارات.
            </li>
            <li>
              تخزّن <code>staticRoutes</code> المسارات التي لا تحتوي على أجزاء
              معاملات ديناميكية.
            </li>
            <li>
              تخزّن <code>dynamicRoutes</code> المسارات ذات المعاملات، مع
              تجميعها حسب HTTP method.
            </li>
          </List>
          <P>عند وصول طلب، تتم المطابقة وفق التسلسل التالي:</P>
          <List>
            <li>
              فحص مجموعة المسارات الثابتة بحثاً عن المسار والطريقة المطلوبين.
            </li>
            <li>
              إذا لم تتم مطابقة أي مسار ثابت، يتم جلب المسارات الديناميكية
              المسجلة لطريقة HTTP نفسها.
            </li>
            <li>تقسيم مسار الطلب إلى أجزاء.</li>
            <li>مقارنة أجزاء كل مسار ديناميكي بأجزاء الطلب.</li>
            <li>إرجاع أول معالج مطابق مع المعاملات التي تم استخراجها.</li>
            <li>
              إذا لم تتم مطابقة أي مسار، تعيد عملية المطابقة في موجّه الطلبات
              القيمة <code>undefined</code>.
            </li>
          </List>
          <P>
            يعتمد منطق المطابقة على HTTP method والمسار. ولا تتم مطابقة المسار
            المسجل لطريقة معينة تلقائياً مع الطلبات التي تستخدم طريقة HTTP أخرى.
          </P>

          <H>11. أولوية مطابقة المسارات</H>
          <P>
            يتم فحص المسارات الثابتة قبل المسارات الديناميكية. وهذا يسمح لنقطة
            نهاية محددة بالحصول على الأولوية على مسار يحتوي على معامل ديناميكي.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.GET('/users/me', getCurrentUser)

app.GET('/users/:id', getUserById)`}</Code>
          </div>
          <P>
            الطلب الموجّه إلى <code>/users/me</code> يطابق المسار الثابت بدلاً
            من التعامل مع <code>me</code> على أنه قيمة المعامل <code>id</code>.
          </P>
          <P>
            يتم أيضاً ترتيب المسارات الديناميكية أثناء تسجيلها. يفحص المقارن
            الأجزاء المتناظرة، ويضع الجزء الثابت قبل الجزء الديناميكي عندما
            يختلف موضعهما. وإذا كانت الأجزاء التي تمت مقارنتها متساوية في كونها
            ثابتة أو ديناميكية على امتداد الطول المشترك، يتم وضع المسار الأطول
            أولاً.
          </P>
          <div dir="ltr">
            <Code lang="text">{`Example dynamic route patterns:

/users/:id/posts
/users/:id
/:category/:id

Static routes are checked separately before
the dynamic route collection.`}</Code>
          </div>
          <Note title="للمسارات الثابتة أولوية مستقلة" type="info">
            لا ينفذ موجّه الطلبات المسارات ببساطة وفق ترتيب تسجيلها. يتم فحص
            المسارات الثابتة أولاً، ثم تُرتّب المسارات الديناميكية باستخدام
            أنماط أجزائها قبل المطابقة.
          </Note>

          <H>12. إنشاء مجموعة مسارات</H>
          <P>
            تتيح لك مجموعات المسارات تنظيم نقاط النهاية المرتبطة ببعضها تحت
            بادئة URL مشتركة. وبدلاً من تكرار البادئة نفسها في كل مسار، يمكنك
            تعريفها مرة واحدة عند إنشاء المجموعة.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.group('/api/users', (users) => {
  users.GET('/', listUsers)
  users.GET('/:id', getUser)
  users.POST('/', createUser)
  users.PUT('/:id', updateUser)
  users.DELETE('/:id', deleteUser)
})`}</Code>
          </div>
          <P>ستكون مسارات المسارات الناتجة كما يلي:</P>
          <div dir="ltr">
            <Code lang="text">{`GET     /api/users
GET     /api/users/:id
POST    /api/users
PUT     /api/users/:id
DELETE  /api/users/:id`}</Code>
          </div>
          <P>
            يستقبل Callback المجموعة نسخة من
            <code> RouteGroup</code>. ويمكنك استخدام دوال HTTP method المتوفرة
            عليها تماماً كما تفعل مع نسخة التطبيق الرئيسية.
          </P>
          <P>
            تقوم استدعاءات دوال المجموعة بدمج بادئة المجموعة مع المسار الفرعي
            قبل تمرير التسجيل إلى مسجّل المسارات الخاص بالتطبيق.
          </P>

          <H>13. فهم كيفية دمج مسارات المجموعات</H>
          <P>
            تستخدم مجموعات المسارات دالة لدمج بادئة المجموعة مع مسار كل مسار
            فرعي.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تتعامل هذه الدالة مع الحدود الفاصلة بين بادئات المجموعات والمسارات
            الفرعية:
          </P>
          <div dir="ltr">
            <Code lang="text">{`Group prefix       Child path       Combined path

/api              /users           /api/users
/api/users        /:id             /api/users/:id
/api/users        /                /api/users
/                 /users           /users
/                 /                /`}</Code>
          </div>
          <P>
            تزيل الدالة الشرطات المائلة من نهاية البادئة ومن بداية المسار الفرعي
            قبل دمجهما. كما تتحقق من أن كلا المسارين يبدأ بشرطة مائلة.
          </P>

          <H>14. تطبيق الوسائط البرمجية على مجموعة مسارات</H>
          <P>
            يمكن أن تستقبل مجموعة المسارات وسائط برمجية كوسائط إضافية بعد
            Callback الخاص بها. ويُطبّق كل وسيط برمجي تابع للمجموعة على جميع
            المسارات التي يتم تسجيلها داخلها.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`app.group(
  '/api/admin',
  (admin) => {
    admin.GET('/reports', getReports)
    admin.GET('/users', getAdminUsers)
    admin.DELETE('/users/:id', deleteAdminUser)
  },
  adminAuth.middleware,
)`}</Code>
          </div>
          <P>
            في هذا المثال، يتم تطبيق الوسيط البرمجي
            <code> adminAuth.middleware</code> على المسارات الثلاثة المسجلة داخل
            المجموعة.
          </P>
          <P>
            تحتفظ المجموعة بالوسائط البرمجية الخاصة بها وتمررها إلى مسجّل
            المسارات كلما تم تسجيل مسار جديد.
          </P>
          <P>
            يتيح لك ذلك تعريف سلوك مشترك لمعالجة الطلبات، مثل المصادقة أو
            التفويض، مرة واحدة بدلاً من تكرار الوسيط البرمجي نفسه على كل مسار.
          </P>

          <H>15. تطبيق الوسائط البرمجية على مسار فردي</H>
          <P>
            يمكنك أيضاً إرفاق الوسائط البرمجية مباشرةً بمسار فردي. ويتم تمرير
            الوسائط البرمجية بعد معالج المسار.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يكون هذا مفيداً عندما يحتاج عدد محدود فقط من نقاط النهاية إلى وسيط
            برمجي معين.
          </P>
          <P>
            تدعم مجموعات المسارات أيضاً الوسائط البرمجية الخاصة بالمسارات
            الفردية. وعند تسجيل مسار داخل مجموعة، يتم تمرير وسائط المجموعة
            البرمجية قبل الوسائط البرمجية المحددة مباشرةً لذلك المسار.
          </P>
          <div dir="ltr">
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
          </div>
          <P>يكون ترتيب تسجيل الوسائط البرمجية لهذا المسار كما يلي:</P>
          <div dir="ltr">
            <Code lang="text">{`1. authMiddleware
2. permissionMiddleware`}</Code>
          </div>

          <H>16. استخدام RouteGroup.use()</H>
          <P>
            توفّر الفئة <code>RouteGroup</code> دالة
            <code> use()</code> لإضافة وسائط برمجية إلى المجموعة.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`const users = new RouteGroup(
  registerRoute,
  '/api/users',
)

users.use(authMiddleware)

users.GET('/', listUsers)
users.GET('/:id', getUser)`}</Code>
          </div>
          <P>
            تضيف الدالة <code>use()</code> الوسيط البرمجي إلى مجموعة الوسائط
            البرمجية الداخلية للمجموعة، ثم تعيد نسخة المجموعة نفسها. وهذا يتيح
            ربط الاستدعاءات بشكل متسلسل.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`users
  .use(authMiddleware)
  .GET('/', listUsers)`}</Code>
          </div>
          <Note
            title="أضف الوسائط البرمجية للمجموعة قبل تسجيل المسارات"
            type="info"
          >
            يتم نسخ الوسائط البرمجية إلى تسجيل المسار عند تسجيله. إن استدعاء
            <code> use()</code> بعد تسجيل المسار لا يؤدي إلى تعديل الوسائط
            البرمجية الخاصة بذلك المسار بأثر رجعي.
          </Note>

          <H>17. إنشاء مجموعات مسارات متداخلة</H>
          <P>
            يمكن أن تحتوي مجموعات المسارات على مجموعات مسارات أخرى. ويتيح لك ذلك
            تنظيم واجهات API ضمن مستويات متعددة مع إعادة استخدام بادئات
            المجموعات والوسائط البرمجية التابعة للمجموعات الأصلية.
          </P>
          <div dir="ltr">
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
          </div>
          <P>تنشئ المجموعات المتداخلة المسارات التالية:</P>
          <div dir="ltr">
            <Code lang="text">{`GET /api/users
GET /api/users/:id

GET /api/posts
GET /api/posts/:id`}</Code>
          </div>
          <P>
            تدمج كل مجموعة متداخلة بادئتها مع بادئة المجموعة الأصلية. وبعد ذلك،
            تدمج مساراتها هذه البادئة الكاملة مع المسارات الخاصة بكل مسار.
          </P>

          <H>18. توريث الوسائط البرمجية عبر المجموعات المتداخلة</H>
          <P>
            ترث المجموعات المتداخلة الوسائط البرمجية المضافة مسبقاً إلى المجموعة
            الأصلية. وتتم إضافة أي وسائط برمجية إضافية يتم تمريرها إلى المجموعة
            المتداخلة بعد الوسائط البرمجية الموروثة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تستقبل مسارات مجموعة الإدارة المتداخلة الوسائط البرمجية بالترتيب
            التالي:
          </P>
          <div dir="ltr">
            <Code lang="text">{`1. authMiddleware
2. adminAuthMiddleware`}</Code>
          </div>
          <P>
            ينشئ التنفيذ مجموعة متداخلة بمصفوفة وسائط برمجية جديدة تحتوي على
            وسائط المجموعة الأصلية، تليها الوسائط البرمجية التي تم تمريرها إلى
            المجموعة المتداخلة.
          </P>
          <P>
            يتيح ذلك إنشاء سياسات متعددة المستويات للوسائط البرمجية ضمن أقسام
            واجهة API العامة، والمصادَق عليها، والإدارية.
          </P>

          <H>19. الجمع بين المجموعات والوسائط البرمجية على مستوى المسار</H>
          <P>
            يمكنك الجمع بين الوسائط البرمجية الموروثة من المجموعة، والوسائط
            البرمجية للمجموعة المتداخلة، والوسائط البرمجية الخاصة بالمسار لإنشاء
            مسارات أكثر تفصيلاً لمعالجة الطلبات.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            بالنسبة إلى مسار DELETE، يتم تمرير الوسائط البرمجية بالترتيب التالي:
          </P>
          <div dir="ltr">
            <Code lang="text">{`1. authMiddleware
2. adminAuthMiddleware
3. permissionMiddleware`}</Code>
          </div>
          <P>
            يحافظ تنفيذ مجموعة المسارات على هذا الترتيب من خلال دمج الوسائط
            البرمجية الموروثة، والوسائط البرمجية المقدمة إلى المجموعة الحالية،
            والوسائط البرمجية المقدمة إلى المسار الفردي.
          </P>

          <H>20. فهم واجهة RouteGroup API</H>
          <P>
            تعرض الفئة <code>RouteGroup</code> طرق تسجيل HTTP نفسها المتوفرة في
            التطبيق الرئيسي، بالإضافة إلى طرق إدارة المجموعات المتداخلة والوسائط
            البرمجية الخاصة بالمجموعة.
          </P>
          <List>
            <li>
              <code>GET(path, handler, ...middlewares)</code>
              يسجل مسار GET داخل المجموعة.
            </li>
            <li>
              <code>POST(path, handler, ...middlewares)</code>
              يسجل مسار POST داخل المجموعة.
            </li>
            <li>
              <code>PUT(path, handler, ...middlewares)</code>
              يسجل مسار PUT داخل المجموعة.
            </li>
            <li>
              <code>PATCH(path, handler, ...middlewares)</code>
              يسجل مسار PATCH داخل المجموعة.
            </li>
            <li>
              <code>DELETE(path, handler, ...middlewares)</code>
              يسجل مسار DELETE داخل المجموعة.
            </li>
            <li>
              <code>HEAD(path, handler, ...middlewares)</code>
              يسجل مسار HEAD داخل المجموعة.
            </li>
            <li>
              <code>OPTIONS(path, handler, ...middlewares)</code>
              يسجل مسار OPTIONS داخل المجموعة.
            </li>
            <li>
              <code>use(middleware)</code>
              يضيف وسيطاً برمجياً إلى المجموعة.
            </li>
            <li>
              <code>group(prefix, callback, ...middlewares)</code>
              ينشئ مجموعة مسارات متداخلة.
            </li>
          </List>
          <P>
            تعيد طرق تسجيل HTTP نسخة المجموعة الحالية، مما يتيح تسجيل المسارات
            بشكل متسلسل. كما تعيد الدالة <code>group()</code> نسخة المجموعة
            الأصلية بعد تنفيذ Callback الخاص بالمجموعة المتداخلة.
          </P>

          <H>21. استعراض المسارات المسجلة</H>
          <P>
            يوفر LykosJS الدالة <code>readRoutes()</code> على نسخة التطبيق
            لاستعراض البيانات الوصفية للمسارات المسجلة.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`const routes = app.readRoutes()

console.log(routes)`}</Code>
          </div>
          <P>
            تنشئ الدالة الأساسية <code>list()</code> في موجّه الطلبات قائمة
            للقراءة فقط، تحتوي على طريقة HTTP والمسار الموحّد لكل مسار مسجل.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يتم تجميد المصفوفة المعادة وكائنات المسارات الموجودة بداخلها
            باستخدام <code>Object.freeze()</code>. وهذا يمنع المستدعين من تعديل
            البيانات الوصفية للمسارات المعادة.
          </P>
          <Note title="البيانات الوصفية للمسار ليست معالج المسار" type="info">
            تعرض قائمة المسارات طريقة HTTP والمسار المسجلين لكل مسار. لكنها لا
            تعرض دالة المعالجة الداخلية أو سلسلة الوسائط البرمجية.
          </Note>

          <H>22. فهم allowedMethods()</H>
          <P>
            يوفر موجّه الطلبات أيضاً الدالة
            <code> allowedMethods(path)</code> للتحقق من طرق HTTP المسجلة لمسار
            معين.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`const methods = router.allowedMethods('/users')

console.log(methods)`}</Code>
          </div>
          <P>
            توحّد هذه الدالة المسار المُمرر إليها، ثم تتحقق من خريطة المسارات
            المسجلة مقابل طرق HTTP المدعومة.
          </P>
          <P>قائمة الطرق المدعومة هي:</P>
          <div dir="ltr">
            <Code lang="text">{`GET
HEAD
POST
PUT
PATCH
DELETE
OPTIONS`}</Code>
          </div>
          <P>
            لا تتضمن النتيجة إلا الطرق المسجلة للمسار الموحّد الذي تم تمريره.
          </P>
          <Note title="هذه دالة مساعدة للبحث عن المسارات" type="info">
            تعرض <code>allowedMethods()</code> الطرق المسجلة لمسار معين. لكنها
            لا تنفذ طلباً بنفسها ولا تسجل معالج OPTIONS.
          </Note>

          <H>23. فهم مطابقة المسارات الديناميكية داخلياً</H>
          <P>
            يتم تخزين المسارات الديناميكية مع المسار الموحّد والمعالج وأجزاء
            المسار الفردية. كما يتم تجميعها حسب طريقة HTTP.
          </P>
          <div dir="ltr">
            <Code lang="ts">{`interface DynamicRoute {
  path: string
  handler: ContextHandler
  parts: string[]
}`}</Code>
          </div>
          <P>
            عند مطابقة مسار ديناميكي، يتحقق موجّه الطلبات أولاً من أن عدد أجزاء
            المسار يساوي عدد أجزاء الطلب الوارد.
          </P>
          <P>بعد ذلك، يقارن كل جزء على حدة:</P>
          <List>
            <li>
              إذا بدأ جزء المسار بالرمز <code>:</code>، يتم استخراج جزء الطلب
              المقابل باعتباره قيمة معامل.
            </li>
            <li>إذا كان جزء المسار ثابتاً، فيجب أن يساوي جزء الطلب المقابل.</li>
            <li>إذا كان أحد الجزأين مفقوداً، تفشل المطابقة.</li>
            <li>إذا اختلف عدد الأجزاء، تفشل المطابقة فوراً.</li>
          </List>
          <div dir="ltr">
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
          </div>
          <P>
            إذا تطابقت جميع الأجزاء، يعيد موجّه الطلبات المعالج مع المعاملات
            التي تم استخراجها.
          </P>

          <H>24. إنشاء واجهة API كاملة قائمة على الموارد</H>
          <P>
            يجمع المثال التالي بين المسارات الثابتة والديناميكية، وسلاسل Query،
            ومجموعات المسارات لإنشاء واجهة API صغيرة للمستخدمين.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يوضح هذا المثال كيف تحافظ مجموعة المسارات على نقاط النهاية المرتبطة
            ضمن بادئة واحدة، بينما يصل كل معالج إلى بيانات الطلب التي يحتاج
            إليها.
          </P>

          <H>25. سلوك التوجيه وحدود التنفيذ</H>
          <P>
            يوفر تنفيذ موجّه الطلبات الحالي في LykosJS إمكانات التوجيه التالية:
          </P>
          <List>
            <li>تسجيل المسارات الثابتة ومطابقتها.</li>
            <li>
              معاملات المسار الديناميكية باستخدام أجزاء تبدأ بنقطتين رأسيتين.
            </li>
            <li>استخدام عدة معاملات ضمن المسار نفسه.</li>
            <li>فك ترميز قيم المعاملات الديناميكية.</li>
            <li>توحيد المسارات واكتشاف تسجيل المسارات المكررة.</li>
            <li>مطابقة المسارات الثابتة قبل المسارات الديناميكية.</li>
            <li>ترتيب المسارات الديناميكية بناءً على أنماط أجزائها.</li>
            <li>مجموعات المسارات ذات بادئات URL المشتركة.</li>
            <li>المجموعات المتداخلة مع توريث الوسائط البرمجية.</li>
            <li>تمرير الوسائط البرمجية إلى المسارات الفردية.</li>
            <li>أدوات مساعدة لاستعراض المسارات والبحث عن الطرق المسموح بها.</li>
          </List>
          <P>
            لا يوفر التنفيذ الموضح هنا مسارات Wildcard أو معاملات مسار اختيارية
            أو قيوداً على المسارات باستخدام التعبيرات النمطية. لذلك، لا ينبغي
            افتراض أن واجهة التوجيه تدعم هذه الميزات.
          </P>
          <Note title="حافظ على تنظيم المسارات وسهولة التنبؤ بها" type="tip">
            استخدم المسارات الثابتة لنقاط النهاية المحددة، والمعاملات
            الديناميكية لمعرّفات الموارد، ومجموعات المسارات لنقاط النهاية
            المرتبطة. طبّق الوسائط البرمجية المشتركة على مستوى المجموعة،
            والوسائط الخاصة بالمسارات فقط عند الحاجة إليها.
          </Note>
        </>
      </div>
    ),
  },

  "context-replies": {
    title: "سياق الطلب والردود",
    eyebrow: "المفاهيم الأساسية",
    description:
      "افهم سياق الطلب الكامل، واقرأ بيانات الطلب المُنمَّطة، وابنِ استجابات HTTP صريحة باستخدام دوال الرد في LykosJS.",
    body: (
      <>
        <H>فهم دورة حياة الطلب</H>
        <P>
          يتم تمرير كل طلب HTTP مطابق إلى معالج المسار (route handler) مع
          وسيطين: <code>ctx</code> و <code>reply</code>. يحتوي السياق على
          معلومات عن الطلب الوارد، بينما يوفّر كائن الرد دوالّ لإنشاء استجابة
          HTTP الصادرة.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx, reply) => {
  const id = ctx.params.id

  return reply.OK({ id })
})`}</Code>
        <P>
          الوسيط الأول هو كائن <code>Context</code>. أما الوسيط الثاني فيطبّق
          واجهة <code>Reply</code>. ويتم إنشاء كلاهما لكل طلب على حدة.
        </P>

        <H>1. خصائص سياق الطلب</H>
        <P>
          تصف واجهة <code>Context</code> البيانات المتاحة داخل معالج المسار والـ
          middleware.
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

        <H>request — الطلب الوارد</H>
        <P>
          <code>request</code> هو كائن <code>Request</code> الأصلي من Fetch API
          الذي استقبله Bun. ويتيح الوصول إلى طلب HTTP الوارد بالكامل.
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
          نوعه هو <code>Request</code>، وليس كائن طلب مخصصاً من LykosJS. ويمكنك
          استخدام خصائص ودوال Fetch API القياسية.
        </P>
        <ul className="docs-list">
          <li>
            <code>request.method</code> — طريقة HTTP.
          </li>
          <li>
            <code>request.url</code> — عنوان URL الكامل للطلب كنص.
          </li>
          <li>
            <code>request.headers</code> — ترويسات الطلب الوارد.
          </li>
          <li>
            <code>request.body</code> — تدفق (stream) جسم الطلب.
          </li>
          <li>
            <code>request.signal</code> — إشارة إلغاء الطلب.
          </li>
          <li>
            <code>request.bodyUsed</code> — هل تمت قراءة جسم الطلب بالفعل.
          </li>
          <li>
            <code>request.json()</code>، <code>request.text()</code> ودوال الجسم
            الأصلية الأخرى هي جزء من واجهة Request القياسية.
          </li>
        </ul>

        <Note title="فضّل قارئات الجسم في السياق" type="info">
          يوفّر LykosJS الدوال <code>ctx.json()</code> و <code>ctx.text()</code>
          و <code>ctx.formData()</code> لقراءة أجسام الطلبات عبر آلية معالجة جسم
          الطلب الخاصة به. فضّل استخدام هذه الدوال عند العمل داخل معالجات
          المسارات.
        </Note>

        <H>method — طريقة HTTP</H>
        <P>
          تحتوي الخاصية <code>method</code> على طريقة HTTP المستخدمة في الطلب
          الوارد. نوعها في TypeScript هو <code>string</code>.
        </P>
        <Code>{`app.GET('/request-method', async (ctx, reply) => {
  return reply.OK({ method: ctx.method })
})`}</Code>
        <P>
          تشمل القيم الشائعة <code>GET</code> و <code>POST</code> و
          <code>PUT</code> و <code>PATCH</code> و <code>DELETE</code> و
          <code>HEAD</code> و <code>OPTIONS</code>.
        </P>

        <H>url — عنوان URL بعد التحليل</H>
        <P>
          <code>url</code> هو كائن <code>URL</code> القياسي في JavaScript.
          ويمثّل عنوان URL الكامل للطلب الوارد.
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
          يمكنك استخدام خصائص URL القياسية مثل <code>hostname</code> و
          <code> pathname</code> و <code>search</code> و <code>origin</code>و{" "}
          <code>href</code>.
        </P>

        <H>path — مسار الطلب</H>
        <P>
          تحتوي <code>path</code> على مسار (pathname) مستخرج من عنوان URL للطلب.
          نوعها <code>string</code>. ولا تتضمن سلسلة الاستعلام.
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

        <H>params — معاملات المسار</H>
        <P>
          <code>params</code> هو <code>Record&lt;string, string&gt;</code>
          يحتوي على المعاملات الديناميكية المستخرجة من المسار المطابق. يتم فك
          ترميز قيم المعاملات باستخدام <code>decodeURIComponent()</code>.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx, reply) => {
  const id = ctx.params.id

  return reply.OK({ id })
})

// Request: GET /users/123
// Result: { id: "123" }`}</Code>
        <P>
          تدعم المسارات عدة أجزاء ديناميكية. ويمكن الوصول إلى كل معامل عبر اسمه.
        </P>
        <Code>{`app.GET('/users/:userId/posts/:postId', async (ctx, reply) => {
  const { userId, postId } = ctx.params

  return reply.OK({
    userId,
    postId,
  })
})`}</Code>
        <P>
          بما أن النوع هو <code>Record&lt;string, string&gt;</code>، فإن
          TypeScript يتعامل مع قيم المعاملات كنصوص. حوّلها عندما يتطلب تطبيقك
          أرقاماً أو نوعاً آخر.
        </P>
        <Code>{`app.GET('/users/:id', async (ctx, reply) => {
  const id = Number(ctx.params.id)

  if (!Number.isInteger(id)) {
    return reply.BadRequest({ error: 'Invalid user ID' })
  }

  return reply.OK({ id })
})`}</Code>

        <Note title="المعاملات نصوص" type="warning">
          معامل المسار مثل <code>:id</code> لا يتم تحويله تلقائياً إلى رقم.
          استخدم <code>Number()</code> أو
          <code> parseInt()</code> أو طريقة التحليل المفضلة لديك، وتحقق من
          النتيجة قبل استخدامها.
        </Note>

        <H>query — معاملات سلسلة الاستعلام</H>
        <P>
          <code>query</code> هو نسخة من <code>URLSearchParams</code> القياسي.
          ويوفّر دوالّ لقراءة قيم سلسلة الاستعلام.
        </P>
        <Code>{`// Request: GET /users?page=2&limit=10

app.GET('/users', async (ctx, reply) => {
  const page = ctx.query.get('page')
  const limit = ctx.query.get('limit')

  return reply.OK({ page, limit })
})`}</Code>
        <P>
          أهم دوال <code>URLSearchParams</code>:
        </P>
        <ul className="docs-list">
          <li>
            <code>get(name): string | null</code> — تُرجع أول قيمة مطابقة، أو
            null.
          </li>
          <li>
            <code>getAll(name): string[]</code> — تُرجع كل القيم المرتبطة
            بمفتاح.
          </li>
          <li>
            <code>has(name): boolean</code> — تتحقق من وجود مفتاح.
          </li>
          <li>
            <code>set(name, value): void</code> — تعيّن قيمة.
          </li>
          <li>
            <code>append(name, value): void</code> — تضيف قيمة أخرى.
          </li>
          <li>
            <code>delete(name): void</code> — تحذف معاملاً.
          </li>
          <li>
            <code>toString(): string</code> — تحوّل معاملات الاستعلام إلى نص.
          </li>
        </ul>
        <P>
          قيمة الإرجاع لـ <code>get()</code> هي
          <code> string | null</code>. احسب دائماً احتمال عدم وجود المعامل
          المطلوب.
        </P>
        <Code>{`app.GET('/products', async (ctx, reply) => {
  const page = Number(ctx.query.get('page') ?? 1)
  const limit = Number(ctx.query.get('limit') ?? 20)

  return reply.OK({ page, limit })
})`}</Code>
        <P>يمكنك أيضاً جلب معاملات الاستعلام المتكررة:</P>
        <Code>{`// Request: GET /products?tag=node&tag=bun

app.GET('/products', async (ctx, reply) => {
  const tags = ctx.query.getAll('tag')

  return reply.OK({ tags })
})

// Result: { tags: ["node", "bun"] }`}</Code>

        <H>headers — ترويسات HTTP الواردة</H>
        <P>
          <code>headers</code> هو نسخة من <code>Headers</code> القياسي في Fetch
          API ويحتوي على الترويسات التي أرسلها العميل.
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
        <P>تشمل الدوال الشائعة:</P>
        <ul className="docs-list">
          <li>
            <code>get(name): string | null</code> — تقرأ ترويسة.
          </li>
          <li>
            <code>has(name): boolean</code> — تتحقق من وجود ترويسة.
          </li>
          <li>
            <code>entries()</code> — تمرّ على مدخلات الترويسات.
          </li>
          <li>
            <code>keys()</code> — تمرّ على أسماء الترويسات.
          </li>
          <li>
            <code>values()</code> — تمرّ على قيم الترويسات.
          </li>
          <li>
            <code>forEach(callback)</code> — تنفّذ دالة رد نداء لكل ترويسة.
          </li>
        </ul>
        <P>
          أسماء الترويسات غير حساسة لحالة الأحرف. والدالة <code>get()</code>
          تُرجع <code>string | null</code>، وليس نصاً دائماً.
        </P>

        <H>user — المستخدم المصادَق عليه</H>
        <P>
          <code>user</code> خاصية اختيارية مخصصة لحمل المستخدم المصادَق عليه
          المرتبط بالطلب.
        </P>
        <Code>{`export interface AuthenticationUser {
  id: string
  [key: string]: unknown
}`}</Code>
        <P>
          يتطلب نوع المستخدم الافتراضي نصاً هو <code>id</code> ويسمح بخصائص
          إضافية قيمها من النوع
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
          الخاصية اختيارية لأن الطلب قد لا يكون له مستخدم مصادَق عليه. خادم HTTP
          لا يملؤها تلقائياً. يجب أن يعيّنها middleware المصادقة أو كود التطبيق.
        </P>

        <H>أنواع المستخدم المصادَق عليه المخصصة</H>
        <P>
          يمكنك توسيع <code>AuthenticationUser</code> لوصف الحقول الإضافية التي
          يربطها تطبيقك بالمستخدم المصادَق عليه.
        </P>
        <Code>{`interface AppUser {
  id: string
  email: string
  role: 'admin' | 'user'
}

// Context<AppUser> describes a context whose user,
// when assigned, follows the AppUser shape.`}</Code>
        <P>
          يحسّن النوع العام (generic) معلومات TypeScript، لكنه لا ينشئ كائن
          المستخدم ولا يتحقق من بنيته وقت التشغيل.
        </P>

        <H>auth — رمز المصادقة</H>
        <P>
          <code>auth</code> خاصية اختيارية من النوع
          <code> AuthToken</code>.
        </P>
        <Code>{`export interface AuthToken {
  token: string
}`}</Code>
        <P>عندما يعيّنها منطق المصادقة، يمكنها حمل الرمز المرتبط بالطلب.</P>
        <Code>{`app.GET('/session', async (ctx, reply) => {
  if (!ctx.auth) {
    return reply.Unauthorized()
  }

  return reply.OK({ token: ctx.auth.token })
})`}</Code>
        <Note title="بيانات المصادقة اختيارية" type="info">
          كل من <code>user</code> و <code>auth</code> خاصيتان اختياريتان في
          السياق. ولا يملؤهما خادم HTTP تلقائياً. تحقق من وجودهما قبل الوصول إلى
          خصائصهما.
        </Note>

        <H>2. قراءة أجسام الطلبات</H>
        <P>
          يوفّر LykosJS ثلاث دوال لقراءة الجسم: <code>json()</code> و
          <code> text()</code> و <code>formData()</code>. تُرجع كل دالة Promise
          لأن قراءة جسم الطلب عملية غير متزامنة.
        </P>

        <H>json&lt;T&gt;() — قراءة JSON</H>
        <P>
          تقرأ الدالة <code>json()</code> جسم الطلب بصيغة JSON وتحلله. وتقبل
          نوعاً عاماً (generic) اختيارياً من TypeScript يصف النتيجة المتوقعة.
        </P>
        <Code>{`json<T = unknown>(): Promise<T>`}</Code>
        <P>
          نوعها الافتراضي هو <code>unknown</code>. إذا لم تحدد نوعاً عاماً، فلن
          يفترض TypeScript أن JSON المحلَّل له بنية كائن معينة.
        </P>
        <Code>{`app.POST('/echo', async (ctx, reply) => {
  const payload = await ctx.json()

  // payload has type unknown

  return reply.OK({ received: payload })
})`}</Code>
        <P>للحصول على نتيجة مُنمَّطة، قدّم نوعاً عاماً:</P>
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
          الآن يفهم TypeScript الخصائص المعلنة وأنواعها. فمثلاً،
          <code> payload.name</code> نص و<code> payload.age</code> رقم.
        </P>
        <Note title="النوع العام لا يتحقق من JSON" type="warning">
          <code>ctx.json&lt;CreateUserDto&gt;()</code> هو إعلان نوع في
          TypeScript، وليس تحققاً وقت التشغيل. فهو لا يتحقق مما إذا كان العميل
          قد أرسل نصاً للحقل <code>name</code>
          أو رقماً للحقل <code>age</code>. استخدم آلية تحقق وقت التشغيل عندما
          تحتاج إلى التحقق من مدخلات غير موثوقة.
        </Note>
        <P>
          يتطلب قارئ JSON نوع محتوى JSON. يتم رفض JSON غير الصالح بخطأ HTTP 400.
          كما يتم رفض نوع المحتوى المفقود أو غير المدعوم بواسطة فحص نوع المحتوى.
        </P>

        <H>text() — قراءة نص عادي</H>
        <P>
          تقرأ الدالة <code>text()</code> جسم الطلب وتفك ترميزه كنص UTF-8.
        </P>
        <Code>{`text(): Promise<string>`}</Code>
        <Code>{`app.POST('/messages', async (ctx, reply) => {
  const message = await ctx.text()

  return reply.OK({ message })
})`}</Code>
        <P>
          النتيجة من النوع <code>string</code> دائماً. وعلى عكس
          <code> json()</code>، لا تحلل هذه الدالة المحتوى كـ JSON ولا تتطلب نوع
          محتوى JSON.
        </P>
        <P>
          استخدمها للحمولات النصية العادية، والمدخلات النصية الخام، وأجسام
          الطلبات الأخرى المبنية على النص.
        </P>

        <H>formData() — قراءة بيانات النموذج</H>
        <P>
          تقرأ الدالة <code>formData()</code> بيانات النموذج وتُرجع كائن
          <code> FormData</code> القياسي.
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
          تشمل دوال <code>FormData</code> المفيدة:
        </P>
        <ul className="docs-list">
          <li>
            <code>get(name): FormDataEntryValue | null</code> — تقرأ أول مدخل
            مطابق.
          </li>
          <li>
            <code>getAll(name): FormDataEntryValue[]</code> — تقرأ كل المدخلات
            التي لها الاسم نفسه.
          </li>
          <li>
            <code>has(name): boolean</code> — تتحقق من وجود مدخل.
          </li>
          <li>
            <code>append(name, value)</code> — تضيف مدخلاً.
          </li>
          <li>
            <code>set(name, value)</code> — تعيّن مدخلاً.
          </li>
          <li>
            <code>delete(name)</code> — تحذف مدخلاً.
          </li>
        </ul>
        <P>
          النوع <code>FormDataEntryValue</code> هو
          <code> string | File</code>. لذلك قد يُرجع حقل النموذج نصاً أو ملفاً.
          لا تفترض أن كل قيمة نص.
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
          إذا لم يكن للطلب ترويسة <code>Content-Type</code>، فإن
          <code> formData()</code> تُرجع خطأ HTTP 400. كما يتم رفض بيانات
          النموذج غير الصالحة بخطأ HTTP 400.
        </P>

        <H>قيود جسم الطلب</H>
        <P>
          أجسام الطلبات هي تدفقات (streams). قراءة الجسم تستهلكه، لذا لا تتوقع
          أن تستدعي عدة قارئات جسم على الطلب نفسه وتحصل كل مرة على الجسم نفسه.
        </P>
        <P>
          يطبّق LykosJS أيضاً حداً أقصى لحجم جسم الطلب. الطلبات التي تتجاوز الحد
          الداخلي المضبوط يتم رفضها بخطأ HTTP 413 (Content Too Large).
        </P>
        <Note title="اختر قارئ الجسم الصحيح" type="info">
          استخدم <code>json&lt;T&gt;()</code> لـ JSON، و <code>text()</code>
          للنص العادي، و <code>formData()</code> لإرسال النماذج ورفع الملفات. لا
          تستخدم قارئ JSON لبيانات النموذج متعددة الأجزاء (multipart).
        </Note>

        <H>3. فهم واجهة Reply</H>
        <P>
          توفّر واجهة <code>Reply</code> طريقة موحّدة لإنشاء استجابات HTTP.
          تُرجع كل دالة مساعدة للرد كائن <code>Response</code> القياسي من Fetch
          API.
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
          يتم إنشاء كائن الرد بشكل منفصل لكل طلب. وتُحفظ حالته وترويساته المخصصة
          في مدير الرد الخاص بذلك الطلب، ولا تُشارَك كحالة قابلة للتعديل بين
          الطلبات.
        </P>

        <H>send(body) — إرسال استجابة نصية</H>
        <P>
          تقبل <code>send()</code> نصاً وتُرجع <code>Response</code>.
        </P>
        <Code>{`send(body: string): Response`}</Code>
        <Code>{`app.GET('/hello', async (_ctx, reply) => {
  return reply.send('Hello from LykosJS!')
})`}</Code>
        <P>
          عندما يكون الجسم نصاً ولم يتم تحديد Content-Type مخصص، يعيّن LykosJS:
        </P>
        <Code>{`Content-Type: text/plain; charset=utf-8`}</Code>
        <P>
          إذا سبق أن عيّنت Content-Type عبر <code>header()</code>، فيتم الحفاظ
          على القيمة المخصصة.
        </P>
        <Code>{`app.GET('/hello', async (_ctx, reply) => {
  return reply.header('Content-Type', 'text/html').send('<h1>Hello</h1>')
})`}</Code>

        <H>json(data, status?) — إرسال JSON</H>
        <P>
          تحوّل <code>json()</code> البيانات المقدّمة إلى استجابة JSON. وتقبل أي
          قيمة من النوع <code>unknown</code>
          ورمز حالة HTTP اختيارياً.
        </P>
        <Code>{`json(data: unknown, status?: number): Response`}</Code>
        <Code>{`app.GET('/users', async (_ctx, reply) => {
  return reply.json([
    { id: 1, name: 'Zen' },
    { id: 2, name: 'Alex' },
  ])
})`}</Code>
        <P>
          إذا حذفت وسيط الحالة، تستخدم الدالة الحالة المضبوطة حالياً عبر
          <code> status()</code>. والحالة الافتراضية هي <code>200 OK</code>.
        </P>
        <Code>{`app.POST('/jobs', async (_ctx, reply) => {
  return reply.status(202).json({ queued: true })
})`}</Code>
        <P>يمكنك أيضاً تقديم الحالة مباشرة:</P>
        <Code>{`return reply.json({ created: true }, 201)`}</Code>
        <P>
          لا يمكن لاستجابات JSON استخدام الحالات <code>204</code>،
          <code> 205</code> أو <code>304</code>، لأن هذه الحالات لا تسمح بجسم
          استجابة في هذا التنفيذ.
        </P>

        <H>status(code) — تعيين حالة الاستجابة</H>
        <P>
          تعيّن <code>status()</code> رمز حالة HTTP الذي ستستخدمه دوال الاستجابة
          العامة اللاحقة مثل <code>send()</code>و <code>json()</code>.
        </P>
        <Code>{`status(code: number): Reply`}</Code>
        <Code>{`app.POST('/jobs', async (_ctx, reply) => {
  return reply.status(202).json({ message: 'Job accepted' })
})`}</Code>
        <P>
          تُرجع نفس كائن الرد، مما يتيح تسلسل الدوال. وتُحفظ الحالة إلى أن يتم
          إنشاء استجابة.
        </P>
        <P>
          عند إنشاء الاستجابة، يجب أن تكون الحالة عدداً صحيحاً بين
          <code> 200</code> و <code>599</code>. وإلا فإن دالة الاستجابة المساعدة
          ترمي <code>RangeError</code>.
        </P>
        <Note title="status() لا ترسل استجابة" type="warning">
          استدعاء <code>reply.status(202)</code> يضبط حالة الاستجابة فقط. ما زلت
          بحاجة إلى استدعاء دالة تنتج استجابة وإرجاع نتيجتها.
        </Note>

        <H>header(name, value) — تعيين ترويسات الاستجابة</H>
        <P>
          تعيّن <code>header()</code> ترويسة استجابة HTTP مخصصة. وتُرجع كائن
          الرد، لذا يمكنك تسلسلها مع دوال الاستجابة الأخرى.
        </P>
        <Code>{`header(name: string, value: string): Reply`}</Code>
        <Code>{`app.GET('/download', async (_ctx, reply) => {
  return reply
    .header('x-api-version', '1.0')
    .header('cache-control', 'no-store')
    .json({ message: 'Download ready' })
})`}</Code>
        <P>
          يستخدم LykosJS تنفيذ <code>Headers</code> القياسي داخلياً. وإعادة
          تعيين اسم الترويسة نفسه تستبدل قيمته السابقة عبر
          <code> Headers.set()</code>.
        </P>
        <P>
          تُضمَّن ترويسات الاستجابة المخصصة في الاستجابة التي تنشئها دالة الرد
          المساعدة. ويُستخدم مجموع ترويسات جديد عند بناء الاستجابة.
        </P>

        <H>4. تسلسل الدوال (Method chaining)</H>
        <P>
          الدالتان <code>status()</code> و <code>header()</code>
          تُرجعان <code>Reply</code>، بينما دوال إنتاج الاستجابة تُرجع{" "}
          <code>Response</code>. هذا التمييز مهم لـ TypeScript ولفهم الترتيب
          الصحيح للدوال.
        </P>
        <Code>{`// status() returns Reply
// header() returns Reply
// json() returns Response

return reply
  .status(202)
  .header('x-job-id', 'job_1')
  .json({ queued: true })`}</Code>
        <P>يمكنك أيضاً استخدام دالة حالة مسماة بعد تعيين ترويسة مخصصة:</P>
        <Code>{`return reply.header('x-resource-id', 'user_123').Created({ id: 'user_123' })`}</Code>
        <Note title="الدوال المسماة تستخدم حالتها الخاصة" type="info">
          الدوال المسماة مثل <code>OK()</code> و <code>Created()</code>
          تستخدم رموز الحالة المحددة مسبقاً لها. ولا تتجاوز قيمة
          <code> status()</code> المضبوطة سابقاً حالةَ الدالة المسماة.
        </Note>

        <H>5. دوال حالات HTTP المسماة</H>
        <P>
          يوفّر LykosJS دوالّ مسماة لرموز حالة HTTP الشائعة. تُرجع هذه الدوال
          <code> Response</code> مباشرة ويمكن استخدامها بدلاً من استدعاء
          <code> status()</code>و <code>json()</code> يدوياً.
        </P>

        <H>1xx — الاستجابات المعلوماتية</H>
        <P>
          هذه الدوال معروضة في واجهة <code>Reply</code>:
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
        <Note title="قيد حالة Fetch Response" type="warning">
          هذه الدوال معلنة في الواجهة، لكن تنفيذها الحالي يستخدم منشئ
          <code> Response</code> في Fetch API مع نطاق تحقق من الحالة من 200 إلى
          599. وبالتالي فإن استدعاء دوال 1xx هذه يرمي
          <code> RangeError</code>. لذا لا ينبغي اعتبارها طرقاً تعمل لإرجاع
          استجابات معلوماتية.
        </Note>

        <H>2xx — الاستجابات الناجحة</H>
        <P>استخدم هذه الدوال عندما تمت معالجة الطلب بنجاح أو قبوله.</P>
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
            <code>OK(data?)</code> — 200 OK. الجسم الافتراضي:{" "}
            <code>{`{ message: 'OK' }`}</code>.
          </li>
          <li>
            <code>Created(data?)</code> — 201 Created. الجسم الافتراضي:{" "}
            <code>{`{ message: 'Created' }`}</code>.
          </li>
          <li>
            <code>Accepted(data?)</code> — 202 Accepted. الجسم الافتراضي:{" "}
            <code>{`{ message: 'Accepted' }`}</code>.
          </li>
          <li>
            <code>NonAuthoritativeInfo(data?)</code> — 203 Non-Authoritative
            Information. الجسم الافتراضي: كائن فارغ.
          </li>
          <li>
            <code>NoContent()</code> — 204 No Content. بلا جسم استجابة.
          </li>
          <li>
            <code>ResetContent()</code> — 205 Reset Content. بلا جسم استجابة.
          </li>
          <li>
            <code>PartialContent(data?)</code> — 206 Partial Content. الجسم
            الافتراضي: كائن فارغ.
          </li>
          <li>
            <code>MultiStatus(data?)</code> — 207 Multi-Status. الجسم الافتراضي:
            كائن فارغ.
          </li>
          <li>
            <code>AlreadyReported(data?)</code> — 208 Already Reported. الجسم
            الافتراضي: كائن فارغ.
          </li>
          <li>
            <code>IMUsed(data?)</code> — 226 IM Used. الجسم الافتراضي: كائن
            فارغ.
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

        <H>3xx — استجابات إعادة التوجيه</H>
        <P>
          تنشئ دوال إعادة التوجيه استجابات مع ترويسة <code>Location</code>.
          وتقبل عنوان URL اختيارياً.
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
            <code>NotModified()</code> — 304 Not Modified. بلا جسم استجابة.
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
          عند حذف عنوان URL، تستخدم دالة إعادة التوجيه القيمة الافتراضية
          <code> '/'</code>. ويحلّ التنفيذ عنوان URL المقدَّم بالنسبة إلى
          <code> http://localhost</code> ويضع عنوان URL المطلق الناتج في ترويسة{" "}
          <code>Location</code>.
        </P>
        <P>
          يتم الحفاظ على الترويسات المخصصة التي عُيّنت سابقاً عبر
          <code> header()</code> عند إنشاء استجابة إعادة توجيه.
        </P>

        <H>4xx — استجابات أخطاء العميل</H>
        <P>
          تمثّل هذه الدوال أخطاء مرتبطة بطلب العميل. ويمكنك تمرير جسم استجابة
          مخصص لوصف الخطأ.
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
            <code>BadRequest(data?)</code> — 400 Bad Request. الافتراضي:{" "}
            <code>{`{ error: 'Bad Request' }`}</code>.
          </li>
          <li>
            <code>Unauthorized(data?)</code> — 401 Unauthorized. الافتراضي:{" "}
            <code>{`{ error: 'Unauthorized' }`}</code>.
          </li>
          <li>
            <code>PaymentRequired(data?)</code> — 402 Payment Required.
          </li>
          <li>
            <code>Forbidden(data?)</code> — 403 Forbidden. الافتراضي:{" "}
            <code>{`{ error: 'Forbidden' }`}</code>.
          </li>
          <li>
            <code>NotFound(data?)</code> — 404 Not Found. الافتراضي:{" "}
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
            <code>ImATeapot(data?)</code> — 418 I'm a Teapot. الافتراضي:{" "}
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

        <H>5xx — استجابات أخطاء الخادم</H>
        <P>تمثّل هذه الدوال إخفاقات في الخادم أو في خدمة upstream.</P>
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
            الافتراضي: <code>{`{ error: 'Internal Server Error' }`}</code>.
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

        <H>6. فهم أنواع دوال الاستجابة المساعدة</H>
        <P>
          أهم تمييز في TypeScript هو ما إذا كانت الدالة تُرجع <code>Reply</code>{" "}
          أو <code>Response</code>.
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
          هذا يعني أنه يمكنك مواصلة التسلسل بعد <code>status()</code>و{" "}
          <code>header()</code>، لكن ليس بعد دالة تُرجع بالفعل
          <code> Response</code>.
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

        <H>7. إرجاع Response أمر مطلوب</H>
        <P>
          يجب أن يُرجع كل معالج مسار كائن
          <code> Response</code> صالحاً من Fetch API. استدعاء دالة رد مساعدة دون
          إرجاع نتيجتها لا يُكمل المعالج بشكل صحيح.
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
          يفحص خادم HTTP نتيجة المعالج باستخدام
          <code> instanceof Response</code>. وإذا أرجع المعالج
          <code> undefined</code> أو قيمة أخرى ليست Response، فإن LykosJS يسجّل
          خطأً ويمرّر الإخفاق إلى معالج الأخطاء الخاص به، مما ينتج استجابة HTTP
          500.
        </P>
        <Note title="لا تُرجع كائنات عادية مباشرة" type="warning">
          إرجاع <code>{`{ success: true }`}</code> لا يعادل إرجاع
          <code>reply.OK({`{ success: true }`})</code>. يجب أن يُرجع المعالج
          <code> Response</code> فعلياً.
        </Note>

        <H>8. مثال عملي متكامل</H>
        <P>
          يجمع المثال التالي بين معاملات المسار ومعاملات الاستعلام ومدخلات JSON
          المُنمَّطة وترويسات الطلب ودوال الرد المساعدة.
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
          يوضّح هذا المثال التدفق المقصود: اقرأ بيانات الطلب وفسّرها، ونفّذ
          فحوصات على مستوى التطبيق، ثم أرجع استجابة HTTP صريحة.
        </P>

        <H>9. أخطاء TypeScript الشائعة</H>
        <P>هذه أخطاء شائعة يجب تجنبها عند استخدام واجهتي السياق والرد.</P>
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

        <H>10. تفاصيل تنفيذ مهمة</H>
        <ul className="docs-list">
          <li>
            الخصائص <code>Context.request</code> و <code>method</code> و
            <code>url</code> و<code> path</code> و <code>params</code> و{" "}
            <code>query</code> و<code> headers</code> هي خصائص للقراءة فقط
            (readonly) في واجهة TypeScript.
          </li>
          <li>
            <code>user</code> و <code>auth</code> اختياريتان ولا يهيّئهما خادم
            HTTP.
          </li>
          <li>
            النوع الافتراضي لـ <code>json&lt;T&gt;()</code> هو
            <code> unknown</code>. ولا يُجري نوعها العام أي تحقق وقت التشغيل.
          </li>
          <li>
            <code>formData()</code> تُرجع <code>Promise&lt;FormData&gt;</code>.
            ويمكن أن تكون المدخلات الفردية نصوصاً أو ملفات.
          </li>
          <li>
            <code>text()</code> تُرجع <code>Promise&lt;string&gt;</code>.
          </li>
          <li>
            <code>send()</code> تقبل جسماً نصياً وتعيّن Content-Type نصاً عادياً
            عند عدم تحديد Content-Type مخصص.
          </li>
          <li>
            <code>json()</code> تُرجع Response بصيغة JSON وتستخدم الحالة
            المضبوطة حالياً ما لم تُقدَّم حالة صريحة.
          </li>
          <li>
            <code>status()</code> و <code>header()</code> تُرجعان
            <code> Reply</code>، مما يتيح تسلسل الدوال.
          </li>
          <li>
            الدوال المسماة للحالات تُرجع <code>Response</code> مباشرة وتستخدم
            رموز الحالة المحددة مسبقاً لها.
          </li>
          <li>
            لا يمكن استخدام أجسام استجابة JSON مع رموز الحالة
            <code>204</code> و <code>205</code> و <code>304</code>.
          </li>
          <li>
            يتطلب التحقق من حالة الاستجابة عدداً صحيحاً بين
            <code>200</code> و <code>599</code>.
          </li>
          <li>
            يجب أن يُرجع كل معالج <code>Response</code> فعلياً.
          </li>
        </ul>

        <Note title="القاعدة الأساسية" type="info">
          اعتبر <code>ctx</code> مصدر بيانات الطلب الوارد، و <code>reply</code>{" "}
          أداة إنشاء الاستجابات الصادرة. اقرأ من السياق، ونفّذ منطق تطبيقك،
          وأرجع دائماً Response.
        </Note>
      </>
    ),
  },

  validation: {
    title: "Validation",
    eyebrow: "المفاهيم الأساسية",
    description:
      "أنشئ مخططات تحقق قابلة لإعادة الاستخدام وذات أنواع محددة بدقة باستخدام LykosJS. تحقّق من البيانات غير الموثوقة، واستنتج أنواع TypeScript، وطبّع القيم، وتعامل مع أخطاء التحقق باستخدام واجهة برمجية مرنة ومتسلسلة.",

    body: (
      <div dir="rtl">
        <>
          <img
            src="/images/image-6.png"
            alt="واجهة سطر الأوامر في LykosJS"
            className="docs-image"
          />

          <H>مقدمة</H>

          <P>
            يوفر LykosJS واجهة تحقق مرنة ومتسلسلة لتعريف مخططات قابلة لإعادة
            الاستخدام والتحقق من البيانات غير الموثوقة أثناء التشغيل. يصف كل
            مخطط البنية المتوقعة للكائن، ونوع كل حقل، ومتطلبات وجوده، والقواعد
            التي يجب أن تحققها قيمته.
          </P>
          <P>
            صُممت واجهة Validator API حول جانبين أساسيين: التحقق أثناء التشغيل
            وسلامة الأنواع أثناء الترجمة. تعرض TypeScript IntelliSense القواعد
            الصالحة فقط لنوع الحقل المحدد وإعداده الحالي. وبعد نجاح التحقق،
            يُستنتج نوع البيانات المعاد مباشرةً من المخطط.
          </P>

          <H>استيراد واجهة التحقق</H>
          <div dir="ltr">
            <Code>{`import { defineSchema, InferSchema, Validator } from 'lykosjs'`}</Code>
          </div>
          <P>
            توفر <code>Validator</code> منشئات الحقول ودوال التحقق. تتحقق{" "}
            <code>defineSchema()</code> من تعريفات المخطط أثناء الترجمة، بينما
            تستخرج <code>InferSchema</code> نوع البيانات المقابل في TypeScript.
          </P>

          <H>تعريف أول مخطط لك</H>
          <div dir="ltr">
            <Code>{`import { defineSchema, Validator } from 'lykosjs'

export const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.text().required().email().trim().lowercase(),
  age: Validator.number(18, 120).optional(),
  website: Validator.text().url().nullable(),
})`}</Code>
          </div>
          <P>
            تمثل كل خاصية حقلاً، ويجب أن تكون قيمتها عبارة عن Validator تم
            إنشاؤه باستخدام <code>Validator</code>. تحدد الدالة المصنّعة نوع
            الحقل، ويمكنها أيضاً استقبال الحدود مباشرةً في
            <code>string()</code> و<code>number()</code> و<code>array()</code>.
            وتحدد سلسلة الدوال اللاحقة قواعد وجود الحقل والتحقق من قيمته.
          </P>
          <ul className="docs-list">
            <li>
              <code>name</code> نص مطلوب يتراوح طوله بين 2 و50 محرفاً.
            </li>
            <li>
              <code>email</code> قيمة نصية مطلوبة يجب أن تكون عنوان بريد
              إلكتروني صالحاً. تتم إزالة المسافات المحيطة بها وتحويلها إلى أحرف
              صغيرة.
            </li>
            <li>
              <code>age</code> رقم اختياري محدود بقيمتين تتراوحان بين 18 و120.
            </li>
            <li>
              يمكن حذف <code>website</code> أو تعيين قيمته إلى <code>null</code>
              . وعند توفير قيمة له، يجب أن تكون عنوان URL صالحاً باستخدام HTTP
              أو HTTPS.
            </li>
          </ul>

          <H>قواعد وجود الحقول</H>
          <P>
            يجب أن يختار كل حقل قاعدة واحدة صراحةً لتحديد كيفية وجوده قبل
            استخدامه داخل المخطط. يبدأ Validator الجديد دون قاعدة لوجود الحقل،
            وستمنع TypeScript استخدامه داخل <code>defineSchema()</code> (أو داخل
            <code>Validator.validate()</code> و<code>Validator.object()</code>)
            حتى يتم اختيار إحدى هذه القواعد.
          </P>

          <H>required()</H>
          <P>
            تحدد الحقل على أنه إلزامي. يجب أن تكون الخاصية موجودة، ولا يمكن أن
            تكون قيمتها <code>undefined</code> أو <code>null</code> أو نصاً
            فارغاً يحتوي على مسافات بيضاء فقط.
          </P>
          <div dir="ltr">
            <Code>{`const LoginRule = defineSchema({
  email: Validator.text().required(),
  password: Validator.string(8, 100).required(),
})`}</Code>
          </div>
          <P>
            لا يمكن حذف الحقل المطلوب أو تمرير قيمة <code>null</code> إليه. كما
            ترفض الحقول النصية المطلوبة النصوص الفارغة مثل
            <code>""</code> و<code>" "</code>. وتكون رسالة الخطأ:
            <code>{"<field> is required"}</code>.
          </P>

          <H>nullable()</H>
          <P>
            تسمح بحذف الحقل أو تعيين قيمته صراحةً إلى <code>null</code>. وإذا تم
            توفير قيمة غير فارغة، فستظل قواعد النوع والتحقق المعتادة مطبقة
            عليها.
          </P>
          <div dir="ltr">
            <Code>{`const ProfileRule = defineSchema({
  bio: Validator.text().nullable(),
  website: Validator.text().url().nullable(),
})`}</Code>
          </div>
          <P>
            تكون الحقول القابلة لقبول <code>null</code> اختيارية في نوع
            TypeScript المستنتج، كما يتضمن نوع قيمتها <code>null</code>.
          </P>

          <H>optional()</H>
          <P>
            تسمح بحذف الحقل أو تعيين قيمته إلى <code>undefined</code>. وعند
            توفير قيمة، يجب أن تستوفي نوع الحقل وقواعد التحقق الخاصة به. وعلى
            خلاف <code>nullable()</code>، لا تسمح هذه القاعدة بقيمة
            <code>null</code>؛ إذ يتم التحقق منها مثل أي قيمة أخرى، وستفشل في
            اختبار النوع.
          </P>
          <div dir="ltr">
            <Code>{`const UpdateUserRule = defineSchema({
  displayName: Validator.text().minLength(2).optional(),
  age: Validator.number(18, 120).optional(),
})`}</Code>
          </div>

          <Note title="اختر قاعدة واحدة فقط لوجود الحقل" type="warning">
            لا تجمع بين <code>required()</code> و<code>nullable()</code> و
            <code>optional()</code> للحقل نفسه. هذه القواعد متنافية ولا يمكن
            استخدامها معاً. تمنع TypeScript التركيبات غير الصالحة أثناء
            الاستخدام المعتاد، كما يرفضها مترجم المخطط أثناء التشغيل باستخدام
            <code>TypeError</code>. ويُرفض أيضاً استدعاء قاعدة الوجود نفسها
            مرتين.
          </Note>

          <H>تأثير قواعد الوجود على TypeScript</H>
          <P>
            يميّز النوع المستنتج بين الخصائص المطلوبة والخصائص القابلة لقبول
            <code>null</code> والخصائص الاختيارية. ويؤثر ذلك في كل من ضرورة وجود
            الخاصية والقيم التي يمكن أن تحتوي عليها.
          </P>
          <div dir="ltr">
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
          </div>
          <ul className="docs-list">
            <li>
              تنتج <code>required()</code> خاصية إلزامية.
            </li>
            <li>
              تنتج <code>nullable()</code> خاصية اختيارية يمكن أن تكون قيمتها
              أيضاً <code>null</code>.
            </li>
            <li>
              تنتج <code>optional()</code> خاصية اختيارية دون إضافة
              <code>null</code> إلى نوع قيمتها.
            </li>
          </ul>

          <H>منشئات حقول Validator</H>
          <P>
            يبدأ كل حقل باستخدام دالة مصنّعة من <code>Validator</code>. تحدد
            الدالة المصنّعة المختارة نوع قيمة الحقل في TypeScript وقواعد التحقق
            المتاحة له.
          </P>
          <ul className="docs-list">
            <li>
              <code>Validator.string(minLength, maxLength)</code> — نص بحد أدنى
              وأقصى إلزاميين للطول.
            </li>
            <li>
              <code>Validator.text()</code> — نص دون حدود طول محددة مسبقاً.
            </li>
            <li>
              <code>Validator.number()</code> أو{" "}
              <code>Validator.number(min, max)</code> — رقم محدود.
            </li>
            <li>
              <code>Validator.boolean()</code> — قيمة منطقية.
            </li>
            <li>
              <code>Validator.array()</code> أو{" "}
              <code>Validator.array(minItems, maxItems)</code> — مصفوفة.
            </li>
            <li>
              <code>Validator.enum(options)</code> — مجموعة ثابتة من القيم
              النصية.
            </li>
            <li>
              <code>Validator.date()</code> — تاريخ.
            </li>
            <li>
              <code>Validator.object(shape)</code> — كائن متداخل.
            </li>
          </ul>

          <H>حقول النصوص</H>
          <P>
            استخدم <code>Validator.string(minLength, maxLength)</code> لإنشاء
            Validator نصي يتطلب تمرير الحد الأدنى والأقصى للطول.
          </P>
          <div dir="ltr">
            <Code>{`const UsernameRule = defineSchema({
  username: Validator.string(3, 24).required(),
})`}</Code>
          </div>
          <P>
            يتم تطبيق الحدين من خلال فحوصات الطول. تحدد الدالة المصنّعة هاتين
            القاعدتين مسبقاً، لذلك لا تتوفر <code>minLength()</code> و
            <code>maxLength()</code> على المنشئ نفسه.
          </P>
          <P>
            تدعم أدوات التحقق النصية أيضاً
            <code>email()</code> و<code>url()</code> و<code>confirmed()</code>و
            <code>trim()</code> و<code>lowercase()</code>.
          </P>

          <H>حقول النصوص المرنة</H>
          <P>
            استخدم <code>Validator.text()</code> عندما تحتاج إلى نص دون حدود طول
            محددة مسبقاً. يمكنك إضافة قواعد الطول عند الحاجة باستخدام
            <code>minLength()</code> و<code>maxLength()</code>.
          </P>
          <div dir="ltr">
            <Code>{`const DescriptionRule = defineSchema({
  description: Validator.text().minLength(10).maxLength(500).trim().required(),
})`}</Code>
          </div>
          <P>
            تتحقق كل من <code>string()</code> و<code>text()</code> من قيم
            JavaScript النصية. ولا تقوم أي منهما بتحويل الأرقام أو القيم الأخرى
            تلقائياً إلى نصوص.
          </P>

          <H>الحقول الرقمية</H>
          <P>
            استخدم <code>Validator.number()</code> للتحقق من الأرقام المحدودة في
            JavaScript؛ حيث يتم رفض <code>NaN</code> و<code>Infinity</code>.
            يمكنك تمرير الحد الأدنى والأقصى إلى الدالة المصنّعة، أو إنشاء
            Validator دون معاملات ثم ربط <code>min()</code> و<code>max()</code>.
          </P>
          <div dir="ltr">
            <Code>{`const ProductRule = defineSchema({
  price: Validator.number().min(0).required(),
  quantity: Validator.number(1, 1000).required(),
})`}</Code>
          </div>
          <P>
            يمكنك إنشاء Validator رقمي دون معاملات، أو تمرير قيمتي الحد الأدنى
            والأقصى معاً. تمرير معامل واحد فقط غير صالح، سواء في TypeScript أو
            أثناء التشغيل. وعند تمرير النطاق إلى الدالة المصنّعة، لن تعود
            <code>min()</code> و<code>max()</code> متاحتين على ذلك المنشئ.
          </P>
          <div dir="ltr">
            <Code>{`// Correct
Validator.number()
Validator.number().min(1).required()
Validator.number(1, 100).required()

// Incorrect
Validator.number(1)
Validator.number(1, 100).min(5)`}</Code>
          </div>
          <Note title="لا يتم تحويل الأرقام تلقائياً" type="info">
            قيمة JSON مثل <code>"25"</code> هي نص وليست رقماً. لا تقوم{" "}
            <code>Validator.number()</code> بتحويلها إلى
            <code>25</code>. يجب أن تكون القيمة بالفعل رقماً محدوداً في
            JavaScript.
          </Note>

          <H>الحقول المنطقية</H>
          <P>
            استخدم <code>Validator.boolean()</code> للقيم المنطقية. لا تتوفر
            حالياً قواعد إضافية للقيم على هذا النوع من الحقول.
          </P>
          <div dir="ltr">
            <Code>{`const SettingsRule = defineSchema({
  notifications: Validator.boolean().required(),
  marketing: Validator.boolean().optional(),
})`}</Code>
          </div>
          <P>
            يتم قبول القيمتين الفعليتين <code>true</code> و<code>false</code>
            فقط. ولا يتم تحويل النصوص مثل <code>"true"</code> أو الأرقام مثل
            <code>1</code>.
          </P>

          <H>حقول المصفوفات</H>
          <P>
            استخدم <code>Validator.array()</code> للتحقق من المصفوفات. يمكنك
            اختيارياً تحديد الحد الأدنى والأقصى لعدد العناصر، إما من خلال
            معاملات الدالة المصنّعة أو بربط <code>minItems()</code> و
            <code>maxItems()</code> على مصفوفة تم إنشاؤها دون معاملات.
          </P>
          <div dir="ltr">
            <Code>{`const TagsRule = defineSchema({
  tags: Validator.array().minItems(1).maxItems(10).required(),
  attachments: Validator.array(0, 5).optional(),
})`}</Code>
          </div>
          <P>
            يتحقق Validator المصفوفات من أن القيمة مصفوفة، ويمكنه فرض حدود عدد
            العناصر. نوع القيمة المستنتج هو <code>unknown[]</code>. ولا يعرّف
            حالياً Validator للعناصر المتداخلة من خلال منشئ المصفوفات. وكما هو
            الحال مع الأرقام، فإن تمرير معامل واحد فقط إلى
            <code>Validator.array()</code> غير صالح.
          </P>
          <Note title="تبقى عناصر المصفوفة من النوع unknown" type="warning">
            لا تتحقق <code>Validator.array()</code> من نوع أو بنية عناصر
            المصفوفة الفردية. إذا كان تطبيقك يحتاج إلى التحقق من كل عنصر، فيجب
            تنفيذ هذا التحقق الإضافي بشكل منفصل.
          </Note>

          <H>حقول Enum</H>
          <P>
            استخدم <code>Validator.enum()</code> لتقييد الحقل بمجموعة ثابتة من
            القيم النصية. تقبل هذه الدالة مصفوفة غير فارغة، أو String Enum، أو
            نصاً يحتوي على قيم مفصولة بفواصل.
          </P>
          <div dir="ltr">
            <Code>{`const RoleRule = defineSchema({
  role: Validator.enum([
    'admin',
    'user',
    'moderator',
  ]).required(),
})`}</Code>
          </div>
          <P>
            عند تمرير مصفوفة، تستنتج TypeScript الاتحاد الدقيق للقيم الموجودة
            فيها.
          </P>
          <div dir="ltr">
            <Code>{`type Role = 'admin' | 'user' | 'moderator'`}</Code>
          </div>
          <P>
            يمكن أيضاً استخدام String Enum أو كائن للقراءة فقط يحتوي على قيم
            نصية. كما يمكن استخدام نص مفصول بفواصل، لكن نوعه المستنتج سيكون
            <code>string</code> فقط.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تتم إزالة المسافات المحيطة بكل خيار في الإدخال المفصول بفواصل، لكن
            تتم مقارنة القيم المقبولة بدقة مع مراعاة حالة الأحرف. ويتم رفض
            الخيارات الفارغة والخيارات المكررة عند إنشاء Validator.
          </P>
          <div dir="ltr">
            <Code>{`// Accepted
'admin'
'published'

// Rejected
'Admin'
' administrator '
'unknown'`}</Code>
          </div>
          <P>
            تؤدي القيمة غير الموجودة في القائمة إلى ظهور الرسالة:
            <code>{"<field> must be one of: a, b, c"}</code>.
          </P>
          <Note title="قيم Enum نصية" type="info">
            لا يقوم التحقق من Enum بتحويل القيم. لا تدعم هذه الواجهة قيم Enum
            الرقمية أو الخيارات غير النصية.
          </Note>

          <H>حقول التاريخ</H>
          <P>
            استخدم <code>Validator.date()</code> للتحقق من التواريخ. تعيد عملية
            التحقق الناجحة دائماً كائن JavaScript من نوع
            <code>Date</code>، حتى عندما يكون الإدخال الأصلي نص تاريخ بصيغة ISO.
          </P>
          <div dir="ltr">
            <Code>{`const EventRule = defineSchema({
  eventDate: Validator.date().required(),
})`}</Code>
          </div>
          <P>
            يقبل Validator التاريخ كائنات <code>Date</code> الصالحة ونصوص ISO
            8601 الصارمة. ويرفض الأرقام والقيم المنطقية ونصوص التواريخ العشوائية
            وكائنات Date غير الصالحة.
          </P>
          <H>تنسيقات التواريخ المدعومة</H>
          <div dir="ltr">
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
          </div>
          <P>
            يتم تفسير تواريخ التقويم التي لا تحتوي على وقت عند منتصف الليل
            بتوقيت UTC. ويجب أن تحتوي نصوص التاريخ والوقت على <code>Z</code>
            أو إزاحة زمنية صريحة. يتم قبول الأجزاء الكسرية من الثانية حتى تسعة
            أرقام، مع اقتطاع الدقة التي تتجاوز المللي ثانية. وتُحوّل الإزاحات
            الزمنية إلى اللحظة الزمنية المكافئة بتوقيت UTC في كائن
            <code>Date</code> المعاد.
          </P>
          <H>أمثلة على التواريخ غير الصالحة</H>
          <div dir="ltr">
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
          </div>
          <Note
            title="تتطلب نصوص التاريخ والوقت منطقة زمنية صريحة"
            type="warning"
          >
            لا ترسل تواريخ وأوقات محلية ملتبسة دون تحديد منطقة زمنية. يرفضها
            Validator حتى لا يمثل الإدخال نفسه لحظات زمنية مختلفة اعتماداً على
            المنطقة الزمنية المحلية للخادم.
          </Note>

          <H>التحقق من الكائنات المتداخلة</H>
          <P>
            استخدم <code>Validator.object(shape)</code> للتحقق من الكائنات
            العادية المتداخلة. يستخدم الشكل المتداخل منشئات الحقول وقواعد الوجود
            نفسها المستخدمة في المخطط الرئيسي.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يمكن أيضاً إعادة استخدام مخطط موجود باعتباره الشكل، على سبيل المثال
            <code>Validator.object(AddressRule).required()</code>. ويتم التحقق
            من الشكل المتداخل أثناء الترجمة باستخدام قواعد أسماء الحقول نفسها
            المطبقة على المخطط الرئيسي.
          </P>
          <P>
            يتحقق التحقق المتداخل من أن القيمة المقدمة كائن عادي. ثم يتحقق بشكل
            متكرر من كل خاصية معلنة ويبلغ عن الأخطاء باستخدام المسار الكامل
            للخاصية. أما القيمة التي ليست كائناً فتؤدي إلى ظهور
            <code>{"<field> must be an object"}</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            الكائن العادي هو كائن يكون النموذج الأولي الخاص به
            <code>Object.prototype</code> أو <code>null</code>. ولا يتم قبول
            المصفوفات أو <code>null</code> أو مثيلات الأصناف ككائنات متداخلة.
          </P>
          <P>
            ينسخ منشئ الكائن الشكل المقدم ويجمّده عند إنشائه. ولا تؤثر التغييرات
            اللاحقة على كائن الشكل الأصلي في المخطط المتداخل لذلك المنشئ.
          </P>

          <H>قواعد التحقق من النصوص</H>
          <P>
            تتوفر القواعد التالية على أدوات التحقق التي يتم إنشاؤها باستخدام
            <code>string()</code> و<code>text()</code>. لا يمكن ربط
            <code>minLength()</code> و<code>maxLength()</code> إلا مع
            <code>text()</code>، لأن <code>string(minLength, maxLength)</code>
            يحدد هاتين القاعدتين مسبقاً.
          </P>
          <ul className="docs-list">
            <li>
              <code>minLength(limit)</code> — يشترط وجود الحد الأدنى المحدد من
              المحارف.
            </li>
            <li>
              <code>maxLength(limit)</code> — يحدد الحد الأقصى لعدد المحارف.
            </li>
            <li>
              <code>email()</code> — يتحقق من القيمة باستخدام نمط البريد
              الإلكتروني الخاص بـ Validator.
            </li>
            <li>
              <code>url()</code> — يقبل عناوين URL الصالحة باستخدام HTTP أو
              HTTPS.
            </li>
            <li>
              <code>confirmed()</code> — يقارن الحقل بخاصية التأكيد المقابلة له.
            </li>
            <li>
              <code>trim()</code> — يزيل المسافات البيضاء من بداية النص ونهايته.
            </li>
            <li>
              <code>lowercase()</code> — يحوّل النص إلى أحرف صغيرة.
            </li>
          </ul>

          <H>email()</H>
          <P>
            تتحقق من النص باستخدام نمط البريد الإلكتروني المدمج. يتطلب النمط
            وجود محتوى غير فارغ قبل محرف <code>@</code> وبعده، ووجود نقطة في جزء
            النطاق.
          </P>
          <div dir="ltr">
            <Code>{`const EmailRule = defineSchema({
  email: Validator.text().email().required(),
})`}</Code>
          </div>
          <P>
            يجب أن يحتوي اسم الحقل على <code>email</code>، بغض النظر عن حالة
            الأحرف، عند استخدام <code>defineSchema()</code>.
          </P>
          <div dir="ltr">
            <Code>{`// Valid field names
email: Validator.text().email().required()
contactEmail: Validator.text().email().required()
emailAddress: Validator.text().email().required()

// Invalid field name
contact: Validator.text().email().required()`}</Code>
          </div>
          <Note
            title="التحقق من البريد الإلكتروني يفحص التنسيق فقط"
            type="info"
          >
            تتحقق <code>email()</code> من القيمة باستخدام نمط تنسيق محدد. لكنها
            لا تتحقق من وجود صندوق البريد أو من امتلاك المستخدم له.
          </Note>

          <H>url()</H>
          <P>
            تتحقق من عنوان URL وتقبل بروتوكولي HTTP وHTTPS فقط. يجب أن تحتوي
            القيمة على بروتوكول صريح ومضيف صالح. كما يتم رفض المسافات البيضاء في
            بداية عنوان URL أو نهايته أو داخله.
          </P>
          <div dir="ltr">
            <Code>{`const WebsiteRule = defineSchema({
  website: Validator.text().url().required(),
})`}</Code>
          </div>
          <div dir="ltr">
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
          </div>

          <H>confirmed()</H>
          <P>
            تتحقق من الحقل بمقارنته بخاصية شقيقة يحمل اسمها اسم الحقل الأصلي
            متبوعاً بـ <code>Confirmation</code>. على سبيل المثال، تتم مقارنة
            <code>password</code> مع <code>passwordConfirmation</code>.
          </P>
          <div dir="ltr">
            <Code>{`const RegisterRule = defineSchema({
  password: Validator.string(8, 100).confirmed().required(),
  passwordConfirmation: Validator.string(8, 100).required(),
})`}</Code>
          </div>
          <P>
            لا تُقبل هذه القاعدة إلا على خاصية اسمها <code>password</code>
            تماماً. تتم المقارنة بشكل صارم، ويجب أن تتطابق القيمتان بعد تطبيق أي
            تحويلات محددة على حقل كلمة المرور (يتم تحويل قيمة التأكيد بالطريقة
            نفسها قبل المقارنة).
          </P>
          <P>
            بالنسبة إلى الكائنات المتداخلة، يتم البحث عن خاصية التأكيد بجانب
            الحقل داخل الكائن نفسه.
          </P>
          <div dir="ltr">
            <Code>{`const AccountRule = defineSchema({
  credentials: Validator.object({
    password: Validator.string(8, 100).confirmed().required(),
    passwordConfirmation: Validator.string(8, 100).required(),
  }).required(),
})`}</Code>
          </div>
          <Note title="اسم حقل التأكيد مهم" type="warning">
            لا يبحث Validator عن أسماء تأكيد عشوائية. الحقل الذي يحمل اسم
            <code>password</code> يتحقق دائماً من
            <code>passwordConfirmation</code>.
          </Note>

          <H>الحدود والنطاقات</H>
          <P>
            يتم تحديد حدود الطول والقيمة وعدد العناصر بإحدى طريقتين: كمعاملات
            للدالة المصنّعة، أو من خلال ربط القاعدة بمنشئ تم إنشاؤه دون نطاق.
          </P>
          <ul className="docs-list">
            <li>
              <code>Validator.string(minLength, maxLength)</code> — نطاق الطول،
              ويجب تمريره دائماً إلى الدالة المصنّعة.
            </li>
            <li>
              <code>Validator.number(min, max)</code> — نطاق القيمة الذي يتم
              تمريره إلى الدالة المصنّعة، أو استخدام
              <code>Validator.number().min(limit).max(limit)</code>.
            </li>
            <li>
              <code>Validator.array(minItems, maxItems)</code> — نطاق عدد
              العناصر الذي يتم تمريره إلى الدالة المصنّعة، أو استخدام
              <code>Validator.array().minItems(limit).maxItems(limit)</code>.
            </li>
            <li>
              <code>Validator.text().minLength(limit).maxLength(limit)</code> —
              حدود الطول التي يتم ربطها باستخدام <code>text()</code>.
            </li>
          </ul>
          <div dir="ltr">
            <Code>{`const OrderRule = defineSchema({
  quantity: Validator.number().min(1).max(100).required(),
  discount: Validator.number(0, 100).optional(),
  items: Validator.array().minItems(1).maxItems(20).required(),
  notes: Validator.array(0, 5).optional(),
})`}</Code>
          </div>
          <P>
            يجب أن تكون الحدود الرقمية أرقاماً محدودة. كما يجب أن تكون حدود
            الطول وعدد العناصر أعداداً صحيحة غير سالبة. ولا يمكن أن يتجاوز الحد
            الأدنى الحد الأقصى المقابل له.
          </P>
          <P>
            لا يمكن تعريف كل قاعدة أكثر من مرة على المنشئ، ويُعد الحد الذي تحدده
            الدالة المصنّعة قاعدة معرفة مسبقاً. وتؤدي إضافة القاعدة نفسها مرة
            أخرى إلى نتيجة غير صالحة. على سبيل المثال، يتم رفض
            <code>Validator.number().min(1).min(2)</code> و
            <code>Validator.string(2, 50).minLength(5)</code>.
          </P>
          <P>
            يتم التحقق من الحدود باستخدام القيمة بعد تحويلها، لذلك يتم تطبيق
            <code>trim()</code> على الحقل النصي قبل قياس طوله.
          </P>

          <H>الواجهة المتسلسلة وتوفر القواعد</H>
          <P>
            تعتمد الدوال المتاحة على نوع Validator والمعاملات التي استقبلتها
            الدالة المصنّعة مسبقاً. تعرض TypeScript الدوال التي لا تزال صالحة
            للمنشئ الحالي فقط.
          </P>
          <ul className="docs-list">
            <li>
              <strong>string:</strong> email وurl وconfirmed وtrim وlowercase
              (يتم تحديد minLength وmaxLength بواسطة الدالة المصنّعة).
            </li>
            <li>
              <strong>text:</strong> minLength وmaxLength وemail وurl وconfirmed
              وtrim وlowercase.
            </li>
            <li>
              <strong>number:</strong> min وmax — فقط عند الإنشاء دون معاملات.
            </li>
            <li>
              <strong>array:</strong> minItems وmaxItems — فقط عند الإنشاء دون
              معاملات.
            </li>
            <li>
              <strong>boolean / enum / date / object:</strong> قواعد الوجود فقط.
            </li>
          </ul>
          <P>
            جميع منشئات الحقول غير قابلة للتعديل. تعيد كل دالة منشئاً جديداً
            بدلاً من تعديل المنشئ الحالي. وهذا يسمح لك بإعادة استخدام منشئ سابق
            بأمان.
          </P>
          <div dir="ltr">
            <Code>{`const base = Validator.text()

const requiredName = base.required()
const optionalName = base.optional()

// base remains unchanged.
// requiredName and optionalName are independent builders.`}</Code>
          </div>
          <P>
            لا يمكن تطبيق القاعدة أكثر من مرة. كما أن قاعدتي
            <code>email()</code> و<code>url()</code> تستبعد إحداهما الأخرى، لأن
            كلتيهما تصفان تنسيقاً مختلفاً.
          </P>

          <H>defineSchema()</H>
          <P>
            تعرّف <code>defineSchema()</code> مخططاً وتنفّذ فحوصات أثناء الترجمة
            بالاعتماد على أسماء الحقول وحالات المنشئات. وتعيد المخطط الأصلي دون
            إجراء أي تحويل عليه.
          </P>
          <div dir="ltr">
            <Code>{`const CreateAccountRule = defineSchema({
  email: Validator.text().email().required(),
  password: Validator.string(8, 100).confirmed().required(),
  passwordConfirmation: Validator.string(8, 100).required(),
})`}</Code>
          </div>
          <P>
            تساعد هذه الدالة TypeScript على اكتشاف أخطاء المخطط قبل تشغيل
            التطبيق. ويتم تطبيق الفحوصات نفسها بواسطة
            <code>Validator.validate()</code> و<code>Validator.object()</code>.
          </P>
          <ul className="docs-list">
            <li>
              يجب أن يختار كل حقل <code>required()</code> أو
              <code>nullable()</code> أو <code>optional()</code>.
            </li>
            <li>
              لا تُقبل <code>email()</code> إلا عندما يحتوي اسم الخاصية على
              <code>email</code>، دون مراعاة حالة الأحرف.
            </li>
            <li>
              لا تُقبل <code>confirmed()</code> إلا على خاصية اسمها
              <code>password</code>.
            </li>
            <li>يجب أن تحتوي كل خاصية في المخطط على منشئ Validator.</li>
          </ul>

          <H>InferSchema</H>
          <P>
            استخدم <code>InferSchema</code> للحصول على نوع TypeScript الذي يمثله
            المخطط. وهذا يمنع الحاجة إلى صيانة واجهة منفصلة يدوياً قد تصبح غير
            متوافقة مع قواعد التحقق الخاصة بك.
          </P>
          <div dir="ltr">
            <Code>{`import type { InferSchema } from 'lykosjs'

export const CreateUserRule = defineSchema({
  name: Validator.string(2, 50).required(),
  email: Validator.text().email().required(),
  age: Validator.number(18, 120).optional(),
})

export type CreateUserInput = InferSchema<typeof CreateUserRule>`}</Code>
          </div>
          <P>
            يتم استنتاج النوع الناتج من نوع قيمة المنشئ وقاعدة وجود الحقل.
            تستنتج حقول التاريخ إلى <code>Date</code>، وتستنتج مصفوفات Enum إلى
            اتحاد من قيمها النصية، كما تستنتج الكائنات المتداخلة بنية خصائصها
            الخاصة.
          </P>

          <H>التحقق من البيانات</H>
          <P>
            استدعِ <code>Validator.validate(data, schema)</code> للتحقق من كائن
            غير موثوق وفقاً لمخطط محدد. تعيد الدالة اتحاداً مميزاً يوضح ما إذا
            كانت عملية التحقق قد نجحت.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تحقق دائماً من <code>result.valid</code> قبل الوصول إلى
            <code>result.data</code>. تقوم TypeScript بتضييق نوع النتيجة
            تلقائياً: يحتوي الفرع الناجح على <code>data</code>، بينما يحتوي
            الفرع الفاشل على <code>errors</code>.
          </P>
          <P>
            يتم تجميع المخطط عند استخدامه لأول مرة، ويتم تخزين خطة التجميع
            مؤقتاً لهذا الكائن من المخطط. لذلك فإن إعادة استخدام كائن المخطط
            نفسه عبر الطلبات تتجنب تكرار أعمال الإعداد.
          </P>

          <H>أنواع نتائج التحقق</H>
          <P>
            نتيجة التحقق عبارة عن اتحاد مميز. وتُستخدم الخاصية
            <code>valid</code> للتمييز بين فروع النتيجة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            عند النجاح، تحتوي <code>data</code> على الكائن الذي تم التحقق منه
            وتحويله. وعند الفشل، تحتوي <code>errors</code> على رسائل التحقق
            المصنفة حسب مسار الحقل.
          </P>
          <div dir="ltr">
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
          </div>
          <Note title="لا توجد data في نتائج التحقق الفاشلة" type="warning">
            لا تصل إلى <code>result.data</code> قبل التحقق من
            <code>result.valid</code>. لا يحتوي فرع الفشل عمداً على خاصية data.
          </Note>

          <H>أخطاء التحقق</H>
          <P>
            يتم تمثيل الأخطاء بسجل تكون فيه كل قيمة مفتاحاً لمسار الحقل المتأثر،
            وتكون قيمته مصفوفة من الرسائل. تستخدم الحقول المتداخلة مسارات مفصولة
            بنقاط.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            قد يحتوي الحقل على عدة رسائل خطأ عند فشل عدة فحوصات. وتتوقف فحوصات
            الحقل الأخرى عند فشل شرط الوجود. كما تتوقف الفحوصات التي تتطلب نوعاً
            محدداً عند فشل التحقق من النوع.
          </P>
          <P>
            تختلف تعريفات المخطط غير الصالحة ومدخلات التحقق غير الصالحة عن حالات
            فشل التحقق العادية للحقول. فعلى سبيل المثال، قد يؤدي تمرير إدخال ليس
            كائناً أو استخدام مخطط غير صالح إلى رمي
            <code>TypeError</code> بدلاً من إرجاع <code>valid: false</code>.
          </P>

          <H>رسائل الخطأ الافتراضية</H>
          <P>
            يتم إنشاء الرسائل التالية بواسطة قواعد التحقق، حيث يشير
            <code>{"<field>"}</code> إلى مسار الحقل الكامل.
          </P>
          <ul className="docs-list">
            <li>
              <code>required()</code> — <code>{"<field> is required"}</code>
            </li>
            <li>
              عدم تطابق النوع — <code>{"<field> must be a string"}</code> أو
              <code>a number</code> أو <code>a boolean</code> أو
              <code>an array</code> أو <code>a valid date</code> أو
              <code>an object</code>
            </li>
            <li>
              <code>email()</code> —{" "}
              <code>{"<field> must be a valid email"}</code>
            </li>
            <li>
              <code>url()</code> — <code>{"<field> must be a valid URL"}</code>
              أو <code>{"<field> URL must use http or https"}</code>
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
              <code>{"<field> must be at least N"}</code> /
              <code>{"<field> may not be greater than N"}</code>
            </li>
            <li>
              <code>minLength</code> / <code>maxLength</code> —{" "}
              <code>{"<field> must be at least N characters"}</code> /
              <code>{"<field> may not exceed N characters"}</code>
            </li>
            <li>
              <code>minItems</code> / <code>maxItems</code> —{" "}
              <code>{"<field> must contain at least N items"}</code> /
              <code>{"<field> may not contain more than N items"}</code>
            </li>
          </ul>

          <H>التحقق من أجسام الطلبات</H>
          <P>
            تُعد أجسام الطلبات مدخلات غير موثوقة. اقرأ الجسم باعتباره
            <code>unknown</code>، ثم تحقّق منه، ولا تستخدم النتيجة التي تم
            التحقق منها إلا بعد التأكد من نجاح العملية.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تتوقع الدالة <code>Validator.validate()</code> قيمة من النوع
            <code>Record&lt;string, unknown&gt;</code>. إذا كان الجسم قادماً من{" "}
            <code>ctx.json&lt;unknown&gt;()</code>، فيجب أولاً تضييق نوعه إلى
            كائن قبل تمريره إلى Validator.
          </P>

          <H>التحويلات</H>
          <P>
            تعمل تحويلات النصوص على تطبيع القيم قبل تنفيذ فحوصات التحقق.
            والتحويلات المدعومة هي <code>trim()</code> و<code>lowercase()</code>
            .
          </P>
          <div dir="ltr">
            <Code>{`const AccountRule = defineSchema({
  email: Validator.text().trim().lowercase().email().required(),
})`}</Code>
          </div>
          <P>
            تُنفذ التحويلات دائماً بترتيب ثابت، بغض النظر عن ترتيب ربطها: تتم
            إزالة المسافات أولاً، ثم تحويل النص إلى أحرف صغيرة. وتفحص قواعد
            التحقق مثل <code>email()</code> و<code>url()</code> القيمة بعد
            تحويلها.
          </P>
          <div dir="ltr">
            <Code>{`// Input
{
  email: '  ZEN@EXAMPLE.COM  '
}

// Validated data
{
  email: 'zen@example.com'
}`}</Code>
          </div>
          <P>
            لا يقوم Validator بتعديل كائن الإدخال الأصلي. عندما تتغير قيمة ما
            (بسبب تحويل نصي أو تحويل تاريخ أو تغيير داخل كائن متداخل)، فإنه يعيد
            نسخة سطحية تحتوي على القيمة الجديدة. وإذا لم يحدث أي تغيير، فقد يعيد
            الكائن الأصلي.
          </P>
          <P>
            تنعكس التحويلات المتداخلة أيضاً في الكائن المتداخل المعاد. استخدم
            دائماً <code>result.data</code> بدلاً من الاستمرار في استخدام جسم
            الطلب الأصلي.
          </P>

          <H>سلوك النصوص الفارغة</H>
          <P>
            يتم التعامل مع النص الفارغ أو النص الذي يحتوي على مسافات بيضاء فقط
            باعتباره قيمة مفقودة عند تطبيق قواعد وجود الحقل.
          </P>
          <ul className="docs-list">
            <li>يرفض الحقل المطلوب النصوص الفارغة.</li>
            <li>
              يتجاوز الحقل القابل لقبول null أو الحقل الاختياري فحوصاته المعتادة
              عند تلقي نص فارغ.
            </li>
            <li>
              إذا كان الحقل النصي غير المطلوب يستخدم <code>trim()</code>، فقد
              تُعاد قيمته التي تحتوي على مسافات بيضاء فقط كنص فارغ بعد التحويل.
            </li>
          </ul>
          <div dir="ltr">
            <Code>{`const Rule = defineSchema({
  requiredName: Validator.text().required(),
  optionalName: Validator.text().trim().optional(),
})

// requiredName: '   ' -> validation error
// optionalName: '   ' -> transformed to ''`}</Code>
          </div>

          <H>أخطاء التحقق المتداخلة</H>
          <P>
            يتحقق التحقق من الكائنات المتداخلة بشكل متكرر من خصائصها المعلنة.
            ويتم الإبلاغ عن كل خطأ متداخل باستخدام المسار الكامل للخاصية
            انطلاقاً من الكائن الجذر.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يُعد تنسيق المسار هذا مفيداً عند ربط أخطاء التحقق بحقول النماذج
            المتداخلة أو عند إنشاء استجابة API منظمة.
          </P>

          <H>إعداد رسائل الأخطاء</H>
          <P>
            توفر Validator الدالة <code>Validator.configure()</code> لتمرير مثيل
            من <code>ErrorMessages</code>. هذا الإعداد ثابت ومشترك بين جميع
            استخدامات صنف Validator.
          </P>
          <div dir="ltr">
            <Code>{`Validator.configure(errorMessages)`}</Code>
          </div>
          <P>
            يستخدم Validator مزود رسائل الأخطاء المُعد عند تجميع تعريفات المخطط
            غير الصالحة، مثل الحقل الذي يجمع بين قواعد وجود متعارضة. أما رسائل
            التحقق من الحقول فيتم إنشاؤها بواسطة قواعد التحقق نفسها. وبما أن
            المخطط يتم تجميعه مرة واحدة وتخزينه مؤقتاً، استدعِ
            <code>Validator.configure()</code> قبل التحقق باستخدام المخطط إذا
            كان تطبيقك يحتاج إلى رسائل مخصصة لأخطاء تعريف المخطط.
          </P>

          <H>أخطاء TypeScript الشائعة</H>
          <P>
            تستخدم الواجهة المتسلسلة حالة TypeScript لتقييد العمليات غير
            الصالحة. توضح الأمثلة التالية الأخطاء الشائعة والبدائل الصحيحة لها.
          </P>

          <H>عدم تحديد قاعدة لوجود الحقل</H>
          <div dir="ltr">
            <Code>{`// Incorrect: presence is still unset
const Rule = defineSchema({
  name: Validator.text(),
})

// Correct
const Rule = defineSchema({
  name: Validator.text().required(),
})`}</Code>
          </div>

          <H>الجمع بين قواعد الوجود</H>
          <div dir="ltr">
            <Code>{`// Incorrect: mutually exclusive rules
Validator.text().required().nullable()

// Incorrect: optional and required cannot coexist
Validator.text().optional().required()

// Correct: select one
Validator.text().required()
Validator.text().nullable()
Validator.text().optional()`}</Code>
          </div>

          <H>استخدام قاعدة مع نوع غير مناسب</H>
          <div dir="ltr">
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
          </div>

          <H>تطبيق القاعدة نفسها مرتين</H>
          <div dir="ltr">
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
          </div>

          <H>الجمع بين email() وurl()</H>
          <div dir="ltr">
            <Code>{`// Incorrect: these rules conflict
Validator.text().email().url()

// Correct: choose the intended format
Validator.text().email().required()
Validator.text().url().required()`}</Code>
          </div>

          <H>استخدام email() مع اسم خاصية غير مناسب</H>
          <div dir="ltr">
            <Code>{`// Incorrect: property name does not contain "email"
const Rule = defineSchema({
  contact: Validator.text().email().required(),
})

// Correct
const Rule = defineSchema({
  contactEmail: Validator.text().email().required(),
})`}</Code>
          </div>

          <H>استخدام confirmed() مع حقل آخر</H>
          <div dir="ltr">
            <Code>{`// Incorrect
const Rule = defineSchema({
  pin: Validator.text().confirmed().required(),
})

// Correct
const Rule = defineSchema({
  password: Validator.text().confirmed().required(),
  passwordConfirmation: Validator.text().required(),
})`}</Code>
          </div>

          <H>تمرير معاملات غير مكتملة إلى number أو array</H>
          <div dir="ltr">
            <Code>{`// Incorrect: only one argument
Validator.number(1)
Validator.array(1)

// Correct
Validator.number()
Validator.number(1, 100)

Validator.array()
Validator.array(1, 10)`}</Code>
          </div>
          <P>
            يتم رفض تمرير معامل واحد بواسطة TypeScript، كما يؤدي إلى رمي خطأ
            أثناء التشغيل عند استخدام JavaScript العادي. استخدم إما عدم تمرير أي
            معاملات أو تمرير معاملي النطاق معاً.
          </P>

          <H>حدود غير صالحة</H>
          <div dir="ltr">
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
          </div>
          <P>
            يجب أن تكون حدود الطول وعدد العناصر أعداداً صحيحة غير سالبة. كما يجب
            أن تكون الحدود الدنيا والعليا الرقمية أرقاماً محدودة. ولا يمكن أن
            يتجاوز الحد الأدنى الحد الأعلى المقابل له.
          </P>

          <H>الوصول إلى بيانات التحقق دون تضييق النوع</H>
          <div dir="ltr">
            <Code>{`// Incorrect: data is not available on every result branch
const result = Validator.validate(body, CreateUserRule)
console.log(result.data.name)

// Correct
if (result.valid) {
  console.log(result.data.name)
} else {
  console.log(result.errors)
}`}</Code>
          </div>

          <H>استخدام جسم الطلب الأصلي بعد التحقق</H>
          <div dir="ltr">
            <Code>{`// Incorrect: this may contain unnormalized values
const result = Validator.validate(body, CreateUserRule)

if (!result.valid) {
  return reply.UnprocessableContent(result.errors)
}

return reply.OK({ email: body.email })

// Correct: use the validated output
return reply.OK({ email: result.data.email })`}</Code>
          </div>

          <H>استثناءات التحقق مقابل حالات فشل التحقق</H>
          <P>
            تؤدي حالات فشل التحقق العادية للحقول إلى إرجاع
            <code>{"{ valid: false, errors }"}</code>. ولا تقوم تلقائياً برمي
            استثناء أو إنشاء استجابة HTTP. يحدد معالج المسار كيفية إرجاع هذه
            الأخطاء.
          </P>
          <P>
            قد تؤدي بعض المدخلات غير الصالحة إلى أخطاء برمجية أو أخطاء في
            الإعداد، وبالتالي قد ترمي استثناءً بدلاً من ذلك. تشمل الأمثلة إدخال
            تحقق ليس كائناً، أو مخططاً غير صالح، أو خاصية في المخطط ليست
            Validator، أو قواعد مكررة، أو حدوداً غير صالحة، أو قواعد منشئ
            متعارضة.
          </P>
          <div dir="ltr">
            <Code>{`const result = Validator.validate(body, CreateUserRule)

if (!result.valid) {
  return reply.UnprocessableContent({ errors: result.errors })
}

return reply.Created(result.data)`}</Code>
          </div>

          <H>مثال كامل</H>
          <P>
            يجمع المثال التالي بين المخططات المتداخلة وقيم Enum والتواريخ
            والتحويلات والحقول الاختيارية والتحقق من الطلبات ضمن مسار واحد.
          </P>
          <div dir="ltr">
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
          </div>

          <H>أفضل الممارسات</H>
          <ul className="docs-list">
            <li>
              عرّف المخططات خارج معالجات المسارات وأعد استخدامها بدلاً من إعادة
              إنشائها مع كل طلب. يتم تجميع كائن المخطط مرة واحدة وتخزينه مؤقتاً.
            </li>
            <li>
              استخدم <code>ctx.json&lt;unknown&gt;()</code> لقراءة مدخلات JSON
              غير الموثوقة بدلاً من افتراض أن الطلب تم التحقق منه مسبقاً.
            </li>
            <li>
              ضيّق نوع جسم الطلب إلى كائن قبل استدعاء
              <code>Validator.validate()</code>.
            </li>
            <li>
              استخدم <code>defineSchema()</code> لاكتشاف أسماء الحقول غير
              الصالحة وإعدادات المنشئات غير المكتملة أثناء الترجمة.
            </li>
            <li>
              استخدم <code>InferSchema</code> للحفاظ على تزامن أنواع التطبيق مع
              مخططاته.
            </li>
            <li>
              ضيّق نوع النتيجة دائماً باستخدام <code>result.valid</code>
              قبل الوصول إلى <code>result.data</code>.
            </li>
            <li>
              استخدم <code>result.data</code> بعد التحقق للحفاظ على القيم التي
              تمت تسويتها وتحويلها.
            </li>
            <li>
              يُفضّل تمرير النطاقات إلى <code>string()</code> و
              <code>number()</code> و<code>array()</code> عندما يكون الحدان
              معروفين.
            </li>
            <li>
              تذكّر أن التحقق من المصفوفات يفحص المصفوفة وطولها، وليس أنواع
              عناصرها الفردية.
            </li>
            <li>
              استخدم معلومات المنطقة الزمنية الصريحة مع نصوص التاريخ والوقت.
            </li>
            <li>
              تعامل مع أخطاء المخطط والمدخلات التي يتم رميها بشكل منفصل عن حالات
              فشل التحقق العادية.
            </li>
          </ul>

          <Note title="التحقق ليس بديلاً عن التفويض" type="info">
            يضمن التحقق أن البيانات الواردة تطابق المخطط المتوقع. لكنه لا يحدد
            ما إذا كان المستخدم الحالي مخولاً بتنفيذ عملية أو الوصول إلى مورد.
            احتفظ بعمليات المصادقة والتفويض وفحوصات قواعد العمل ضمن الطبقات
            المناسبة لها.
          </Note>
        </>
      </div>
    ),
  },

  errors: {
    title: "معالجة الأخطاء",
    eyebrow: "المفاهيم الأساسية",
    description:
      "تعامل مع حالات فشل HTTP المتوقعة باستخدام استثناءات منظّمة، وحافظ على الأخطاء غير المتوقعة داخل التطبيق ضمن نطاق موحّد لمعالجة الأخطاء.",
    body: (
      <div dir="rtl">
        <>
          <H>مقدمة</H>
          <P>
            يوفر LykosJS نظاماً لمعالجة الأخطاء، يتيح تمثيل حالات فشل HTTP
            المتوقعة والتعامل مع أخطاء التطبيق غير المتوقعة. بدلاً من إنشاء
            استجابة خطأ HTTP يدوياً في كل مسار، يمكنك إطلاق استثناء وترك نطاق
            معالجة الأخطاء في الإطار يتولى معالجته.
          </P>
          <P>
            يتضمن نظام الأخطاء صنفين من الاستثناءات:
            <code>HttpError</code> لأخطاء HTTP البسيطة، و
            <code>HttpException</code> للاستثناءات المنظّمة التي تدعم رموز
            الأخطاء، والبيانات المخصصة، وقواعد إظهار الأخطاء، والأسباب الأصلية،
            وخيارات تتبع المكدس.
          </P>
          <P>
            يوفر الإطار أيضاً أصناف استثناءات جاهزة لحالات HTTP الشائعة،
            بالإضافة إلى <code>isHttpException()</code>
            للتعرّف بأمان على استثناءات HTTP المنظّمة.
          </P>

          <H>كيف تعمل معالجة الأخطاء</H>
          <P>
            عندما يتم إطلاق خطأ أثناء معالجة طلب، يلتقطه خادم HTTP ويمرره إلى
            معالج الأخطاء. يحدد معالج الأخطاء نوع الاستجابة التي يجب إنشاؤها
            بناءً على نوع الخطأ.
          </P>
          <div dir="ltr">
            <Code>{`async findOne(userId: string) {
 const user = await this.db.findById(userId)

if(!user) {
 throw new NotFoundException('User not found')
}

return { user }
}`}</Code>
          </div>
          <P>
            في هذا المثال، يطلق المسار استثناء
            <code>NotFoundException</code>
            عندما لا يكون المستخدم المطلوب موجوداً. لا تتم معالجة الاستثناء داخل
            المسار، بل ينتقل إلى نطاق معالجة الأخطاء الخاص بخادم HTTP.
          </P>
          <P>
            يمرر الخادم الخطأ الذي تم إطلاقه إلى{" "}
            <code>ErrorHandler.handle()</code>، والتي تحوّل الأخطاء المعروفة إلى
            استجابة HTTP.
          </P>

          <H>ErrorHandler</H>
          <P>
            تُعد <code>ErrorHandler.handle(error)</code> الدالة المركزية لمعالجة
            الأخطاء. تستقبل قيمة من النوع <code>unknown</code> لأن JavaScript
            تسمح بإطلاق قيم ليست بالضرورة مثيلات من <code>Error</code>.
          </P>
          <div dir="ltr">
            <Code>{`ErrorHandler.handle(error: unknown): Response`}</Code>
          </div>
          <P>يتعامل التنفيذ الحالي مع الأخطاء باستخدام مسارين:</P>
          <ul className="docs-list">
            <li>
              إذا كان الخطأ مثيلاً من <code>HttpError</code>، يعيد المعالج
              استجابة JSON تحتوي على رسالة الخطأ، ويستخدم قيمة{" "}
              <code>status</code> الخاصة به كحالة HTTP.
            </li>
            <li>
              بالنسبة إلى أي قيمة أخرى، يسجل المعالج الخطأ غير المتوقع على
              الخادم، ويعيد استجابة عامة من نوع
              <code>500 Internal Server Error</code>.
            </li>
          </ul>
          <div dir="ltr">
            <Code>{`// HttpError
{
  "error": "User not found"
}

// Unexpected error
{
  "error": "Internal Server Error"
}`}</Code>
          </div>
          <Note title="لا يتم إظهار الأخطاء غير المتوقعة" type="warning">
            يتم تسجيل الأخطاء غير المتوقعة على الخادم، لكن لا تتم إعادة رسائلها
            الأصلية أو تتبعات المكدس الخاصة بها إلى العميل. لا يتلقى العميل سوى
            الرسالة العامة
            <code>Internal Server Error</code>.
          </Note>

          <H>HttpError</H>
          <P>
            يُعد <code>HttpError</code> الصنف الأساسي لأخطاء HTTP. استخدمه عندما
            تحتاج إلى ربط رسالة خطأ بحالة HTTP دون الحاجة إلى رمز خطأ منظّم أو
            بيانات إضافية.
          </P>
          <div dir="ltr">
            <Code>{`import { HttpError } from 'lykosjs'

throw new HttpError(404, 'User not found')`}</Code>
          </div>
          <P>يستقبل المُنشئ وسيطتين:</P>
          <ul className="docs-list">
            <li>
              <code>status: number</code> — رمز حالة HTTP.
            </li>
            <li>
              <code>message: string</code> — رسالة الخطأ.
            </li>
          </ul>
          <div dir="ltr">
            <Code>{`class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  )
}`}</Code>
          </div>
          <P>
            يرث هذا الصنف من الصنف الأصلي <code>Error</code> في JavaScript. يتم
            تعيين قيمة <code>name</code> إلى <code>HttpError</code>، وتكون حالة
            HTTP متاحة من خلال الخاصية للقراءة فقط
            <code>status</code>.
          </P>
          <P>
            عندما تستقبل <code>ErrorHandler.handle()</code> خطأ من نوع
            <code>HttpError</code>، فإنها تعيد بنية JSON التالية:
          </P>
          <div dir="ltr">
            <Code>{`{
  "error": "User not found"
}`}</Code>
          </div>
          <P>
            يتم تحديد حالة استجابة HTTP من خلال
            <code>error.status</code>. لا يضيف
            <code>ErrorHandler</code> الحالي خاصية <code>statusCode</code> أو{" "}
            <code>code</code> إلى جسم هذه الاستجابة.
          </P>

          <H>HttpException</H>
          <P>
            يُعد <code>HttpException</code> صنف استثناءات HTTP المنظّمة. يوفر
            تحكماً أكبر من <code>HttpError</code>
            من خلال دعمه لرمز الحالة، ورمز خطأ قابل للقراءة آلياً، وبيانات
            استجابة مخصصة، وقواعد إظهار الأخطاء، وبيانات وصفية اختيارية للخطأ.
          </P>
          <div dir="ltr">
            <Code>{`import { HttpException } from 'lykosjs'

throw new HttpException(
  409,
  'ACCOUNT_CONFLICT',
  {
    message: 'An account with this email already exists',
    field: 'email',
  },
)`}</Code>
          </div>
          <P>يستقبل المُنشئ أربع وسيطات:</P>
          <ul className="docs-list">
            <li>
              <code>statusCode: number</code> — رمز حالة HTTP.
            </li>
            <li>
              <code>code: string</code> — معرّف خطأ قابل للقراءة آلياً.
            </li>
            <li>
              <code>input: ErrorInput</code> — نص أو بيانات خطأ مخصصة.
            </li>
            <li>
              <code>options?: ExceptionOptions</code> — إعدادات اختيارية للسبب
              الأصلي وتتبع المكدس.
            </li>
          </ul>
          <P>
            يرث هذا الاستثناء من الصنف الأصلي <code>Error</code>. يتم تعيين قيمة{" "}
            <code>name</code> إلى اسم الصنف الفرعي الفعلي، أو إلى{" "}
            <code>HttpException</code> عند إنشاء مثيل منه مباشرة.
          </P>

          <H>ErrorInput</H>
          <P>
            يحدد النوع <code>ErrorInput</code> تنسيقات الإدخال المدعومة
            للاستثناءات المنظّمة.
          </P>
          <div dir="ltr">
            <Code>{`type ErrorResponse = Record<string, unknown>

type ErrorInput =
  | string
  | ErrorResponse`}</Code>
          </div>
          <P>
            يمكنك تمرير رسالة نصية بسيطة أو كائن يحتوي على رسالة وخصائص إضافية.
          </P>
          <div dir="ltr">
            <Code>{`// String input
throw new NotFoundException('User not found')

// Object input
throw new NotFoundException({
  message: 'User not found',
  resource: 'user',
  resourceId: 'user_123',
})`}</Code>
          </div>
          <P>
            عند تمرير كائن، يتم الاحتفاظ بخصائصه الإضافية ضمن بيانات الاستجابة
            الداخلية للاستثناء. تتم معالجة الخاصية <code>message</code> وتوحيدها
            لضمان احتوائها دائماً على نص صالح وغير فارغ.
          </P>

          <H>توحيد الرسالة</H>
          <P>
            تقوم الاستثناءات المنظّمة بتوحيد بيانات الإدخال قبل إنشاء الاستثناء.
            يضمن ذلك أن يحتوي الاستثناء الناتج دائماً على رسالة صالحة للاستخدام.
          </P>
          <ul className="docs-list">
            <li>يتم استخدام النص غير الفارغ كرسالة.</li>
            <li>
              إذا كان النص فارغاً أو يحتوي على مسافات بيضاء فقط، يتم استخدام
              الرسالة الافتراضية للاستثناء.
            </li>
            <li>
              عند تمرير كائن، يتم استخدام قيمة <code>message</code> الصالحة، مع
              الاحتفاظ بخصائصه الأخرى.
            </li>
            <li>
              إذا لم يحتوِ الكائن على رسالة صالحة للاستخدام، يتم استخدام الرسالة
              الافتراضية للاستثناء.
            </li>
            <li>
              إذا كانت قيمة الإدخال <code>null</code> أو
              <code>undefined</code>، يتم استخدام الرسالة الافتراضية.
            </li>
          </ul>
          <div dir="ltr">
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
          </div>
          <P>
            بالنسبة إلى الاستثناءات الجاهزة، يتم توفير الرسالة الاحتياطية من
            خلال صنف الاستثناء نفسه. أما عند إنشاء
            <code>HttpException</code> مباشرة، فتكون القيمة الاحتياطية هي رمز
            الخطأ <code>code</code>.
          </P>

          <H>خصائص الاستثناءات المنظّمة</H>
          <P>
            يوفر كل <code>HttpException</code> الخصائص التالية للقراءة فقط:
          </P>
          <ul className="docs-list">
            <li>
              <code>statusCode: number</code> — حالة HTTP المرتبطة بالاستثناء.
            </li>
            <li>
              <code>code: string</code> — رمز الخطأ القابل للقراءة آلياً.
            </li>
            <li>
              <code>
                response: ErrorResponse & {"{"} message: string {"}"}
              </code>{" "}
              — بيانات الاستجابة الكاملة والموحّدة التي يوفرها المطوّر.
            </li>
            <li>
              <code>expose: boolean</code> — يحدد ما إذا كان من الآمن إظهار
              الاستثناء للعميل.
            </li>
            <li>
              <code>cause</code> — خاصية موروثة من صنف Error الأصلي عند توفير
              سبب للخطأ.
            </li>
            <li>
              <code>stack</code> — تتبع مكدس الاستثناء، وفقاً لإعدادات تتبع
              المكدس.
            </li>
          </ul>
          <div dir="ltr">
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
          </div>

          <H>استثناءات HTTP الجاهزة</H>
          <P>
            يوفر LykosJS أصناف استثناءات جاهزة لتسهيل التعامل مع حالات أخطاء
            HTTP الشائعة. ترث هذه الأصناف من
            <code>HttpException</code> وتحدد رمز حالة ثابتاً، ورمز خطأ قابلاً
            للقراءة آلياً، ورسالة افتراضية.
          </P>
          <ul className="docs-list">
            <li>
              <code>BadRequestException</code> — 400،
              <code>BAD_REQUEST</code>.
            </li>
            <li>
              <code>UnauthorizedException</code> — 401،
              <code>UNAUTHORIZED</code>.
            </li>
            <li>
              <code>ForbiddenException</code> — 403،
              <code>FORBIDDEN</code>.
            </li>
            <li>
              <code>NotFoundException</code> — 404،
              <code>NOT_FOUND</code>.
            </li>
            <li>
              <code>MethodNotAllowedException</code> — 405،
              <code>METHOD_NOT_ALLOWED</code>.
            </li>
            <li>
              <code>ConflictException</code> — 409،
              <code>CONFLICT</code>.
            </li>
            <li>
              <code>UnprocessableEntityException</code> — 422،
              <code>UNPROCESSABLE_ENTITY</code>.
            </li>
            <li>
              <code>TooManyRequestsException</code> — 429،
              <code>TOO_MANY_REQUESTS</code>.
            </li>
            <li>
              <code>InternalServerErrorException</code> — 500،
              <code>INTERNAL_SERVER_ERROR</code>.
            </li>
            <li>
              <code>ServiceUnavailableException</code> — 503،
              <code>SERVICE_UNAVAILABLE</code>.
            </li>
          </ul>
          <P>
            تستقبل هذه الأصناف الوسيطات نفسها من نوع
            <code>ErrorInput</code> ووسيطات <code>ExceptionOptions</code>{" "}
            الاختيارية. إذا لم يتم تمرير أي بيانات، يتم استخدام الرسالة
            الافتراضية المحددة مسبقاً للصنف.
          </P>
          <div dir="ltr">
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
          </div>

          <H>بيانات الاستثناء المخصصة</H>
          <P>
            يمكنك إرفاق خصائص إضافية بالاستثناء من خلال تمرير كائن كبيانات
            إدخال. يمكن لهذه الخصائص توفير معلومات منظّمة ومفيدة لعملاء API.
          </P>
          <div dir="ltr">
            <Code>{`throw new UnprocessableEntityException({
  message: 'Validation failed',
  errors: {
    email: ['Email is already in use'],
    username: ['Username is unavailable'],
  },
})`}</Code>
          </div>
          <P>
            بالنسبة إلى أخطاء العميل، تكون البيانات المنظّمة متاحة من خلال{" "}
            <code>toJSON()</code>، إلى جانب الخاصيتين
            <code>statusCode</code> و <code>code</code>.
          </P>
          <div dir="ltr">
            <Code>{`{
  "message": "Validation failed",
  "errors": {
    "email": ["Email is already in use"],
    "username": ["Username is unavailable"]
  },
  "statusCode": 422,
  "code": "UNPROCESSABLE_ENTITY"
}`}</Code>
          </div>

          <H>إظهار الاستثناءات</H>
          <P>
            تتحكم الخاصية <code>expose</code> في معلومات الاستثناء التي يتم
            تضمينها في نتيجة
            <code>toJSON()</code>.
          </P>
          <P>يتم تحديد قيمتها تلقائياً بناءً على رمز الحالة:</P>
          <ul className="docs-list">
            <li>
              رموز الحالة من 400 إلى 499 تجعل قيمة
              <code>expose</code> تساوي <code>true</code>.
            </li>
            <li>
              رموز الحالة الأخرى تجعل قيمة <code>expose</code> تساوي
              <code>false</code>.
            </li>
          </ul>
          <P>
            عندما يكون الاستثناء قابلاً للإظهار، تعيد
            <code>toJSON()</code> البيانات المخصصة الموحّدة، بالإضافة إلى
            <code>statusCode</code> و <code>code</code>. تتم إزالة الخاصية{" "}
            <code>cause</code> من هذه النتيجة.
          </P>
          <P>
            عندما لا يكون الاستثناء قابلاً للإظهار، تعيد
            <code>toJSON()</code>
            رسالة عامة وآمنة بدلاً من بيانات الاستجابة المخصصة الأصلية.
          </P>
          <div dir="ltr">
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
          </div>
          <div dir="ltr">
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
          </div>
          <Note title="لا ترسل error.response مباشرةً" type="warning">
            تحتوي <code>response</code> على كامل البيانات التي وفرها المطوّر،
            والتي قد تتضمن معلومات داخلية. عند استخدام الاستثناءات المنظّمة،
            استخدم <code>toJSON()</code> عندما تحتاج إلى تمثيل آمن قابل للتسلسل.
            لا تكشف عن <code>error.response</code> مباشرةً للعملاء.
          </Note>

          <H>toJSON()</H>
          <P>
            تنتج <code>HttpException.toJSON()</code> كائناً آمناً وقابلاً
            للتسلسل يمثل الخطأ. تكون هذه الدالة مفيدة عندما تحتاج إلى تسلسل
            استثناء دون كشف بيانات الاستجابة الداخلية الخاصة به في أخطاء الخادم.
          </P>
          <div dir="ltr">
            <Code>{`const error = new NotFoundException({
  message: 'User not found',
  resource: 'user',
})

const body = error.toJSON()`}</Code>
          </div>
          <P>
            تعيد الدالة كائناً من النوع <code>ErrorResponse</code>. ويعتمد شكل
            النتيجة على خاصية <code>expose</code> الخاصة بالاستثناء.
          </P>
          <ul className="docs-list">
            <li>
              تحتفظ الاستثناءات القابلة للإظهار برسالتها الموحّدة وخصائصها
              المخصصة الإضافية، ثم تضيف
              <code>statusCode</code> و <code>code</code>.
            </li>
            <li>
              تعيد الاستثناءات غير القابلة للإظهار الرسالة العامة
              <code>Internal Server Error</code> مع رمز الحالة ورمز الخطأ القابل
              للقراءة آلياً.
            </li>
            <li>
              تتم إزالة الخاصية <code>cause</code> من البيانات القابلة للإظهار.
            </li>
          </ul>

          <H>ExceptionOptions</H>
          <P>
            يتيح كائن <code>ExceptionOptions</code> الاختياري إعداد السبب الأصلي
            للخطأ وسلوك تتبع المكدس.
          </P>
          <div dir="ltr">
            <Code>{`interface ExceptionOptions {
  cause?: unknown
  stack?: boolean
}`}</Code>
          </div>

          <H>cause</H>
          <P>
            استخدم <code>cause</code> للاحتفاظ بالخطأ الأصلي الذي أدى إلى حدوث
            استثناء HTTP. يكون ذلك مفيداً عند تحويل خطأ منخفض المستوى إلى
            استثناء HTTP على مستوى التطبيق، دون فقدان معلومات التشخيص الأساسية.
          </P>
          <div dir="ltr">
            <Code>{`try {
  await database.users.findById(userId)
} catch (cause) {
  throw new InternalServerErrorException(
    'Unable to retrieve user',
    { cause },
  )
}`}</Code>
          </div>
          <P>
            تكون القيمة الأصلية متاحة من خلال الخاصية الأصلية
            <code>error.cause</code>. وهي مخصصة لأغراض التشخيص على الخادم، ولا
            يتم تضمينها مطلقاً في نتيجة <code>toJSON()</code> الموجهة إلى العميل
            للاستثناءات المنظّمة.
          </P>
          <P>
            يمكن أن تكون قيمة السبب أي نوع من القيم، لأن نوعها في TypeScript هو
            <code>unknown</code>. لا تفترض أنها دائماً مثيل من{" "}
            <code>Error</code>.
          </P>

          <H>stack</H>
          <P>
            استخدم خيار <code>stack</code> للتحكم في الاحتفاظ بتتبع المكدس الذي
            تم التقاطه للاستثناء.
          </P>
          <ul className="docs-list">
            <li>
              إذا كانت قيمة <code>stack</code> هي <code>true</code>، يتم
              الاحتفاظ بتتبع المكدس الذي تم التقاطه.
            </li>
            <li>
              إذا كانت قيمة <code>stack</code> هي <code>false</code>، يتم
              استبدال المكدس بترويسة
              <code>Name: message</code> الخاصة بالاستثناء.
            </li>
            <li>
              إذا لم يتم تمرير الخيار، تحتفظ استثناءات 5xx بتتبع المكدس
              افتراضياً، بينما تستخدم الحالات الأخرى تتبع المكدس المختصر.
            </li>
          </ul>
          <div dir="ltr">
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
          </div>
          <P>
            يؤدي تعطيل تتبع المكدس إلى تجنب التنسيق الكسول لإطارات المكدس التي
            تم التقاطها. لكنه لا يزيل رسالة الاستثناء أو رمز الحالة أو الخصائص
            المنظّمة الأخرى.
          </P>

          <H>isHttpException()</H>
          <P>
            استخدم <code>isHttpException()</code> للتعرّف على استثناءات HTTP
            المنظّمة عندما يكون نوع قيمة الخطأ هو
            <code>unknown</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            هذه الدالة هي أداة للتحقق من النوع في TypeScript. عندما تعيد
            <code>true</code>، يقوم TypeScript بتضييق نوع القيمة إلى
            <code>HttpException</code>.
          </P>
          <P>
            داخلياً، تحمل الاستثناءات المنظّمة علامة خاصة مبنية على رمز خاص
            باستخدام <code>Symbol.for()</code>. تتحقق هذه الدالة من تلك العلامة
            بدلاً من الاعتماد فقط على
            <code>instanceof</code>. يتيح ذلك التعرّف على الاستثناءات التي تحمل
            العلامة نفسها حتى عند وجود نسخ مكررة من الحزمة.
          </P>
          <Note title="HttpError و HttpException صنفان مختلفان" type="warning">
            تتعرف <code>isHttpException()</code> على عائلة الاستثناءات المنظّمة
            <code>HttpException</code>، ولا تتعرف على الصنف الأساسي المنفصل
            <code>HttpError</code>.
          </Note>

          <H>HttpError مقابل HttpException</H>
          <P>
            يمثل كلا الصنفين حالات فشل HTTP، لكنهما يوفران واجهات برمجية مختلفة
            ويتم التعامل معهما بطرق مختلفة من قبل معالج الأخطاء الحالي.
          </P>
          <ul className="docs-list">
            <li>
              يستخدم <code>HttpError</code> الخاصيتين <code>status</code> و
              <code>message</code>. ويتعرف عليه
              <code>ErrorHandler</code> الحالي باستخدام
              <code>instanceof</code>.
            </li>
            <li>
              يستخدم <code>HttpException</code> الخصائص
              <code>statusCode</code> و <code>code</code>، وبيانات استجابة
              منظّمة، والدالة <code>toJSON()</code>.
            </li>
            <li>
              ترث الاستثناءات الجاهزة مثل
              <code>NotFoundException</code> من
              <code>HttpException</code> وليس من <code>HttpError</code>.
            </li>
          </ul>
          <div dir="ltr">
            <Code>{`// Basic HTTP error
throw new HttpError(404, 'User not found')

// Structured HTTP exception
throw new NotFoundException('User not found')`}</Code>
          </div>
          <P>
            لا تفترض أن <code>ErrorHandler.handle()</code> الحالي يعالج كلا
            الصنفين بالطريقة نفسها. يتحقق التنفيذ الخاص به صراحةً من
            <code>error instanceof HttpError</code> فقط. أما جميع الأخطاء
            الأخرى، بما فيها <code>HttpException</code> المنظّمة، فتتبع مسار
            الأخطاء غير المتوقعة ما لم يتم توسيع معالج الأخطاء للتعرف عليها.
          </P>

          <H>الأخطاء غير المتوقعة</H>
          <P>
            تشمل الأخطاء غير المتوقعة حالات فشل قواعد البيانات، وأخطاء البرمجة،
            وفشل استدعاءات الخدمات الخارجية، والاستثناءات الأخرى التي لم يتم
            تمثيلها عمداً كأخطاء HTTP.
          </P>
          <div dir="ltr">
            <Code>{`app.GET('/users', async () => {
  const users = await database.users.findMany()

  return Response.json(users)
})`}</Code>
          </div>
          <P>
            إذا تسببت عملية قاعدة البيانات في إطلاق خطأ، ينتقل الخطأ إلى نطاق
            معالجة الأخطاء الخاص بخادم HTTP. يقوم
            <code>ErrorHandler</code> الحالي بتسجيل الخطأ وإعادة استجابة عامة
            بحالة 500.
          </P>
          <P>
            تجنب إعادة رسائل الاستثناءات الداخلية أو استعلامات SQL أو سلاسل
            اتصال قواعد البيانات أو بيانات الاعتماد أو تتبعات المكدس إلى عملاء
            API. احتفظ بتفاصيل التشخيص ضمن سجلات الخادم.
          </P>

          <H>إطلاق الأخطاء من المعالجات غير المتزامنة</H>
          <P>
            تؤدي الأخطاء التي يتم إطلاقها داخل معالج مسار غير متزامن إلى رفض الـ
            Promise الذي يعيده المعالج. ينتظر خادم HTTP تنفيذ المعالج ويلتقط
            الخطأ الناتج.
          </P>
          <div dir="ltr">
            <Code>{`app.GET('/users/:id', async (ctx) => {
  const user = await users.find(ctx.params.id)

  if (!user) {
    throw new NotFoundException('User not found')
  }

  return Response.json(user)
})`}</Code>
          </div>
          <P>
            لست بحاجة إلى تغليف كل استثناء متوقع داخل
            <code>try/catch</code> محلي إذا كنت تريد أن يصل إلى نطاق معالجة
            الأخطاء الخاص بالإطار.
          </P>
          <P>
            استخدم <code>try/catch</code> محلياً عندما تحتاج إلى التعافي من خطأ،
            أو تحويله إلى استثناء آخر، أو تنفيذ عمليات تنظيف إضافية.
          </P>

          <H>الاحتفاظ بالسبب الأصلي</H>
          <P>
            عند تحويل خطأ إلى استثناء آخر، مرّر الخطأ الأصلي من خلال خيار{" "}
            <code>cause</code>. يحافظ ذلك على العلاقة بين استثناء HTTP عالي
            المستوى والخطأ منخفض المستوى الذي تسبب فيه.
          </P>
          <div dir="ltr">
            <Code>{`try {
  await paymentProvider.charge(order)
} catch (cause) {
  throw new ServiceUnavailableException(
    'Payment provider is unavailable',
    { cause },
  )
}`}</Code>
          </div>
          <P>
            يستخدم هذا المثال الخطأ الأصلي كمعلومة لأغراض التشخيص، مع تقديم
            رسالة استثناء مضبوطة. لا يتم تضمين السبب في نتيجة
            <code>toJSON()</code> الخاصة بالاستثناء المنظّم.
          </P>

          <H>أخطاء شائعة في TypeScript</H>
          <P>
            تستخدم واجهة معالجة الأخطاء أصنافاً وأسماء خصائص مختلفة. يساعد فهم
            أنواعها على تجنب أخطاء TypeScript الشائعة.
          </P>

          <H>استخدام خاصية الحالة غير الصحيحة</H>
          <div dir="ltr">
            <Code>{`const error = new HttpError(404, 'Not found')

// Correct
error.status

// Incorrect: HttpError does not define statusCode
error.statusCode`}</Code>
          </div>
          <div dir="ltr">
            <Code>{`const error = new NotFoundException('Not found')

// Correct
error.statusCode

// Incorrect: HttpException does not define status
error.status`}</Code>
          </div>

          <H>استخدام isHttpException() مع HttpError</H>
          <div dir="ltr">
            <Code>{`function handle(error: unknown) {
  if (isHttpException(error)) {
    // This branch only identifies HttpException.
  }
}

// Incorrect assumption:
// isHttpException(new HttpError(404, 'Not found'))
// is false.`}</Code>
          </div>
          <P>
            إذا كنت تحتاج إلى التعرّف على كلا الصنفين، فتحقق من كل نوع بشكل
            صريح.
          </P>
          <div dir="ltr">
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
          </div>

          <H>تمرير بيانات استثناء غير صالحة</H>
          <div dir="ltr">
            <Code>{`// Incorrect: input must be a string or error object
new NotFoundException(404)

// Correct
new NotFoundException('User not found')

new NotFoundException({
  message: 'User not found',
  resource: 'user',
})`}</Code>
          </div>

          <H>تمرير الخيارات في موضع غير صحيح</H>
          <div dir="ltr">
            <Code>{`// Incorrect: the second argument is not the options object
new NotFoundException({
  cause: originalError,
})

// Correct: pass options as the second argument
new NotFoundException(
  'Unable to find user',
  { cause: originalError },
)`}</Code>
          </div>

          <H>افتراض أن cause دائماً من النوع Error</H>
          <div dir="ltr">
            <Code>{`function inspectCause(error: HttpException) {
  const cause = error.cause

  // Incorrect: cause is unknown
  // console.log(cause.message)

  // Correct: narrow the value first
  if (cause instanceof Error) {
    console.log(cause.message)
  }
}`}</Code>
          </div>

          <H>استخدام response بدلاً من toJSON()</H>
          <div dir="ltr">
            <Code>{`const error = new InternalServerErrorException({
  message: 'Database connection failed',
  connection: 'primary',
})

// Incorrect: may expose internal details
const body = error.response

// Correct: safe serialized representation
const body = error.toJSON()`}</Code>
          </div>

          <H>افتراض أن القيمة التي تم إطلاقها هي Error</H>
          <div dir="ltr">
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
          </div>

          <H>مثال متكامل</H>
          <P>
            يوضح المثال التالي مساراً يطلق استثناءً منظّماً، ويحتفظ بخطأ قاعدة
            البيانات كسبب أصلي، ويتيح لخادم HTTP معالجة الخطأ ضمن نطاق معالجة
            الأخطاء الخاص به.
          </P>
          <div dir="ltr">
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
          </div>

          <H>أفضل الممارسات</H>
          <ul className="docs-list">
            <li>
              استخدم الاستثناءات الجاهزة عندما تتوافق حالتها ومعناها مع نوع
              الخطأ.
            </li>
            <li>
              استخدم <code>HttpError</code> للأخطاء البسيطة التي تتطلب حالة
              ورسالة فقط، عندما يكون سلوك معالجته كافياً.
            </li>
            <li>
              استخدم الأصناف الفرعية من <code>HttpException</code> المنظّمة
              عندما تحتاج إلى رموز أخطاء أو بيانات مخصصة أو التحكم في إظهار
              الأخطاء أو الاحتفاظ بالسبب الأصلي.
            </li>
            <li>اجعل رسائل الأخطاء آمنة وواضحة ومناسبة للفئة المستهدفة.</li>
            <li>
              احتفظ بالخطأ الأصلي باستخدام <code>cause</code>
              عند تحويل الأخطاء ذات المستوى المنخفض.
            </li>
            <li>
              استخدم <code>isHttpException()</code> لتضييق نوع قيم الاستثناءات
              المنظّمة التي يكون نوعها unknown.
            </li>
            <li>
              استخدم <code>toJSON()</code> بدلاً من كشف بيانات
              <code>response</code> الداخلية.
            </li>
            <li>
              لا تفترض أن <code>HttpError</code> و<code>HttpException</code>{" "}
              قابلان للاستبدال ببعضهما.
            </li>
            <li>
              دع الأخطاء غير المتوقعة تصل إلى نطاق معالجة الأخطاء الخاص بالإطار
              عندما لا تكون هناك حاجة إلى معالجة محلية للتعافي منها.
            </li>
          </ul>

          <Note title="تفصيل مهم حول التنفيذ" type="warning">
            يتعرف <code>ErrorHandler.handle()</code> المقدم حالياً على{" "}
            <code>HttpError</code> فقط. وعلى الرغم من أن أصناف الاستثناءات
            المنظّمة توفر <code>toJSON()</code>و <code>isHttpException()</code>،
            فإنها لم تُدمج بعد ضمن معالج الأخطاء هذا. لذلك، يصل الاستثناء
            <code>NotFoundException</code> الذي يتم إطلاقه إلى مسار الأخطاء غير
            المتوقعة، وينتج عنه استجابة عامة بحالة 500 في التنفيذ الحالي.
          </Note>
        </>
      </div>
    ),
  },

  middleware: {
    title: "الوسائط البرمجية الوسيطة",
    eyebrow: "الوسائط البرمجية الوسيطة",
    description:
      "وسّع عملية معالجة الطلبات باستخدام وسائط برمجية وسيطة قابلة لإعادة الاستخدام، يتم تسجيلها على مستوى التطبيق بالكامل أو على مسارات ومجموعات مسارات محددة.",
    body: (
      <div dir="rtl">
        <>
          <H>نظرة عامة على الوسائط البرمجية الوسيطة</H>
          <P>
            يتم تنفيذ دوال الوسائط البرمجية الوسيطة أثناء معالجة الطلب، ويمكنها
            فحص سياق الطلب، وتنفيذ العمليات، وتعديل تدفق الاستجابة، أو إيقاف
            التنفيذ قبل الوصول إلى معالج المسار.
          </P>
          <H>توقيع الوسائط البرمجية الوسيطة</H>
          <div dir="ltr">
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
          </div>
          <H>تسجيل الوسائط البرمجية الوسيطة</H>
          <div dir="ltr">
            <Code>{`// Global middleware
app.use(loggerMiddleware)

// Route-level middleware
app.GET('/private', handler, auth.middleware)

// Group-level middleware
app.group('/api/admin', configureAdminRoutes, auth.middleware)`}</Code>
          </div>
          <P>
            يتم تسجيل الوسائط البرمجية الوسيطة العامة قبل الوسائط الخاصة
            بالمسارات. يتم تنفيذ الوسائط البرمجية الوسيطة وفق ترتيب تسجيلها،
            ويؤدي استدعاء
            <code>next()</code> إلى متابعة سلسلة التنفيذ.
          </P>
          <H>سلسلة تنفيذ الوسائط البرمجية الوسيطة</H>
          <P>
            يستخدم LykosJS سلسلة تنفيذ للوسائط البرمجية الوسيطة، بحيث يتم تنفيذ
            دوالها بالتتابع. يمكن لكل وسيط برمجي وسيط تمرير التنفيذ إلى الوسيط
            التالي، أو تنفيذ عمليات بعد اكتماله، أو إعادة استجابة مبكراً لإيقاف
            المزيد من التنفيذ.
          </P>
          <P>
            تعرّف على المزيد حول ترتيب التنفيذ وتدفق الطلبات في توثيق{" "}
            <a href="/docs/v1.0.0/middleware-pipeline">
              سلسلة تنفيذ الوسائط البرمجية الوسيطة
            </a>{" "}
            .
          </P>
          <H>الوسائط البرمجية الوسيطة المدمجة</H>
          <div className="docs-feature-grid">
            <article>
              <b>
                <a href="/docs/v1.0.0/cors">CORS</a>
              </b>
              <p>
                <code>corsMiddleware(options)</code> — إعداد الوصول بين المصادر
                المختلفة والتعامل مع طلبات الفحص المسبق.
              </p>
            </article>
            <article>
              <b>
                <a href="/docs/v1.0.0/logger">المسجّل</a>
              </b>
              <p>
                <code>loggerMiddleware</code> — تسجيل الطلبات الواردة وتفاصيل
                التنفيذ.
              </p>
            </article>
            <article>
              <b>
                <a href="/docs/v1.0.0/auth-middleware">المصادقة</a>
              </b>
              <p>
                <code>AuthMiddleware</code> — التحقق من هوية الطلبات باستخدام
                ملفات تعريف الارتباط أو رموز Bearer.
              </p>
            </article>
          </div>
          <Note
            title="سجّل الوسائط البرمجية الوسيطة العامة أولاً"
            type="warning"
          >
            يحتفظ LykosJS بنسخة من قائمة الوسائط البرمجية الوسيطة العامة الحالية
            عند تسجيل كل مسار. استدعِ <code>app.use()</code> قبل تسجيل المسارات
            التي يجب أن تستخدم تلك الوسائط.
          </Note>
        </>
      </div>
    ),
  },

  cors: {
    title: "إعداد CORS",
    eyebrow: "الأمان",
    description:
      "تحكّم في طلبات الوصول بين المصادر المختلفة من خلال إعداد المصادر المسموح بها، وبيانات الاعتماد، وطرق HTTP، والترويسات، والتخزين المؤقت لطلبات الفحص المسبق.",
    body: (
      <div dir="rtl">
        <>
          <H>إعداد CORS</H>
          <P>
            تتحكم CORS (مشاركة الموارد بين المصادر المختلفة) في مصادر المتصفح
            المسموح لها بالوصول إلى واجهة API الخاصة بك. يوفر LykosJS
            <code>corsMiddleware</code> لإعداد سياسات CORS على مستوى التطبيق
            بالكامل من خلال نظام الوسائط البرمجية الوسيطة.
          </P>
          <div dir="ltr">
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
          </div>

          <H>خيارات الإعداد</H>
          <P>
            تستقبل الدالة <code>corsMiddleware</code> كائناً من النوع
            <code>CorsOptions</code>. الخاصية <code>origin</code> مطلوبة، بينما
            بقية الخصائص اختيارية.
          </P>
          <ul className="docs-list">
            <li>
              <strong>origin</strong> — مطلوبة. تقبل مصدراً واحداً، أو مصفوفة من
              المصادر المسموح بها، أو <code>'*'</code> للسماح بأي مصدر.
            </li>
            <li>
              <strong>credentials</strong> — تسمح بطلبات المتصفح التي تتضمن
              بيانات اعتماد من خلال تعيين
              <code>Access-Control-Allow-Credentials</code>. القيمة الافتراضية
              هي <code>false</code>.
            </li>
            <li>
              <strong>methods</strong> — تحدد طرق HTTP المسموح بها لطلبات الوصول
              بين المصادر المختلفة. الطرق الافتراضية هي GET و HEAD و POST و PUT
              و PATCH و DELETE و OPTIONS.
            </li>
            <li>
              <strong>allowedHeaders</strong> — تحدد ترويسات الطلب التي يُسمح
              للمتصفحات باستخدامها. القيم الافتراضية هي
              <code>Content-Type</code> و <code>Authorization</code>.
            </li>
            <li>
              <strong>exposedHeaders</strong> — تحدد ترويسات الاستجابة التي
              يُسمح لكود JavaScript في المتصفح بالوصول إليها. القيمة الافتراضية
              هي مصفوفة فارغة.
            </li>
            <li>
              <strong>maxAge</strong> — تحدد مدة التخزين المؤقت لنتائج الفحص
              المسبق بالثواني من خلال
              <code>Access-Control-Max-Age</code>. القيمة الافتراضية هي{" "}
              <code>86400</code> ثانية.
            </li>
          </ul>

          <H>السماح بمصدر واحد</H>
          <P>
            استخدم نصاً عندما يجب أن تقبل واجهة API الطلبات من مصدر محدد واحد
            للواجهة الأمامية.
          </P>
          <div dir="ltr">
            <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
  }),
)`}</Code>
          </div>

          <H>السماح بعدة مصادر</H>
          <P>
            مرّر مصفوفة عندما تحتاج عدة تطبيقات للواجهة الأمامية إلى الوصول.
            يتحقق الوسيط البرمجي الوسيط من ترويسة <code>Origin</code> الواردة
            بمقارنتها مع القيم المحددة في الإعدادات.
          </P>
          <div dir="ltr">
            <Code>{`app.use(
  corsMiddleware({
    origin: [
      'https://app.example.com',
      'https://admin.example.com',
    ],
  }),
)`}</Code>
          </div>
          <Note title="مطابقة المصدر بدقة" type="info">
            يجب أن يتطابق المصدر الوارد تماماً مع أحد المصادر المحددة في
            الإعدادات. يتضمن المصدر البروتوكول واسم المضيف، والمنفذ عند وجوده.
            على سبيل المثال، يُعد
            <code>http://localhost:3000</code> و
            <code>https://localhost:3000</code> مصدرين مختلفين.
          </Note>

          <H>السماح لجميع المصادر</H>
          <P>
            استخدم <code>'*'</code> عندما تكون واجهة API مخصصة لقبول طلبات
            الوصول بين المصادر المختلفة من أي مصدر، ولا تحتاج إلى طلبات متصفح
            تتضمن بيانات اعتماد.
          </P>
          <div dir="ltr">
            <Code>{`app.use(
  corsMiddleware({
    origin: '*',
  }),
)`}</Code>
          </div>
          <Note
            title="لا يمكن الجمع بين المصدر الشامل وبيانات الاعتماد"
            type="warning"
          >
            يطلق LykosJS خطأ <code>TypeError</code> إذا تم الجمع بين
            <code>origin: '*'</code> و<code>credentials: true</code>. استخدم
            مصدراً محدداً أو قائمة بالمصادر المسموح بها عندما تكون طلبات المتصفح
            التي تتضمن بيانات اعتماد مطلوبة.
          </Note>

          <H>تفعيل بيانات الاعتماد</H>
          <P>
            عيّن <code>credentials: true</code> لإضافة
            <code>Access-Control-Allow-Credentials: true</code> إلى الاستجابات
            الخاصة بالمصادر المسموح بها. يكون ذلك مطلوباً عادةً عندما تستخدم
            طلبات المتصفح ملفات تعريف الارتباط أو بيانات اعتماد أخرى.
          </P>
          <div dir="ltr">
            <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    credentials: true,
  }),
)`}</Code>
          </div>
          <Note title="استخدم المصادر الموثوقة" type="warning">
            تجنب السماح بالوصول من نطاق واسع من المصادر عند تفعيل بيانات
            الاعتماد. حدد فقط مصادر الواجهة الأمامية التي تثق بها.
          </Note>

          <H>إعداد الطرق والترويسات</H>
          <P>
            استخدم <code>methods</code> لتحديد الطرق التي يتم الإعلان عنها من
            خلال
            <code>Access-Control-Allow-Methods</code>، واستخدم
            <code>allowedHeaders</code> لتحديد ترويسات الطلب التي يتم الإعلان
            عنها من خلال <code>Access-Control-Allow-Headers</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تقوم هذه الخيارات بإعداد ترويسات استجابة CORS. لا يتحقق الوسيط
            البرمجي الوسيط بشكل مستقل من كل طريقة واردة أو ترويسة طلب بمقارنتها
            مع هذه القوائم.
          </P>

          <H>إظهار ترويسات الاستجابة</H>
          <P>
            تقيّد المتصفحات ترويسات الاستجابة التي يمكن لكود JavaScript في
            الواجهة الأمامية قراءتها. استخدم <code>exposedHeaders</code> لإتاحة
            ترويسات استجابة إضافية لكود المتصفح.
          </P>
          <div dir="ltr">
            <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    exposedHeaders: [
      'X-Request-Id',
      'X-RateLimit-Remaining',
    ],
  }),
)`}</Code>
          </div>

          <H>طلبات الفحص المسبق</H>
          <P>
            قد ترسل المتصفحات طلب <code>OPTIONS</code> قبل إرسال طلب الوصول
            الفعلي بين المصادر المختلفة. يُعرف هذا باسم طلب الفحص المسبق لـ
            CORS. يتعامل LykosJS مع الطلبات التي تستخدم طريقة
            <code>OPTIONS</code> مباشرةً داخل الوسيط البرمجي الوسيط.
          </P>
          <div dir="ltr">
            <Code>{`app.use(
  corsMiddleware({
    origin: 'https://app.example.com',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 3600,
  }),
)`}</Code>
          </div>
          <P>
            يعيد الوسيط البرمجي الوسيط استجابة
            <code>204 No Content</code> لكل طلب <code>OPTIONS</code> يستقبله،
            دون استدعاء الوسيط البرمجي الوسيط التالي أو متابعة معالجة المسار.
            بالنسبة إلى المصادر المسموح بها، يتضمن الاستجابة ترويسات CORS
            المحددة في الإعدادات.
          </P>
          <P>
            يتحكم الخيار <code>maxAge</code> في المدة التي يمكن للمتصفحات خلالها
            تخزين نتيجة الفحص المسبق مؤقتاً، بالثواني. على سبيل المثال، تمثل
            القيمة <code>3600</code> ساعة واحدة.
          </P>

          <H>الإعدادات الافتراضية</H>
          <P>
            عند عدم تحديد الخصائص الاختيارية، يستخدم LykosJS القيم الافتراضية
            التالية:
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            لا يحتوي الخيار <code>origin</code> على قيمة افتراضية، ويجب توفيره
            دائماً.
          </P>

          <H>التحقق من صحة الخيارات</H>
          <P>
            يتحقق LykosJS من عدة قيود على الإعدادات عند إنشاء
            <code>corsMiddleware</code>:
          </P>
          <ul className="docs-list">
            <li>
              لا يمكن الجمع بين <code>origin: '*'</code> و
              <code>credentials: true</code>.
            </li>
            <li>
              يجب أن تكون <code>methods</code> مصفوفة غير فارغة.
            </li>
            <li>
              يجب أن تكون <code>allowedHeaders</code> و
              <code>exposedHeaders</code> مصفوفتين.
            </li>
            <li>
              يجب أن تكون <code>maxAge</code> عدداً صحيحاً غير سالب.
            </li>
          </ul>

          <H>أخطاء شائعة</H>
          <P>
            تجنب الإعدادات التالية لأنها تخالف الخيارات التي يدعمها الوسيط
            البرمجي الوسيط، أو قد لا تنتج سياسة CORS المطلوبة.
          </P>
          <div dir="ltr">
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
          </div>

          <Note title="CORS ليست نظام مصادقة" type="warning">
            تُعد CORS آلية أمان خاصة بالمتصفحات، وليست نظاماً للمصادقة أو
            التفويض. فهي لا تمنع عملاء HTTP المباشرين أو السكربتات أو الخوادم من
            إرسال الطلبات إلى واجهة API الخاصة بك. احرص دائماً على تنفيذ
            المصادقة والتفويض بشكل مستقل وصحيح.
          </Note>
        </>
      </div>
    ),
  },

  logger: {
    title: "مسجّل السجلات",
    eyebrow: "الوسائط البرمجية",
    description:
      "راقب الطلبات الواردة باستخدام وسيط تسجيل السجلات المدمج في LykosJS، أو نفّذ نظام تسجيل مخصص للطلبات في تطبيقك.",
    body: (
      <div dir="rtl">
        <>
          <H>استخدام مسجّل السجلات المدمج</H>
          <P>
            يوفر LykosJS الوسيط <code>loggerMiddleware</code>، وهو وسيط جاهز
            للاستخدام يسجّل معلومات طلبات HTTP في وحدة التحكم. يسجّل طريقة
            الطلب، والمسار، وحالة الاستجابة، والطابع الزمني، ومدة التنفيذ.
          </P>
          <div dir="ltr">
            <Code>{`import { Lykos, loggerMiddleware } from 'lykosjs'

const app = new Lykos()

app.use(loggerMiddleware)

app.GET('/', async (ctx, reply) => {
  return reply.json({ message: 'Welcome to LykosJS 🐺' }, 200)
})`}</Code>
          </div>
          <P>
            سجّل <code>loggerMiddleware</code> باستخدام
            <code>app.use()</code> لتطبيقه بشكل عام على المسارات التي يتم
            تسجيلها بعد ذلك.
          </P>

          <H>فهم مخرجات السجل</H>
          <P>
            ينتج عن كل طلب مكتمل سجل يتضمن الطابع الزمني، وطريقة HTTP، ومسار
            الطلب، وحالة الاستجابة، ومدة التنفيذ.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] 2026-11-26T10:30:00.000Z | GET /users | 200 | 2.45ms
[LykosJS] 2026-11-26T10:30:01.000Z | POST /users | 201 | 5.18ms`}</Code>
          </div>
          <P>
            يستخدم مسجّل السجلات ألوان ANSI في الطرفية للتمييز بين بادئة السجل،
            ومعلومات الطلب، وتفاصيل التوقيت.
          </P>
          <ul className="docs-list">
            <li>
              <strong>الطابع الزمني</strong> — وقت اكتمال الطلب بتنسيق ISO 8601.
            </li>
            <li>
              <strong>الطريقة</strong> — طريقة HTTP المستخرجة من
              <code>ctx.method</code>.
            </li>
            <li>
              <strong>المسار</strong> — مسار الطلب المستخرج من
              <code>ctx.path</code>.
            </li>
            <li>
              <strong>الحالة</strong> — رمز حالة استجابة HTTP.
            </li>
            <li>
              <strong>المدة</strong> — الوقت المستغرق بالمللي ثانية، مع تنسيقه
              إلى منزلتين عشريتين.
            </li>
          </ul>

          <H>تسجيل مسجّل السجلات أولاً</H>
          <P>
            يتم التقاط الوسائط العامة عند تسجيل المسار. لذلك، سجّل مسجّل السجلات
            قبل تعريف المسارات لضمان تضمين هذه المسارات له ضمن سلسلة الوسائط
            الخاصة بها.
          </P>
          <div dir="ltr">
            <Code>{`// 1. Register global middleware
app.use(loggerMiddleware)

// 2. Register routes afterward
app.GET('/users', listUsers)
app.GET('/products', listProducts)
app.POST('/users', createUser)`}</Code>
          </div>
          <Note title="ترتيب تسجيل الوسائط مهم" type="warning">
            المسارات التي يتم تسجيلها قبل <code>app.use(loggerMiddleware)</code>
            لا تحصل على مسجّل السجلات تلقائياً. سجّل الوسائط العامة قبل تسجيل
            المسارات التي تريد استخدامها معها.
          </Note>

          <H>تسجيل الطلبات الفاشلة</H>
          <P>
            يتعامل مسجّل السجلات المدمج مع تنفيذ الطلبات الناجحة والفاشلة على حد
            سواء. إذا قام <code>next()</code> بإلقاء خطأ، يطبع مسجّل السجلات
            رسالة فشل ثم يعيد إلقاء الخطأ الأصلي. كما تستمر كتلة{" "}
            <code>finally</code> في تسجيل معلومات الطلب.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] Request failed. Error: User not found
[LykosJS] 2026-11-26T10:30:02.000Z | GET /users/123 | 500 | 1.82ms`}</Code>
          </div>
          <Note title="حالة الطلب الفاشل" type="info">
            يقوم مسجّل السجلات بتهيئة رمز الحالة إلى <code>500</code>
            ولا يحدّثه إلا عندما يُكمل <code>next()</code> التنفيذ بنجاح مع
            استجابة. إذا ألقى مسار الوسائط خطأ، فستظل الحالة المسجلة{" "}
            <code>500</code>، حتى لو قام معالج أخطاء آخر لاحقاً بإنتاج حالة HTTP
            مختلفة.
          </Note>

          <H>إنشاء مسجّل سجلات مخصص</H>
          <P>
            إذا كنت بحاجة إلى تنسيق سجل مختلف، أو بيانات وصفية إضافية، أو وجهة
            تسجيل أخرى، يمكنك تنفيذ وسيط خاص بك باستخدام النوع{" "}
            <code>ContextMiddleware</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يتيح انتظار <code>next()</code> للوسيط قياس وقت تنفيذ سلسلة الوسائط
            اللاحقة والوصول إلى حالة الاستجابة الناتجة.
          </P>
          <Note title="أعد الاستجابة" type="warning">
            يجب أن يعيد الوسيط المخصص الاستجابة الناتجة عن
            <code>next()</code> حتى تستمر الاستجابة اللاحقة عبر سلسلة الوسائط.
          </Note>

          <H>إرفاق الوسيط بمجموعة أو مسار</H>
          <P>
            يمكنك أيضاً تطبيق وسيط مخصص على مسار محدد أو مجموعة من المسارات
            بدلاً من تسجيله بشكل عام.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يتم تطبيق وسيط المجموعة على المسارات المسجلة داخل تلك المجموعة. أما
            وسيط مستوى المسار فيُطبّق على المسار المقابل له فقط.
          </P>

          <H>الأخطاء الشائعة</H>
          <div dir="ltr">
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
          </div>

          <H>أمان تسجيل السجلات</H>
          <Note title="لا تسجّل المعلومات الحساسة" type="warning">
            تجنّب تسجيل كلمات المرور، وترويسات التفويض، وملفات تعريف الارتباط،
            ورموز الوصول، والأسرار، أو أجسام الطلبات كاملةً. فضّل تسجيل البيانات
            الوصفية للطلب والمعلومات التشخيصية المحددة بعناية.
          </Note>
        </>
      </div>
    ),
  },

  "auth-middleware": {
    title: "المصادقة",
    eyebrow: "الوسائط البرمجية",
    description:
      "احمِ المسارات باستخدام المصادقة المعتمدة على الرموز، سواء عبر ملفات تعريف الارتباط أو رموز Bearer أو باستخدام طريقتَي المصادقة معاً.",
    body: (
      <div dir="rtl">
        <>
          <H>وسيط المصادقة</H>
          <P>
            يوفر LykosJS الصنف <code>AuthMiddleware</code> لمصادقة الطلبات
            الواردة باستخدام رموز الوصول. وهو يدعم المصادقة عبر ملفات تعريف
            الارتباط، أو المصادقة باستخدام رموز Bearer، أو كلتا الطريقتين من
            خلال وضع مصادقة قابل للتهيئة.
          </P>
          <P>
            يستخرج الوسيط الرمز، ويمرره إلى دالة التحقق المخصصة الخاصة بك، ثم
            يرفق المستخدم الذي تم التحقق منه ورمز المصادقة بسياق الطلب.
          </P>

          <H>الاستيراد</H>
          <div dir="ltr">
            <Code>{`import {
  AuthMiddleware,
  type AuthMiddlewareOptions,
  type AuthMode,
  type TokenVerifier,
  type VerifiedUser,
} from 'lykosjs'`}</Code>
          </div>

          <H>إنشاء وسيط مصادقة</H>
          <div dir="ltr">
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
          </div>
          <P>
            يستقبل المُنشئ دالة للتحقق من الرمز وكائن إعدادات اختيارياً. إذا لم
            يتم توفير إعدادات، فسيستخدم الوسيط وضع <code>both</code> واسم ملف
            تعريف الارتباط <code>token</code>.
          </P>
          <P>
            تمثل <code>auth.middleware</code> دالة وسيط جاهزة للاستخدام بالتوقيع{" "}
            <code>(ctx, reply, next)</code>. وهي معرّفة كخاصية على النسخة، لذلك
            يمكنك تمريرها مباشرة إلى <code>app.use()</code> أو إلى مسار أو
            مجموعة مسارات دون الحاجة إلى ربطها بالنسخة.
          </P>

          <H>أوضاع المصادقة</H>
          <P>
            يحدد الخيار <code>mode</code> المصدر الذي يبحث فيه الوسيط عن رمز
            المصادقة. تتوفر ثلاثة أوضاع مدعومة: <code>cookie</code> و
            <code>bearer</code> و<code>both</code>. أي قيمة أخرى لا تُعد وضعاً
            صالحاً.
          </P>
          <div dir="ltr">
            <Code>{`type AuthMode = 'cookie' | 'bearer' | 'both'

type AuthMiddlewareOptions =
  | { mode: 'cookie'; cookieName: string }
  | { mode: 'bearer' }
  | { mode: 'both'; cookieName: string }`}</Code>
          </div>
          <P>
            نوع الخيارات عبارة عن اتحاد تمييزي (Discriminated Union). الخاصية{" "}
            <code>cookieName</code> مطلوبة في وضعي <code>cookie</code> و
            <code>both</code>، ولا يُسمح باستخدامها في وضع <code>bearer</code>.
          </P>

          <H>المصادقة باستخدام ملفات تعريف الارتباط</H>
          <P>
            استخدم وضع <code>cookie</code> عندما يرسل العميل رمز المصادقة الخاص
            به عبر ملف تعريف ارتباط يحمل اسماً محدداً.
          </P>
          <div dir="ltr">
            <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  {
    mode: 'cookie',
    cookieName: 'access_token',
  },
)

app.use(auth.middleware)`}</Code>
          </div>
          <P>
            يقرأ الوسيط ملف تعريف الارتباط باستخدام{" "}
            <code>CookieManager.fromRequest()</code> ويستخرج قيمته باستخدام اسم
            ملف تعريف الارتباط المحدد في الإعدادات.
          </P>
          <P>
            في هذا الوضع، يتم تجاهل ترويسة <code>Authorization</code>
            تماماً. إذا كان ملف تعريف الارتباط مفقوداً أو كانت قيمته فارغة،
            فسيتم رفض الطلب باعتباره غير مصادق عليه.
          </P>

          <H>المصادقة باستخدام Bearer</H>
          <P>
            استخدم وضع <code>bearer</code> عندما يرسل العملاء الرمز الخاص بهم
            عبر ترويسة HTTP المسماة <code>Authorization</code>.
          </P>
          <div dir="ltr">
            <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  {
    mode: 'bearer',
  },
)

app.use(auth.middleware)`}</Code>
          </div>
          <P>تنسيق الترويسة المتوقع هو:</P>
          <div dir="ltr">
            <Code>{`Authorization: Bearer your-access-token`}</Code>
          </div>
          <P>
            يتعرف الوسيط على مخطط Bearer دون حساسية لحالة الأحرف، ويتطلب وجود
            رمز لا يحتوي على مسافات بيضاء بعد محرف مسافة بيضاء واحد على الأقل.
            إذا كانت ترويسة Authorization موجودة لكنها لا تطابق التنسيق المتوقع،
            فستفشل المصادقة.
          </P>
          <div dir="ltr">
            <Code>{`// Accepted
Authorization: Bearer abc123
Authorization: bearer abc123
Authorization: BEARER abc123

// Rejected
Authorization: abc123
Authorization: Basic abc123
Authorization: Bearer
Authorization: Bearer abc 123`}</Code>
          </div>
          <P>
            في هذا الوضع، لا تتم قراءة ملفات تعريف الارتباط إطلاقاً. يتم رفض أي
            طلب لا يحتوي على ترويسة <code>Authorization</code> باعتباره غير
            مصادق عليه.
          </P>

          <H>دعم ملفات تعريف الارتباط ورموز Bearer</H>
          <P>
            استخدم وضع <code>both</code> لدعم طريقتَي المصادقة معاً. يتحقق
            الوسيط من ترويسة Authorization أولاً، ويلجأ إلى ملف تعريف الارتباط
            المحدد في الإعدادات فقط عندما تكون الترويسة غير موجودة.
          </P>
          <div dir="ltr">
            <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  {
    mode: 'both',
    cookieName: 'access_token',
  },
)

app.use(auth.middleware)`}</Code>
          </div>
          <Note title="أولوية استخراج الرمز" type="info">
            في وضع <code>both</code>، تكون الأولوية لترويسة Authorization
            الموجودة. إذا كانت هذه الترويسة مشوّهة أو لا تحتوي على تنسيق Bearer
            صالح، فلن ينتقل الوسيط إلى استخدام ملف تعريف الارتباط كبديل.
          </Note>
          <P>
            هذا هو الوضع الافتراضي أيضاً. عدم تمرير كائن الخيارات يعادل الإعداد
            التالي:
          </P>
          <div dir="ltr">
            <Code>{`new AuthMiddleware(verifyAccessToken, {
  mode: 'both',
  cookieName: 'token',
})`}</Code>
          </div>

          <H>ملخص استخراج الرمز</H>
          <ul className="docs-list">
            <li>
              <strong>cookie</strong> — يقرأ ملف تعريف الارتباط المحدد فقط. يتم
              تجاهل ترويسة Authorization.
            </li>
            <li>
              <strong>bearer</strong> — يقرأ ترويسة Authorization فقط. ويجب أن
              تستخدم تنسيق Bearer. يتم تجاهل ملفات تعريف الارتباط.
            </li>
            <li>
              <strong>both</strong> — يستخدم ترويسة Authorization عند وجودها
              (ويفشل إذا لم تكن ترويسة Bearer صالحة). يقرأ ملف تعريف الارتباط
              المحدد فقط عندما تكون الترويسة غير موجودة.
            </li>
          </ul>

          <H>تهيئة دالة التحقق من الرمز</H>
          <P>
            دالة التحقق من الرمز هي المسؤولة عن التحقق من صحة الرمز وإرجاع
            المستخدم الذي تمت مصادقته. ويمكن أن تكون متزامنة أو غير متزامنة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تستقبل دالة التحقق الرمز المستخرج كسلسلة نصية. ويجب أن تعيد إما
            كائناً من نوع <code>VerifiedUser</code> أو القيمة <code>null</code>.
            إرجاع <code>null</code> يعني تعذّر المصادقة باستخدام هذا الرمز.
          </P>
          <div dir="ltr">
            <Code>{`type TokenVerifier = (
  token: string,
) => Promise<VerifiedUser | null> | VerifiedUser | null`}</Code>
          </div>
          <P>
            إذا أطلقت عملية التحقق خطأً، فسيسجل الوسيط فشل التحقق ويمرر الخطأ
            إلى <code>ErrorHandler</code> الخاص بالإطار، وتُعاد النتيجة التي
            ينتجها كاستجابة.
          </P>

          <H>نوع المستخدم الذي تم التحقق منه</H>
          <P>
            تصف الواجهة <code>VerifiedUser</code> كائن المستخدم الذي تعيده دالة
            التحقق. وهي تتطلب سلسلة نصية في الخاصية <code>id</code>، وتسمح
            بإضافة خصائص أخرى.
          </P>
          <div dir="ltr">
            <Code>{`export interface VerifiedUser {
  id: string
  [key: string]: unknown
}`}</Code>
          </div>
          <P>
            يمكنك إرجاع خصائص إضافية مثل البريد الإلكتروني، والدور، والصلاحيات،
            أو أي معلومات أخرى خاصة بتطبيقك.
          </P>
          <div dir="ltr">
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
          </div>

          <H>الوصول إلى المستخدم الذي تمت مصادقته</H>
          <P>
            بعد نجاح عملية التحقق، يرفق الوسيط المستخدم الذي تمت مصادقته
            بالخاصية <code>ctx.user</code>. يمكنك الوصول إلى هذه المعلومات في
            الوسائط اللاحقة ومعالجات المسارات.
          </P>
          <div dir="ltr">
            <Code>{`app.GET('/profile', async (ctx, reply) => {
  const user = ctx.user

  return reply.OK({
    id: user?.id,
    email: user?.email,
    role: user?.role,
  })
})`}</Code>
          </div>
          <P>
            يخزّن الوسيط أيضاً الرمز الذي تم التحقق منه في{" "}
            <code>ctx.auth.token</code>.
          </P>
          <div dir="ltr">
            <Code>{`const authenticatedUser = ctx.user
const accessToken = ctx.auth?.token`}</Code>
          </div>
          <P>
            بمجرد تعيين كلتا القيمتين، يستدعي الوسيط <code>next()</code>، ويتابع
            الطلب إلى الوسيط التالي أو معالج المسار.
          </P>
          <Note title="سياق المصادقة" type="info">
            يتم ملء <code>ctx.user</code> و<code>ctx.auth</code> فقط بعد نجاح
            عملية التحقق من الرمز بواسطة هذا الوسيط. يعتمد توفرهما داخل المسار
            على تنفيذ ذلك المسار لوسيط المصادقة أولاً.
          </Note>

          <H>التسجيل بشكل عام</H>
          <P>
            سجّل الوسيط باستخدام <code>app.use()</code> لمصادقة كل طلب يتم
            التعامل معه بعد تسجيله.
          </P>
          <div dir="ltr">
            <Code>{`const auth = new AuthMiddleware(verifyAccessToken)

app.use(auth.middleware)`}</Code>
          </div>
          <Note title="التسجيل العام يحمي جميع المسارات" type="warning">
            يرفض وسيط المصادقة المسجل بشكل عام كل طلب لا يحتوي على رمز صالح، بما
            في ذلك المسارات العامة مثل تسجيل الدخول أو إنشاء حساب جديد. إذا كان
            تطبيقك يحتوي على نقاط نهاية عامة، فأرفق الوسيط بمسارات أو مجموعات
            محددة بدلاً من تسجيله بشكل عام.
          </Note>

          <H>حماية مسارات محددة</H>
          <P>يمكنك إرفاق وسيط المصادقة بمسار بدلاً من تسجيله بشكل عام.</P>
          <div dir="ltr">
            <Code>{`const auth = new AuthMiddleware(
  verifyAccessToken,
  { mode: 'bearer' },
)

app.GET('/profile', getProfile, auth.middleware)

app.GET('/admin/dashboard', getDashboard, auth.middleware)`}</Code>
          </div>

          <H>حماية مجموعة من المسارات</H>
          <P>
            استخدم مجموعات المسارات لتطبيق المصادقة على عدة نقاط نهاية ضمن
            البادئة نفسها.
          </P>
          <div dir="ltr">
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
          </div>

          <H>حالات فشل المصادقة</H>
          <P>يتعامل الوسيط مع حالات المصادقة التالية:</P>
          <ul className="docs-list">
            <li>
              <strong>رمز مفقود أو بتنسيق غير صالح</strong> — يعيد استجابة
              Unauthorized مع الرسالة{" "}
              <code>Authentication token is missing or invalid.</code> يحدث ذلك
              عندما لا يتم العثور على رمز في المصدر المحدد، أو عندما يكون الرمز
              فارغاً، أو عندما لا تستخدم ترويسة Authorization تنسيق Bearer.
            </li>
            <li>
              <strong>رمز غير صالح أو منتهي الصلاحية</strong> — عندما تعيد دالة
              التحقق القيمة <code>null</code>، يعيد الوسيط استجابة Unauthorized
              مع الرسالة <code>Token is invalid or expired.</code>
            </li>
            <li>
              <strong>استثناء أثناء التحقق</strong> — يسجل الخطأ ويفوض معالجته
              إلى <code>ErrorHandler.handle()</code>.
            </li>
          </ul>
          <P>تستخدم استجابتا Unauthorized بنية الجسم نفسها:</P>
          <div dir="ltr">
            <Code>{`{
  "success": false,
  "message": "Authentication token is missing or invalid."
}

{
  "success": false,
  "message": "Token is invalid or expired."
}`}</Code>
          </div>
          <P>
            لا يتم استدعاء دالة التحقق إلا بعد استخراج الرمز. فالطلب الذي يفشل
            في مرحلة استخراج الرمز لا يصل أبداً إلى دالة التحقق الخاصة بك.
          </P>

          <H>الأخطاء الشائعة</H>
          <div dir="ltr">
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
          </div>
          <P>
            القيم <code>cookie</code> و<code>bearer</code> و<code>both</code> هي
            القيم الوحيدة الصالحة للخيار <code>mode</code>. يرفض TypeScript أي
            قيمة أخرى.
          </P>

          <H>توصيات الأمان</H>
          <Note title="تحقق من الرموز بطريقة آمنة" type="warning">
            لا تثق أبداً برمز لمجرد وجوده. يجب أن تتحقق دالة التحقق الخاصة بك من
            التوقيع، وتاريخ انتهاء الصلاحية، وأي مطالبات خاصة بالتطبيق تتطلبها
            سياسة المصادقة لديك.
          </Note>
          <Note title="المصادقة ليست التفويض" type="info">
            تؤكد المصادقة هوية صاحب الطلب، لكنها لا تتحقق تلقائياً مما إذا كان
            المستخدم يمتلك صلاحية الوصول إلى مورد معين. نفّذ عمليات التحقق من
            التفويض بشكل منفصل للأدوار والصلاحيات والعمليات المحمية.
          </Note>
          <Note
            title="المتصفحات ترسل ملفات تعريف الارتباط تلقائياً"
            type="warning"
          >
            عند استخدام المصادقة عبر ملفات تعريف الارتباط، تقوم المتصفحات
            بإرفاقها بالطلبات تلقائياً. اضبط ملفات تعريف الارتباط باستخدام
            السمات المناسبة (مثل <code>HttpOnly</code> و<code>Secure</code> و
            <code>SameSite</code>) واحمِ المسارات التي تغيّر الحالة من هجمات
            تزوير الطلبات عبر المواقع (CSRF). أما رموز Bearer التي يتم إرسالها
            صراحةً ضمن ترويسة، فلا يقوم المتصفح بإرفاقها تلقائياً.
          </Note>
        </>
      </div>
    ),
  },

  "middleware-pipeline": {
    title: "سلسلة الوسائط",
    eyebrow: "المفاهيم الأساسية",
    description:
      "تعرّف على كيفية تنفيذ LykosJS لدوال الوسائط، والتحكم في تدفق الطلبات، وتجميع سلسلة معالجة الطلبات.",
    body: (
      <div dir="rtl">
        <>
          <H>ما هي سلسلة الوسائط؟</H>
          <P>
            تتولى <code>MiddlewarePipeline</code> مسؤولية تنفيذ دوال الوسائط
            المسجلة بالتسلسل قبل الوصول إلى معالج المسار النهائي.
          </P>
          <P>
            يمكن لكل وسيط فحص سياق الطلب، وتنفيذ العمليات، وتشغيل منطق إضافي قبل
            الوسيط التالي أو بعده، وإرجاع استجابة.
          </P>

          <H>فهم توقيع الوسيط</H>
          <P>
            يستقبل الوسيط ثلاث وسائط: سياق الطلب، ومساعد الاستجابة، ودالة{" "}
            <code>next</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <ul className="docs-list">
            <li>
              <strong>ctx</strong> — سياق الطلب الحالي، الذي تتم مشاركته عبر
              سلسلة الوسائط بأكملها.
            </li>
            <li>
              <strong>reply</strong> — مساعد الاستجابة المتاح لدوال الوسائط.
            </li>
            <li>
              <strong>next</strong> — ينقل التنفيذ إلى الوسيط التالي أو إلى
              معالج المسار النهائي.
            </li>
          </ul>

          <H>تسجيل الوسائط</H>
          <P>
            يوفر الصنف <code>MiddlewarePipeline</code> الدالة <code>use()</code>{" "}
            لتسجيل دوال الوسائط. يضيف كل استدعاء الوسيط إلى السلسلة ويعيد نسخة
            سلسلة الوسائط نفسها، مما يتيح ربط الاستدعاءات ببعضها.
          </P>
          <div dir="ltr">
            <Code>{`import { MiddlewarePipeline } from 'lykosjs'

const pipeline = new MiddlewarePipeline()

pipeline
  .use(firstMiddleware)
  .use(secondMiddleware)
  .use(thirdMiddleware)`}</Code>
          </div>
          <P>يتم تنفيذ دوال الوسائط بالترتيب نفسه الذي سُجلت به.</P>

          <H>ترتيب التنفيذ</H>
          <P>
            عند تنفيذ السلسلة، يعمل أول وسيط تم تسجيله أولاً. يؤدي استدعاء{" "}
            <code>await next()</code> إلى نقل التنفيذ إلى الوسيط التالي. ويستمر
            ذلك حتى تنتهي جميع دوال الوسائط ويصل التنفيذ إلى المعالج النهائي.
          </P>
          <div dir="ltr">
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
          </div>
          <P>بالنسبة إلى طلب ناجح، يكون ترتيب التنفيذ كالتالي:</P>
          <div dir="ltr">
            <Code>{`First: before
Second: before
Route handler
Second: after
First: after`}</Code>
          </div>
          <P>
            يُعرف نموذج التنفيذ هذا عادةً باسم نمط بصل الوسائط (Middleware Onion
            Pattern): يتقدم التنفيذ عبر السلسلة ثم يعود بالترتيب العكسي.
          </P>

          <H>متابعة التنفيذ باستخدام next()</H>
          <P>
            تنقل الدالة <code>next()</code> التنفيذ إلى وسيط آخر مسجل. وعندما لا
            يتبقى أي وسيط، فإنها تستدعي المعالج النهائي.
          </P>
          <div dir="ltr">
            <Code>{`const timingMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const started = performance.now()

  const response = await next()

  const duration = performance.now() - started

  console.log(\`Request completed in \${duration.toFixed(2)}ms\`)

  return response
}`}</Code>
          </div>
          <P>
            انتظار <code>next()</code> أمر مهم عندما تحتاج إلى الوصول إلى
            الاستجابة الناتجة عن الوسائط اللاحقة أو تنفيذ عمليات بعد انتهاء
            معالج المسار.
          </P>

          <H>إيقاف سلسلة الوسائط</H>
          <P>
            يمكن للوسيط إرجاع استجابة دون استدعاء <code>next()</code>. يؤدي ذلك
            إلى إيقاف تنفيذ دوال الوسائط المتبقية ومنع تشغيل المعالج النهائي.
          </P>
          <div dir="ltr">
            <Code>{`const maintenanceMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  const maintenanceMode = true

  if (maintenanceMode) {
    return reply.ServiceUnavailable({
      message: 'Service is temporarily unavailable.',
    })
  }

  return next()
}`}</Code>
          </div>
          <Note title="الإيقاف المبكر لسلسلة الوسائط" type="info">
            يُعد إرجاع استجابة دون استدعاء <code>next()</code> مفيداً عند فشل
            المصادقة، أو قيود الوصول، أو التحقق من وضع الصيانة، أو أي شروط أخرى
            يجب أن تمنع استمرار معالجة الطلب.
          </Note>

          <H>منع استدعاء next() عدة مرات</H>
          <P>
            يمنع LykosJS الوسيط من دفع سلسلة التنفيذ نفسها إلى الأمام أكثر من
            مرة. إذا تم استدعاء <code>next()</code> مرة أخرى بعد أن تكون السلسلة
            قد تقدمت بالفعل إلى ذلك الموضع، فسيتم إطلاق خطأ من نوع Error.
          </P>
          <div dir="ltr">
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
          </div>
          <Note title="يمكن لـ next() التقدم مرة واحدة فقط" type="warning">
            يؤدي استدعاء <code>next()</code> عدة مرات ضمن سلسلة التنفيذ نفسها
            إلى إطلاق الخطأ:
            <code>[LykosJS] next() called multiple times.</code>
          </Note>

          <H>معالجة الأخطاء داخل الوسائط</H>
          <P>
            يمكن لدوال الوسائط استخدام كتل JavaScript القياسية{" "}
            <code>try/catch</code> لمعالجة الأخطاء الناتجة عن التنفيذ اللاحق.
            إذا لم تتم معالجة الخطأ، فسيتم تمريره إلى مستدعي سلسلة الوسائط.
          </P>
          <div dir="ltr">
            <Code>{`const errorLoggingMiddleware: ContextMiddleware = async (ctx, reply, next) => {
  try {
    return await next()
  } catch (error) {
    console.error('Request pipeline failed:', error)
    throw error
  }
}`}</Code>
          </div>
          <P>
            تتيح إعادة إطلاق الخطأ لطبقة معالجة الطلبات المحيطة في الإطار
            التعامل معه من خلال آلية معالجة الأخطاء الخاصة بها.
          </P>

          <H>سلسلة الوسائط دون وسائط مسجلة</H>
          <P>
            عندما لا يتم تسجيل أي وسيط، تستخدم السلسلة مسار تنفيذ سريعاً وتنفّذ
            المعالج النهائي مباشرةً. وفي هذه الحالة، لا يتم إنشاء دوال لتوزيع
            تنفيذ الوسائط.
          </P>
          <div dir="ltr">
            <Code>{`const pipeline = new MiddlewarePipeline()

const response = await pipeline.execute(
  ctx,
  reply,
  finalHandler,
)`}</Code>
          </div>

          <H>الأخطاء الشائعة</H>
          <div dir="ltr">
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
          </div>

          <Note title="حافظ دائماً على تدفق الاستجابة" type="warning">
            عندما يتابع الوسيط التنفيذ، أعد الاستجابة الناتجة عن{" "}
            <code>next()</code>. فهذا يحافظ على تدفق الاستجابة بشكل صحيح عبر
            سلسلة الوسائط.
          </Note>
        </>
      </div>
    ),
  },

  modular: {
    title: "البنية المعمارية المعيارية",
    eyebrow: "البنية المعمارية",
    description:
      "نظّم تطبيقك ضمن وحدات ميزات مستقلة باستخدام التبعيات الصريحة، ومزودي الخدمات ذوي النطاق المحدد، وتسجيل المسارات المركزي.",
    body: (
      <div dir="rtl">
        <>
          <img
            src="/images/image-7.png"
            alt="البنية المعمارية المعيارية لإطار LykosJS مع شعار الذئب"
          />
          <H>البنية المعمارية القائمة على الميزات</H>
          <P>
            يستخدم LykosJS بنية معمارية قائمة على الوحدات لتنظيم ميزات التطبيق
            ضمن وحدات مستقلة يسهل صيانتها. تمتد كل وحدة من
            <code>DIModule</code> وتعرّف مزودي الخدمات، ووحدات التحكم،
            والموجّهات، والواردات، والصادرات، وإعدادات المصادقة الاختيارية
            الخاصة بها.
          </P>
          <P>
            ينشئ محمّل الوحدات نطاقاً معزولاً للتبعيات لكل وحدة، ويحلّ تبعياتها،
            ويسجّل موجّهاتها. يحافظ ذلك على وضوح الحدود بين الميزات ويقلّل
            الترابط بين مكونات التطبيق.
          </P>

          <H>تعريف وحدة ميزة</H>
          <P>
            تجمع وحدة الميزة المكونات المسؤولة عن قدرة محددة في التطبيق. على
            سبيل المثال، يمكن لوحدة المستخدمين أن تتولى إدارة الخدمة ووحدة
            التحكم والموجّه الخاص بها.
          </P>
          <div dir="ltr">
            <Code>{`import { DIModule, bind } from 'lykosjs'

import { UsersService } from './users.service'
import { UsersController } from './users.controller'
import { UsersRouter } from './users.router'

export class UsersModule extends DIModule {
  override providers = [UsersService]

  override controllers = [bind(UsersController, UsersService)]

  override routers = [bind(UsersRouter, Lykos, UsersController)]
}`}</Code>
          </div>

          <H>تجميع الوحدات</H>
          <P>
            يمكن للوحدات استيراد وحدات أخرى للوصول إلى مزودي الخدمات الذين
            تصدّرهم. لا تكشف الوحدة عن التبعيات إلا إذا تم إدراجها صراحةً ضمن
            الخاصية <code>exports</code> الخاصة بها.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يتيح ذلك للوحدات إعادة استخدام الإمكانات المشتركة دون الاعتماد
            المباشر على التفاصيل الداخلية لتنفيذ الميزات الأخرى.
          </P>

          <H>تسجيل وحدات التطبيق</H>
          <P>
            اجمع وحدات الميزات الأساسية في مصفوفة واحدة ومرّرها إلى{" "}
            <code>app.modules()</code>. يقوم LykosJS بتحميل تعريفات الوحدات،
            وحلّ تبعياتها، وتسجيل موجّهاتها.
          </P>
          <div dir="ltr">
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
          </div>

          <H>حدود الوحدات</H>
          <P>
            اجعل كل وحدة مسؤولة عن ميزتها الخاصة، ولا تكشف إلا عن التبعيات التي
            تحتاج إليها الوحدات الأخرى.
          </P>
          <List>
            <li>
              <b>ملكية الميزة:</b> اجمع وحدات التحكم والموجّهات ومزودي الخدمات
              المرتبطة معاً حول قدرة محددة في التطبيق.
            </li>
            <li>
              <b>التبعيات الصريحة:</b> استخدم <code>imports</code> و
              <code>exports</code> لتحديد العلاقات بين الوحدات.
            </li>
            <li>
              <b>مزودو الخدمات ذوو النطاق المحدد:</b> احتفظ بتفاصيل التنفيذ داخل
              الوحدة المسؤولة عنها كلما أمكن ذلك.
            </li>
            <li>
              <b>فصل المسؤوليات:</b> افصل التوجيه ومعالجة الطلبات عن منطق
              الأعمال والوصول إلى البيانات.
            </li>
          </List>

          <H>بنية المشروع الموصى بها</H>
          <P>
            تساعد بنية المجلدات القائمة على الميزات في إبقاء المكونات المرتبطة
            معاً مع نمو التطبيق.
          </P>
          <div dir="ltr">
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
          </div>

          <Note title="اجعل تبعيات الوحدات صريحة" type="tip">
            تجنّب وضع جميع مزودي الخدمات داخل وحدة مشتركة واحدة. فضّل استخدام
            وحدات ميزات متخصصة وصادرات صريحة، حتى تبقى التبعيات واضحة وقابلة
            للتوقع مع نمو تطبيقك.
          </Note>
        </>
      </div>
    ),
  },

  di: {
    title: "حقن التبعيات",
    eyebrow: "البنية المعمارية",
    description:
      "أدر التبعيات من خلال مزودي الخدمات الصريحين، ونطاقات الوحدات، وعمليات ربط المُنشئات باستخدام نظام حقن التبعيات في LykosJS.",
    body: (
      <div dir="rtl">
        <>
          <img
            src="/images/image-8.png"
            alt="حقن التبعيات في LykosJS مع شعار الذئب"
          />

          <H>نظرة عامة</H>
          <P>
            يتضمن LykosJS نظاماً مدمجاً لحقن التبعيات (DI) يتولى إدارة تبعيات
            الأصناف ودورة حياتها. بدلاً من إنشاء التبعيات يدوياً، يمكنك تسجيل
            مزودي الخدمات وترك الحاوية تتولى حلّها وحقنها عند الحاجة.
          </P>
          <P>
            يعتمد النظام على <code>DIModule</code> و<code>bind()</code>، وحاوية
            التبعيات. تمتلك كل وحدة نطاقاً خاصاً بها، مما يسمح بتنظيم التبعيات
            واستيرادها وتصديرها بشكل انتقائي.
          </P>

          <H>إنشاء وحدة</H>
          <P>
            تمتد كل وحدة DI من <code>DIModule</code>. يمكنك تعريف مزودي الخدمات،
            ووحدات التحكم، والموجّهات، والوحدات المستوردة، ورموز التصدير،
            وإعدادات المصادقة الاختيارية الخاصة بها.
          </P>
          <div dir="ltr">
            <Code>{`import { DIModule } from 'lykosjs'

export class UsersModule extends DIModule {
  override providers = [UsersService]
  override controllers = [UsersController]
  override routers = [UsersRouter]
}`}</Code>
          </div>

          <H>خصائص DIModule</H>
          <P>توفّر الوحدة الخصائص التالية:</P>
          <H>providers</H>
          <P>
            تسجّل مزودي الخدمات القابلين للحقن. يمكن أن يكون مزود الخدمة صنفاً
            لا يحتوي على تبعيات في المُنشئ، أو مزوداً يتم إنشاؤه باستخدام{" "}
            <code>bind()</code> أو <code>value()</code>.
          </P>
          <div dir="ltr">
            <Code>{`override providers = [
  UsersService,
  bind(EmailService, MailTransport),
  value(UserModel),
]`}</Code>
          </div>
          <H>controllers</H>
          <P>
            تسجّل أصناف وحدات التحكم أو مزودي وحدات التحكم المرتبطين صراحةً.
            استخدم <code>bind()</code> عندما تحتوي وحدة التحكم على تبعيات في
            المُنشئ.
          </P>
          <div dir="ltr">
            <Code>{`override controllers = [bind(UsersController, UsersService)]`}</Code>
          </div>
          <H>routers</H>
          <P>
            تسجّل أصناف الموجّهات أو مزودي الموجّهات المرتبطين. يجب أن يطبّق
            الموجّه الدالة <code>register(): void</code>. أثناء تحميل الوحدة،
            يحلّ LykosJS كل موجّه ويستدعي الدالة <code>register()</code>
            الخاصة به.
          </P>
          <div dir="ltr">
            <Code>{`override routers = [bind(UsersRouter, Lykos, UsersController)]`}</Code>
          </div>
          <H>imports</H>
          <P>
            تستورد وحدات أخرى وتجعل مزودي الخدمات الذين تصدّرهم تلك الوحدات
            متاحين للوحدة المستوردة.
          </P>
          <div dir="ltr">
            <Code>{`export class UsersModule extends DIModule {
  override imports = [DatabaseModule]
}`}</Code>
          </div>
          <H>exports</H>
          <P>
            تحدد مزودي الخدمات من الوحدة الحالية الذين يمكن للوحدات المستوردة
            الوصول إليهم. يجب أن يكون الرمز مقدماً بالفعل من الوحدة أو من إحدى
            الوحدات التي تستوردها.
          </P>
          <div dir="ltr">
            <Code>{`export class UsersModule extends DIModule {
  override providers = [UsersService]
  override exports = [UsersService]
}`}</Code>
          </div>
          <H>auth</H>
          <P>
            تهيّئ وسيط المصادقة الخاص بالوحدة. استخدم
            <code>defineAuth()</code> لتوفير دالة التحقق من الرمز ووضع المصادقة.
          </P>
          <div dir="ltr">
            <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'bearer',
})`}</Code>
          </div>

          <Note title="خصائص الوحدة" type="info">
            تكون جميع خصائص الوحدة عبارة عن مصفوفات فارغة افتراضياً، باستثناء
            <code>auth</code> فهي اختيارية. لا تحتاج إلا إلى تجاوز الخصائص التي
            تستخدمها وحدتك.
          </Note>

          <H>حقن التبعيات في المُنشئ باستخدام bind()</H>
          <P>
            استخدم <code>bind(Class, ...tokens)</code> لتحديد التبعيات التي
            يتطلبها مُنشئ الصنف. يجب أن تتطابق رموز التبعيات مع أنواع معاملات
            المُنشئ وعددها وترتيبها.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يستخدم LykosJS الرموز الممررة إلى <code>bind()</code> لحل معاملات
            المُنشئ قبل إنشاء نسخة الصنف. ويتحقق TypeScript من أنواع التبعيات
            وترتيبها أثناء عملية الترجمة.
          </P>

          <Note title="ترتيب التبعيات مهم" type="warning">
            يجب أن يتطابق ترتيب الرموز تماماً مع معاملات المُنشئ. على سبيل
            المثال، لا يتطابق{" "}
            <code>bind(UsersService, LoggerService, DatabaseService)</code>
            مع مُنشئ يتوقع
            <code>(DatabaseService, LoggerService)</code>.
          </Note>

          <H>تسجيل الأصناف دون bind()</H>
          <P>
            يمكن تسجيل الصنف الذي لا يحتوي على تبعيات في المُنشئ مباشرةً. تنشئ
            الحاوية مزود خدمة لهذا الصنف تلقائياً.
          </P>
          <div dir="ltr">
            <Code>{`export class LoggerService {
  log(message: string) {
    console.log(message)
  }
}

export class AppModule extends DIModule {
  override providers = [LoggerService]
}`}</Code>
          </div>
          <P>
            إذا كان الصنف يتطلب تبعيات في المُنشئ، فاستخدم
            <code>bind()</code> لتعريفها صراحةً.
          </P>

          <H>ربط القيم باستخدام value()</H>
          <P>
            استخدم <code>value()</code> عندما تريد تسجيل الصنف نفسه كقيمة قابلة
            للحقن بدلاً من إنشاء نسخة منه. ويكون ذلك مفيداً مع نماذج ORM والقيم
            الأخرى المعتمدة على الأصناف.
          </P>
          <div dir="ltr">
            <Code>{`import { DIModule, value } from 'lykosjs'
import { UserModel } from './models/user.model'

export class PersistenceModule extends DIModule {
  override providers = [
    value(UserModel),
  ]
}`}</Code>
          </div>
          <P>
            يصبح الصنف رمز الحقن الخاص به. عندما يطلب صنف آخر
            <code>UserModel</code>، تحقن الحاوية صنف
            <code>UserModel</code> نفسه، وليس نسخة جديدة تم إنشاؤها منه.
          </P>
          <Note title="مهم" type="info">
            تقبل <code>value()</code> رمز صنف. ولا تقبل زوجاً عشوائياً مكوّناً
            من رمز وقيمة.
          </Note>

          <Note title="الأصناف فقط" type="warning">
            تقبل كل من <code>value()</code> و<code>bind()</code> مُنشئات الأصناف
            (Class constructors) كرموز للحقن فقط. ولا تدعمان الدوال العادية، أو
            الدوال السهمية، أو الثوابت، أو القيم البدائية كرموز.
          </Note>

          <H>استيراد الوحدات وتصديرها</H>
          <P>
            تمتلك الوحدات نطاقات معزولة للتبعيات. يمكن للوحدة الوصول إلى مزودي
            الخدمات الخاصين بها، ومزودي الخدمات الذين تصدّرهم الوحدات المستوردة،
            ومزودي الخدمات المتاحين من الحاوية الأب.
          </P>
          <P>
            لمشاركة مزود خدمة مع وحدة أخرى، سجّله وصدّره من الوحدة المصدر، ثم
            استورد تلك الوحدة في المكان الذي تحتاج فيه إلى مزود الخدمة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            في هذا المثال، تستطيع <code>UsersModule</code> الوصول إلى
            <code>DatabaseService</code> لأن <code>DatabaseModule</code>
            تقوم بتصديره.
          </P>
          <Note title="التصدير مطلوب" type="warning">
            استيراد وحدة لا يجعل جميع مزودي خدماتها متاحين. تكون الرموز المصدّرة
            فقط مرئية للوحدة المستوردة.
          </Note>

          <H>حلّ التبعيات</H>
          <P>عندما تحاول الحاوية حلّ رمز، فإنها تتبع ترتيب البحث التالي:</P>
          <div dir="ltr">
            <Code>{`1. Existing instance in the current scope.
2. Provider registered in the current scope.
3. Exported provider from an imported module.
4. Parent container.
5. ProviderNotFoundError if no provider is found.`}</Code>
          </div>
          <P>
            بمجرد إنشاء نسخة من مزود الخدمة، يتم تخزينها مؤقتاً ضمن نطاق الحاوية
            الخاصة به. وتُعيد عمليات الحل اللاحقة للرمز نفسه ضمن ذلك النطاق
            النسخة المخزنة مؤقتاً.
          </P>
          <P>
            هذا يعني أن إنشاء نسخ مزودي الخدمات يتم بشكل كسول عند حلّها لأول
            مرة، بدلاً من إنشائها جميعاً فور تسجيلها.
          </P>

          <H>تكامل المصادقة</H>
          <P>
            يمكن للوحدة تهيئة المصادقة باستخدام <code>defineAuth()</code>. يجب
            أن تشير الخاصية <code>verifier</code> إلى صنف مسجل ضمن نطاق الوحدة
            نفسها، وعادةً ما يكون وحدة تحكم تطبّق
            <code>verifyToken()</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يجب أن يوفّر صنف التحقق دالة باسم <code>verifyToken(token)</code>.
            ويمكنها إرجاع كائن مستخدم أو <code>null</code>، سواء بشكل متزامن أو
            غير متزامن. ويجب أن يحتوي المستخدم المُعاد على الخاصية
            <code>id</code> من النوع string.
          </P>
          <P>
            أثناء تحميل الوحدة، يسجّل LykosJS مزود مصادقة يتولى حلّ صنف التحقق
            من حاوية الوحدة. ثم يستدعي وسيط المصادقة
            <code>verifyToken()</code> للتحقق من الرموز الواردة.
          </P>
          <P>
            يتم استدعاء دالة التحقق من خلال دالة سهمية، مما يحافظ على سياق
            <code>this</code> الخاص بنسخة وحدة التحكم. وهذا يسمح للدالة
            <code>verifyToken()</code> باستخدام الخدمات المحقونة.
          </P>

          <H>خيارات المصادقة</H>
          <P>
            يدعم إعداد <code>defineAuth()</code> ثلاثة أوضاع للمصادقة:
          </P>
          <H>وضع Bearer</H>
          <P>
            يقرأ الرمز من ترويسة <code>Authorization</code> باستخدام مخطط
            Bearer. لا يلزم تحديد اسم ملف تعريف ارتباط.
          </P>
          <div dir="ltr">
            <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'bearer',
})`}</Code>
          </div>
          <H>وضع Cookie</H>
          <P>
            يقرأ الرمز من ملف تعريف الارتباط الذي يحمل الاسم المحدد في
            الإعدادات. الخاصية <code>cookieName</code> مطلوبة.
          </P>
          <div dir="ltr">
            <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'cookie',
  cookieName: 'access_token',
})`}</Code>
          </div>
          <H>وضع Both</H>
          <P>
            يدعم كلاً من رموز Bearer وملفات تعريف الارتباط. الخاصية
            <code>cookieName</code> مطلوبة.
          </P>
          <div dir="ltr">
            <Code>{`override auth = defineAuth({
  verifier: UsersController,
  mode: 'both',
  cookieName: 'access_token',
})`}</Code>
          </div>
          <Note title="أولوية ترويسة Bearer" type="info">
            في وضع <code>both</code>، يتحقق LykosJS من ترويسة Authorization
            أولاً. إذا كانت الترويسة موجودة لكنها لا تحتوي على رمز Bearer صالح،
            فلن ينتقل إلى استخدام ملف تعريف الارتباط. يتم اللجوء إلى ملف تعريف
            الارتباط عندما تكون ترويسة Authorization غير موجودة.
          </Note>

          <H>مثال كامل على وحدة</H>
          <P>
            يجمع المثال التالي بين مزودي الخدمات، وربط المُنشئات، والموجّهات،
            وتصدير الوحدات، وإعدادات المصادقة.
          </P>
          <div dir="ltr">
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
          </div>

          <H>الأخطاء الشائعة</H>
          <P>
            تجنّب أخطاء الإعداد الشائعة التالية عند العمل مع نظام حقن التبعيات:
          </P>
          <H>1. عدم تسجيل مزود الخدمة</H>
          <P>
            يجب تسجيل كل تبعية في المُنشئ ضمن النطاق الحالي، أو إتاحتها من خلال
            صادرات إحدى الوحدات المستوردة، أو توفيرها في الحاوية الأب.
          </P>
          <div dir="ltr">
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
          </div>
          <H>2. ترتيب غير صحيح للتبعيات</H>
          <P>
            يجب أن تتبع الرموز الممررة إلى <code>bind()</code> الترتيب الدقيق
            لمعاملات المُنشئ.
          </P>
          <H>3. نسيان تصدير مزود الخدمة</H>
          <P>
            لا يصبح مزود الخدمة المسجل في وحدة أخرى متاحاً للوحدات المستوردة
            تلقائياً. أضف رمزه إلى مصفوفة <code>exports</code> في الوحدة المصدر.
          </P>
          <H>4. تسجيل صنف يحتوي على تبعيات مباشرةً</H>
          <P>
            يُستخدم تسجيل الصنف مباشرةً للأصناف التي لا تحتوي على تبعيات في
            المُنشئ. استخدم <code>bind()</code> عندما يتطلب المُنشئ تبعيات يتم
            حقنها.
          </P>
          <H>5. استخدام value() مع نسخة من الصنف</H>
          <P>
            تقوم <code>value()</code> بتسجيل الصنف نفسه، وليس نسخة تم إنشاؤها
            منه. استخدم مزود خدمة عادياً أو <code>bind()</code>
            عندما تحتاج إلى صنف تم إنشاء نسخة منه.
          </P>
          <H>6. دالة تحقق غير صحيحة للمصادقة</H>
          <P>
            يجب تسجيل الصنف الممرر إلى <code>defineAuth()</code> ضمن نطاق
            الوحدة، وأن يطبّق دالة متوافقة باسم
            <code>verifyToken(token)</code>. ويجب أن يحتوي المستخدم المُعاد على{" "}
            <code>id</code> من النوع string.
          </P>
          <H>7. التبعيات الدائرية</H>
          <P>
            تجنّب سلاسل التبعيات التي يعتمد فيها مزود الخدمة في النهاية على
            نفسه. يكتشف LykosJS التبعيات الدائرية أثناء عملية الحل ويعرض سلسلة
            التبعيات.
          </P>
          <H>8. استيراد الوحدات بشكل دائري</H>
          <P>
            تجنّب استيراد الوحدات لبعضها ضمن دورة متكررة. يكتشف LykosJS عمليات
            استيراد الوحدات الدائرية أثناء تحميل الوحدات.
          </P>

          <H>أخطاء DI</H>
          <P>
            يوفر LykosJS أخطاء محددة للمشكلات الشائعة المتعلقة بحقن التبعيات
            وإعداد الوحدات. تتضمن هذه الأخطاء أسماء الأصناف ذات الصلة للمساعدة
            في تحديد المشكلة.
          </P>
          <H>ProviderNotFoundError</H>
          <P>
            يحدث هذا الخطأ عندما لا تتمكن الحاوية من العثور على مزود خدمة للرمز
            المطلوب.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] No provider found for "DatabaseService".`}</Code>
          </div>
          <P>
            عندما يحتاج مزود خدمة آخر إلى التبعية المفقودة، يتضمن الخطأ أيضاً
            سلسلة التبعيات.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] No provider found for "DatabaseService". Required by: UsersService.`}</Code>
          </div>
          <H>CircularDependencyError</H>
          <P>
            يحدث هذا الخطأ عندما يعتمد مزود خدمة على نفسه بشكل مباشر أو غير
            مباشر.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] Circular dependency detected: UsersService -> OrdersService -> UsersService.`}</Code>
          </div>
          <H>DuplicateProviderError</H>
          <P>
            يحدث هذا الخطأ عندما يتم تسجيل رمز مزود الخدمة نفسه أكثر من مرة ضمن
            نطاق الحاوية ذاته.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] Provider "UsersService" is already registered.`}</Code>
          </div>
          <H>InvalidExportError</H>
          <P>
            يحدث هذا الخطأ عندما تحاول وحدة تصدير رمز لا توفره بنفسها، ولا
            تصدّره إحدى الوحدات التي تستوردها.
          </P>
          <div dir="ltr">
            <Code>{`[LykosJS] Cannot export "UsersService": it is not provided by this module or its imports.`}</Code>
          </div>
          <H>CircularModuleError</H>
          <P>يحدث هذا الخطأ عندما تستورد الوحدات بعضها ضمن سلسلة دائرية.</P>
          <div dir="ltr">
            <Code>{`[LykosJS] Circular module import detected: UsersModule -> OrdersModule -> UsersModule.`}</Code>
          </div>
          <H>الوحدة غير محمّلة</H>
          <P>
            يؤدي استدعاء الدالة <code>resolve()</code> الخاصة بمحمّل الوحدات
            لوحدة لم يتم تحميلها إلى إطلاق خطأ عادي من نوع Error.
          </P>
          <div dir="ltr">
            <Code>{`Module "UsersModule" has not been loaded`}</Code>
          </div>

          <Note title="أخطاء وقت الترجمة ووقت التشغيل" type="info">
            تتحقق <code>bind()</code> من أنواع تبعيات المُنشئ وعددها وترتيبها من
            خلال TypeScript. أما مزودو الخدمات المفقودون، والتسجيلات المكررة،
            والتبعيات الدائرية، وعمليات التصدير غير الصالحة، فيكتشفها نظام DI
            أثناء وقت التشغيل.
          </Note>
        </>
      </div>
    ),
  },

  cli: {
    title: "مولّدات سطر الأوامر (CLI)",
    eyebrow: "أدوات المطورين",
    description:
      "أنشئ هياكل تطبيقات REST وGraphQL، واكتشف قوالب المشاريع تلقائياً، وولّد وحدات الميزات باستخدام CLI الخاص بـ LykosJS.",
    body: (
      <>
        <H>نظرة عامة</H>
        <P>
          يوفّر LykosJS واجهة سطر أوامر (CLI) مخصصة لتبسيط إعداد المشاريع وتطوير
          الميزات. وتتضمن إنشاء هيكل المشروع ومولّدات للوحدات لكلٍّ من تطبيقات
          REST وGraphQL.
        </P>
        <P>
          يكتشف CLI تلقائياً قالب المشروع الحالي ويختار مولّد الوحدات المناسب.
          لا تحتاج إلى تحديد REST أو GraphQL عند توليد وحدة.
        </P>

        <img
          src="/images/image-3.png"
          alt="LykosJS command-line interface"
          className="docs-image"
        />

        <H>إنشاء مشروع</H>
        <P>ابدأ تطبيق LykosJS جديداً باستخدام Bun:</P>
        <Code lang="bash">{`bun create lykosjs my-app`}</Code>
        <P>أثناء إنشاء المشروع، اختر بنية API التي تريد استخدامها:</P>
        <List>
          <li>
            <b>REST API:</b> تطبيق يعتمد على المتحكمات (controllers) والموجّهات
            (routers) مع قواعد تحقق.
          </li>
          <li>
            <b>GraphQL:</b> تطبيق يبدأ من المخطط (schema-first) ومنظَّم حول
            مخططات GraphQL والـ resolvers.
          </li>
        </List>
        <P>
          يوفّر CLI واجهة اختيار تفاعلية. يمكنك التنقل باستخدام مفاتيح الأسهم،
          أو <code>j</code> و <code>k</code>، أو <code>Tab</code>، أو{" "}
          <code>1</code> و <code>2</code>، ثم التأكيد بالضغط على{" "}
          <code>Enter</code>. اضغط <code>Esc</code> أو
          <code>Ctrl+C</code> للإلغاء.
        </P>

        <H>توليد وحدة</H>
        <P>ولّد وحدة ميزة داخل مشروع LykosJS موجود:</P>
        <Code lang="bash">{`bun run lykosjs g module users`}</Code>
        <P>يمكنك أيضاً استخدام الأمر الكامل:</P>
        <Code lang="bash">{`bun run lykosjs generate module users`}</Code>
        <P>يكتشف CLI قالب المشروع ويستدعي المولّد المناسب تلقائياً.</P>

        <H>الاكتشاف التلقائي للمشروع</H>
        <P>
          يحدد LykosJS نوع المشروع عبر قراءة ملف
          <code>package.json</code> في مجلد العمل الحالي. تحتوي مشاريع GraphQL
          على علامة قالب:
        </P>
        <Code lang="json">{`{
  "lykosAPI": {
    "template": "graphql"
  }
}`}</Code>
        <P>
          إذا كانت العلامة مضبوطة على <code>"graphql"</code>، يتم اختيار مولّد
          GraphQL. وإلا فيُعامَل المشروع كمشروع REST، بما في ذلك المشاريع التي
          أُنشئت قبل إدخال هذه العلامة.
        </P>
        <Note title="الرجوع التلقائي للافتراضي" type="info">
          إذا كان <code>package.json</code> مفقوداً أو غير قابل للقراءة أو لا
          يحتوي على علامة GraphQL، يعتمد CLI مولّد REST افتراضياً.
        </Note>

        <H>مولّد وحدات REST</H>
        <P>
          لمشاريع REST، ينشئ المولّد مجلد ميزة تحت <code>src/modules</code>.
          ويولّد المتحكمات والموجّهات والوحدات والمخططات وقواعد التحقق
          والاختبارات.
        </P>
        <P>قبل توليد الملفات، يسألك CLI إن كنت تريد تضمين خدمة (service):</P>
        <Code lang="bash">{`? Do you want to generate a Service?
❯ Yes
  No
↑/↓ to move · enter to select · esc to cancel`}</Code>
        <P>
          اختيار <code>Yes</code> يولّد خدمة ويربطها بالمتحكم عبر حقن المُنشئ
          (constructor injection). واختيار
          <code>No</code> يولّد المتحكم بدون خدمة.
        </P>
        <P>ينتج مولّد REST البنية التالية عند تفعيل توليد الخدمة:</P>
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
          عند تعطيل توليد الخدمة، يتم حذف ملف الخدمة واختبارها. وتُولَّد بقية
          ملفات وحدة REST كالمعتاد.
        </P>

        <H>مكونات REST المولَّدة</H>
        <List>
          <li>
            <b>المتحكم (Controller):</b> يوفّر معالجات الطلبات لإنشاء الموارد
            واسترجاعها وتحديثها وحذفها.
          </li>
          <li>
            <b>الموجّه (Router):</b> يسجّل نقاط نهاية REST ويفصل المسارات العامة
            عن المسارات المحمية بـ middleware المصادقة.
          </li>
          <li>
            <b>الوحدة (Module):</b> تسجّل المتحكم والموجّه المولَّدين باستخدام
            حقن الاعتمادية (dependency injection) في LykosJS.
          </li>
          <li>
            <b>الخدمة (Service):</b> توفّر نقطة بداية لمنطق الأعمال عند تفعيل
            توليد الخدمة.
          </li>
          <li>
            <b>المخطط (Schema):</b> ينشئ ملف مخطط لاسم المورد بصيغة المفرد.
          </li>
          <li>
            <b>القواعد (Rules):</b> تنشئ ملفات منفصلة لقواعد التحقق الخاصة
            بالإنشاء والتحديث.
          </li>
          <li>
            <b>الاختبارات (Tests):</b> تولّد ملفات اختبار Bun أساسية للمتحكم
            وللخدمة اختيارياً.
          </li>
        </List>
        <Note title="المصادقة المولَّدة" type="info">
          يتضمن متحكم REST المولَّد عنصراً نائباً (placeholder) باسم
          <code>verifyToken()</code> ، بينما تضبط الوحدة مصادقة Bearer عبر
          <code>defineAuth()</code>. نفّذ التحقق من الرمز قبل الاعتماد على
          المسارات المحمية.
        </Note>

        <H>مولّد وحدات GraphQL</H>
        <P>
          لمشاريع GraphQL، يستخدم CLI مولّداً مخصصاً يبدأ من المخطط. وينشئ مخطط
          GraphQL وresolver وخدمة ووحدة وملفات اختبار.
        </P>
        <P>
          وعلى عكس مولّد REST، لا يسأل توليد وحدة GraphQL عمّا إذا كنت تريد
          إنشاء خدمة. فالخدمة مضمّنة دائماً.
        </P>
        <Code lang="bash">{`bun run lykosjs g module posts`}</Code>
        <P>مثال على البنية المولَّدة:</P>
        <Code lang="text">{`src/modules/posts/
├── graphql-schema/
│   └── posts.graphql
├── posts.module.ts
├── posts.service.ts
├── posts.resolver.ts
└── tests/
    ├── posts.service.test.ts
    └── posts.resolver.test.ts`}</Code>

        <H>مكونات GraphQL المولَّدة</H>
        <List>
          <li>
            <b>مخطط GraphQL:</b> يعرّف نوع المورد ومدخلات الإنشاء والتحديث
            والاستعلامات والـ mutations.
          </li>
          <li>
            <b>Resolver:</b> يكشف معالجات الاستعلامات والـ mutations ويفوّض
            العمليات إلى الخدمة.
          </li>
          <li>
            <b>الخدمة (Service):</b> توفّر دوالّ لإنشاء الموارد واسترجاعها
            وتحديثها وحذفها.
          </li>
          <li>
            <b>الوحدة (Module):</b> تسجّل الخدمة والـ resolver باستخدام
            <code>bind()</code>.
          </li>
          <li>
            <b>الاختبارات (Tests):</b> تنشئ ملفات اختبار منفصلة للـ resolver
            وللخدمة.
          </li>
        </List>
        <P>
          يتضمن المخطط المولَّد استعلامات للقوائم ولمورد واحد، إضافةً إلى
          mutations للإنشاء والتحديث والحذف. ويفوّض الـ resolver المولَّد هذه
          العمليات إلى دوال الخدمة المقابلة.
        </P>

        <H>اصطلاحات تسمية الوحدات</H>
        <P>
          يجب أن تبدأ أسماء الوحدات بحرف وأن تحتوي فقط على أحرف وأرقام وشرطات أو
          شرطات سفلية. تُحوَّل الأسماء إلى kebab-case للمجلدات وأسماء الملفات،
          وإلى PascalCase لأسماء الأصناف المولَّدة.
        </P>
        <Code lang="bash">{`bun run lykosjs g module users
bun run lykosjs g module billing-events
bun run lykosjs g module user_profiles`}</Code>
        <P>
          بالنسبة لوحدات GraphQL، يشتق المولّد أيضاً أسماء المفرد والجمع لأنواع
          المخطط وحقول الاستعلام. استخدم اسم مورد بصيغة الجمع عند توليد وحدة
          GraphQL، ليتمكن CLI من اشتقاق صيغتي مفرد وجمع مختلفتين.
        </P>
        <Code lang="bash">{`# Valid example
bun run lykosjs g module posts

# Invalid for GraphQL generation:
bun run lykosjs g module post`}</Code>

        <H>أمان الملفات</H>
        <P>
          قبل كتابة الملفات، تتحقق المولّدات مما إذا كان أي ملف هدف موجوداً
          بالفعل. وإذا وُجد تعارض، يتوقف التوليد بخطأ بدلاً من الكتابة فوق
          الملفات الموجودة.
        </P>
        <P>
          إذا حدث خطأ أثناء كتابة الملفات المولَّدة، يحاول CLI حذف الملفات التي
          أُنشئت خلال عملية التوليد هذه.
        </P>
        <Note title="الملفات الموجودة يتم الحفاظ عليها" type="tip">
          تستخدم المولّدات إنشاء ملفات حصرياً ولا تكتب فوق الملفات الموجودة
          عمداً. راجع الملفات المتعارضة قبل تشغيل الأمر مرة أخرى.
        </Note>

        <H>أوامر CLI</H>
        <P>استخدم الأوامر التالية للوصول إلى CLI:</P>
        <Code lang="bash">{`# Show available commands
bun run lykosjs --help

# Generate a module
bun run lykosjs g module users

# Alternative command syntax
bun run lykosjs generate module users

# Display CLI version information
bun run lykosjs --version`}</Code>
        <P>
          يدعم CLI أيضاً <code>-h</code> كاختصار لـ
          <code>--help</code>، و<code>-v</code> كاختصار لـ
          <code>--version</code>.
        </P>

        <Note title="REST وGraphQL يستخدمان مولّدات مختلفة" type="info">
          يحدد قالب المشروع البنية المولَّدة. تستخدم وحدات REST المتحكمات
          والموجّهات، بينما تستخدم وحدات GraphQL المخططات والـ resolvers. تأكد
          من تشغيل الأمر من مجلد المشروع المقصود.
        </Note>
      </>
    ),
  },

  websockets: {
    title: "WebSockets",
    eyebrow: "البنية المعمارية",
    description:
      "أنشئ تطبيقات تعمل في الوقت الفعلي باستخدام Socket.IO، المدمج بشكل أصلي في خادم LykosJS ونظام حقن الاعتماديات.",
    body: (
      <div dir="rtl">
        <>
          <H>تهيئة Socket.IO</H>
          <div dir="ltr">
            <Code>{`const io = app.socketIO({
  cors: {
    origin: 'https://app.example.com',
  },
})

io.on('connection', (socket) => {
  socket.emit('ready', { ok: true })
})`}</Code>
          </div>
          <P>
            يوفر LykosJS تكاملاً مدمجاً مع Socket.IO، مدعوماً بواسطة{" "}
            <code>@socket.io/bun-engine</code>. يؤدي استدعاء{" "}
            <code>app.socketIO()</code> إلى إنشاء خادم Socket.IO وربطه بمحرك
            Bun. مسار المحرك الافتراضي هو <code>/socket.io/</code>.
          </P>
          <P>
            تتم تهيئة هذا التكامل مرة واحدة فقط لكل نسخة من التطبيق. وتُعيد
            الاستدعاءات اللاحقة لـ <code>socketIO()</code> خادم Socket.IO
            الموجود بالفعل بدلاً من إنشاء خادم آخر.
          </P>

          <H>حقن Socket.IO داخل الوحدات</H>
          <div dir="ltr">
            <Code>{`app.modules(Modules)`}</Code>
          </div>
          <P>
            عند تحميل الوحدات، يتيح LykosJS تلقائياً خادم Socket.IO الذي تمت
            تهيئته من خلال حاوية حقن الاعتماديات. يمكنك حقن
            <code>Server</code> الخاص بـ Socket.IO داخل Providers باستخدام الصنف
            نفسه كرمز للحقن (Injection Token).
          </P>
          <div dir="ltr">
            <Code>{`import { Server } from 'socket.io'

export class NotificationsService {
  constructor(private readonly io: Server) {}

  notify(userId: string, message: string) {
    this.io.to(userId).emit('notification', { message })
  }
}`}</Code>
          </div>
          <P>يمكنك أيضاً توفير نسخة صريحة من Socket.IO من خلال سياق الوحدات:</P>
          <div dir="ltr">
            <Code>{`app.modules(Modules, { io })`}</Code>
          </div>

          <Note title="قم بالتهيئة قبل تحميل الوحدات" type="info">
            استدعِ <code>app.socketIO()</code> قبل <code>app.modules()</code>{" "}
            عندما تعتمد وحداتك على خادم Socket.IO. وإلا، فقم بتوفير خادم موجود
            بشكل صريح من خلال سياق الوحدات.
          </Note>

          <H>تشغيل الخادم</H>
          <div dir="ltr">
            <Code>{`app.listen(4000)`}</Code>
          </div>
          <P>
            يحصل خادم HTTP تلقائياً على تكامل Socket.IO عند بدء تشغيله، مما يسمح
            لمسارات HTTP والاتصالات الآنية بالعمل من خلال تطبيق LykosJS نفسه.
          </P>
        </>
      </div>
    ),
  },

  sequelize: {
    title: "Sequelize",
    eyebrow: "البيانات",
    description:
      "اربط LykosJS بقواعد بيانات SQL باستخدام Sequelize: النماذج بوصفها مخططات للجداول، والخدمات المحقونة عبر DI، والتحقق من البيانات، وتقسيم الصفحات، والمعاملات، والعلاقات، وعمليات الترحيل.",
    body: (
      <>
        <H>نظرة عامة</H>
        <P>
          لا يتضمن LykosJS أي ORM مدمج. تتم إضافة الوصول إلى قاعدة البيانات من
          خلال نظام حقن الاعتماديات الخاص به، مما يسمح لك باستخدام Sequelize أو
          أي مكتبة أخرى دون أن يحتاج الإطار إلى معرفة تفاصيلها. Sequelize هو ORM
          يعتمد على الوعود (Promises)، ويدعم PostgreSQL وMySQL وMariaDB وSQLite
          وMicrosoft SQL Server.
        </P>
        <P>
          يحتوي REST Starter مسبقًا على مجلد <code>schemas/</code> داخل كل وحدة
          من وحدات الميزات لتنظيم مخططات قاعدة البيانات. يستخدم هذا الدليل ذلك
          المجلد لوضع نماذج Sequelize وربطها بالخدمات باستخدام
          <code>value()</code> و<code>bind()</code>.
        </P>
        <Code lang="text">{`src/
├── config/
│   └── db/
│       ├── sequelize.ts        # نسخة Sequelize
│       └── associations.ts     # العلاقات بين النماذج
├── launch.ts
└── modules/
    └── users/
        ├── schemas/
        │   └── user.schema.ts  # النموذج
        ├── users.service.ts
        ├── users.controller.ts
        └── users.module.ts`}</Code>
        <P>يتكون هذا التكامل من أربعة أجزاء:</P>
        <List>
          <li>
            <b>الاتصال:</b> نسخة واحدة مشتركة من <code>Sequelize</code>
            تُستخدم في جميع أنحاء التطبيق.
          </li>
          <li>
            <b>النموذج:</b> صنف يصف جدولًا وأعمدته.
          </li>
          <li>
            <b>الوحدة:</b> تسجل النموذج باستخدام <code>value()</code> وتحقنه
            داخل الخدمة باستخدام <code>bind()</code>.
          </li>
          <li>
            <b>الخدمة:</b> تحتوي على الاستعلامات وترمي استثناءات HTTP عندما يكون
            السجل غير موجود أو عند حدوث تعارض.
          </li>
        </List>

        <H>التثبيت</H>
        <P>
          ثبّت Sequelize مع Driver قاعدة البيانات الذي يتوافق مع قاعدة البيانات
          التي تستخدمها.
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
          يمكنك اختياريًا تثبيت CLI الخاص بعمليات الترحيل كاعتمادية للتطوير:
        </P>
        <Code lang="bash">{`bun add -d sequelize-cli`}</Code>
        <Note title="يجب أن يتوافق نوع قاعدة البيانات مع Driver" type="info">
          يحدد الخيار <code>dialect</code> الذي تمرره إلى Sequelize الـ Driver
          الذي سيتم تحميله. تثبيت <code>pg</code> مع إعداد
          <code>mysql</code> سيؤدي إلى فشل عند تنفيذ أول استعلام.
        </Note>

        <H>إنشاء الاتصال</H>
        <P>
          أنشئ نسخة Sequelize مرة واحدة ثم صدّرها. تستورد جميع النماذج النسخة
          نفسها.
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
          تتحكم خيارات <code>pool</code> بعدد الاتصالات التي يحتفظ بها التطبيق
          مفتوحة. اجعل قيمة <code>max</code> أقل من الحد الأقصى للاتصالات
          المسموح به في خادم قاعدة البيانات، خصوصًا عند تشغيل عدة نسخ من
          التطبيق.
        </P>

        <H>تعريف النموذج</H>
        <P>
          النموذج هو صنف يرث من <code>Model</code> ويتم تهيئته باستخدام
          <code>init()</code>. تحديد أنواع الخصائص يمنحك استعلامات ونتائج ذات
          أنواع محددة في TypeScript.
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
        <Note title="استخدم declare مع خصائص النموذج" type="warning">
          يجب تعريف حقول الخصائص باستخدام <code>declare</code>. بدونه، ستُصدر
          TypeScript حقولًا فعلية داخل الصنف تتعارض مع Getters وSetters التي
          ينشئها Sequelize، مما يجعل قراءة الخاصية تُرجع دائمًا
          <code>undefined</code>.
        </Note>

        <H>الحذف المنطقي والطوابع الزمنية</H>
        <P>
          يضيف Sequelize حقلي <code>createdAt</code> و<code>updatedAt</code>
          تلقائيًا. إذا كنت تريد الاحتفاظ بالسجلات المحذوفة داخل الجدول، فعّل
          الخيار <code>paranoid</code> ضمن إعدادات النموذج.
        </P>
        <Code lang="ts">{`{
  sequelize,
  tableName: 'users',
  paranoid: true, // تجعل destroy() يضبط deletedAt بدلًا من حذف السجل
}`}</Code>
        <P>
          عند تفعيل <code>paranoid</code>، تتجاهل الاستعلامات العادية السجلات
          التي تحتوي على قيمة في <code>deletedAt</code>. تذكّر ذلك عند قراءة
          البيانات المرتبطة: العلاقة التي تشير إلى سجل محذوف منطقيًا ستُرجع
          <code>null</code>، لذلك يجب على الكود الذي يقرأ سجلًا مرتبطًا التعامل
          مع احتمال عدم وجوده.
        </P>

        <H>تسجيل النموذج داخل الوحدة</H>
        <P>
          سجّل صنف النموذج باستخدام <code>value()</code>. يصبح الصنف نفسه مفتاح
          الحقن (Injection Token)، ويقوم Container بحقن الصنف وليس نسخة منه. بعد
          ذلك، حدّد اعتماديات مُنشئ الخدمة باستخدام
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
          تستقبل الخدمة النموذج من خلال Constructor. استخدم
          <code>typeof UserSchema</code> كنوع، لأنك تحقن الصنف وتستدعي الدوال
          الثابتة (Static Methods) الخاصة به مثل
          <code>findByPk()</code>.
        </P>
        <Note title="value() تستقبل صنفًا" type="info">
          تقبل <code>value()</code> مفتاح حقن من نوع Class. لا تدعم تمرير كائن
          عادي أو نسخة من كائن. وبما أن النماذج عبارة عن Classes، فهي مناسبة
          لهذا الاستخدام.
        </Note>

        <H>كتابة الخدمة</H>
        <P>
          تتولى الخدمة مسؤولية جميع الاستعلامات. وتحول السجلات غير الموجودة
          وانتهاكات القيود إلى استثناءات HTTP الموضحة في صفحة{" "}
          <a href="/docs/v1.0.0/errors">معالجة الأخطاء</a>.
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

        <H>استخدام الخدمة داخل Controller</H>
        <P>
          تحقّق من صحة المدخلات غير الموثوقة باستخدام Validator قبل وصولها إلى
          الخدمة. تقتصر مسؤولية Controller على قراءة الطلب واستدعاء الخدمة
          وإنشاء الاستجابة.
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
        <Note title="ضع حدًا أقصى لحجم الصفحة" type="tip">
          يقيّد المثال قيمة <code>limit</code> لتكون 100 كحد أقصى. لا تمرر قيمة
          limit من Query String إلى قاعدة البيانات دون تحديد حد أعلى لها.
        </Note>

        <H>الاتصال بقاعدة البيانات قبل تشغيل الخادم</H>
        <P>
          افتح اتصال قاعدة البيانات قبل أن يبدأ الخادم باستقبال الطلبات، حتى
          يؤدي إدخال كلمة مرور خاطئة أو تعذّر الوصول إلى المضيف إلى فشل التشغيل
          مباشرة بدلًا من ظهور المشكلة عند وصول أول طلب.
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
          لإغلاق مجموعة الاتصالات (Connection Pool) عند توقف العملية، استدعِ{" "}
          <code>sequelize.close()</code> داخل معالج إيقاف التشغيل.
        </P>
        <Code lang="ts">{`process.on('SIGTERM', async () => {
  await sequelize.close()
  process.exit(0)
})`}</Code>

        <H>العلاقات (Associations)</H>
        <P>
          عرّف العلاقات بعد تهيئة جميع النماذج. يساعد وضعها في ملف منفصل على
          إبقاء النماذج خالية من الاستيرادات الدائرية.
        </P>
        <Code lang="ts">{`// src/config/db/associations.ts
import { UserSchema } from '../../modules/users/schemas/user.schema'
import { PostSchema } from '../../modules/posts/schemas/post.schema'

export function setupAssociations() {
  UserSchema.hasMany(PostSchema, { foreignKey: 'authorId', as: 'posts' })
  PostSchema.belongsTo(UserSchema, { foreignKey: 'authorId', as: 'author' })
}`}</Code>
        <P>
          يمكنك تحميل البيانات المرتبطة باستخدام <code>include</code>. يجب أن
          تتطابق قيمة <code>as</code> مع الاسم المستعار الذي استخدمته عند تعريف
          العلاقة، كما يحتاج <code>include</code> إلى صنف النموذج كقيمة فعلية،
          وليس كنوع فقط.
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
        <Note title="قد تكون السجلات المرتبطة غير موجودة" type="warning">
          علاقة <code>belongsTo</code> تستخدم LEFT JOIN. إذا حُذف السجل المرتبط
          أو حُذف منطقيًا باستخدام <code>paranoid</code>، فستكون قيمة{" "}
          <code>post.author</code> هي <code>null</code>. تحقّق من وجودها قبل
          قراءة خصائصها.
        </Note>

        <H>تقسيم الصفحات مع العلاقات</H>
        <P>
          تُرجع <code>findAndCountAll()</code> السجلات والعدد الإجمالي في
          استدعاء واحد. عند تضمين علاقة <code>hasMany</code> داخل الاستعلام، قد
          تتكرر السجلات بسبب JOIN، ويصبح العدد غير دقيق. أضف
          <code>distinct: true</code> لاحتساب المفاتيح الأساسية الفريدة.
        </P>
        <Code lang="ts">{`const { count, rows } = await this.userSchema.findAndCountAll({
  include: [{ model: PostSchema, as: 'posts' }],
  distinct: true,
  limit,
  offset,
})`}</Code>

        <H>المعاملات (Transactions)</H>
        <P>
          استخدم معاملة مُدارة (Managed Transaction) عندما تحتاج إلى تنفيذ عدة
          عمليات كتابة يجب أن تنجح جميعها أو تفشل جميعها. ينفّذ Sequelize عملية
          Commit عندما تنتهي الدالة بنجاح، وينفّذ Rollback عندما ترمي الدالة
          خطأ.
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
        <Note title="مرّر المعاملة إلى كل استعلام" type="warning">
          أي استعلام لا يستقبل <code>{`{ transaction }`}</code> سيتم تنفيذه خارج
          المعاملة. لن يتم التراجع عنه، وقد لا يتمكن من قراءة السجلات التي لم
          يتم اعتمادها بعد.
        </Note>

        <H>عمليات الترحيل (Migrations)</H>
        <P>
          استخدم عمليات الترحيل لتغيير مخطط قاعدة البيانات بطريقة منظمة وقابلة
          للتكرار. قم بتهيئة CLI مرة واحدة، واتركه ينشئ ملفات الترحيل وينفذها.
        </P>
        <Code lang="bash">{`bunx sequelize-cli init
bunx sequelize-cli migration:generate --name create-users
bunx sequelize-cli db:migrate
bunx sequelize-cli db:migrate:undo`}</Code>
        <P>
          تقوم <code>sequelize.sync()</code> بإنشاء الجداول غير الموجودة
          اعتمادًا على النماذج. وهي مناسبة في المراحل الأولى من التطوير وأثناء
          الاختبارات.
        </P>
        <Note
          title="لا تستخدم sync() مع force أو alter في بيئة الإنتاج"
          type="warning"
        >
          تقوم <code>{`sync({ force: true })`}</code> بحذف جميع الجداول قبل
          إعادة إنشائها، بينما تقوم <code>{`sync({ alter: true })`}</code>
          بتعديل الأعمدة لتتوافق مع النماذج. يمكن أن تؤدي العمليتان إلى فقدان
          البيانات. استخدم عمليات الترحيل عند إجراء أي تغيير على مخطط قاعدة
          البيانات في بيئة الإنتاج.
        </Note>

        <H>معالجة أخطاء قاعدة البيانات</H>
        <P>
          يرمي Sequelize أنواعًا خاصة به من الأخطاء. حوّل الأخطاء التي تشير إلى
          مشكلة في طلب العميل إلى استثناءات HTTP، واترك بقية الأخطاء تنتشر كما
          هي حتى لا يتم إخفاء المشكلات غير المتوقعة.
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
          يرث <code>UniqueConstraintError</code> من
          <code>ValidationError</code>، لذلك يجب التحقق منه أولًا. لا ترسل خطأ
          Sequelize الخام إلى العميل، فقد يحتوي على جملة SQL وتفاصيل الجداول
          الداخلية.
        </P>

        <H>اختبار الخدمات</H>
        <P>
          بما أن النموذج يتم حقنه، يمكنك في اختبار الوحدة تمرير كائن وهمي صغير
          (Fake) بدلًا من الاتصال بقاعدة بيانات حقيقية.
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
          بالنسبة للاستعلامات والقيود والمعاملات، نفّذ اختبارات التكامل باستخدام
          قاعدة بيانات اختبار حقيقية. لا يمكن للكائن الوهمي (Mock) التأكد من صحة
          الاستعلام.
        </P>

        <H>الأخطاء الشائعة</H>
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

        <H>أفضل الممارسات</H>
        <List>
          <li>أنشئ نسخة واحدة من Sequelize وشاركها بين أجزاء التطبيق.</li>
          <li>
            احتفظ بالاستعلامات داخل الخدمات. يجب ألا تتعامل Controllers مباشرة
            مع النماذج.
          </li>
          <li>تحقّق من صحة المدخلات قبل وصولها إلى النموذج.</li>
          <li>
            ضع حدًا أقصى لحجم الصفحة واستخدم <code>distinct: true</code>
            عند تضمين علاقات <code>hasMany</code>.
          </li>
          <li>مرّر المعاملة إلى كل استعلام داخل المعاملة نفسها.</li>
          <li>
            استخدم عمليات الترحيل في بيئة الإنتاج، وليس <code>sync()</code>.
          </li>
          <li>
            تعامل مع قيمة <code>null</code> في كل علاقة اختيارية.
          </li>
          <li>لا تكشف أخطاء قاعدة البيانات الخام لعملاء API.</li>
        </List>

        <Note title="نماذج عند الإدخال، وبيانات عادية عند الإخراج" type="tip">
          يحتوي كائن Sequelize Instance على دوال وحالة داخلية. عند إرجاع
          البيانات إلى العملاء أو تخزينها في Cache، حوّلها باستخدام
          <code>user.toJSON()</code> حتى لا تخرج من الخدمة إلا البيانات العادية
          (Plain Data).
        </Note>
      </>
    ),
  },

  drizzle: {
    title: "Drizzle",
    eyebrow: "البيانات",
    description:
      "استخدم Drizzle ORM مع LykosJS: مخططات بيانات محددة الأنواع باستخدام TypeScript، واتصال بقاعدة البيانات مشترك عبر نظام حقن الاعتماديات، واستعلامات علائقية، ومعاملات، وعمليات ترحيل.",
    body: (
      <>
        <H>نظرة عامة</H>
        <P>
          Drizzle هو ORM مبني باستخدام TypeScript ويحافظ على قربك من SQL. تقوم
          بوصف الجداول على شكل كائنات TypeScript، وتكون جميع الاستعلامات وعمليات
          الإدخال والنتائج محددة الأنواع اعتمادًا على ذلك الوصف. لا توجد
          Decorators ولا Classes للنماذج.
        </P>
        <P>
          لا يتضمن LykosJS طبقة خاصة بقواعد البيانات، لذلك يتم ربط Drizzle من
          خلال نظام حقن الاعتماديات. النمط بسيط: عرّف الجداول داخل ملفات Schema
          الموجودة في وحدات الميزات الخاصة بها، وضع اتصال Drizzle داخل صنف{" "}
          <code>Database</code>، ثم سجّل هذا الصنف كمزوّد (Provider) واحقنه داخل
          الخدمات التي تحتاج إليه.
        </P>
        <Code lang="text">{`src/
├── config/
│   └── db/
│       ├── connect-db.ts       # التحقق من الاتصال
│       ├── drizzle.ts          # Pool + Database class
│       └── migration.ts        # مشغل عمليات الترحيل
├── modules/
│   ├── users/
│   │   ├── schemas/
│   │   │   └── user.schema.ts # جدول المستخدمين + الأنواع المستنتجة
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   └── users.controller.ts
│   └── posts/
│       ├── schemas/
│       │   └── post.schema.ts # جدول المنشورات + الأنواع المستنتجة
│       ├── posts.module.ts
│       ├── posts.service.ts
│       └── posts.controller.ts
├── launch.ts
└── drizzle/                    # ملفات SQL الناتجة عن عمليات الترحيل
drizzle.config.ts               # إعدادات drizzle-kit`}</Code>

        <H>التثبيت</H>
        <P>
          يستخدم هذا الدليل PostgreSQL من خلال Driver المسمى <code>pg</code>.
          يدعم Drizzle أنواعًا أخرى من قواعد البيانات باستخدام Drivers خاصة بها.
        </P>
        <Code lang="bash">{`bun add drizzle-orm pg
bun add -d drizzle-kit @types/pg`}</Code>
        <Note title="قواعد بيانات أخرى" type="info">
          لاستخدام MySQL، استخدم <code>drizzle-orm/mysql2</code> مع
          <code> mysql2</code>، أما SQLite فيمكن استخدام
          <code>drizzle-orm/bun-sqlite</code> مع SQLite المدمجة في Bun. تأتي
          أدوات إنشاء المخططات من الوحدة الخاصة بنوع قاعدة البيانات، مثل{" "}
          <code>drizzle-orm/mysql-core</code>.
        </Note>

        <H>تعريف المخطط (Schema)</H>
        <P>
          الجداول عبارة عن كائنات TypeScript عادية يتم إنشاؤها باستخدام أداة
          تعريف الجداول الخاصة بنوع قاعدة البيانات. احتفظ بكل Schema داخل وحدة
          الميزة الخاصة بها بدلًا من إنشاء ملف مركزي واحد لجميع المخططات. يقوم
          Drizzle باستنتاج أنواع الصفوف مباشرة من تعريف كل جدول.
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
          يمثّل <code>$inferSelect</code> نوع الصف الذي تقرأه من قاعدة البيانات،
          بينما يمثّل <code>$inferInsert</code> نوع البيانات التي تمررها عند
          الإدخال، حيث تكون الأعمدة التي تمتلك قيمًا افتراضية اختيارية.
        </P>
        <List>
          <li>
            <code>pgTable()</code> تُعرّف جدول PostgreSQL.
          </li>
          <li>
            <code>pgEnum()</code> تنشئ Enum خاصًا بـ PostgreSQL اعتمادًا على قيم{" "}
            <code>UserRole</code>.
          </li>
          <li>
            <code>uniqueIndex()</code> تنشئ فهارس فريدة لأعمدة اسم المستخدم
            والبريد الإلكتروني.
          </li>
          <li>
            <code>User</code> يمثّل صفًا تمت قراءته من قاعدة البيانات.
          </li>
          <li>
            <code>NewUser</code> يمثّل بيانات الإدخال، مع جعل الأعمدة التي تمتلك
            قيمًا افتراضية اختيارية.
          </li>
        </List>
        <Note title="ملفات Schema لا تحتاج إلى حقن الاعتماديات" type="info">
          <code>UserSchema</code> هو كائن جدول تابع لـ Drizzle، وليس Constructor
          لصنف. احتفظ به كمتغير <code>const</code> عادي ومصدّر، واستورده مباشرة
          في أي مكان تحتاج إليه. حاوية DI تحتاج فقط إلى تسجيل صنف{" "}
          <code>Database</code>.
        </Note>

        <H>إنشاء اتصال قاعدة البيانات</H>
        <P>
          أنشئ PostgreSQL Pool واحدًا واتصال Drizzle واحدًا. يقوم صنف
          <code>Database</code> بتغليف الاتصال حتى يتمكن LykosJS من حقنه داخل
          الخدمات. يتم تجميع كائن Schema الذي يتم تمريره إلى Drizzle من ملفات
          Schema الموجودة داخل وحدات الميزات الخاصة بها. ولا يتطلب ذلك نقل هذه
          الملفات إلى مجلد مركزي.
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
          لا يحتوي صنف <code>Database</code> على أي اعتماديات داخل Constructor،
          لذلك يستطيع LykosJS تسجيله مباشرة. كل خدمة تحقن
          <code>Database</code> تصل إلى اتصال Drizzle نفسه من خلال
          <code>this.db.connection</code>.
        </P>
        <Note
          title="تمرير Schema يتيح استخدام الاستعلامات العلائقية"
          type="info"
        >
          يتيح الخيار <code>{`{ schema }`}</code> استخدام
          <code>db.query</code>، وهي واجهة الاستعلامات العلائقية في Drizzle. في
          هذا المثال، تم تسجيل الجداول باسم <code>users</code> و
          <code>posts</code>، لذلك يمكنك الوصول إليها من خلال
          <code>database.query.users</code> و<code>database.query.posts</code>.
          دون تمرير خيار Schema، ستظل أدوات بناء الاستعلامات العادية (
          <code>select</code> و<code>insert</code> و<code>update</code> و
          <code>delete</code>) متاحة.
        </Note>

        <H>الاتصال بـ PostgreSQL</H>
        <P>
          تحقّق من اتصال قاعدة البيانات قبل تشغيل التطبيق. يكفي تنفيذ استعلام
          بسيط للتأكد من إمكانية الوصول إلى PostgreSQL.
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

        <H>تنفيذ عمليات الترحيل (Migrations)</H>
        <P>
          استخدم Drizzle Kit لإنشاء ملفات SQL الخاصة بعمليات الترحيل من ملفات
          Schema وتطبيقها على قاعدة البيانات. وبما أن المخططات موزعة عبر وحدات
          الميزات، اضبط Drizzle Kit باستخدام نمط Glob لاكتشاف جميع هذه الملفات.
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

        <H>تسجيل قاعدة البيانات داخل Module</H>
        <P>
          يُعد صنف <code>Database</code> مزوّدًا عاديًا. لا تحتاج إلى
          <code> value()</code> أو <code>bind()</code> لأنه لا يمتلك اعتماديات
          داخل Constructor. سجّله داخل وحدة الميزة واحقنه في الخدمات التي تحتاج
          إلى الوصول لقاعدة البيانات.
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
          يجب أن تقوم <code>NotificationsModule</code> بتصدير
          <code>NotificationsService</code> حتى يمكن الوصول إليها وحقنها داخل{" "}
          <code>UsersModule</code>.
        </P>
        <Note
          title="حافظ على المزوّدات والتصديرات ضمن النطاق الصحيح"
          type="info"
        >
          لا تكشف الوحدة المستوردة إلا عن المزوّدات التي تقوم بتصديرها. تأكد من
          أن <code>NotificationsModule</code> يحتوي على
          <code>NotificationsService</code> ضمن قائمة exports الخاصة به.
        </Note>

        <H>كتابة الاستعلامات داخل Service</H>
        <P>
          تقوم الخدمة بقراءة البيانات وكتابتها من خلال
          <code>this.db.connection</code>. وبما أن Schema محدد الأنواع، فإن
          استخدام اسم عمود غير صحيح أو قيمة من نوع غير مناسب سيؤدي إلى خطأ أثناء
          الترجمة (Compile Time). يمكنك حقن خدمات أخرى إلى جانب
          <code>Database</code> باستخدام <code>bind()</code>.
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
          تعيد عمليات الإدخال والتحديث والحذف مصفوفة من السجلات عند استدعاء
          <code>returning()</code>. استخرج العنصر الأول منها، وتعامل مع غيابه
          على أنه يعني أن السجل غير موجود.
        </P>
        <Note title="استخدم الحقول الفعلية الموجودة في Schema" type="info">
          يستخدم هذا المثال الحقول المعرفة في <code>UserSchema</code>، مثل{" "}
          <code>firstName</code> و<code>lastName</code> و<code>username</code> و
          <code>email</code> و<code>role</code>. كما يتضمن النوع المستنتج{" "}
          <code>NewUser</code> حقول قاعدة البيانات مع متطلبات الإدخال الخاصة بكل
          منها.
        </Note>

        <H>الفلاتر الديناميكية</H>
        <P>
          تتجاهل <code>and()</code> الشروط التي تكون قيمتها
          <code>undefined</code>، مما يجعل إنشاء الفلاتر الاختيارية أمرًا سهلًا.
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
        <Note title="يتم تمرير القيم كمعاملات" type="info">
          يرسل Drizzle القيم على شكل Query Parameters، لذلك لا يتم دمج مصطلح
          البحث أعلاه داخل نص SQL مباشرة. وتكون رموز
          <code>%</code> جزءًا من قيمة المعامل المرسل.
        </Note>

        <H>الاستعلامات العلائقية (Relational Queries)</H>
        <P>
          عند تسجيل الجداول والعلاقات داخل Schema قاعدة البيانات، تتيح
          <code>db.query</code> تحميل البيانات المتداخلة باستخدام واجهة
          الاستعلامات العلائقية الخاصة بـ Drizzle.
        </P>
        <P>
          احتفظ بالجدول والعلاقات الخاصة به داخل وحدة الميزة التي تمتلكه. على
          سبيل المثال، يمكن لوحدة المنشورات تعريف جدولها وعلاقاته باستخدام
          Schema المستخدمين المستوردة من وحدة المستخدمين.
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
          عرّف العلاقة العكسية داخل Schema المستخدمين إذا كنت تريد الاستعلام عن
          منشورات المستخدم باستخدام <code>with</code>.
        </P>
        <Code lang="ts">{`// Add to src/modules/users/schemas/user.schema.ts
import { relations } from 'drizzle-orm'
import { PostSchema } from '../../posts/schemas/posts.schema'

export const usersRelations = relations(UserSchema, ({ many }) => ({
  posts: many(PostSchema),
}))`}</Code>
        <P>
          أضف جدول المنشورات وتعريفي العلاقتين إلى كائن Schema الذي يتم تمريره
          إلى <code>drizzle()</code>. يعمل كائن Schema هنا كنقطة تجميع فقط من
          أجل واجهة Drizzle العلائقية، بينما تبقى تعريفات الجداول الفعلية داخل
          وحدات الميزات الخاصة بها.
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
        <P>يمكنك الآن الاستعلام عن مستخدم مع منشوراته:</P>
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
          استخدم <code>findMany()</code> لجلب قائمة من السجلات و
          <code>findFirst()</code> لجلب سجل واحد. أما الاستعلامات التي تحتاج إلى
          JOIN أو عمليات تجميع (Aggregates)، فاستخدم Query Builder.
        </P>

        <H>المعاملات (Transactions)</H>
        <P>
          تقوم <code>db.transaction()</code> بتنفيذ Commit عند انتهاء Callback
          بنجاح، وتنفيذ Rollback عند حدوث خطأ. استخدم كائن
          <code>tx</code> بدلًا من <code>this.connection</code> في جميع
          الاستعلامات داخل Callback.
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
        <Note title="لا تخلط بين connection و tx" type="warning">
          أي استعلام يستخدم <code>this.connection</code> داخل Callback المعاملة
          سيتم تنفيذه خارج المعاملة. ولن يتم التراجع عنه مع بقية العمليات.
        </Note>

        <H>عمليات الترحيل (Migrations)</H>
        <P>
          يقوم Drizzle Kit بمقارنة ملفات Schema مع الحالة السابقة وإنشاء ملفات
          SQL الخاصة بعمليات الترحيل. وبما أن كل وحدة ميزة تمتلك Schema الخاصة
          بها، استخدم نمط Glob لتضمين جميع ملفات Schema.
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
        <Code lang="bash">{`# إنشاء ملفات SQL لعمليات الترحيل اعتمادًا على تغييرات Schema
bunx drizzle-kit generate

# تطبيق عمليات الترحيل المعلقة
bunx drizzle-kit migrate

# تطبيق Schema مباشرة على قاعدة البيانات (للتطوير فقط)
bunx drizzle-kit push

# استعراض البيانات
bunx drizzle-kit studio`}</Code>
        <P>
          يمكنك أيضًا تنفيذ عمليات الترحيل من داخل الكود الخاص بك، على سبيل
          المثال أثناء تشغيل التطبيق أو ضمن خطوة النشر.
        </P>
        <Code lang="ts">{`import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { database } from './config/db/drizzle'

await migrate(database, {
  migrationsFolder: './drizzle',
})`}</Code>
        <Note title="push مخصص لبيئة التطوير" type="warning">
          يقوم <code>drizzle-kit push</code> بتعديل قاعدة البيانات مباشرة دون
          إنشاء ملف Migration. وهو مفيد عند بناء النماذج الأولية. أما في قواعد
          البيانات المشتركة أو بيئة الإنتاج، فاستخدم
          <code>generate</code> و<code>migrate</code> حتى تتم مراجعة كل تغيير
          وتسجيله.
        </Note>

        <H>تشغيل التطبيق وإيقافه</H>
        <P>
          اتصل بـ PostgreSQL ونفّذ عمليات الترحيل قبل تشغيل الخادم. تتم مشاركة
          مزوّد <code>Database</code> نفسه مع وحدات الميزات، ويمكن إغلاق الاتصال
          به أثناء إيقاف التطبيق.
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
          إذا كنت تفضّل إدارة دورة حياة قاعدة البيانات من خلال نظام حقن
          الاعتماديات، فسجّل مزوّد <code>Database</code> داخل وحدة قاعدة بيانات
          رئيسية (Root Database Module)، ثم احصل عليه عند إيقاف التطبيق بدلًا من
          إدارة Pool مباشرة.
        </P>

        <H>معالجة أخطاء قاعدة البيانات</H>
        <P>
          تختلف أخطاء Drivers بين قواعد البيانات. في PostgreSQL، يحمل انتهاك
          القيد الفريد الرمز <code>23505</code>. وبحسب Driver وطريقة تغليف
          الخطأ، قد يكون خطأ PostgreSQL الأصلي متاحًا داخل الخطأ نفسه أو من خلال
          الخاصية <code>cause</code>.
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
          يمكنك استخدام هذه الدالة المساعدة داخل الخدمات لتحويل أخطاء قيود قاعدة
          البيانات إلى استثناءات HTTP مثل
          <code>ConflictException</code>. لا تكشف أخطاء قاعدة البيانات الخام
          للعملاء.
        </P>

        <H>الدمج مع Validator</H>
        <P>
          تصف أنواع Drizzle بنية قاعدة البيانات، بينما يتحقق Validator من صحة
          مدخلات الطلب أثناء التشغيل (Runtime). تحقّق من صحة البيانات أولًا، ثم
          مرّر الحقول التي تم التحقق منها فقط إلى الخدمة.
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
        <Note title="لا تُدخل محتوى الطلب الخام مباشرة" type="warning">
          تمرير <code>body</code> مباشرة إلى <code>values()</code>
          يسمح للعميل بتعيين أعمدة لم تكن تنوي السماح له بتعديلها، مثل
          <code>role</code> و<code>isActive</code> و<code>refreshToken</code>.
          أدخل الحقول التي تم التحقق من صحتها فقط.
        </Note>

        <H>الاختبارات (Testing)</H>
        <P>
          من الأفضل اختبار استعلامات Drizzle باستخدام قاعدة بيانات اختبار
          حقيقية، لأن Mock لا يستطيع التأكد من صحة SQL. وجّه الاختبارات إلى
          قاعدة بيانات منفصلة ونظّف الجداول قبل كل اختبار.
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
          استخدم قاعدة بيانات مخصصة للاختبارات، ووفّر تنفيذًا تجريبيًا لـ{" "}
          <code>NotificationsService</code> عند اختبار الخدمة. لا تنفّذ عمليات
          تنظيف مدمّرة على قاعدة بيانات التطوير أو الإنتاج.
        </P>

        <H>الأخطاء الشائعة</H>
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

        <H>أفضل الممارسات</H>
        <List>
          <li>
            احتفظ بـ PostgreSQL Pool واحد واتصال Drizzle واحد للتطبيق بالكامل.
          </li>
          <li>
            عرّف الجداول في ملفات Schema منفصلة داخل وحدات الميزات الخاصة بها،
            وصدّر الأنواع المستنتجة منها.
          </li>
          <li>
            احقن صنف <code>Database</code> بدلًا من حقن Drizzle Client أو كائنات
            الجداول مباشرة.
          </li>
          <li>
            احتفظ بكائن تجميع Schema داخل إعدادات قاعدة البيانات لاستخدام
            الاستعلامات العلائقية، ولا تنقل مخططات وحدات الميزات إلى ملف Schema
            مركزي.
          </li>
          <li>
            أضف دائمًا شرط <code>where</code> إلى عمليات التحديث والحذف.
          </li>
          <li>
            تعامل مع العنصر الأول من مصفوفة النتائج على أنه قد يكون غير موجود.
          </li>
          <li>استخدم عمليات الترحيل مع كل قاعدة بيانات مشتركة.</li>
          <li>
            أدخل الحقول التي تم التحقق منها فقط، ولا تمرر محتوى الطلب الخام.
          </li>
          <li>أغلق Pool عند إيقاف التطبيق.</li>
        </List>

        <Note title="الأنواع تأتي من Schema" type="tip">
          غيّر عمودًا داخل <code>user.schema.ts</code> وستشير TypeScript مباشرة
          إلى جميع الاستعلامات التي لم تعد متوافقة معه. تعامل مع ملفات Schema
          الخاصة بوحدات الميزات باعتبارها المصدر الأساسي والوحيد للحقيقة فيما
          يتعلق ببنية بياناتك.
        </Note>
      </>
    ),
  },

  mongoose: {
    title: "Mongoose",
    eyebrow: "البيانات",
    description:
      "استخدم MongoDB مع LykosJS من خلال Mongoose: المخططات والنماذج، والخدمات المعتمدة على الحقن، ومعالجة الأخطاء، وpopulate، والمعاملات والاختبارات.",
    body: (
      <>
        <H>نظرة عامة</H>
        <P>
          Mongoose هي مكتبة لنمذجة الكائنات في MongoDB. تصف بنية مستنداتك
          باستخدام Schema، وتحولها Mongoose إلى Model يتضمن التحقق من البيانات
          والقيم الافتراضية والفهارس ومساعدات الاستعلام.
        </P>
        <P>
          لا يتضمن LykosJS طبقة خاصة بقواعد البيانات، لذلك يتم ربط Mongoose من
          خلال حقن الاعتماديات. افتح اتصالاً واحداً عند بدء التشغيل، وسجّل كل
          Model باستخدام <code>value()</code>، ثم احقنه في الخدمات التي تستخدمه.
        </P>
        <Code lang="text">{`src/
├── config/
│   └── database.ts            # ملف الاتصال
├── launch.ts
└── modules/
    └── users/
        ├── schemas/
        │   └── user.schema.ts # المخطط + النموذج
        ├── users.service.ts
        ├── users.controller.ts
        └── users.module.ts`}</Code>

        <H>التثبيت</H>
        <Code lang="bash">{`bun add mongoose`}</Code>
        <P>
          تحتاج إلى خادم MongoDB قيد التشغيل، سواء كان محلياً أو مستضافاً (مثل
          MongoDB Atlas). خزّن سلسلة الاتصال الخاصة به في متغير بيئة.
        </P>
        <Code lang="env">{`MONGODB_URI=mongodb://localhost:27017/my_app`}</Code>

        <H>الاتصال بـ MongoDB</H>
        <P>
          يحتفظ Mongoose باتصال افتراضي واحد. افتحه مرة واحدة قبل بدء تشغيل
          الخادم، وسجّل أحداث الاتصال حتى تتمكن من ملاحظة المشكلات.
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
          تجعل <code>serverSelectionTimeoutMS</code> التطبيق يفشل بسرعة عندما
          يتعذر الوصول إلى MongoDB، بدلاً من الانتظار حتى انتهاء المهلة
          الافتراضية.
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

        <H>تعريف Schema و Model</H>
        <P>
          يصف Schema الحقول وأنواعها والقواعد الخاصة بها. أما Model الذي يتم
          إنشاؤه منه فهو الكائن الذي تستخدمه لتنفيذ الاستعلامات. وبما أن نظام DI
          في LykosJS يتطلب مُنشئات الأصناف كرموز للحقن، يتم تمديد نموذج Mongoose
          المُنشأ باستخدام صنف اسمه <code>UserSchema</code>.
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
            تضيف <code>timestamps</code> حقلي <code>createdAt</code> و{" "}
            <code>updatedAt</code> تلقائياً.
          </li>
          <li>
            تخفي <code>select: false</code> حقل <code>password</code> من
            الاستعلامات، إلا إذا طلبته باستخدام <code>select('+password')</code>
            .
          </li>
          <li>
            تستنتج <code>InferSchemaType</code> نوع TypeScript من المخطط، لذلك
            لن تحتاج إلى تعريف واجهة منفصلة والحفاظ عليها.
          </li>
          <li>
            تنشئ <code>unique: true</code> فهرساً فريداً. لكنه ليس أداة للتحقق
            من البيانات، لذلك ستفشل العملية عند رفض MongoDB لعملية الكتابة بسبب
            وجود قيمة مكررة.
          </li>
        </List>

        <H>تسجيل النموذج داخل وحدة</H>
        <P>
          سجّل صنف النموذج باستخدام <code>value()</code>، ثم حدّد اعتماديات
          مُنشئ الخدمة باستخدام <code>bind()</code>. يقوم الحاوي بحقن صنف
          النموذج نفسه، وليس نسخة جديدة منه.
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

        <H>كتابة الخدمة</H>
        <P>
          تنفّذ الخدمة الاستعلامات وتحول حالات الفشل إلى استثناءات HTTP. تحقق من
          أن المعرّف ObjectId صالح قبل تنفيذ الاستعلام باستخدامه.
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
        <Note
          title="التحقق من البيانات أثناء التحديث معطّل افتراضياً"
          type="warning"
        >
          لا تنفّذ مساعدات الاستعلام مثل <code>findByIdAndUpdate()</code> عمليات
          التحقق من المخطط إلا إذا مرّرت{" "}
          <code>{`{ runValidators: true }`}</code>. وبدون ذلك، قد يخزّن التحديث
          قيمة كانت سترفضها عملية <code>create()</code>. مرّر أيضاً{" "}
          <code>{`{ new: true }`}</code> للحصول على المستند بعد تحديثه بدلاً من
          المستند القديم.
        </Note>

        <H>lean() والمستندات</H>
        <P>
          يعيد الاستعلام العادي مستندات Mongoose. تحتوي هذه المستندات على تتبع
          التغييرات والقيم الافتراضية الافتراضية (virtuals) والطرق و{" "}
          <code>save()</code>، مما يجعلها أكثر استهلاكاً للموارد. أضف{" "}
          <code>lean()</code> للحصول على كائنات JavaScript عادية بدلاً منها.
        </P>
        <List>
          <li>
            استخدم <code>lean()</code> في نقاط النهاية المخصصة للقراءة فقط. فهو
            أسرع ويستهلك ذاكرة أقل.
          </li>
          <li>
            استخدم المستندات عندما تحتاج إلى تعديلها واستدعاء{" "}
            <code>save()</code>، أو عندما تعتمد على القيم الافتراضية الافتراضية
            (virtuals) وطرق النسخة.
          </li>
        </List>
        <P>
          نتيجة lean هي كائن عادي، لذلك فهي جاهزة بالفعل للتسلسل والتخزين المؤقت
          وإعادتها إلى العملاء.
        </P>

        <H>استخدامه من Controller</H>
        <P>
          تحقق من جسم الطلب باستخدام Validator، ثم استدعِ الخدمة وأعد الاستجابة.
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
        <Note title="قم بتشفير كلمات المرور قبل حفظها" type="warning">
          يخزّن المخطط أي سلسلة نصية تمررها إليه. قم بتشفير كلمات المرور
          باستخدام دالة مخصصة لتشفير كلمات المرور قبل استدعاء{" "}
          <code>create()</code>، ولا تُرجع هذا الحقل أبداً ضمن الاستجابة.
        </Note>

        <H>تحويل أخطاء Mongoose إلى أخطاء HTTP</H>
        <P>
          تُصدر Mongoose وبرنامج تشغيل MongoDB الخاص بها أخطاءً خاصة بهما. حوّل
          الأخطاء التي تشير إلى وجود مشكلة في طلب العميل، واترك بقية الأخطاء
          تنتقل كما هي.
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
          تُبلغ MongoDB عن القيمة المكررة في الفهرس الفريد باستخدام رمز الخطأ{" "}
          <code>11000</code>.
        </P>

        <H>العلاقات واستخدام populate</H>
        <P>
          لا تنفّذ MongoDB عمليات الربط بين المجموعات نيابةً عنك. خزّن مرجعاً
          باستخدام <code>ref</code>، واطلب من Mongoose تحميل المستند المشار إليه
          باستخدام <code>populate()</code>.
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
          حدّد الحقول التي تحتاج إليها فقط داخل <code>populate()</code>. إذا تم
          حذف المستند المشار إليه، فستكون قيمة الحقل الذي تم تحميله هي{" "}
          <code>null</code>، لذلك تحقق من وجوده قبل قراءة أي قيمة منه.
        </P>

        <H>المعاملات</H>
        <P>
          تتطلب المعاملات التي تشمل عدة مستندات وجود Replica Set. يوفر MongoDB
          Atlas واحدة، أما الخادم المحلي فيجب تشغيله كـ Replica Set بعقدة واحدة.
          مرّر الجلسة إلى كل عملية يتم تنفيذها داخل المعاملة.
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
        <Note title="مرّر الجلسة إلى كل استعلام" type="warning">
          أي عملية لا تحتوي على <code>{`{ session }`}</code> سيتم تنفيذها خارج
          المعاملة. عند إنشاء المستندات داخل معاملة، مرّر مصفوفة إلى{" "}
          <code>create()</code> حتى تتمكن من تمرير كائن الخيارات.
        </Note>

        <H>الفهارس</H>
        <P>
          عرّف الفهارس داخل المخطط للحقول التي تستخدمها في التصفية والترتيب.
        </P>
        <Code lang="ts">{`userSchema.index({ role: 1, createdAt: -1 })`}</Code>
        <P>
          يقوم Mongoose افتراضياً بإنشاء الفهارس المفقودة عند بدء تشغيل التطبيق.
          في المجموعات الكبيرة، قد يؤدي ذلك إلى إبطاء بدء التشغيل. في بيئة
          الإنتاج، عطّل الإنشاء التلقائي للفهرس، وأنشئ الفهارس ضمن خطوة مستقلة
          أثناء النشر.
        </P>
        <Code lang="ts">{`const userSchema = new Schema(definition, {
  autoIndex: process.env.NODE_ENV !== 'production',
})

// In a deployment script
await UserSchema.syncIndexes()`}</Code>

        <H>الاختبار</H>
        <P>
          اختبر الخدمات باستخدام خادم MongoDB يعمل في الذاكرة. فهو يشغّل محرك
          MongoDB حقيقياً، لذلك تعمل الاستعلامات والتحققات والفهارس كما تعمل في
          بيئة الإنتاج، دون الحاجة إلى قاعدة بيانات منفصلة.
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
        <P>
          في التشغيل الأول، يتم تنزيل ملف MongoDB التنفيذي، لذلك قد تستغرق
          العملية بعض الوقت.
        </P>

        <H>الأخطاء الشائعة</H>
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

        <H>أفضل الممارسات</H>
        <List>
          <li>افتح الاتصال قبل أن يبدأ الخادم بالاستماع.</li>
          <li>ضع الاستعلامات داخل الخدمات، وليس داخل Controllers.</li>
          <li>
            تحقق من مدخلات الطلب باستخدام Validator، واعتمد على المخطط كخط دفاع
            ثانٍ.
          </li>
          <li>
            استخدم <code>lean()</code> في عمليات القراءة، واحرص دائماً على تفعيل
            التحقق من البيانات أثناء التحديث.
          </li>
          <li>
            تحقق من صحة المعرّفات باستخدام <code>isValidObjectId()</code> قبل
            تنفيذ الاستعلامات.
          </li>
          <li>
            أخفِ الحقول الحساسة باستخدام <code>select: false</code>.
          </li>
          <li>عطّل الإنشاء التلقائي للفهرس في بيئة الإنتاج.</li>
          <li>افصل الاتصال عند إيقاف تشغيل التطبيق.</li>
        </List>

        <Note title="المخطط ليس واجهة API الخاصة بك" type="tip">
          حافظ على الفصل بين بنية قاعدة البيانات وبنية الاستجابة. اختر الحقول
          التي تريد إرجاعها بشكل صريح بدلاً من إرسال المستندات كاملة، حتى لا
          يتسرّب أي حقل جديد يُضاف إلى المخطط إلى العملاء عن طريق الخطأ.
        </Note>
      </>
    ),
  },

  caching: {
    title: "التخزين المؤقت",
    eyebrow: "البيانات",
    description:
      "سرّع واجهة API الخاصة بك باستخدام التخزين المؤقت في الذاكرة أو Redis، ومساعدات القراءة عبر التخزين المؤقت، وإبطال التخزين المؤقت، وترويسات HTTP الخاصة بالتخزين المؤقت، وETags، ووسيط تخزين الاستجابات مؤقتاً.",
    body: (
      <>
        <H>نظرة عامة</H>
        <P>
          يخزّن التخزين المؤقت نتائج العمليات المكلفة حتى يتمكن الطلب التالي من
          إعادة استخدامها. يقلل التخزين المؤقت الجيد من الضغط على قاعدة البيانات
          ووقت الاستجابة. أما التخزين المؤقت السيئ فقد يعرض بيانات قديمة أو
          خاصة، لذلك من المهم أن تحدد بعناية ما الذي ستخزّنه مؤقتاً والمدة التي
          ستحتفظ بها.
        </P>
        <P>
          لا يأتي LykosJS v1.0.0 مزوداً بحزمة للتخزين المؤقت. تنشئ هذه الصفحة
          نظام تخزين مؤقت صغيراً باستخدام الأدوات الأساسية الموجودة في الإطار
          نفسه: مزود مسجّل عبر حقن الاعتماديات، ووسيط للمسارات، وكائن Response
          القياسي. يمكنك استخدام التصميم نفسه مع مخزن في الذاكرة أو Redis.
        </P>
        <P>هناك ثلاث طبقات يمكنك الجمع بينها:</P>
        <List>
          <li>
            <b>التخزين المؤقت للتطبيق:</b> تخزّن خدماتك نتائج الاستعلامات في
            الذاكرة أو في Redis.
          </li>
          <li>
            <b>التخزين المؤقت للاستجابات:</b> يخزّن وسيط برمجي الاستجابات كاملةً
            لمسارات GET العامة.
          </li>
          <li>
            <b>تخزين HTTP المؤقت:</b> تتيح الترويسات وETags للمتصفحات وشبكات CDN
            إعادة استخدام الاستجابات دون الاتصال بخادمك.
          </li>
        </List>

        <H>تصميم نظام التخزين المؤقت</H>
        <P>
          ابدأ بصنف مجرد صغير يصف مكان تخزين الإدخالات. يعتمد بقية التطبيق على
          هذا العقد، لذلك يمكنك استبدال المخزن دون الحاجة إلى تعديل خدماتك.
        </P>
        <Code lang="ts">{`// src/cache/cache.store.ts
export abstract class CacheStore {
  abstract get<T>(key: string): Promise<T | undefined>
  abstract set(key: string, value: unknown, ttlSeconds: number): Promise<void>
  abstract delete(...keys: string[]): Promise<void>
  abstract deleteByPrefix(prefix: string): Promise<void>
}`}</Code>

        <H>مخزن في الذاكرة</H>
        <P>
          يحتفظ مخزن الذاكرة بالإدخالات داخل <code>Map</code> ضمن العملية
          الحالية. تنتهي صلاحية الإدخالات بشكل كسول عند قراءتها، ويحذف الإدخالات
          المنتهية الصلاحية بشكل دوري، كما يزيل الإدخال الأقل استخداماً مؤخراً
          عند وصوله إلى الحد الأقصى للحجم.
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
        <Note title="الذاكرة مستقلة لكل عملية" type="warning">
          لكل نسخة من التطبيق مخزن مؤقت خاص بها في الذاكرة. إذا شغّلت عدة نسخ،
          فإن عملية إبطال التخزين المؤقت في إحدى النسخ لن تصل إلى النسخ الأخرى.
          استخدم Redis عندما تخدم أكثر من نسخة واحدة حركة المرور.
        </Note>

        <H>خدمة التخزين المؤقت</H>
        <P>
          <code>CacheService</code> هي الخدمة التي يستخدمها كودك. تضيف المساعدة
          الأكثر فائدة، وهي <code>remember()</code>: تعيد القيمة المخزنة مؤقتاً
          إذا كانت موجودة، وإلا تنفّذ دالة التحميل، وتخزّن نتيجتها، ثم تعيدها.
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
        <P>هناك تفصيلان يجعلان هذا أكثر أماناً:</P>
        <List>
          <li>
            يتم تغليف القيم داخل كائن Envelope. بهذه الطريقة، تُعتبر القيمة
            المخزنة <code>null</code> نتيجة موجودة في التخزين المؤقت، بينما
            تُعتبر الإدخالات غير الموجودة فقط حالات فقدان للتخزين المؤقت.
          </li>
          <li>
            تشترك الاستدعاءات المتزامنة للمفتاح نفسه في دالة تحميل واحدة. بدون
            ذلك، عندما تنتهي صلاحية إدخال شائع، ستصل طلبات كثيرة إلى قاعدة
            البيانات في الوقت نفسه (وهي مشكلة تُعرف باسم اندفاع طلبات التخزين
            المؤقت).
          </li>
        </List>
        <P>
          إذا أطلقت دالة التحميل خطأً، فلن يتم تخزين أي شيء، وسيتم حذف الإدخال
          المعلّق، لذلك ستحاول العملية مرة أخرى عند الاستدعاء التالي.
        </P>

        <H>تسجيل التخزين المؤقت كوحدة</H>
        <P>
          أنشئ وحدة توفر المخزن والخدمة، ثم صدّر الخدمة. وبما أن مُنشئ الخدمة
          يستقبل <code>CacheStore</code>، يمكنك اختيار التنفيذ المطلوب من خلال
          سطر واحد.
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
          استورد الوحدة في كل وحدة ميزات تحتاج إلى التخزين المؤقت، واحقن{" "}
          <code>CacheService</code> بجانب بقية الاعتماديات.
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

        <H>التخزين المؤقت داخل الخدمة</H>
        <P>
          ضع عملية القراءة المكلفة داخل <code>remember()</code>، واحذف المفاتيح
          المتأثرة كلما تغيّرت البيانات.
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
        <Note title="خزّن البيانات العادية" type="tip">
          خزّن نتيجة <code>toJSON()</code> أو <code>lean()</code>، وليس نسخة من
          كائن ORM. تحتوي النسخ على اتصالات وحالة داخلية لا مكان لها في التخزين
          المؤقت، كما لا يمكن تسلسلها لتخزينها في Redis.
        </Note>

        <H>اختر المفاتيح بعناية</H>
        <P>
          يجب أن يحدد المفتاح قطعة بيانات واحدة بدقة. أنشئ المفاتيح في مكان
          واحد، كما في كائن <code>keys</code> أعلاه، والتزم ببنية موحدة لها.
        </P>
        <List>
          <li>
            ابدأ بمساحة أسماء، مثل <code>users:</code>، حتى تتمكن من حذف مجموعة
            كاملة باستخدام البادئة.
          </li>
          <li>
            أضف كل مدخل يؤثر في النتيجة: المعرّف، والصفحة، والحد، وعوامل
            التصفية، وترتيب النتائج.
          </li>
          <li>
            أضف إصداراً إلى مساحة الأسماء، مثل <code>users:v2:</code>، عندما
            تتغير بنية البيانات المخزنة مؤقتاً. عندها لن تتطابق الإدخالات
            القديمة مع المفاتيح الجديدة، وستنتهي صلاحيتها تلقائياً.
          </li>
        </List>

        <H>استخدام Redis عند تشغيل عدة نسخ</H>
        <P>
          يشارك مخزن Redis ذاكرة تخزين مؤقت واحدة بين جميع نسخ التطبيق. يستخدم
          هذا المثال <code>ioredis</code>، الذي يعمل على Bun. يتم تخزين القيم
          بصيغة JSON.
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
        <P>تغيير المخزن يتم من خلال تعديل سطر واحد في وحدة التخزين المؤقت:</P>
        <Code lang="ts">{`override providers = [
  RedisCacheStore,
  bind(CacheService, RedisCacheStore),
]`}</Code>
        <Note title="JSON يغيّر بعض أنواع البيانات" type="warning">
          يخزّن Redis النصوص، لذلك ستعود قيمة <code>Date</code> على شكل سلسلة
          ISO، وستختفي قيم <code>undefined</code>. حافظ على بساطة القيم المخزنة
          مؤقتاً، أو حوّل الحقول عند قراءتها. يعيد مخزن الذاكرة الكائنات كما تم
          تخزينها، لذلك اختبر باستخدام المخزن الذي تستخدمه في بيئة الإنتاج.
        </Note>
        <Note title="استخدم SCAN بدلاً من KEYS" type="info">
          يستخدم <code>deleteByPrefix</code> الدالة <code>scanStream</code>،
          التي تتصفح المفاتيح على دفعات صغيرة. أما الأمر <code>KEYS</code> فيحظر
          Redis أثناء فحص مساحة المفاتيح بالكامل، لذلك ينبغي عدم استخدامه في
          بيئة الإنتاج.
        </Note>

        <H>ترويسات التخزين المؤقت في HTTP</H>
        <P>
          بالنسبة إلى البيانات العامة التي نادراً ما تتغير، اسمح للمتصفحات
          وشبكات CDN بتخزين الاستجابة مؤقتاً. عيّن <code>Cache-Control</code>{" "}
          باستخدام <code>reply.header()</code>
          قبل استدعاء مساعد الاستجابة.
        </P>
        <Code lang="ts">{`app.GET('/api/countries', async (ctx, reply) => {
  const countries = await countriesService.findAll()

  return reply
    .header('cache-control', 'public, max-age=3600')
    .OK({ data: countries })
})`}</Code>
        <P>اختر التوجيه الذي يناسب البيانات:</P>
        <List>
          <li>
            <code>public, max-age=3600</code>: يمكن لأي مخزن مؤقت الاحتفاظ بها
            لمدة ساعة.
          </li>
          <li>
            <code>private, max-age=60</code>: يمكن لمتصفح المستخدم نفسه فقط
            تخزينها.
          </li>
          <li>
            <code>no-store</code>: لا يُسمح لأي جهة بتخزينها. استخدمه للاستجابات
            الحساسة.
          </li>
        </List>
        <Code lang="ts">{`return reply
  .header('cache-control', 'no-store')
  .OK({ data: profile })`}</Code>
        <Note title="يجب ألا تكون البيانات الشخصية عامة" type="warning">
          لا تضع أبداً التوجيه <code>public</code> على استجابة تعتمد على
          المستخدم الذي سجّل الدخول. فقد يعرض مخزن مؤقت مشترك أو CDN بيانات
          مستخدم لمستخدم آخر.
        </Note>

        <H>ETags والطلبات الشرطية</H>
        <P>
          إن ETag هي بصمة لمحتوى الاستجابة. يعيد العميل إرسالها ضمن
          <code> If-None-Match</code>، وعندما لا يكون هناك أي تغيير، تعيد
          استجابة فارغة بالحالة <code>304 Not Modified</code>، مما يوفر استهلاك
          النطاق الترددي.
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
          لا يزال المعالج ينشئ محتوى الاستجابة، لذلك فأنت توفر وقت النقل وليس
          وقت معالجة الخادم. تقارن هذه المساعدة قيمة ETag واحدة بشكل دقيق. ولا
          تتعامل مع أدوات التحقق الضعيفة أو قائمة تحتوي على عدة قيم ETag في
          الترويسة.
        </P>

        <H>وسيط التخزين المؤقت للاستجابات</H>
        <P>
          بالنسبة إلى المسارات العامة المخصصة للقراءة فقط، يمكن للوسيط تخزين
          الاستجابة كاملةً وإعادة إرسالها دون تشغيل المعالج. يتيح لك مسار تنفيذ
          الوسائط الخاص بالموجّه إرفاقه بمسار واحد أو بمجموعة من المسارات.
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
          أرفقه في المكان الذي يتم فيه تعريف الموجّه. يستقبل الموجّه{" "}
          <code>CacheService</code> من خلال مُنشئه، تماماً مثل أي اعتماد آخر.
        </P>
        <Code lang="ts">{`this.app.group('/api/countries', (group) => {
  group.GET('/', this.controller.findAll)
  group.GET('/:code', this.controller.findOne)
}, cacheResponse(this.cache, { ttl: 300 }))`}</Code>
        <Note
          title="خزّن فقط الاستجابات المتطابقة لجميع المستخدمين"
          type="warning"
        >
          يتجاوز الوسيط الطلبات التي تحمل بيانات اعتماد، لكنه لا يستطيع معرفة
          العوامل الأخرى التي قد تغيّر استجابتك، مثل ترويسة اللغة. استخدمه مع
          البيانات العامة فعلياً، وأضف أي مدخل متغير إلى المفتاح.
        </Note>
        <Note title="سلاسل الاستعلام تنشئ مفاتيح كثيرة" type="info">
          يتضمن المفتاح سلسلة الاستعلام، لذلك يمكن للعميل إنشاء عدد لا نهائي من
          الإدخالات عن طريق تغيير أحد المعاملات. يحمي الحد الأقصى لحجم مخزن
          الذاكرة من استهلاك الذاكرة، لكن حدّد مدة صلاحية قصيرة وفكّر في توحيد
          المعاملات أو السماح بالمعاملات المعروفة فقط.
        </Note>

        <H>استراتيجيات إبطال التخزين المؤقت</H>
        <P>
          إبطال التخزين المؤقت هو الجزء الأصعب في هذه العملية. اختر أبسط
          استراتيجية تحافظ على صحة بياناتك بالمستوى المطلوب.
        </P>
        <List>
          <li>
            <b>مدة الصلاحية:</b> اترك الإدخالات تنتهي صلاحيتها. استراتيجية بسيطة
            وآمنة، لكن قد تبقى البيانات قديمة حتى انتهاء مدة الصلاحية.
          </li>
          <li>
            <b>الحذف عند الكتابة:</b> احذف المفاتيح المتأثرة مباشرةً بعد نجاح
            عملية إنشاء أو تحديث أو حذف، كما تفعل الخدمة أعلاه.
          </li>
          <li>
            <b>الحذف باستخدام البادئة:</b> احذف كل القوائم التي قد تحتوي على
            السجل الذي تغيّر باستخدام <code>deleteByPrefix()</code>.
          </li>
          <li>
            <b>مساحات الأسماء ذات الإصدارات:</b> زد الإصدار في بادئة المفتاح
            لجعل جميع الإدخالات القديمة غير قابلة للوصول دفعة واحدة.
          </li>
        </List>
        <P>
          احذف الإدخالات بعد نجاح عملية الكتابة، وليس قبلها. إذا حذفتها أولاً
          وفشلت عملية الكتابة، فستزيل إدخالاً صالحاً دون أي داعٍ، كما يمكن
          لعملية قراءة متزامنة أن تخزّن القيمة القديمة مرة أخرى.
        </P>
        <Note
          title="أضف قدراً بسيطاً من العشوائية إلى مدد الصلاحية الطويلة"
          type="tip"
        >
          إذا تم إنشاء العديد من الإدخالات في الوقت نفسه وبمدة صلاحية متطابقة،
          فستنتهي صلاحيتها معاً أيضاً، وستتلقى قاعدة البيانات دفعة كبيرة من
          الاستعلامات. أضف مدة عشوائية صغيرة إلى وقت الصلاحية عند تخزين العديد
          من الإدخالات المتشابهة مؤقتاً.
        </Note>

        <H>اختبار التخزين المؤقت</H>
        <P>
          تتيح لك <code>setSystemTime()</code> في Bun تغيير الساعة، وبالتالي
          يمكنك اختبار انتهاء الصلاحية دون الحاجة إلى الانتظار.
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

        <H>الأخطاء الشائعة</H>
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

        <H>أفضل الممارسات</H>
        <List>
          <li>
            ابدأ بالقياس. خزّن الاستعلامات البطيئة أو المتكررة مؤقتاً، وليس كل
            شيء.
          </li>
          <li>
            حدّد مدة صلاحية لكل إدخال، واخترها بناءً على مقدار قِدم البيانات
            الذي يمكنك قبوله.
          </li>
          <li>
            أنشئ المفاتيح في مكان واحد، وأضف إليها كل مدخل يؤثر في النتيجة.
          </li>
          <li>خزّن بيانات عادية قابلة للتسلسل.</li>
          <li>
            أبطِل التخزين المؤقت بعد نجاح عملية الكتابة، واحذف القوائم المخزنة
            باستخدام البادئة.
          </li>
          <li>استخدم Redis بمجرد تشغيل أكثر من نسخة واحدة من التطبيق.</li>
          <li>
            لا تخزّن الأسرار أو الرموز أو البيانات الشخصية في مخزن مؤقت مشترك أو
            عام.
          </li>
          <li>
            تعامل مع التخزين المؤقت على أنه اختياري. إذا كان فارغاً أو غير متاح،
            يجب أن يظل التطبيق قادراً على إرجاع البيانات الصحيحة من المصدر.
          </li>
        </List>

        <Note
          title="التخزين المؤقت وسيلة لتحسين الأداء، وليس مخزناً للبيانات"
          type="tip"
        >
          يمكن أن تختفي أي بيانات تضعها في التخزين المؤقت في أي لحظة بسبب انتهاء
          الصلاحية أو الإزالة أو إعادة التشغيل. احتفظ بالمصدر الأساسي للبيانات
          في قاعدة البيانات، واكتب الكود بحيث يستمر في العمل بشكل صحيح، وإن كان
          أبطأ، عند عدم وجود التخزين المؤقت.
        </Note>
      </>
    ),
  },

  jwt: {
    title: "تكامل JWT",
    eyebrow: "الأمان",
    description:
      "نفّذ المصادقة المعتمدة على الرموز باستخدام رموز الوصول والتحديث، والتوقيع التشفيري، والتحقق الصارم، وتدوير الرموز، واستخراج الترويسات المدمج.",
    body: (
      <div dir="rtl">
        <>
          <H>نظرة عامة</H>
          <P>
            تُعد <code>@lykosjs/jwt</code> الحزمة الرسمية لإدارة JWT ضمن منظومة
            LykosJS. توفر واجهة برمجية تعتمد TypeScript أولاً لإصدار رموز JSON
            Web Tokens والتحقق منها وتجديدها، دون الحاجة إلى تنفيذ إدارة الرموز
            بنفسك.
          </P>
          <P>
            تفصل الحزمة بين رموز الوصول ورموز التحديث، بحيث يمتلك كل نوع سر
            توقيع ووقت انتهاء صلاحية خاصاً به. كما تفرض الفصل بين أنواع الرموز،
            وتقيّد خوارزمية التوقيع المُهيأة، وتدعم التحقق الاختياري من المُصدِر
            والجمهور.
          </P>
          <P>
            يمكنك استخدامها بشكل مستقل في أي بيئة تشغيل JavaScript متوافقة، أو
            دمجها مباشرةً داخل تطبيق LykosJS.
          </P>

          <H>التثبيت</H>
          <div dir="ltr">
            <Code lang="bash">{`bun add @lykosjs/jwt`}</Code>
          </div>
          <P>
            تعرّف الحزمة على <code>lykosjs</code> باعتباره اعتماداً نظيراً (Peer
            Dependency)، لأنها تستخدم <code>HttpError</code> الخاص بالإطار
            للتعامل مع حالات فشل المصادقة. ثبّت الحزمتين عند استخدامها داخل
            تطبيق LykosJS.
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun add lykosjs @lykosjs/jwt`}</Code>
          </div>
          <P>يمكن أيضاً تثبيت الحزمة باستخدام npm:</P>
          <div dir="ltr">
            <Code lang="bash">{`npm install @lykosjs/jwt`}</Code>
          </div>

          <H>تهيئة JwtManager</H>
          <P>
            أنشئ نسخة من <code>JwtManager</code> لضبط كيفية توقيع الرموز والتحقق
            منها داخل تطبيقك. يتطلب الإعداد استخدام أسرار منفصلة لرموز الوصول
            والتحديث.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يحدد النوع العام <code>AuthPayload</code> نوع البيانات المتوقع
            لحمولة التطبيق. وهذا يمنحك حمولات محددة الأنواع عند توقيع الرموز
            والتحقق منها، بدلاً من الاعتماد على كائنات غير محددة الأنواع.
          </P>
          <P>
            يتحقق المُنشئ من إعدادات الرموز. ويُطلق <code>HttpError(500)</code>{" "}
            عندما يكون أحد الأسرار مفقوداً، أو عندما يكون السرّان متطابقين، أو
            عندما لا يستوفي أحد الأسرار الحد الأدنى المُحدد للطول.
          </P>

          <H>رموز الوصول والتحديث</H>
          <P>تستخدم مصادقة JWT نوعين من الرموز، ولكل منهما مسؤوليات مختلفة:</P>
          <ul>
            <li>
              <strong>رمز الوصول (Access Token):</strong> يُستخدم لمصادقة
              الطلبات الموجّهة إلى نقاط النهاية المحمية. يُفضّل أن تكون مدة
              صلاحيته قصيرة.
            </li>
            <li>
              <strong>رمز التحديث (Refresh Token):</strong> يُستخدم للحصول على
              زوج جديد من الرموز بعد انتهاء صلاحية رمز الوصول الحالي. يُفضّل أن
              تكون مدة صلاحيته أطول وأن يتم تخزينه بعناية أكبر.
            </li>
          </ul>
          <P>
            يوقّع LykosJS JWT كل رمز باستخدام السر المقابل له، ويحدد نوع الرمز
            أثناء عملية التحقق. لا يمكن قبول رمز التحديث باعتباره رمز وصول، كما
            لا يمكن قبول رمز الوصول باعتباره رمز تحديث.
          </P>

          <H>توقيع الرموز</H>
          <P>
            استخدم <code>signAccessToken()</code> و
            <code>signRefreshToken()</code> عندما تحتاج إلى إصدار أحد الرموز
            بشكل مستقل.
          </P>
          <div dir="ltr">
            <Code>{`const accessToken = jwt.signAccessToken({
  id: 1,
  role: 'user',
})

const refreshToken = jwt.signRefreshToken({
  id: 1,
  role: 'user',
})`}</Code>
          </div>
          <P>
            في معظم تدفقات المصادقة، يمكنك استخدام <code>signPair()</code>
            لإصدار كلا الرمزين للحمولة نفسها ضمن عملية واحدة.
          </P>
          <div dir="ltr">
            <Code>{`const { accessToken, refreshToken } = jwt.signPair({
  id: 1,
  role: 'user',
})`}</Code>
          </div>
          <P>
            تنشئ دوال التوقيع مطالبات الرمز (Claims) باستخدام إعدادات انتهاء
            الصلاحية والمُصدِر والجمهور والخوارزمية المُهيأة. ويتم تجاهل
            المطالبات المحجوزة مثل <code>iat</code> و<code>exp</code> و
            <code>nbf</code> و<code>iss</code> و<code>aud</code> إذا تم تمريرها
            ضمن الحمولة، لمنع تعارضها مع إعدادات المدير.
          </P>

          <H>التحقق من رموز الوصول</H>
          <P>
            استخدم <code>verifyAccessToken()</code> للتحقق من صحة رمز الوصول دون
            إطلاق استثناء عند فشل عملية التحقق.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تعيد الدالة <code>verifyAccessToken()</code> الحمولة التي تم التحقق
            منها عندما يكون الرمز صالحاً. وتعيد <code>null</code> عندما يكون
            الرمز غير صالح أو منتهي الصلاحية أو تم العبث به أو كان من نوع خاطئ.
            ولا تطلق أي استثناء مطلقاً.
          </P>

          <H>استخدام دوال التحقق الصارم</H>
          <P>
            إذا كنت تفضّل المصادقة المعتمدة على الاستثناءات، فاستخدم{" "}
            <code>assertAccessToken()</code>. تنفّذ الدالة عملية التحقق نفسها،
            لكنها تطلق <code>HttpError(401)</code> عندما يكون الرمز غير صالح.
          </P>
          <div dir="ltr">
            <Code>{`const user = jwt.assertAccessToken(accessToken)

return reply.OK({
  userId: user.id,
  role: user.role,
})`}</Code>
          </div>
          <P>توفر الحزمة دوالاً مماثلة لرموز التحديث:</P>
          <div dir="ltr">
            <Code>{`const accessPayload = jwt.verifyAccessToken(accessToken)
const refreshPayload = jwt.verifyRefreshToken(refreshToken)

const verifiedAccess = jwt.assertAccessToken(accessToken)
const verifiedRefresh = jwt.assertRefreshToken(refreshToken)`}</Code>
          </div>
          <P>
            تقبل كلتا دالتي <code>assert*</code> القيمتين <code>null</code> و
            <code>undefined</code>، مما يجعلهما مناسبتين للاستخدام مع دوال
            استخراج الترويسات. وتطلقان <code>HttpError(401)</code> عند فشل عملية
            التحقق.
          </P>

          <H>تدوير رموز التحديث</H>
          <P>
            عند انتهاء صلاحية رمز الوصول، يمكن للعميل إرسال رمز التحديث الخاص به
            للحصول على زوج جديد من الرموز. استخدم <code>refresh()</code>
            للتحقق من رمز التحديث وإصدار رمز وصول ورمز تحديث جديدين.
          </P>
          <div dir="ltr">
            <Code>{`const nextPair = jwt.refresh(refreshToken)

return reply.OK({
  accessToken: nextPair.accessToken,
  refreshToken: nextPair.refreshToken,
})`}</Code>
          </div>
          <P>
            تعيد الدالة زوجاً جديداً بعد نجاح التحقق من رمز التحديث. وإذا كان
            رمز التحديث غير صالح أو منتهي الصلاحية، فإنها تطلق{" "}
            <code>HttpError(401)</code>.
          </P>
          <Note title="التدوير لا يعني الإلغاء التلقائي" type="warning">
            لا يؤدي استدعاء <code>refresh()</code> إلى إلغاء رمز التحديث السابق.
            يظل الرمز القديم صالحاً حتى انتهاء مدة صلاحيته. إذا كان تطبيقك يتطلب
            رموز تحديث تُستخدم لمرة واحدة أو إلغاء الجلسات، فعليك الاحتفاظ
            بمعرّفات الجلسات أو الرموز على الخادم والتحقق منها أثناء كل عملية
            تحديث.
          </Note>

          <H>استخراج الرموز من ترويسات الطلب</H>
          <P>
            تتضمن الحزمة دوالاً مساعدة لاستخراج الرموز من ترويسات HTTP القياسية.
            تقتصر وظيفة هذه الدوال على استخراج قيم الرموز، ولا تنفّذ التحقق
            التشفيري منها.
          </P>

          <H>استخراج رمز Bearer</H>
          <P>
            استخدم <code>extractBearerToken()</code> لقراءة رمز من ترويسة{" "}
            <code>Authorization</code> باستخدام آلية المصادقة Bearer.
          </P>
          <div dir="ltr">
            <Code>{`import { extractBearerToken } from '@lykosjs/jwt'

const token = extractBearerToken(
  request.headers.get('authorization'),
)`}</Code>
          </div>
          <P>
            تعيد الدالة الرمز المستخرج أو <code>null</code> إذا كانت الترويسة
            مفقودة أو ذات تنسيق غير صحيح.
          </P>

          <H>استخراج رمز من Cookie</H>
          <P>
            استخدم <code>extractCookieToken()</code> لاسترجاع رمز من Cookie
            محددة بالاسم.
          </P>
          <div dir="ltr">
            <Code>{`import { extractCookieToken } from '@lykosjs/jwt'

const refreshToken = extractCookieToken(
  request.headers.get('cookie'),
  'refreshToken',
)`}</Code>
          </div>
          <P>
            تعيد الدالة قيمة Cookie أو <code>null</code> إذا كانت Cookie مفقودة
            أو فارغة أو ذات تنسيق غير صحيح. تقتصر وظيفة الدالة على قراءة قيمة
            Cookie؛ مرّر النتيجة إلى <code>verifyRefreshToken()</code> أو{" "}
            <code>assertRefreshToken()</code> للتحقق من صحتها.
          </P>

          <H>فك ترميز الرموز</H>
          <P>
            تقرأ الدالة <code>decode()</code> حمولة الرمز دون التحقق من توقيعه
            أو التحقق من صحة مطالباته.
          </P>
          <div dir="ltr">
            <Code>{`const payload = jwt.decode(token)`}</Code>
          </div>
          <Note title="لا تستخدم decode() للمصادقة مطلقاً" type="warning">
            لا يثبت فك الترميز أن الرمز أصلي أو صالح أو لم يتم تعديله. لا تستخدم
            نتيجته مطلقاً للمصادقة أو التفويض. استخدمه فقط للأغراض غير الحساسة،
            مثل قراءة وقت انتهاء الصلاحية من جهة العميل.
          </Note>

          <H>مرجع الإعدادات</H>
          <P>
            يقبل <code>JwtManager</code> كائناً من النوع <code>JwtConfig</code>
            يتضمن إعدادات منفصلة للرموز وقيوداً اختيارية للتحقق.
          </P>
          <div dir="ltr">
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
          </div>
          <P>يوضح الجدول التالي خيارات الإعدادات المتاحة:</P>
          <table>
            <thead>
              <tr>
                <th>الخيار</th>
                <th>القيمة الافتراضية</th>
                <th>الوصف</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>accessToken.secret</code>
                </td>
                <td>مطلوب</td>
                <td>السر المستخدم لتوقيع رموز الوصول والتحقق منها.</td>
              </tr>
              <tr>
                <td>
                  <code>accessToken.expiresIn</code>
                </td>
                <td>
                  <code>'15m'</code>
                </td>
                <td>مدة صلاحية رمز الوصول.</td>
              </tr>
              <tr>
                <td>
                  <code>refreshToken.secret</code>
                </td>
                <td>مطلوب</td>
                <td>السر المستخدم لتوقيع رموز التحديث والتحقق منها.</td>
              </tr>
              <tr>
                <td>
                  <code>refreshToken.expiresIn</code>
                </td>
                <td>
                  <code>'30d'</code>
                </td>
                <td>مدة صلاحية رمز التحديث.</td>
              </tr>
              <tr>
                <td>
                  <code>issuer</code>
                </td>
                <td>لا يوجد</td>
                <td>
                  تتم إضافته كـ <code>iss</code> ويصبح مطلوباً أثناء التحقق.
                </td>
              </tr>
              <tr>
                <td>
                  <code>audience</code>
                </td>
                <td>لا يوجد</td>
                <td>
                  تتم إضافته كـ <code>aud</code> ويصبح مطلوباً أثناء التحقق.
                </td>
              </tr>
              <tr>
                <td>
                  <code>algorithm</code>
                </td>
                <td>
                  <code>'HS256'</code>
                </td>
                <td>الخوارزمية الوحيدة المقبولة أثناء التحقق.</td>
              </tr>
              <tr>
                <td>
                  <code>minSecretLength</code>
                </td>
                <td>
                  <code>32</code>
                </td>
                <td>
                  الحد الأدنى لطول السر. اضبط القيمة على <code>0</code> لتعطيل
                  التحقق من الطول.
                </td>
              </tr>
            </tbody>
          </table>
          <P>
            يقبل الخيار <code>expiresIn</code> سلسلة تمثل مدة زمنية مثل{" "}
            <code>'15m'</code> أو <code>'30d'</code>، أو رقماً يمثل عدد الثواني.
          </P>

          <H>خوارزميات التوقيع</H>
          <P>
            خوارزمية التوقيع الافتراضية هي <code>HS256</code>. يمكنك ضبط
            خوارزمية أخرى مدعومة من خلال الخيار <code>algorithm</code>. يتم
            تثبيت الخوارزمية المُهيأة أثناء التحقق، وهذا يعني أن أداة التحقق لا
            تقبل خوارزمية مختلفة يحددها الرمز.
          </P>
          <div dir="ltr">
            <Code>{`const jwt = new JwtManager({
  accessToken: {
    secret: process.env.ACCESS_SECRET!,
  },
  refreshToken: {
    secret: process.env.REFRESH_SECRET!,
  },
  algorithm: 'HS512',
})`}</Code>
          </div>
          <P>
            تشمل الخوارزميات المدعومة <code>HS256</code> و<code>HS384</code> و
            <code>HS512</code> و<code>RS256</code> و<code>RS384</code> و
            <code>RS512</code> و<code>ES256</code> و<code>ES384</code> و
            <code>ES512</code>.
          </P>

          <H>أفضل ممارسات الأمان</H>

          <H>1. استخدم أسراراً قوية ومنفصلة</H>
          <P>
            أنشئ سراً عشوائياً تشفيرياً مختلفاً لكل نوع من أنواع الرموز. بشكل
            افتراضي، يجب أن يحتوي كل سر على 32 محرفاً على الأقل.
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun -e "console.log(crypto.randomBytes(32).toString('base64url'))"`}</Code>
          </div>
          <P>
            خزّن القيم المُنشأة في متغيرات البيئة، ولا ترفع الأسرار الحقيقية
            مطلقاً إلى نظام إدارة الإصدارات.
          </P>
          <div dir="ltr">
            <Code lang="env">{`ACCESS_SECRET=your_generated_access_secret
REFRESH_SECRET=your_generated_refresh_secret`}</Code>
          </div>

          <H>2. اجعل مدة صلاحية رموز الوصول قصيرة</H>
          <P>
            استخدم مدة صلاحية قصيرة لرمز الوصول لتقليل الفترة التي يمكن خلالها
            استخدام رمز وصول مُسرّب. توفر رموز التحديث وسيلة للحصول على رموز
            وصول جديدة دون مطالبة المستخدم بتسجيل الدخول مرة أخرى.
          </P>

          <H>3. خزّن رموز التحديث بأمان</H>
          <P>
            بالنسبة إلى تطبيقات المتصفح، فكّر في تخزين رموز التحديث داخل ملفات
            تعريف الارتباط (Cookies) باستخدام الخيارين <code>HttpOnly</code> و
            <code>Secure</code>. يمنع ذلك JavaScript من جهة العميل من قراءة قيمة
            Cookie، ويقيّد إرسالها بالاتصالات الآمنة.
          </P>

          <H>4. افهم آلية إلغاء رموز التحديث</H>
          <P>
            لا يؤدي تدوير الرموز وحده إلى إبطال رموز التحديث التي تم إصدارها
            سابقاً. لدعم الإلغاء، احتفظ بمعرّفات الجلسات أو الرموز على الخادم
            وتحقق من صلاحيتها أثناء عملية التحديث.
          </P>

          <H>5. لا تخزّن معلومات حساسة داخل الحمولات</H>
          <P>
            يتم توقيع حمولات JWT، ولا يتم تشفيرها. يمكن لأي شخص يمتلك الرمز
            قراءة حمولته. خزّن فقط المطالبات التي يحتاجها تطبيقك، ولا تُضمّن
            كلمات المرور أو المفاتيح الخاصة أو أي معلومات حساسة أخرى.
          </P>

          <H>التكامل مع LykosJS</H>
          <P>
            يمكنك استخدام <code>@lykosjs/jwt</code> مباشرةً داخل معالجات
            المسارات في LykosJS. يوضح المثال التالي إصدار رمز وصول داخل جسم
            الاستجابة وتخزين رمز التحديث في Cookie من نوع HttpOnly باستخدام{" "}
            <code>@lykosjs/cookie</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            في هذا التدفق، تصدر نقطة نهاية تسجيل الدخول زوجاً من الرموز، وتتحقق
            نقطة النهاية المحمية من رمز الوصول، بينما تقرأ نقطة نهاية التحديث
            رمز التحديث من Cookie وتصدر زوجاً جديداً من الرموز.
          </P>
          <Note title="معالجة الأخطاء" type="info">
            يطلق مدير JWT استثناء <code>HttpError</code> عند فشل عمليات التحقق
            الصارم أو التحديث. يجب تحويل هذه الاستثناءات إلى استجابات HTTP
            بواسطة نظام معالجة الأخطاء في تطبيقك. يفترض المثال أن معالجة الأخطاء
            في LykosJS تُعيد كائن <code>Response</code> قياسياً.
          </Note>

          <H>مرجع API</H>
          <P>
            تتوفر الدوال التالية ضمن <code>JwtManager</code>:
          </P>
          <table>
            <thead>
              <tr>
                <th>الدالة</th>
                <th>السلوك</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>signAccessToken(payload)</code>
                </td>
                <td>توقّع رمز وصول.</td>
              </tr>
              <tr>
                <td>
                  <code>signRefreshToken(payload)</code>
                </td>
                <td>توقّع رمز تحديث.</td>
              </tr>
              <tr>
                <td>
                  <code>signPair(payload)</code>
                </td>
                <td>توقّع زوجاً من رموز الوصول والتحديث.</td>
              </tr>
              <tr>
                <td>
                  <code>verifyAccessToken(token)</code>
                </td>
                <td>
                  تعيد الحمولة التي تم التحقق منها أو <code>null</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>verifyRefreshToken(token)</code>
                </td>
                <td>
                  تعيد الحمولة التي تم التحقق منها أو <code>null</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>assertAccessToken(token)</code>
                </td>
                <td>
                  تعيد الحمولة أو تطلق <code>HttpError(401)</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>assertRefreshToken(token)</code>
                </td>
                <td>
                  تعيد الحمولة أو تطلق <code>HttpError(401)</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>refresh(token)</code>
                </td>
                <td>تتحقق من رمز تحديث وتصدر زوجاً جديداً من الرموز.</td>
              </tr>
              <tr>
                <td>
                  <code>decode(token)</code>
                </td>
                <td>تفك ترميز الحمولة دون التحقق من الرمز.</td>
              </tr>
            </tbody>
          </table>
          <P>
            تصدّر الحزمة أيضاً <code>extractBearerToken()</code> و
            <code>extractCookieToken()</code> كدوال مستقلة لاستخراج الرموز من
            الترويسات.
          </P>

          <H>الاختبارات</H>
          <P>
            تستخدم الحزمة مشغّل الاختبارات الخاص بـ Bun. شغّل مجموعة الاختبارات
            من مجلد الحزمة:
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun test`}</Code>
          </div>
          <P>
            تغطي مجموعة الاختبارات التحقق من المُنشئ، وقواعد الأسرار، والتوقيع
            والتحقق، والفصل بين أنواع الرموز، وتثبيت الخوارزمية، واكتشاف
            التلاعب، وانتهاء الصلاحية، والتحقق من المُصدِر والجمهور، وتدوير رموز
            التحديث، ودوال استخراج الرموز من الترويسات.
          </P>
        </>
      </div>
    ),
  },

  cookies: {
    title: "إدارة ملفات تعريف الارتباط",
    eyebrow: "الأمان",
    description:
      "إدارة ملفات تعريف الارتباط HTTP باستخدام إعدادات افتراضية آمنة، وقيم موقّعة، وتدوير الأسرار، والتحقق من المدخلات، والتكامل الأصلي مع استجابات LykosJS.",
    body: (
      <div dir="rtl">
        <>
          <H>نظرة عامة</H>
          <P>
            تُعد <code>@lykosjs/cookie</code> الحزمة الرسمية لإدارة ملفات تعريف
            الارتباط ضمن منظومة LykosJS. توفر واجهة برمجية تعتمد على TypeScript
            لقراءة ملفات تعريف الارتباط الواردة، وإنشاء ملفات تعريف ارتباط
            صادرة، وحذف الملفات الموجودة، وتوقيع القيم، وإضافة ترويسات ملفات
            تعريف الارتباط إلى استجابات HTTP.
          </P>
          <P>
            صُممت الحزمة حول نسخة واحدة من <code>CookieManager</code>، تحتفظ
            بعرض ملفات تعريف الارتباط الحالية بشكل منفصل عن التغييرات الصادرة
            المعلّقة. يتيح لك ذلك قراءة القيم الواردة وتحديثها وتجهيز ترويسات
            الاستجابة باستخدام المدير نفسه.
          </P>
          <P>
            تتضمن الحزمة أيضاً توقيعات HMAC-SHA256، ودعماً لتدوير أسرار التوقيع،
            والتحقق من خصائص ملفات تعريف الارتباط، والحماية من ترويسات Cookie
            الواردة ذات الحجم المفرط.
          </P>
          <P>
            يمكنك استخدام الحزمة بشكل مستقل مع Fetch API أو دمجها مباشرةً في
            معالجات المسارات في LykosJS.
          </P>

          <H>التثبيت</H>
          <div dir="ltr">
            <Code lang="bash">{`bun add @lykosjs/cookie`}</Code>
          </div>
          <P>يمكنك أيضاً تثبيت الحزمة باستخدام npm أو pnpm أو Yarn:</P>
          <div dir="ltr">
            <Code lang="bash">{`npm install @lykosjs/cookie

# pnpm
pnpm add @lykosjs/cookie

# yarn
yarn add @lykosjs/cookie`}</Code>
          </div>

          <H>البدء السريع</H>
          <P>
            أنشئ نسخة من <code>CookieManager</code> لإدارة ملفات تعريف الارتباط
            الصادرة. استخدم <code>set()</code> لإنشاء ملف تعريف ارتباط، و
            <code>applyTo()</code> لإرفاق ترويسة <code>Set-Cookie</code>
            بالاستجابة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تضيف كل عملية استدعاء لـ <code>set()</code> ترويسة{" "}
            <code>Set-Cookie</code> متسلسلة إلى قائمة الانتظار. تقوم الدالة{" "}
            <code>applyTo()</code> بإلحاق جميع ترويسات ملفات تعريف الارتباط
            المعلّقة بالاستجابة، مع الحفاظ على ترويسات الاستجابة الموجودة.
          </P>

          <H>فهم CookieManager</H>
          <P>
            يُعد <code>CookieManager</code> الصنف الأساسي المستخدم لتنفيذ عمليات
            ملفات تعريف الارتباط. يمكن تهيئته باستخدام ترويسة Cookie واردة، أو
            إنشاؤه دون ترويسة عندما تحتاج فقط إلى إنشاء ملفات تعريف ارتباط
            صادرة.
          </P>
          <div dir="ltr">
            <Code>{`new CookieManager(
  cookieHeader?: string | null,
  options?: CookieManagerOptions,
)`}</Code>
          </div>
          <P>
            تمثل الوسيطة الأولى ترويسة <code>Cookie</code> الواردة، وليست ترويسة{" "}
            <code>Set-Cookie</code> الصادرة.
          </P>
          <div dir="ltr">
            <Code>{`// Create an empty manager
const outgoing = new CookieManager()

// Parse an incoming Cookie header
const incoming = new CookieManager(
  'theme=dark; language=en',
)`}</Code>
          </div>

          <H>التهيئة انطلاقاً من Request</H>
          <P>
            عند التعامل مع طلبات Fetch API، استخدم{" "}
            <code>CookieManager.fromRequest()</code> لتهيئة المدير مباشرةً من
            ترويسة Cookie الخاصة بالطلب.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = CookieManager.fromRequest(request)

const theme = cookies.get('theme')`}</Code>
          </div>
          <P>
            تقبل الدالة أيضاً <code>CookieManagerOptions</code>، مما يتيح لك ضبط
            أسرار التوقيع، والخصائص الافتراضية لملفات تعريف الارتباط، والحد
            الأقصى لحجم الترويسة الواردة المقبول.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = CookieManager.fromRequest(request, {
  secrets: [process.env.COOKIE_SECRET!],
})`}</Code>
          </div>
          <Note title="اضبط الأسرار قبل معالجة الطلبات" type="info">
            اضبط أسرار توقيع ملفات تعريف الارتباط وتحقق منها قبل تشغيل التطبيق.
            يتطلب التحقق من ملفات تعريف الارتباط الموقّعة استخدام مجموعة الأسرار
            نفسها التي استخدمها التطبيق عند إصدار ملف تعريف الارتباط.
          </Note>

          <H>قراءة ملفات تعريف الارتباط</H>
          <P>
            استخدم <code>get()</code> لاسترجاع قيمة ملف تعريف ارتباط باستخدام
            اسمه. تُرجع الدالة قيمة ملف تعريف الارتباط، أو{" "}
            <code>undefined</code> إذا لم يكن موجوداً.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = CookieManager.fromRequest(ctx.request)

const session = cookies.get('session')

if (session === undefined) {
  return reply.Unauthorized({
    message: 'Session cookie is missing.',
  })
}`}</Code>
          </div>
          <P>
            تُعاد قيم ملفات تعريف الارتباط كسلاسل نصية. لا يؤدي قراءة ملف تعريف
            الارتباط إلى التحقق من توقيعه أو إثبات أن قيمته تمثل جلسة مصادقة
            صالحة.
          </P>

          <H>التحقق من وجود ملف تعريف ارتباط</H>
          <P>
            استخدم <code>has()</code> للتحقق مما إذا كان ملف تعريف ارتباط
            موجوداً ضمن العرض الحالي للمدير.
          </P>
          <div dir="ltr">
            <Code>{`if (cookies.has('session')) {
  console.log('Session cookie is present.')
}`}</Code>
          </div>
          <P>
            تتحقق هذه العملية من وجود الملف فقط. ولا تتحقق من محتوياته أو من
            توقيعه أو مما إذا كانت الجلسة لا تزال نشطة.
          </P>

          <H>عرض أسماء ملفات تعريف الارتباط</H>
          <P>
            استخدم <code>names()</code> لاسترجاع أسماء جميع ملفات تعريف الارتباط
            الموجودة ضمن العرض الحالي.
          </P>
          <div dir="ltr">
            <Code>{`const names = cookies.names()

console.log(names)
// ['theme', 'session']`}</Code>
          </div>

          <H>الحصول على جميع ملفات تعريف الارتباط</H>
          <P>
            استخدم <code>getAll()</code> لاسترجاع كائن يحتوي على أسماء ملفات
            تعريف الارتباط الحالية وقيمها.
          </P>
          <div dir="ltr">
            <Code>{`const allCookies = cookies.getAll()

console.log(allCookies)
// {
//   theme: 'dark',
//   session: 'session-id'
// }`}</Code>
          </div>
          <P>
            الكائن المُعاد هو لقطة للحالة الحالية. التغييرات التي تُجرى على
            المدير بعد استدعاء <code>getAll()</code> لا تحدّث الكائن الذي أُعيد
            سابقاً.
          </P>
          <Note title="تجنب كشف قيم ملفات تعريف الارتباط" type="warning">
            قد تحتوي قيم ملفات تعريف الارتباط على معرّفات الجلسات وبيانات اعتماد
            المصادقة. لا تُرجع نتيجة <code>getAll()</code> من نقاط النهاية
            العامة، ولا تسجّل محتوياتها في بيئة الإنتاج.
          </Note>

          <H>إنشاء ملفات تعريف الارتباط وتحديثها</H>
          <P>
            استخدم <code>set()</code> لإنشاء ملف تعريف ارتباط جديد أو تحديث ملف
            موجود ضمن العرض الحالي للمدير. تضيف الدالة أيضاً ترويسة{" "}
            <code>Set-Cookie</code> المتسلسلة إلى قائمة الانتظار لإرسالها ضمن
            الاستجابة الصادرة.
          </P>
          <div dir="ltr">
            <Code>{`cookies.set('theme', 'dark', {
  path: '/',
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  maxAge: 3600,
})`}</Code>
          </div>
          <P>
            تقبل الدالة اسم ملف تعريف الارتباط، وقيمة نصية، وخصائص اختيارية.
            وتُرجع نسخة المدير نفسها، مما يسمح بربط عدة عمليات معاً.
          </P>
          <div dir="ltr">
            <Code>{`cookies
  .set('theme', 'dark')
  .set('language', 'en')
  .set('layout', 'compact')`}</Code>
          </div>
          <P>
            يطبّق كل استدعاء الإعدادات الافتراضية المحددة، ويتحقق من خيارات ملف
            تعريف الارتباط الناتجة، ويحدّث العرض الحالي للمدير، ويضيف ترويسة ملف
            تعريف الارتباط الصادرة إلى قائمة الانتظار.
          </P>

          <H>ملفات تعريف الارتباط الموقّعة</H>
          <P>
            تدعم الحزمة ملفات تعريف الارتباط الموقّعة باستخدام HMAC-SHA256. تضيف
            عملية التوقيع توقيعاً تشفيرياً إلى قيمة ملف تعريف الارتباط، مما يسمح
            للخادم باكتشاف أي تعديلات غير مصرّح بها.
          </P>
          <P>
            تُعد ملفات تعريف الارتباط الموقّعة مفيدة لقيم مثل معرّفات الجلسات،
            عندما تريد اكتشاف التلاعب بالقيمة دون الحاجة إلى تنفيذ منطق التوقيع
            بنفسك.
          </P>

          <H>تهيئة أسرار التوقيع</H>
          <P>
            قبل إنشاء ملفات تعريف ارتباط موقّعة، اضبط سراً واحداً على الأقل
            للتوقيع من خلال الخيار <code>secrets</code>.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = new CookieManager(undefined, {
  secrets: [
    process.env.COOKIE_SECRET!,
  ],
})`}</Code>
          </div>
          <P>
            يجب أن يكون كل سر مُعدّ سلسلة نصية تحتوي على 32 حرفاً على الأقل.
            يُستخدم السر الأول في المصفوفة لتوقيع ملفات تعريف الارتباط الجديدة.
          </P>

          <H>إنشاء ملفات تعريف ارتباط موقّعة</H>
          <P>
            استخدم <code>setSigned()</code> لتوقيع قيمة ملف تعريف الارتباط
            باستخدام HMAC-SHA256. تقبل الدالة خصائص ملفات تعريف الارتباط نفسها
            التي تقبلها <code>set()</code>.
          </P>
          <div dir="ltr">
            <Code>{`cookies.setSigned('session', 'session-id', {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
  maxAge: 60 * 60 * 24 * 7,
})`}</Code>
          </div>
          <P>
            يوقّع المدير القيمة باستخدام أول سر مُعدّ، ثم يضيف ترويسة ملف تعريف
            الارتباط الناتجة إلى قائمة الانتظار. إذا لم يكن أي سر للتوقيع
            مُعدّاً، فإن <code>setSigned()</code> تُطلق خطأً من نوع{" "}
            <code>CookieError</code> يحمل الرمز <code>SECRETS_REQUIRED</code>.
          </P>
          <Note
            title="التوقيع لا يشفّر قيم ملفات تعريف الارتباط"
            type="warning"
          >
            تحمي HMAC-SHA256 سلامة قيمة ملف تعريف الارتباط، وليس سريتها. لا يزال
            بإمكان العميل قراءة محتويات ملف تعريف الارتباط. استخدم آلية تشفير
            منفصلة إذا كان يجب أن تظل القيمة نفسها سرية.
          </Note>

          <H>التحقق من ملفات تعريف الارتباط الموقّعة</H>
          <P>
            استخدم <code>getSigned()</code> للتحقق من ملف تعريف ارتباط موقّع
            واسترجاع قيمته الأصلية.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = CookieManager.fromRequest(ctx.request, {
  secrets: [process.env.COOKIE_SECRET!],
})

const sessionId = cookies.getSigned('session')

if (sessionId === undefined) {
  return reply.Unauthorized({
    message: 'Invalid or missing session cookie.',
  })
}`}</Code>
          </div>
          <P>
            تُرجع الدالة <code>undefined</code> إذا كان ملف تعريف الارتباط
            مفقوداً، أو غير موقّع، أو معدّلاً، أو موقّعاً باستخدام سر غير موجود
            ضمن قائمة الأسرار المُعدّة. لا تؤدي حالات فشل التحقق هذه إلى إطلاق
            استثناءات.
          </P>
          <P>
            يؤكد التوقيع الصحيح أن قيمة ملف تعريف الارتباط تطابق توقيعاً مُنشأً
            باستخدام أحد الأسرار المُعدّة. لكنه لا يثبت أن الجلسة نشطة، أو أنها
            لم تنتهِ صلاحيتها في مخزن الجلسات، أو أنها لم تُلغَ.
          </P>
          <Note title="تحقق من الجلسات بشكل منفصل" type="warning">
            بعد التحقق من ملف تعريف ارتباط جلسة موقّع، تحقق من معرّف الجلسة
            مقابل مخزن الجلسات على الخادم أو نظام المصادقة الخاص بك.
          </Note>

          <H>تدوير الأسرار</H>
          <P>
            يدعم الخيار <code>secrets</code> استخدام عدة أسرار للتوقيع، مما يسمح
            لك بتدوير الأسرار دون إبطال ملفات تعريف الارتباط الموقّعة باستخدام
            سر أقدم بشكل فوري.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = new CookieManager(undefined, {
  secrets: [
    process.env.NEW_COOKIE_SECRET!,
    process.env.OLD_COOKIE_SECRET!,
  ],
})`}</Code>
          </div>
          <P>يتبع تدوير الأسرار قاعدتين:</P>
          <ul>
            <li>
              يُستخدم السر الأول لتوقيع جميع ملفات تعريف الارتباط الموقّعة
              الجديدة.
            </li>
            <li>
              تُجرّب جميع الأسرار المُعدّة عند التحقق من ملفات تعريف الارتباط
              الموقّعة الموجودة.
            </li>
          </ul>
          <P>
            يتيح ذلك للتطبيق قبول ملفات تعريف الارتباط الموقّعة باستخدام السر
            السابق، مع إصدار ملفات تعريف ارتباط جديدة باستخدام السر البديل.
            بمجرد انتهاء صلاحية ملفات تعريف الارتباط القديمة أو استبدالها، يمكن
            إزالة السر القديم من الإعدادات.
          </P>

          <H>حذف ملفات تعريف الارتباط</H>
          <P>
            استخدم <code>delete()</code> لطلب حذف ملف تعريف ارتباط من المتصفح.
            تضيف الدالة ترويسة لملف تعريف ارتباط منتهي الصلاحية إلى قائمة
            الانتظار، وتزيل ملف تعريف الارتباط من العرض الحالي للمدير.
          </P>
          <div dir="ltr">
            <Code>{`cookies.delete('session', {
  path: '/',
  secure: true,
  sameSite: 'lax',
})`}</Code>
          </div>
          <P>
            يتم حذف ملف تعريف الارتباط من خلال إرسال ملف تعريف ارتباط منتهي
            الصلاحية مع مطابقة الخصائص التي تحدد هويته. وعلى وجه الخصوص، يجب أن
            تتطابق خاصيتا <code>path</code> و<code>domain</code> مع الخصائص
            المستخدمة عند إنشائه في الأصل.
          </P>
          <P>
            إذا كان ملف تعريف الارتباط الأصلي يستخدم مساراً أو نطاقاً مخصصاً،
            فقدم الخيارات المقابلة عند حذفه.
          </P>
          <div dir="ltr">
            <Code>{`// Cookie originally created with a custom domain and path
cookies.delete('session', {
  domain: 'example.com',
  path: '/auth',
  secure: true,
})`}</Code>
          </div>

          <H>فحص ترويسات ملفات تعريف الارتباط المعلّقة</H>
          <P>
            استخدم <code>getSetCookieHeaders()</code> لاسترجاع نسخة من جميع
            ترويسات <code>Set-Cookie</code> المتسلسلة الموجودة حالياً في قائمة
            انتظار المدير.
          </P>
          <div dir="ltr">
            <Code>{`const headers = cookies.getSetCookieHeaders()

console.log(headers)`}</Code>
          </div>
          <P>
            يُمثّل كل ملف تعريف ارتباط بسلسلة ترويسة مستقلة. يجب أن تبقى ترويسات{" "}
            <code>Set-Cookie</code> المتعددة منفصلة، ولا ينبغي دمجها في ترويسة
            واحدة مفصولة بفواصل.
          </P>
          <div dir="ltr">
            <Code>{`[
  'theme=dark; Max-Age=3600; Path=/; HttpOnly; Secure; SameSite=Lax',
  'language=en; Path=/; HttpOnly; Secure; SameSite=Lax'
]`}</Code>
          </div>
          <P>
            تعتمد الخصائص المتسلسلة الدقيقة على الخيارات المقدمة لكل ملف تعريف
            ارتباط وعلى مكتبة التسلسل المستخدمة.
          </P>

          <H>تطبيق ملفات تعريف الارتباط على Response</H>
          <P>
            استخدم <code>applyTo()</code> لإرفاق ترويسات ملفات تعريف الارتباط
            المعلّقة بكائن <code>Response</code> موجود من Fetch API.
          </P>
          <div dir="ltr">
            <Code>{`const response = Response.json({
  message: 'Logged in successfully',
})

return cookies.applyTo(response)`}</Code>
          </div>
          <P>تتعامل الدالة مع دمج ملفات تعريف الارتباط في الاستجابة كما يلي:</P>
          <ul>
            <li>
              تضيف ترويسة <code>Set-Cookie</code> واحدة لكل ملف تعريف ارتباط
              معلّق.
            </li>
            <li>تحافظ على ترويسات الاستجابة الموجودة.</li>
            <li>
              تُرجع الاستجابة الأصلية إذا لم تكن هناك ملفات تعريف ارتباط معلّقة.
            </li>
            <li>
              تنشئ استجابة بديلة إذا تعذّر تعديل ترويسات الاستجابة الأصلية.
            </li>
          </ul>
          <P>
            استدعِ <code>applyTo()</code> قبل إرجاع الاستجابة النهائية من معالج
            المسار الخاص بك.
          </P>

          <H>الحماية من حجم الترويسات الواردة</H>
          <P>
            تُعد ترويسات ملفات تعريف الارتباط مدخلات يتحكم بها العميل. ولمنع
            معالجة الترويسات الواردة ذات الحجم المفرط، يفرض المدير حداً أقصى
            قابلاً للتهيئة لحجم الترويسة.
          </P>
          <P>
            الحد الأقصى الافتراضي لحجم ترويسة <code>Cookie</code> الواردة
            المقبولة هو <code>16 KiB</code>، أي <code>16384</code> بايت.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = CookieManager.fromRequest(ctx.request, {
  maxHeaderBytes: 8 * 1024,
})

if (cookies.headerRejected) {
  // The incoming Cookie header exceeded the configured limit.
}`}</Code>
          </div>
          <P>
            إذا تجاوزت الترويسة الواردة الحد المُعدّ، فسيتم تجاهلها وتصبح
            الخاصية للقراءة فقط <code>headerRejected</code> مساويةً لـ{" "}
            <code>true</code>. يمكن للتطبيق فحص هذه الخاصية وتطبيق سياسة معالجة
            الطلبات الخاصة به.
          </P>

          <H>CookieManagerOptions</H>
          <P>
            يقبل المُنشئ والدالة <code>fromRequest()</code> كائناً من نوع{" "}
            <code>CookieManagerOptions</code>.
          </P>
          <div dir="ltr">
            <Code>{`export interface CookieManagerOptions {
  secrets?: readonly string[]
  defaults?: CookieOptions
  maxHeaderBytes?: number
}`}</Code>
          </div>

          <H>أسرار التوقيع</H>
          <P>
            يحدد الخيار <code>secrets</code> أسرار التوقيع المستخدمة بواسطة{" "}
            <code>setSigned()</code> و<code>getSigned()</code>.
          </P>
          <ul>
            <li>يجب أن يحتوي كل سر على 32 حرفاً على الأقل.</li>
            <li>
              يُستخدم السر الأول لتوقيع ملفات تعريف الارتباط الموقّعة الجديدة.
            </li>
            <li>تُجرّب جميع الأسرار المُعدّة أثناء عملية التحقق.</li>
            <li>
              الأسرار مطلوبة لملفات تعريف الارتباط الموقّعة، لكنها ليست مطلوبة
              لملفات تعريف الارتباط العادية أو لقراءة قيم ملفات تعريف الارتباط
              غير الموقّعة.
            </li>
          </ul>
          <div dir="ltr">
            <Code>{`const options = {
  secrets: [
    process.env.COOKIE_SECRET!,
  ],
}`}</Code>
          </div>
          <P>
            استخدم متغيرات البيئة أو مديراً مخصصاً للأسرار. لا تضع أسرار الإنتاج
            مباشرةً في الشيفرة المصدرية للتطبيق.
          </P>

          <H>الخصائص الافتراضية لملفات تعريف الارتباط</H>
          <P>
            استخدم <code>defaults</code> لتحديد الخصائص العامة لملفات تعريف
            الارتباط على مستوى التطبيق. تُطبّق هذه الإعدادات الافتراضية على
            ملفات تعريف الارتباط ما لم تتجاوزها عملية فردية بشكل صريح.
          </P>
          <P>الإعدادات الافتراضية المضمنة هي:</P>
          <div dir="ltr">
            <Code>{`{
  path: '/',
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
}`}</Code>
          </div>
          <P>يمكنك تخصيصها عند إنشاء المدير:</P>
          <div dir="ltr">
            <Code>{`const cookies = new CookieManager(undefined, {
  defaults: {
    secure: true,
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
  },
})`}</Code>
          </div>
          <P>
            يمكن لعمليات ملفات تعريف الارتباط الفردية تجاوز هذه الإعدادات
            الافتراضية:
          </P>
          <div dir="ltr">
            <Code>{`cookies.set('theme', 'dark', {
  secure: false,
})`}</Code>
          </div>
          <P>
            يتم تجاهل القيم المحددة صراحةً باستخدام <code>undefined</code>، ولا
            تتجاوز الإعدادات الافتراضية المُعدّة.
          </P>
          <Note title="التطوير المحلي" type="info">
            عند التطوير المحلي باستخدام HTTP عادي، قد تحتاج إلى ضبط{" "}
            <code>secure: false</code>. قد يختلف سلوك المتصفحات تجاه ملفات تعريف
            الارتباط الآمنة على localhost.
          </Note>

          <H>الحد الأقصى لحجم الترويسة</H>
          <P>
            يتحكم الخيار <code>maxHeaderBytes</code> في الحد الأقصى لحجم ترويسة
            Cookie الواردة المقبولة، ويُقاس هذا الحجم بالبايت.
          </P>
          <div dir="ltr">
            <Code>{`const cookies = CookieManager.fromRequest(request, {
  maxHeaderBytes: 8 * 1024,
})`}</Code>
          </div>
          <P>
            القيمة الافتراضية هي <code>16384</code> بايت. عندما تتجاوز الترويسة
            الواردة هذا الحد، يتجاهلها المدير ويضبط <code>headerRejected</code>{" "}
            على <code>true</code>.
          </P>

          <H>خيارات ملفات تعريف الارتباط</H>
          <P>
            تحدد الواجهة <code>CookieOptions</code> الخصائص المدعومة عند إنشاء
            ملفات تعريف الارتباط أو توقيعها.
          </P>
          <div dir="ltr">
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
          </div>
          <table>
            <thead>
              <tr>
                <th>الخيار</th>
                <th>الوصف</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>domain</code>
                </td>
                <td>يحدد النطاق الذي يمكنه استقبال ملف تعريف الارتباط.</td>
              </tr>
              <tr>
                <td>
                  <code>path</code>
                </td>
                <td>يحدد مسار URL الذي يكون ملف تعريف الارتباط متاحاً ضمنه.</td>
              </tr>
              <tr>
                <td>
                  <code>expires</code>
                </td>
                <td>يحدد تاريخ انتهاء صلاحية مطلقاً.</td>
              </tr>
              <tr>
                <td>
                  <code>maxAge</code>
                </td>
                <td>يحدد مدة صلاحية ملف تعريف الارتباط بالثواني.</td>
              </tr>
              <tr>
                <td>
                  <code>httpOnly</code>
                </td>
                <td>
                  يمنع الوصول إلى ملف تعريف الارتباط عبر JavaScript في المتصفح،
                  مثل <code>document.cookie</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>secure</code>
                </td>
                <td>
                  يقيّد إرسال ملف تعريف الارتباط بالسياقات الآمنة، وفقاً لقواعد
                  المتصفح.
                </td>
              </tr>
              <tr>
                <td>
                  <code>sameSite</code>
                </td>
                <td>
                  يتحكم في سلوك ملفات تعريف الارتباط عبر المواقع المختلفة.
                </td>
              </tr>
              <tr>
                <td>
                  <code>priority</code>
                </td>
                <td>
                  يحدد تلميح أولوية ملف تعريف الارتباط: <code>low</code> أو{" "}
                  <code>medium</code> أو <code>high</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>partitioned</code>
                </td>
                <td>
                  يطلب تخزين ملفات تعريف الارتباط بشكل مقسّم حيثما كان ذلك
                  مدعوماً.
                </td>
              </tr>
            </tbody>
          </table>

          <H>سلوك SameSite</H>
          <P>
            يتحكم الخيار <code>sameSite</code> في كيفية تعامل المتصفحات مع ملفات
            تعريف الارتباط ضمن السياقات العابرة للمواقع. تدعم الحزمة ثلاث قيم
            نصية:
          </P>
          <ul>
            <li>
              <strong>strict:</strong> يطبّق سلوكاً تقييدياً عند التعامل مع
              الطلبات العابرة للمواقع.
            </li>
            <li>
              <strong>lax:</strong> يوفر توازناً شائع الاستخدام لملفات تعريف
              ارتباط الجلسات.
            </li>
            <li>
              <strong>none:</strong> يسمح بالاستخدام عبر المواقع المختلفة حيث
              تسمح سياسات المتصفح بذلك، ويتطلب <code>Secure</code>.
            </li>
          </ul>
          <P>
            يقبل الخيار أيضاً قيمة منطقية، وفقاً لما يحدده النوع{" "}
            <code>CookieOptions</code> ومُسلسِل البيانات.
          </P>
          <div dir="ltr">
            <Code>{`cookies.set('session', 'session-id', {
  sameSite: 'lax',
  secure: true,
})`}</Code>
          </div>

          <H>بادئات ملفات تعريف الارتباط الآمنة والتحقق منها</H>
          <P>
            يتحقق المدير من أسماء ملفات تعريف الارتباط ومجموعات الخصائص قبل
            تسلسلها. تفرض بعض أسماء ملفات تعريف الارتباط وخصائصها متطلبات أمنية
            إضافية:
          </P>
          <ul>
            <li>
              تتطلب ملفات تعريف الارتباط <code>__Secure-</code> وجود{" "}
              <code>Secure</code>.
            </li>
            <li>
              تتطلب ملفات تعريف الارتباط <code>__Host-</code> وجود{" "}
              <code>Secure</code> و<code>Path=/</code>، وعدم وجود خاصية{" "}
              <code>Domain</code>.
            </li>
            <li>
              تتطلب <code>SameSite=None</code> وجود <code>Secure</code>.
            </li>
            <li>
              تتطلب <code>Partitioned</code> وجود <code>Secure</code>.
            </li>
          </ul>
          <P>
            يتم رفض الخيارات غير المتوافقة بدلاً من إنشاء ملف تعريف ارتباط
            بخصائص أمنية غير صالحة بصمت.
          </P>
          <div dir="ltr">
            <Code>{`cookies.set('__Host-session', 'session-id', {
  secure: true,
  httpOnly: true,
  path: '/',
  sameSite: 'lax',
})`}</Code>
          </div>

          <H>مدة صلاحية ملفات تعريف الارتباط وحدود حجمها</H>
          <P>يفرض المدير حدوداً على تسلسل ملفات تعريف الارتباط:</P>
          <ul>
            <li>
              يتم تحديد الحد الأقصى لكل من <code>maxAge</code> وقيم{" "}
              <code>expires</code> المستقبلية بـ 400 يوم.
            </li>
            <li>يتم رفض أي ملف تعريف ارتباط متسلسل يتجاوز حجمه 4096 بايت.</li>
          </ul>
          <P>
            تساعد هذه الحدود على منع إنشاء ملفات تعريف ارتباط كبيرة جداً أو
            طويلة الصلاحية بشكل مفرط.
          </P>

          <H>معالجة الأخطاء</H>
          <P>
            تصدّر الحزمة <code>CookieError</code>، وهو صنف أخطاء منظّم يُستخدم
            عند حدوث مدخلات غير صالحة، أو إعدادات غير صالحة، أو إخفاقات في تسلسل
            ملفات تعريف الارتباط.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يوفّر كل خطأ من نوع <code>CookieError</code> خاصية <code>code</code>{" "}
            قابلة للقراءة آلياً، وخاصية <code>message</code> توضيحية.
          </P>
          <table>
            <thead>
              <tr>
                <th>رمز الخطأ</th>
                <th>المعنى</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>INVALID_NAME</code>
                </td>
                <td>اسم ملف تعريف الارتباط غير صالح.</td>
              </tr>
              <tr>
                <td>
                  <code>INVALID_VALUE</code>
                </td>
                <td>يجب أن تكون قيمة ملف تعريف الارتباط سلسلة نصية.</td>
              </tr>
              <tr>
                <td>
                  <code>INVALID_OPTION</code>
                </td>
                <td>خيار غير صالح لملف تعريف الارتباط أو خصائص غير متوافقة.</td>
              </tr>
              <tr>
                <td>
                  <code>COOKIE_TOO_LARGE</code>
                </td>
                <td>
                  يتجاوز حجم ملف تعريف الارتباط المتسلسل الحجم المسموح به.
                </td>
              </tr>
              <tr>
                <td>
                  <code>SERIALIZATION_FAILED</code>
                </td>
                <td>فشلت عملية تسلسل ملف تعريف الارتباط.</td>
              </tr>
              <tr>
                <td>
                  <code>SECRETS_REQUIRED</code>
                </td>
                <td>يلزم وجود سر توقيع لإنشاء ملف تعريف ارتباط موقّع.</td>
              </tr>
              <tr>
                <td>
                  <code>WEAK_SECRET</code>
                </td>
                <td>سر التوقيع المُعدّ قصير جداً أو غير صالح.</td>
              </tr>
            </tbody>
          </table>
          <P>
            تتم معالجة ملفات تعريف الارتباط العادية المفقودة وقيم ملفات تعريف
            الارتباط الموقّعة غير الصالحة باستخدام قيم الإرجاع مثل{" "}
            <code>undefined</code> بدلاً من إطلاق الاستثناءات.
          </P>

          <H>التكامل مع LykosJS</H>
          <P>
            تعمل <code>@lykosjs/cookie</code> مباشرةً مع كائنات الطلب والاستجابة
            في LykosJS. استخدم <code>CookieManager.fromRequest()</code> لقراءة
            ملفات تعريف الارتباط الواردة، و<code>applyTo()</code> لإرفاق ملفات
            تعريف الارتباط الصادرة بالاستجابة.
          </P>

          <H>تعيين ملف تعريف ارتباط</H>
          <div dir="ltr">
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
          </div>

          <H>قراءة ملف تعريف ارتباط</H>
          <div dir="ltr">
            <Code>{`app.GET('/cookie/get', (ctx, reply) => {
  const cookies = CookieManager.fromRequest(ctx.request)

  return reply.OK({
    theme: cookies.get('theme'),
    hasSession: cookies.has('session'),
  })
})`}</Code>
          </div>

          <H>حذف ملف تعريف ارتباط</H>
          <div dir="ltr">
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
          </div>

          <H>استخدام ملفات تعريف ارتباط الجلسات الموقّعة</H>
          <P>
            بالنسبة إلى المصادقة المعتمدة على الجلسات، يمكنك الجمع بين ملفات
            تعريف الارتباط الموقّعة ومخزن جلسات على الخادم. يكشف التوقيع
            التعديلات غير المصرّح بها، بينما يحدد مخزن الجلسات ما إذا كانت
            الجلسة لا تزال صالحة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            في هذا المثال، يُعد التحقق من توقيع ملف تعريف الارتباط والتحقق من
            الجلسة عمليتين منفصلتين. لا يغني ملف تعريف الارتباط الموقّع بشكل
            صحيح عن التحقق من الجلسة مقابل مخزن بيانات التطبيق.
          </P>

          <H>إدارة ملفات تعريف الارتباط وCORS</H>
          <P>
            تُعد إعدادات ملفات تعريف الارتباط ومشاركة الموارد عبر المصادر
            المختلفة (Cross-Origin Resource Sharing) مسألتين منفصلتين. بالنسبة
            إلى تطبيقات المتصفح التي ترسل ملفات تعريف الارتباط عبر مصادر مختلفة،
            اضبط CORS باستخدام مصادر مسموح بها بشكل صريح وبيانات الاعتماد حيثما
            كان ذلك مناسباً.
          </P>
          <P>
            يجب أن تسمح خصائص ملفات تعريف الارتباط أيضاً بالسلوك المطلوب عبر
            المواقع المختلفة. على سبيل المثال، تتطلب ملفات تعريف الارتباط
            العابرة للمواقع عموماً <code>SameSite=None</code> و
            <code>Secure</code>. ويجب أيضاً ضبط المتصفح ليضمّن بيانات الاعتماد
            ضمن الطلب.
          </P>
          <Note title="راجع إعدادات النشر الخاصة بك" type="warning">
            لا تستخدم مصادر عامة باستخدام أحرف البدل مع طلبات المتصفح التي تتضمن
            بيانات الاعتماد. راجع سياسة CORS وخصائص ملفات تعريف الارتباط
            وإعدادات HTTPS وإعدادات بيانات اعتماد المتصفح معاً.
          </Note>

          <H>مرجع API</H>
          <P>
            تتوفر الدوال والخصائص التالية ضمن <code>CookieManager</code>:
          </P>
          <table>
            <thead>
              <tr>
                <th>الدالة أو الخاصية</th>
                <th>السلوك</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>new CookieManager(header?, options?)</code>
                </td>
                <td>ينشئ مديراً انطلاقاً من ترويسة Cookie واردة اختيارية.</td>
              </tr>
              <tr>
                <td>
                  <code>fromRequest(request, options?)</code>
                </td>
                <td>ينشئ مديراً انطلاقاً من طلب Fetch API من نوع Request.</td>
              </tr>
              <tr>
                <td>
                  <code>get(name)</code>
                </td>
                <td>
                  يُرجع قيمة ملف تعريف الارتباط أو <code>undefined</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>has(name)</code>
                </td>
                <td>
                  يتحقق مما إذا كان ملف تعريف الارتباط موجوداً ضمن العرض الحالي.
                </td>
              </tr>
              <tr>
                <td>
                  <code>names()</code>
                </td>
                <td>يُرجع أسماء ملفات تعريف الارتباط ضمن العرض الحالي.</td>
              </tr>
              <tr>
                <td>
                  <code>getAll()</code>
                </td>
                <td>يُرجع لقطة من قيم ملفات تعريف الارتباط الحالية.</td>
              </tr>
              <tr>
                <td>
                  <code>set(name, value, options?)</code>
                </td>
                <td>ينشئ ملف تعريف ارتباط عادياً أو يحدّثه.</td>
              </tr>
              <tr>
                <td>
                  <code>setSigned(name, value, options?)</code>
                </td>
                <td>ينشئ ملف تعريف ارتباط موقّعاً باستخدام HMAC-SHA256.</td>
              </tr>
              <tr>
                <td>
                  <code>getSigned(name)</code>
                </td>
                <td>
                  يتحقق من ملف تعريف ارتباط موقّع ويُرجع قيمته الأصلية أو{" "}
                  <code>undefined</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <code>delete(name, options?)</code>
                </td>
                <td>
                  يضيف ملف تعريف ارتباط منتهي الصلاحية إلى قائمة الانتظار ويزيله
                  من العرض الحالي.
                </td>
              </tr>
              <tr>
                <td>
                  <code>getSetCookieHeaders()</code>
                </td>
                <td>يُرجع نسخة من ترويسات Set-Cookie المعلّقة.</td>
              </tr>
              <tr>
                <td>
                  <code>applyTo(response)</code>
                </td>
                <td>يطبّق ملفات تعريف الارتباط المعلّقة على Response.</td>
              </tr>
              <tr>
                <td>
                  <code>headerRejected</code>
                </td>
                <td>
                  يحدد ما إذا كانت ترويسة Cookie الواردة قد تجاوزت حد الحجم
                  المُعدّ.
                </td>
              </tr>
            </tbody>
          </table>

          <H>الاختبارات</H>
          <P>
            تستخدم الحزمة مشغّل الاختبارات الخاص بـ Bun. شغّل مجموعة الاختبارات
            الكاملة من مجلد الحزمة:
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun test`}</Code>
          </div>
          <P>يمكنك أيضاً تشغيل ملف اختبار محدد:</P>
          <div dir="ltr">
            <Code lang="bash">{`bun test test/cookie.test.ts`}</Code>
          </div>
          <P>
            تغطي مجموعة الاختبارات إنشاء ملفات تعريف الارتباط، والتحقق من
            الخيارات، والإعدادات الافتراضية الآمنة، والبادئات، والحذف، وانتهاء
            الصلاحية، والتحقق من ملفات تعريف الارتباط الموقّعة، واكتشاف التلاعب،
            وتدوير الأسرار، وحدود حجم الترويسات، وعمليات كتابة ملفات تعريف
            الارتباط المكررة، وتطبيق ترويسات الاستجابة، بما في ذلك الترويسات غير
            القابلة للتعديل.
          </P>
        </>
      </div>
    ),
  },

  cloudinary: {
    title: "التكامل مع Cloudinary",
    eyebrow: "عمليات التكامل",
    description:
      "إدارة عمليات رفع الصور والملفات ومقاطع الفيديو باستخدام التحقق المستند إلى المحتوى، والتزامن المحدود، والإعدادات الآمنة افتراضيًا عبر @lykosjs/cloudinary.",
    body: (
      <div dir="rtl">
        <>
          <H>التثبيت</H>
          <div dir="ltr">
            <Code lang="bash">{`bun add @lykosjs/cloudinary`}</Code>
          </div>
          <P>
            تستخدم الحزمة Cloudinary SDK وتتطلب <code>lykosjs</code>
            كاعتمادية نظيرة (peer dependency) للتكامل مع
            <code>HttpError</code>. ويمكن استخدامها بشكل مستقل أو ضمن تطبيقات
            LykosJS.
          </P>

          <H>البدء السريع</H>
          <div dir="ltr">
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
          </div>
          <P>
            يمكنك أيضًا تهيئة المدير مباشرةً باستخدام متغيرات البيئة عبر
            <code>CloudinaryManager.fromEnv()</code>.
          </P>
          <div dir="ltr">
            <Code>{`const cloudinary = CloudinaryManager.fromEnv()`}</Code>
          </div>

          <H>CloudinaryManager</H>
          <P>
            يُعد <code>CloudinaryManager</code> نقطة الدخول الرئيسية. يستقبل
            بيانات اعتماد Cloudinary ويتيح ثلاثة مديرين مخصصين:
          </P>
          <div dir="ltr">
            <Code>{`new CloudinaryManager(
  config: CloudinaryManagerConfig,
  options?: CloudinaryManagerOptions
)`}</Code>
          </div>
          <ul className="docs-list">
            <li>
              <code>images</code> — رفع الصور وحذفها وتنفيذ العمليات المجمّعة
              وإنشاء روابط تسليم الصور.
            </li>
            <li>
              <code>files</code> — رفع ملفات PDF وZIP وحذفها وتنفيذ العمليات
              المجمّعة. تُخزَّن الموارد كملفات خام (raw) في Cloudinary.
            </li>
            <li>
              <code>videos</code> — رفع مقاطع الفيديو وحذفها وتنفيذ العمليات
              المجمّعة.
            </li>
          </ul>
          <P>
            يرمي المُنشئ <code>HttpError(500)</code> إذا كانت قيمة
            <code>cloudName</code> أو <code>apiKey</code> أو
            <code>apiSecret</code> مفقودة.
          </P>

          <H>التهيئة باستخدام متغيرات البيئة</H>
          <div dir="ltr">
            <Code>{`CloudinaryManager.fromEnv(
  env?: Record<string, string | undefined>
): CloudinaryManager`}</Code>
          </div>
          <P>
            تقرأ الدالة المتغيرات <code>CLOUDINARY_CLOUD_NAME</code> و
            <code>CLOUDINARY_API_KEY</code> و<code>CLOUDINARY_API_SECRET</code>{" "}
            من <code>process.env</code>. ويمكنك تمرير كائن بيئة مخصص عند الحاجة.
          </P>
          <div dir="ltr">
            <Code>{`const cloudinary = CloudinaryManager.fromEnv({
  CLOUDINARY_CLOUD_NAME: 'your-cloud-name',
  CLOUDINARY_API_KEY: 'your-api-key',
  CLOUDINARY_API_SECRET: 'your-api-secret',
})`}</Code>
          </div>
          <Note title="بيانات الاعتماد المفقودة" type="warning">
            إذا كان أحد المتغيرات المطلوبة مفقودًا أو فارغًا، فستؤدي التهيئة إلى
            رمي <code>HttpError(500)</code> مع تحديد أول متغير مفقود.
          </Note>

          <H>إدارة الصور</H>
          <P>
            يتولى مدير الصور التحقق من الصور ورفعها وحذفها وتنفيذ العمليات
            المجمّعة وإنشاء روابط تسليم الصور.
          </P>

          <H>رفع صورة</H>
          <div dir="ltr">
            <Code>{`uploadImage(
  file: Blob,
  folder: string,
  options?: UploadOptions
): Promise<UploadedImage>`}</Code>
          </div>
          <P>
            ترفع الدالة صورة بعد التحقق من حجمها ونوع محتواها الفعلي. وبما أن
            <code>File</code> يمتد من <code>Blob</code>، فيمكن تمرير الملفات
            المستخرجة من <code>request.formData()</code> مباشرةً.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يحتوي الكائن المُعاد <code>UploadedImage</code> على رابط التسليم،
            والمعرّف العام، والأبعاد، والتنسيق، وحجم الملف.
          </P>
          <div dir="ltr">
            <Code>{`interface UploadedImage {
  url: string
  publicId: string
  width: number
  height: number
  format: string
  bytes: number
}`}</Code>
          </div>
          <P>
            تدعم <code>UploadOptions</code> الخيارات التالية:
          </P>
          <ul className="docs-list">
            <li>
              <code>publicId</code> — معرّف عام مخصص في Cloudinary.
            </li>
            <li>
              <code>tags</code> — الوسوم المرتبطة بالمورد الذي تم رفعه.
            </li>
            <li>
              <code>maxFileSize</code> — الحد الأقصى للحجم المقبول بالبايت.
            </li>
            <li>
              <code>allowedTypes</code> — أنواع MIME المسموح بها للمحتوى.
            </li>
          </ul>

          <H>رفع عدة صور</H>
          <div dir="ltr">
            <Code>{`uploadImagesMany(
  files: readonly Blob[],
  folder: string,
  options?: UploadManyOptions
): Promise<UploadedImage[]>`}</Code>
          </div>
          <P>
            ترفع الدالة عدة صور بالتوازي مع تقييد عدد العمليات المتزامنة. القيمة
            الافتراضية للتزامن هي <code>3</code>، وتحافظ النتائج على ترتيب
            الملفات الأصلي في المدخلات.
          </P>
          <div dir="ltr">
            <Code>{`const images = await cloudinary.images.uploadImagesMany(
  files,
  'products',
  {
    concurrency: 3,
    maxFileSize: 2 * 1024 * 1024,
    allowedTypes: ['image/jpeg', 'image/png'],
  }
)`}</Code>
          </div>
          <Note title="التعامل مع فشل العمليات المجمّعة">
            إذا فشلت عملية رفع، فسيتم حذف الصور التي رُفعت بالفعل، ثم يُرمى
            الخطأ الأول. لا تدعم عمليات رفع الصور المجمّعة خيار
            <code>publicId</code>.
          </Note>

          <H>حذف الصور</H>
          <div dir="ltr">
            <Code>{`await cloudinary.images.destroyImage('avatars/abc123')

await cloudinary.images.destroyImagesMany(
  ['avatars/a', 'avatars/b'],
  { concurrency: 5 }
)`}</Code>
          </div>
          <P>
            تُبطل الصور المحذوفة أيضًا من شبكة توصيل المحتوى (CDN) الخاصة بـ
            Cloudinary. ويؤدي حذف صورة غير موجودة إلى رمي
            <code>HttpError(404)</code>.
          </P>
          <P>
            تزيل <code>destroyImagesMany()</code> معرّفات الموارد العامة
            المكررة، وتحاول تنفيذ جميع عمليات الحذف، ثم ترمي أول خطأ وفق ترتيب
            المدخلات إذا فشلت أي عملية حذف.
          </P>

          <H>إنشاء روابط تسليم الصور</H>
          <div dir="ltr">
            <Code>{`cloudinary.images.url(
  publicId: string,
  options?: ImageUrlOptions
): string`}</Code>
          </div>
          <P>
            أنشئ روابط تسليم محسّنة مع إمكانية تحديد خيارات تغيير الحجم والقص
            والجودة والتنسيق.
          </P>
          <div dir="ltr">
            <Code>{`const thumbnail = cloudinary.images.url(image.publicId, {
  width: 200,
  height: 200,
  crop: 'fill',
  quality: 'auto',
  format: 'auto',
})`}</Code>
          </div>
          <P>خيارات الروابط المدعومة:</P>
          <ul className="docs-list">
            <li>
              <code>width</code> و<code>height</code> — أعداد صحيحة موجبة تحدد
              الأبعاد المطلوبة.
            </li>
            <li>
              <code>crop</code> — <code>fill</code> أو <code>fit</code> أو
              <code>scale</code> أو <code>limit</code> أو <code>thumb</code>.
            </li>
            <li>
              <code>quality</code> — عدد صحيح من <code>1</code> إلى
              <code>100</code>، أو <code>auto</code>.
            </li>
            <li>
              <code>format</code> — <code>auto</code> أو <code>jpg</code> أو
              <code>jpeg</code> أو <code>png</code> أو <code>gif</code> أو
              <code>webp</code> أو <code>avif</code>.
            </li>
          </ul>
          <P>
            عند توفير قيمة للعرض أو الارتفاع، يكون وضع القص الافتراضي هو
            <code>limit</code>. وتؤدي قيم التحويل غير الصالحة إلى رمي
            <code>HttpError(400)</code>.
          </P>

          <H>إدارة الملفات</H>
          <P>
            يتولى مدير الملفات رفع ملفات PDF وZIP. كما تُقبل تنسيقات Office مثل
            DOCX وXLSX وPPTX لأنها تستخدم حاويات ZIP. وتُخزَّن الملفات باستخدام
            نوع المورد <code>raw</code> في Cloudinary.
          </P>
          <H>رفع ملف</H>
          <div dir="ltr">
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
          </div>
          <P>
            يحتوي الكائن المُعاد <code>UploadedFile</code> على:
          </P>
          <div dir="ltr">
            <Code>{`interface UploadedFile {
  url: string
  publicId: string
  bytes: number
  mimeType: 'application/pdf' | 'application/zip'
}`}</Code>
          </div>
          <P>
            عند عدم توفير <code>publicId</code> مخصص، يتم إنشاء معرّف عشوائي
            يتضمن امتداد الملف. احرص دائمًا على تخزين المعرّف العام الكامل
            المُعاد، لأن امتدادات الملفات الخام تُعد جزءًا من المعرّف المطلوب
            للحذف.
          </P>

          <H>رفع عدة ملفات</H>
          <div dir="ltr">
            <Code>{`const documents = await cloudinary.files.uploadFilesMany(
  [invoice, contract, archive],
  'documents',
  {
    concurrency: 3,
  }
)`}</Code>
          </div>
          <P>
            تتحقق عمليات الرفع المجمّعة من جميع الملفات قبل بدء الرفع، وتستخدم
            تزامنًا محدودًا، وتحافظ على ترتيب المدخلات، وتحذف الملفات التي تم
            رفعها بنجاح إذا فشلت عملية رفع أخرى.
          </P>

          <H>حذف الملفات</H>
          <div dir="ltr">
            <Code>{`await cloudinary.files.destroyFile(document.publicId)

await cloudinary.files.destroyFilesMany(
  documents.map((item) => item.publicId),
  { concurrency: 5 }
)`}</Code>
          </div>
          <Note title="احتفظ بالمعرّف العام الكامل" type="warning">
            تحتفظ الملفات الخام بامتدادها ضمن المعرّف العام. خزّن قيمة
            <code>publicId</code> المُعادة ومرّرها دون أي تعديل إلى
            <code>destroyFile()</code> أو <code>destroyFilesMany()</code>.
          </Note>

          <H>إدارة مقاطع الفيديو</H>
          <P>
            يدعم مدير الفيديو ملفات MP4 وWebM وQuickTime (<code>.mov</code>).
            وتُبث الملفات إلى Cloudinary بدلًا من تحميل الملف بالكامل إلى
            الذاكرة.
          </P>
          <H>رفع مقطع فيديو</H>
          <div dir="ltr">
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
          </div>
          <P>
            تتضمن معلومات الفيديو المُعادة رابطه، ومعرّفه العام، وأبعاده،
            وتنسيقه، وحجمه بالبايت، ومدته بالثواني.
          </P>

          <H>رفع عدة مقاطع فيديو</H>
          <div dir="ltr">
            <Code>{`const videos = await cloudinary.videos.uploadVideosMany(
  files,
  'lessons',
  {
    concurrency: 2,
  }
)`}</Code>
          </div>
          <P>
            تستخدم عمليات رفع الفيديو المجمّعة تزامنًا محدودًا، وتتبع سلوك
            التحقق والتنظيف نفسه المستخدم في عمليات رفع الملفات المجمّعة.
          </P>

          <H>حذف مقاطع الفيديو</H>
          <div dir="ltr">
            <Code>{`await cloudinary.videos.destroyVideo(video.publicId)

await cloudinary.videos.destroyVideosMany(
  videos.map((item) => item.publicId),
  { concurrency: 5 }
)`}</Code>
          </div>
          <Note title="محتوى الفيديو المدعوم" type="info">
            يقبل مدير الفيديو محتوى MP4 وWebM وQuickTime. أما تنسيقات الصور التي
            تشترك في حاوية MP4، مثل AVIF وHEIC، فيتم رفضها باعتبارها مقاطع
            فيديو.
          </Note>

          <H>العمليات المجمّعة</H>
          <P>
            توفر مديرات الصور والملفات والفيديو عمليات رفع مجمّعة. كما يوفر
            مديرَا الملفات والفيديو عمليات حذف مجمّعة. وتستخدم هذه العمليات
            تزامنًا محدودًا للتحكم في عدد المهام المتوازية.
          </P>
          <P>سلوك عمليات الرفع المجمّعة:</P>
          <ol className="docs-list">
            <li>
              يتم التحقق من جميع الملفات قبل بدء أي عملية رفع. ويؤدي فشل التحقق
              إلى منع تنفيذ عملية الرفع المجمّعة.
            </li>
            <li>
              تُنفذ عمليات الرفع بتزامن محدود. وبعد أول فشل، لا تبدأ أي عمليات
              رفع جديدة.
            </li>
            <li>تُحذف الموارد التي تم رفعها بنجاح عند فشل عملية رفع أخرى.</li>
            <li>تحافظ النتائج على ترتيب المدخلات الأصلي.</li>
          </ol>
          <P>
            إذا فشلت عملية التنظيف، فسيتم رمي <code>AggregateError</code>.
            ويحتوي هذا الخطأ على خطأ الرفع الأصلي، تليه الأخطاء الخاصة بالموارد
            التي تعذّر حذفها.
          </P>
          <P>قيم التزامن الافتراضية:</P>
          <ul className="docs-list">
            <li>
              عمليات رفع الصور والملفات المجمّعة: <code>3</code>.
            </li>
            <li>
              عمليات رفع الفيديو المجمّعة: <code>2</code>.
            </li>
            <li>
              عمليات الحذف المجمّعة: <code>5</code>.
            </li>
          </ul>
          <P>
            في عمليات الملفات والفيديو والحذف المجمّعة، يجب أن تكون قيمة التزامن
            عددًا صحيحًا بين <code>1</code> و<code>10</code>. وتؤدي القيم غير
            الصالحة إلى رمي <code>HttpError(400)</code>.
          </P>

          <H>استخراج المعرّف العام</H>
          <div dir="ltr">
            <Code>{`import { extractPublicId } from '@lykosjs/cloudinary'

const publicId = extractPublicId(user.avatarUrl)

if (publicId) {
  await cloudinary.images.destroyImage(publicId)
}`}</Code>
          </div>
          <P>
            تستخرج <code>extractPublicId()</code> المعرّف العام من رابط تسليم
            Cloudinary، وتُعيد <code>null</code> إذا لم يكن الرابط تابعًا لـ
            Cloudinary. وتزيل امتداد الملف، لذا فهي مخصصة للصور ومقاطع الفيديو.
          </P>
          <Note title="قيود الملفات الخام" type="warning">
            تحتفظ الملفات الخام بامتدادها ضمن المعرّف العام. لا تستخدم
            <code>extractPublicId()</code> لاستعادة معرّفات الملفات الخام. بدلًا
            من ذلك، خزّن قيمة <code>publicId</code> الأصلية المُعادة من
            <code>uploadFile()</code>.
          </Note>
          <P>
            قد تجعل الروابط التي تحتوي على تحويلات دون مقطع إصدار من الصعب
            التمييز بين التحويلات ومقاطع المجلدات. لذلك يُفضّل تخزين المعرّف
            العام مباشرةً.
          </P>

          <H>الإعدادات</H>
          <P>
            مرّر إعدادات المدير الاختيارية عبر الوسيط الثاني للمُنشئ. يمتلك كل
            مدير موارد إعدادات خاصة بالحجم ونوع المحتوى.
          </P>
          <div dir="ltr">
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
          </div>

          <H>حدود الرفع الافتراضية</H>
          <ul className="docs-list">
            <li>
              الصور — الحد الأقصى <code>5 MB</code>. الأنواع المقبولة: JPEG وPNG
              وGIF وWebP وAVIF.
            </li>
            <li>
              الملفات — الحد الأقصى <code>10 MB</code>. الأنواع المقبولة: PDF
              وZIP.
            </li>
            <li>
              مقاطع الفيديو — الحد الأقصى <code>100 MB</code>. الأنواع المقبولة:
              MP4 وWebM وQuickTime.
            </li>
          </ul>
          <P>
            تُقاس هذه الحدود بالبايت. ويمكن تجاوز قيمتَي{" "}
            <code>maxFileSize</code>و<code>allowedTypes</code> لكل عملية رفع على
            حدة.
          </P>

          <H>التحقق والأمان</H>
          <P>
            تتحقق الحزمة من الملفات قبل إرسالها إلى Cloudinary. يتم التحقق من
            حجم الملف أولًا، ثم اكتشاف نوع المحتوى باستخدام البايتات الفعلية
            للملف. ولا يتم الوثوق بالقيمة التي يرسلها العميل في
            <code>file.type</code>.
          </P>
          <ul className="docs-list">
            <li>يتم رفض الملفات التي تتجاوز الحجم المسموح قبل بدء الرفع.</li>
            <li>يتم اكتشاف أنواع المحتوى من تواقيع الملفات.</li>
            <li>
              يكون SVG معطلًا افتراضيًا لأن ملفات SVG قد تحتوي على نصوص برمجية.
            </li>
            <li>يتم تطبيع أسماء المجلدات والتحقق من صحتها قبل استخدامها.</li>
            <li>
              تستخدم عمليات رفع الملفات والفيديو التدفقات بدلًا من تحميل المورد
              بالكامل إلى الذاكرة.
            </li>
          </ul>
          <P>
            يزيل التحقق من المجلدات الشرطات المائلة في البداية والنهاية، ويرفض
            المقاطع الفارغة و<code>.</code> و<code>..</code> وأحرف التحكم
            والأسماء التي يزيد طولها على <code>255</code> حرفًا.
          </P>
          <Note title="رفع ملفات SVG" type="warning">
            لا تسمح بـ <code>image/svg+xml</code> إلا إذا كنت تثق بمصدر الملفات
            أو تقوم بتنقية محتوى SVG بنفسك.
          </Note>

          <H>معالجة الأخطاء</H>
          <P>
            يتم الإبلاغ عن أخطاء التحقق وأخطاء Cloudinary عبر
            <code>HttpError</code> مع رموز حالة HTTP مناسبة.
          </P>
          <ul className="docs-list">
            <li>
              <code>400</code> — ملف فارغ، أو مجلد غير صالح أو غير آمن، أو معرّف
              عام غير صالح، أو خيار غير صالح.
            </li>
            <li>
              <code>404</code> — محاولة حذف مورد غير موجود.
            </li>
            <li>
              <code>413</code> — حجم الملف يتجاوز الحد المُعدّ.
            </li>
            <li>
              <code>415</code> — محتوى الملف ليس من الأنواع المسموح بها.
            </li>
            <li>
              <code>500</code> — بيانات اعتماد Cloudinary مفقودة.
            </li>
            <li>
              <code>502</code> — رفض Cloudinary الطلب أو فشل في معالجته.
            </li>
          </ul>
          <P>
            تعامل مع هذه الأخطاء وفق استراتيجية معالجة الأخطاء في تطبيقك. وقد
            تؤدي حالات فشل التنظيف في العمليات المجمّعة أيضًا إلى ظهور
            <code>AggregateError</code>.
          </P>

          <H>أفضل ممارسات الأمان</H>
          <ul className="docs-list">
            <li>
              لا تكشف أبدًا <code>CLOUDINARY_API_SECRET</code> للمتصفح، ولا
              ترفعه إلى مستودع الشيفرة المصدرية.
            </li>
            <li>
              اجعل حدود حجم الملفات صغيرة قدر الإمكان وفقًا لحالة الاستخدام.
              بالنسبة إلى الصور الرمزية، فكّر في حد يتراوح بين 1 و2 MB.
            </li>
            <li>
              قيّد <code>allowedTypes</code> بالتنسيقات التي تحتاج إليها نقطة
              النهاية فعليًا.
            </li>
            <li>
              أنشئ أسماء المجلدات على الخادم، مثل استخدام معرّف المستخدم الذي تم
              التحقق من هويته، بدلًا من قبول قيم مجلدات عشوائية من العملاء.
            </li>
            <li>
              خزّن المعرّفات العامة المُعادة في قاعدة البيانات حتى تتمكن من حذف
              الموارد لاحقًا بشكل موثوق.
            </li>
          </ul>

          <H>التكامل مع LykosJS</H>
          <P>
            يمكنك استخدام الحزمة مباشرةً داخل مسار (route) في LykosJS. يقرأ
            المثال التالي صورة رمزية من بيانات نموذج متعددة الأجزاء (multipart)،
            ويتحقق منها، ثم يرفعها ويُعيد رابط التسليم والمعرّف العام الخاص بها.
          </P>
          <div dir="ltr">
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
          </div>
          <Note title="معالجة الأخطاء" type="info">
            يفترض هذا المثال أن معالجة الأخطاء في تطبيقك تحوّل
            <code>HttpError</code> الصادر عن المدير إلى استجابة HTTP، وأن
            <code>reply.BadRequest()</code> متاحة في مساعد الاستجابة لديك. عدّل
            المثال ليتوافق مع الإعداد الفعلي لتطبيقك.
          </Note>

          <H>الاختبارات</H>
          <div dir="ltr">
            <Code lang="bash">{`bun test`}</Code>
          </div>
          <P>
            تحاكي مجموعة الاختبارات Cloudinary SDK، لذلك لا تحتاج الاختبارات إلى
            بيانات اعتماد Cloudinary أو اتصال بالشبكة. وتشمل الاختبارات:
          </P>
          <ul className="docs-list">
            <li>التحقق من إعدادات المُنشئ ومتغيرات البيئة.</li>
            <li>التحقق من الحجم والمجلد والمعرّف العام.</li>
            <li>اكتشاف نوع المحتوى للصور والملفات ومقاطع الفيديو.</li>
            <li>
              عمليات الرفع الفردية والمجمّعة، بما في ذلك تنظيف العمليات المجمّعة
              الفاشلة.
            </li>
            <li>حذف الموارد بشكل فردي ومجمّع.</li>
            <li>إنشاء روابط الصور واستخراج المعرّفات العامة.</li>
          </ul>
          <P>شغّل مجموعة الاختبارات كاملة قبل نشر أي تغييرات على الحزمة.</P>

          <H>اعتماديات الحزمة</H>
          <ul className="docs-list">
            <li>
              <code>cloudinary</code> — حزمة Cloudinary SDK للرفع والحذف وإنشاء
              الروابط.
            </li>
            <li>
              <code>lykosjs</code> — اعتمادية نظيرة توفر
              <code>HttpError</code>.
            </li>
          </ul>

          <H>جزء من منظومة LykosJS</H>
          <P>
            توفر <code>@lykosjs/cloudinary</code> طبقة متخصصة لإدارة الوسائط، مع
            تحقق واضح وسلوك متوقع للعمليات المجمّعة وإعدادات آمنة افتراضيًا.
            استخدمها بشكل مستقل أو ادمجها مباشرةً في الواجهة الخلفية لتطبيق
            LykosJS الخاص بك.
          </P>
        </>
      </div>
    ),
  },

  openapi: {
    title: "OpenAPI وSwagger",
    eyebrow: "عمليات التكامل",
    description:
      "إنشاء توثيق OpenAPI 3.1 تم التحقق من صحته وتوفير واجهة Swagger UI مباشرةً من تطبيق LykosJS الخاص بك.",
    body: (
      <div dir="rtl">
        <>
          <H>التثبيت</H>
          <div dir="ltr">
            <Code lang="bash">{`bun add @lykosjs/openapi`}</Code>
          </div>
          <P>
            تُعد <code>@lykosjs/openapi</code> إضافة التكامل الرسمية مع OpenAPI
            في LykosJS. تكتشف مسارات التطبيق المسجّلة، وتتحقق من صحة توثيقها،
            وتنشئ مستند OpenAPI 3.1، وتوفر Swagger UI من خلال تطبيقك.
          </P>
          <P>
            تتطلب الحزمة Bun بإصدار <code>1.4+</code> وLykosJS بإصدار
            <code>1.0.0</code> أو أحدث. يجب أن يتيح LykosJS الوصول إلى مساراته
            المسجّلة عبر <code>app.readRoutes()</code>.
          </P>

          <H>الاستخدام الأساسي</H>
          <P>
            أنشئ مثيلًا من <code>OpenAPIManager</code> باستخدام معلومات واجهة
            API الخاصة بك وتوثيق المسارات. سجّل جميع مسارات التطبيق قبل استدعاء
            <code>setup()</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            افتراضيًا، تتوفر واجهة Swagger UI على المسار <code>/docs</code>،
            ويتوفر مستند OpenAPI بصيغة JSON المُنشأ على المسار
            <code>/docs/json</code>.
          </P>

          <H>إعدادات OpenAPIManager</H>
          <div dir="ltr">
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
          </div>
          <P>خيارات الإعداد:</P>
          <ul className="docs-list">
            <li>
              <code>info</code> — البيانات الوصفية المطلوبة لواجهة API، بما في
              ذلك العنوان والإصدار، والوصف الاختياري وشروط الخدمة ومعلومات
              الاتصال والترخيص.
            </li>
            <li>
              <code>routes</code> — تعريفات التوثيق المطلوبة، مفهرسة باستخدام
              مفاتيح التوثيق. يُسمح باستخدام كائن فارغ.
            </li>
            <li>
              <code>docs</code> — مسار واجهة Swagger UI. القيمة الافتراضية هي
              <code>/docs</code>. عيّن القيمة إلى <code>false</code> لتعطيله.
            </li>
            <li>
              <code>json</code> — مسار مستند OpenAPI بصيغة JSON. القيمة
              الافتراضية هي <code>/docs/json</code>. عيّن القيمة إلى{" "}
              <code>false</code>
              لتعطيله.
            </li>
            <li>
              <code>servers</code> — تعريفات خوادم OpenAPI الاختيارية، يحتوي كل
              منها على رابط ووصف اختياري.
            </li>
            <li>
              <code>securitySchemes</code> — مخططات المصادقة الاختيارية التي
              تستخدمها المسارات الموثّقة.
            </li>
            <li>
              <code>middlewares</code> — الوسائط البرمجية الخاصة بـ LykosJS التي
              تُطبّق على مسارات التوثيق فقط.
            </li>
            <li>
              <code>swaggerUI</code> — إعدادات Swagger UI الاختيارية، بما في ذلك
              العنوان والاحتفاظ بحالة التفويض وسلوك توسيع المستند.
            </li>
          </ul>
          <P>
            يتحقق المُنشئ من صحة الإعدادات وينشئ نسخة منها. يتم رفض الخصائص غير
            المعروفة بدلًا من تجاهلها بصمت، كما يتم الإبلاغ عن مشكلات الإعداد
            مجتمعةً عبر <code>OpenAPIValidationError</code>.
          </P>
          <Note title="مسارات التوثيق" type="warning">
            يجب أن تكون مسارات <code>docs</code> و<code>json</code> ثابتة، وألا
            تحتوي على معاملات مسارات، وأن تكون مختلفة عن بعضها. لا يمكنك تعطيل
            نقطة نهاية JSON مع إبقاء Swagger UI مفعّلًا، لأن الواجهة تحتاج إليها
            لتحميل المستند.
          </Note>

          <H>توثيق المسارات</H>
          <P>
            تمثل كل خاصية داخل <code>routes</code> عملية واحدة موثّقة. ويصبح
            مفتاحها قيمة <code>operationId</code> في OpenAPI، وليس مسار نقطة
            النهاية.
          </P>
          <div dir="ltr">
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
          </div>
          <P>خصائص المسارات المدعومة:</P>
          <ul className="docs-list">
            <li>
              <code>method</code> — طريقة HTTP: ‏GET أو POST أو PUT أو PATCH أو
              DELETE أو HEAD.
            </li>
            <li>
              <code>path</code> — مسار باستخدام صيغة معاملات LykosJS
              <code>:id</code> أو صيغة معاملات OpenAPI
              <code>{"{id}"}</code>.
            </li>
            <li>
              <code>summary</code> — ملخص قصير للعملية.
            </li>
            <li>
              <code>description</code> — وصف تفصيلي للعملية. يتم دعم Markdown
              وعرضه بواسطة Swagger UI.
            </li>
            <li>
              <code>tags</code> — الوسوم المستخدمة لتجميع العمليات.
            </li>
            <li>
              <code>deprecated</code> — تحديد العملية على أنها مهملة.
            </li>
            <li>
              <code>isRequired</code> — تحديد ما إذا كان يجب أن يكون المسار
              موجودًا في التطبيق. القيمة الافتراضية هي <code>true</code>.
            </li>
            <li>
              <code>security</code> — أسماء مخططات الأمان المعرّفة والمرتبطة
              بالعملية.
            </li>
            <li>
              <code>request</code> — توثيق جسم الطلب والاستعلام ومعاملات المسار
              والترويسات.
            </li>
            <li>
              <code>response</code> — استجابة HTTP موثّقة واحدة أو أكثر.
            </li>
          </ul>
          <Note title="طريقة OPTIONS غير مدعومة" type="warning">
            لا يمكنك توثيق عمليات <code>OPTIONS</code>. يتعامل LykosJS مع طلبات
            OPTIONS الخاصة بالتهيئة المسبقة لـ CORS قبل مطابقة المسارات العادية،
            لذلك لا يمكن الوصول إلى هذه المسارات عبر الموجّه.
          </Note>

          <H>التحقق الصارم من المسارات</H>
          <P>
            قبل إنشاء المستند، تقارن الدالتان <code>setup()</code> و
            <code>generate()</code> نقاط النهاية الموثّقة بالمسارات المسجّلة في
            LykosJS باستخدام <code>app.readRoutes()</code>. وتتطلب المطابقة
            تطابق طريقة HTTP والمسار.
          </P>
          <P>
            تُعد أسماء المعاملات مهمة. على سبيل المثال، يطابق
            <code>/users/:id</code> المسار <code>/users/{"{id}"}</code>، لكنه لا
            يطابق <code>/users/{"{userId}"}</code>. تتم تسوية الشرطات المائلة في
            نهاية المسارات وفقًا لسلوك موجّه LykosJS.
          </P>
          <ul className="docs-list">
            <li>يتم تضمين المسارات المسجّلة والموثّقة في المستند.</li>
            <li>
              يؤدي وجود مسار موثّق غير مسجّل إلى حدوث خطأ عندما تكون قيمة
              <code>isRequired</code> هي <code>true</code>.
            </li>
            <li>
              يتم استبعاد المسار الذي تكون فيه قيمة{" "}
              <code>isRequired: false</code>
              إذا لم يكن مسجّلًا.
            </li>
            <li>
              يُسمح بالمسارات المسجّلة دون توثيق، ويتم استبعادها ببساطة من
              المستند المُنشأ.
            </li>
            <li>
              يُعد اختلاف طريقة HTTP أو اسم المعامل بمثابة مسار غير موجود.
            </li>
          </ul>
          <P>
            يتم جمع جميع مشكلات التحقق من المسارات والإبلاغ عنها معًا عبر
            <code>OpenAPIValidationError</code>، بدلًا من التوقف عند أول مسار
            مفقود.
          </P>
          <P>
            يتحقق المدير أيضًا مما إذا كانت نقاط نهاية التوثيق ومسارات أصول
            Swagger تتعارض مع مسارات GET الموجودة. ويشمل ذلك المسارات
            الديناميكية التي قد تلتقط تلك المسارات بطريقة أخرى.
          </P>

          <H>الدوال setup وgenerate وgetDocument</H>
          <P>يوفر المدير ثلاث دوال لإنشاء مستند OpenAPI والوصول إليه.</P>
          <div dir="ltr">
            <Code>{`// Validate, generate once, and register documentation routes.
openapi.setup(app)

// Generate a new document without registering routes.
const document = openapi.generate(app)

// Get a copy of the document generated by setup().
const savedDocument = openapi.getDocument()`}</Code>
          </div>
          <ul className="docs-list">
            <li>
              <code>setup(app)</code> — تتحقق من المسارات، وتنشئ المستند مرة
              واحدة، وتسجّل نقاط نهاية التوثيق باستخدام مسارات GET.
            </li>
            <li>
              <code>generate(app)</code> — تنفذ عمليات التحقق والإنشاء نفسها دون
              تسجيل أي مسارات. يُعيد كل استدعاء مستندًا جديدًا.
            </li>
            <li>
              <code>getDocument()</code> — تُعيد نسخة من المستند الذي تم إنشاؤه
              بواسطة <code>setup()</code>. يؤدي استدعاؤها قبل الإعداد إلى حدوث
              خطأ.
            </li>
          </ul>
          <P>
            يؤدي استدعاء <code>setup()</code> مرة أخرى باستخدام التطبيق نفسه إلى
            عدم تنفيذ أي إجراء. أما استدعاؤها باستخدام تطبيق مختلف فيؤدي إلى
            حدوث خطأ. أنشئ مثيلًا منفصلًا من المدير لكل تطبيق.
          </P>
          <P>
            إذا فشلت عملية الإعداد أثناء التحقق، فلن يتم تسجيل أي مسارات
            للتوثيق. يمكنك تصحيح المشكلة ثم استدعاء setup مرة أخرى.
          </P>

          <H>توثيق الطلبات</H>
          <P>
            استخدم الخاصية <code>request</code> لوصف بيانات الطلب الواردة. وهي
            تدعم جسم الطلب ومعاملات الاستعلام ومعاملات المسار والترويسات.
          </P>
          <div dir="ltr">
            <Code>{`request: {
  body: CreateUserRule,
  contentType: 'application/json',
  query: UserQuerySchema,
  params: UserParamsSchema,
  headers: UserHeadersSchema,
}`}</Code>
          </div>
          <P>أنواع محتوى الطلب المدعومة:</P>
          <ul className="docs-list">
            <li>
              <code>application/json</code> — تنسيق جسم الطلب الافتراضي.
            </li>
            <li>
              <code>application/x-www-form-urlencoded</code> — أجسام الطلبات
              المرمّزة باستخدام URL للنماذج.
            </li>
            <li>
              <code>multipart/form-data</code> — طلبات بيانات النماذج متعددة
              الأجزاء.
            </li>
          </ul>
          <P>سلوك معاملات الطلب:</P>
          <ul className="docs-list">
            <li>
              يتم استخراج معاملات المسار من مسار المسار الموثّق، وتكون مطلوبة
              دائمًا، ويتم تمثيلها كسلاسل نصية افتراضيًا.
            </li>
            <li>
              يمكن لمخطط <code>params</code> تحسين أنواع معاملات المسار. ويتم
              إخراج كل معامل مسار مرة واحدة فقط.
            </li>
            <li>
              يتم رفض أي معامل غير موجود في مسار المسار، أو أي معامل مسار يقبل
              القيمة الفارغة (nullable).
            </li>
            <li>
              تكون معاملات الاستعلام والترويسات مطلوبة تمامًا عندما تكون حقول
              المخطط المقابلة لها مطلوبة.
            </li>
            <li>
              يكون جسم الطلب مطلوبًا عندما يكون حقل واحد على الأقل من حقول مخططه
              مطلوبًا.
            </li>
            <li>لا يمكن لعمليات GET وHEAD تعريف أجسام للطلبات.</li>
          </ul>
          <Note title="معاملات الترويسات المحجوزة" type="warning">
            يتم رفض معاملات الترويسات التي تحمل أسماء
            <code>Accept</code> أو <code>Content-Type</code> أو
            <code>Authorization</code> لأن OpenAPI يتعامل معها بطريقة خاصة.
            استخدم <code>contentType</code> لأنواع محتوى الطلب، و
            <code>security</code> للمصادقة.
          </Note>

          <H>توثيق الاستجابات</H>
          <P>
            عرّف حالات استجابة متعددة لكل مسار. يمكن أن تتضمن الاستجابة وصفًا
            ومخططًا اختياريًا ونوع محتوى اختياريًا.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            لا يتم تعريف محتوى الاستجابة إلا عند توفير مخطط. ولا تفترض الحزمة
            تلقائيًا وجود جسم استجابة بصيغة JSON.
          </P>
          <ul className="docs-list">
            <li>
              يجب أن تكون مفاتيح الحالات أعدادًا صحيحة بين <code>100</code> و
              <code>599</code>.
            </li>
            <li>
              لا يتم دعم <code>default</code> ونطاقات حالات HTTP الشاملة مثل
              <code>2XX</code>.
            </li>
            <li>
              لا يمكن أن تتضمن الحالات <code>1xx</code> و<code>204</code> و
              <code>304</code> مخطط استجابة.
            </li>
          </ul>

          <H>التكامل مع مخططات Validator</H>
          <P>
            تتكامل الحزمة مع مخططات التحقق في LykosJS. يمكنك إعادة استخدام مخطط
            <code>defineSchema()</code> نفسه للتحقق أثناء التشغيل وتوثيق API،
            بدلًا من الاحتفاظ بتعريفات منفصلة.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يحوّل محوّل المخططات قواعد التحقق المدعومة في LykosJS إلى JSON
            Schema. وهو يوثّق القواعد، لكنه لا ينفّذ التحقق أثناء التشغيل.
          </P>
          <P>تحويلات قواعد التحقق المدعومة:</P>
          <ul className="docs-list">
            <li>
              <code>required</code> — يضيف الحقل إلى قائمة
              <code>required</code> في JSON Schema. كما تحصل السلاسل النصية
              المطلوبة على حد أدنى للطول لا يقل عن حرف واحد.
            </li>
            <li>الحقول الاختيارية — يتم استبعادها من قائمة الحقول المطلوبة.</li>
            <li>
              <code>nullable</code> — يسمح بنوع null بالإضافة إلى النوع الأصلي
              للحقل، بما في ذلك مخططات enum.
            </li>
            <li>
              <code>string</code> و<code>number</code> و<code>boolean</code> و
              <code>array</code> — يتم تحويلها إلى أنواع JSON Schema المقابلة.
            </li>
            <li>
              <code>email</code> — يتم تحويله إلى سلسلة نصية باستخدام
              <code>format: email</code>.
            </li>
            <li>
              <code>url</code> — يتم تحويله إلى سلسلة نصية بتنسيق URI ونمط
              HTTP/HTTPS.
            </li>
            <li>
              <code>enum</code> — يتم تحويله إلى تعداد من نوع string.
            </li>
            <li>
              <code>minLength</code> و<code>maxLength</code> — يتم تحويلهما إلى
              ما يقابلهما في JSON Schema.
            </li>
            <li>
              <code>min</code> و<code>max</code> على الأرقام — يتم تحويلهما إلى
              <code>minimum</code> و<code>maximum</code>.
            </li>
            <li>
              <code>min</code> و<code>max</code> على السلاسل النصية — يتم
              تحويلهما إلى <code>minLength</code> و<code>maxLength</code>.
            </li>
            <li>
              <code>minItems</code> و<code>maxItems</code> — يتم تحويلهما إلى ما
              يقابلهما في JSON Schema.
            </li>
            <li>
              <code>confirmed</code> — يضيف الخاصية المقابلة
              <code>{"<field>Confirmation"}</code> التي يقارنها Validator.
            </li>
          </ul>
          <Note title="قواعد التحقق غير المدعومة" type="warning">
            تؤدي القواعد التي لا يمكن تمثيلها بدقة إلى حدوث خطأ في التحقق بدلًا
            من تجاهلها بصمت. ويشمل ذلك القواعد غير المعروفة، وقواعد الأنواع غير
            المتوافقة، والقيود المطبّقة على نوع غير مناسب، والجمع بين
            <code>required</code> و<code>nullable</code>.
          </Note>
          <P>
            لا يوفر Validator الحالي في LykosJS كائنات متداخلة أو أنواع الأعداد
            الصحيحة أو مخططات عناصر المصفوفات أو القواعد المخصصة. لذلك لا يتم
            تضمين هذه الإمكانات في المخطط المُنشأ.
          </P>
          <P>يتم تحويل المخطط مرة واحدة عند إنشاء المدير.</P>

          <H>المصادقة ومخططات الأمان</H>
          <P>
            عرّف مخططات المصادقة مرة واحدة باستخدام
            <code>securitySchemes</code>، ثم أشر إليها من تعريفات المسارات
            الفردية عبر <code>security</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>تشمل أنواع مخططات الأمان المدعومة:</P>
          <ul className="docs-list">
            <li>مصادقة HTTP Bearer، بما في ذلك تنسيق JWT Bearer.</li>
            <li>مفاتيح API التي يتم تمريرها عبر ترويسات الطلب.</li>
            <li>مفاتيح API التي يتم تمريرها عبر معاملات الاستعلام.</li>
            <li>المصادقة المعتمدة على ملفات تعريف الارتباط.</li>
          </ul>
          <P>
            لا يتم وضع علامة على المسار الذي لا يحتوي على
            <code>security</code> باعتباره محميًا في التوثيق المُنشأ. وعند إدراج
            أسماء مخططات متعددة، يُقبل أي مخطط واحد منها (OR).
          </P>
          <P>تؤدي الإشارة إلى مخطط أمان غير معرّف إلى حدوث خطأ في الإعداد.</P>
          <Note title="التوثيق فقط" type="info">
            تصف مخططات الأمان متطلبات المصادقة في OpenAPI. لكنها لا تصادق على
            الطلبات، ولا تتحقق من JWT، ولا تدير الجلسات. نفّذ المصادقة الفعلية
            بشكل منفصل داخل تطبيق LykosJS الخاص بك.
          </Note>

          <H>واجهة Swagger UI</H>
          <P>
            توفر الحزمة واجهة Swagger UI محليًا باستخدام
            <code>swagger-ui-dist</code>. ولا تعتمد على CDN خارجي لتحميل واجهة
            التوثيق.
          </P>
          <P>نقاط النهاية والأصول الافتراضية:</P>
          <ul className="docs-list">
            <li>
              <code>GET /docs</code> — واجهة Swagger UI.
            </li>
            <li>
              <code>GET /docs/json</code> — مستند OpenAPI المُنشأ.
            </li>
            <li>
              <code>/docs/assets/swagger-ui.css</code> — تنسيقات Swagger.
            </li>
            <li>
              <code>/docs/assets/swagger-ui-bundle.js</code> — حزمة Swagger UI.
            </li>
            <li>
              <code>/docs/assets/init.js</code> — تهيئة Swagger UI.
            </li>
          </ul>
          <P>
            هذه هي مسارات الأصول الثابتة الثلاثة الخاصة بالحزمة. ولا تستخدم
            الطلبات مسارات ملفات عشوائية لقراءة الملفات.
          </P>
          <P>
            يتم تقديم Swagger UI باستخدام سياسة أمان محتوى (Content Security
            Policy) صارمة. وتستخدم نصوصًا برمجية مستضافة محليًا، وتعطّل شارة
            المدقق عبر الإنترنت، ولا تتطلب نصوصًا برمجية مضمنة أو طلبات خارجية.
            كما تعرض Swagger UI الأوصاف باستخدام أداة التنقية الخاصة بها.
          </P>
          <P>يمكنك تخصيص مسارات التوثيق:</P>
          <div dir="ltr">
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
          </div>
          <P>
            عيّن <code>docs: false</code> لتعطيل Swagger UI مع إبقاء نقطة نهاية
            JSON مفعّلة.
          </P>

          <H>حماية مسارات التوثيق</H>
          <P>
            استخدم الخيار <code>middlewares</code> لتطبيق الوسائط البرمجية بشكل
            مخصص على نقاط نهاية التوثيق.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تحمي هذه الدوال الوسيطة مسارات التوثيق دون تغيير إعدادات الوسائط
            البرمجية الخاصة بنقاط نهاية التطبيق.
          </P>
          <P>
            تُطبّق أيضًا الوسائط البرمجية العامة المسجّلة باستخدام
            <code>app.use()</code> قبل <code>setup()</code> على مسارات التوثيق،
            لأن LykosJS يربط الوسائط البرمجية العامة عند تسجيل المسار.
          </P>
          <Note title="عمليات النشر في بيئة الإنتاج" type="warning">
            لإخفاء توثيق API بالكامل في بيئة الإنتاج، لا تستدعِ
            <code>openapi.setup(app)</code> في بيئة الإنتاج.
          </Note>

          <H>مستند OpenAPI المُنشأ</H>
          <P>
            تنشئ الحزمة مستند OpenAPI بإصدار <code>3.1.0</code>. ويتم إنشاء
            المستند مرة واحدة أثناء <code>setup()</code>، ثم تحويله إلى JSON
            لنقطة نهاية JSON.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            تُستخدم مفاتيح التوثيق كمعرّفات للعمليات (operation IDs)، ولا يتم
            استخدامها مطلقًا كمسارات لنقاط النهاية.
          </P>
          <P>
            تستجيب نقطة نهاية JSON باستخدام
            <code>application/json; charset=utf-8</code> و
            <code>X-Content-Type-Options: nosniff</code>. وترسل الطلبات المستند
            الذي تم إنشاؤه مسبقًا بدلًا من إعادة إنشائه.
          </P>

          <H>معالجة الأخطاء</H>
          <P>
            تؤدي أخطاء الإعداد والتوافق والتحقق من المسارات إلى رمي
            <code>OpenAPIValidationError</code>.
          </P>
          <div dir="ltr">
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
          </div>
          <P>
            يعرض الخطأ رسالة منسّقة ومجموعة من
            <code>issues</code> ذات بنية محددة. وتشمل فئات المشكلات:
          </P>
          <ul className="docs-list">
            <li>
              <code>config</code> — إعداد غير صالح.
            </li>
            <li>
              <code>missing-route</code> — المسار الموثّق غير مسجّل.
            </li>
            <li>
              <code>docs-conflict</code> — يتعارض مسار التوثيق مع مسار موجود.
            </li>
          </ul>
          <P>لا تتضمن رسائل الأخطاء متغيرات البيئة أو الأسرار.</P>

          <H>دعم TypeScript</H>
          <P>
            تتضمن الحزمة تعريفات TypeScript، وتوفر أنواعًا صارمة لإعداداتها
            العامة ومخططاتها والمستند المُنشأ. ولا تستخدم واجهتها العامة
            <code>any</code>.
          </P>
          <P>تشمل الأنواع المُصدّرة:</P>
          <ul className="docs-list">
            <li>
              <code>OpenAPIOptions</code> و<code>OpenAPIRoute</code>
            </li>
            <li>
              <code>OpenAPIRequest</code> و<code>OpenAPIResponse</code> و
              <code>OpenAPIResponses</code>
            </li>
            <li>
              <code>OpenAPIMethod</code> و<code>OpenAPIInfo</code> و
              <code>OpenAPIServer</code>
            </li>
            <li>
              <code>OpenAPISecurityScheme</code> و<code>OpenAPIDocument</code>
            </li>
            <li>
              <code>SwaggerUIOptions</code>
            </li>
            <li>
              <code>LykosJSSchema</code> و<code>JsonSchema</code> و
              <code>ValidationIssue</code>
            </li>
          </ul>

          <H>القيود</H>
          <P>
            يوثّق هذا التكامل الإمكانات التي يدعمها LykosJS وValidator الخاص به.
            ضع هذه القيود في الحسبان عند تصميم توثيق API الخاص بك.
          </P>
          <ul className="docs-list">
            <li>
              لا يتم التحقق من المسارات المسجّلة بعد <code>setup()</code> أو
              توثيقها.
            </li>
            <li>
              لا يدعم تكامل Validator الحالي الكائنات المتداخلة وأنواع الأعداد
              الصحيحة ومخططات عناصر المصفوفات وقواعد التحقق المخصصة.
            </li>
            <li>ترويسات الاستجابة غير مدعومة.</li>
            <li>
              لا يتم دعم حالات الاستجابة <code>default</code> ونطاقات الحالات
              الشاملة.
            </li>
            <li>
              عمليات <code>OPTIONS</code> غير مدعومة.
            </li>
            <li>
              مخططات الأمان OAuth2 وOpenID Connect خارج نطاق الإمكانات المدعومة
              حاليًا.
            </li>
            <li>
              تصل حقول النماذج المرمّزة باستخدام URL وحقول النماذج متعددة
              الأجزاء إلى المعالجات كسلاسل نصية. حوّل القيم قبل تطبيق قواعد
              التحقق الرقمية أو المنطقية أو الخاصة بالمصفوفات.
            </li>
            <li>
              يتم التعامل مع المسارات الاختيارية التي تختلف طرقها أو أسماء
              معاملاتها على أنها غير مسجّلة، ويتم استبعادها من المستند.
            </li>
            <li>
              يتم توثيق المصادقة باستخدام ملفات تعريف الارتباط من خلال مخطط أمان
              مفتاح API باستخدام <code>in: 'cookie'</code>.
            </li>
          </ul>

          <H>الأمثلة</H>
          <P>
            تتضمن الحزمة مثالًا متكاملًا لواجهة Orvexa API يوضّح توثيق المسارات
            ومخططات Validator ومخططات الأمان والمسارات الاختيارية والعمليات
            المهملة.
          </P>
          <div dir="ltr">
            <Code lang="bash">{`bun run examples/orvexa.ts`}</Code>
          </div>

          <H>التطوير</H>
          <div dir="ltr">
            <Code lang="bash">{`bun install
bun run check
bun run build`}</Code>
          </div>
          <P>
            يتوقع إعداد التطوير وجود مستودع LykosJS بجوار هذه الحزمة في المسار
            <code>../lykosjs</code>، مع بناء إطار العمل. وتستخدم الحزمة المستودع
            المحلي باعتباره اعتمادية للتطوير.
          </P>

          <H>جزء من منظومة LykosJS</H>
          <P>
            تربط <code>@lykosjs/openapi</code> مسارات LykosJS الفعلية بمواصفات
            OpenAPI تم التحقق من صحتها وواجهة Swagger UI مستضافة محليًا. وثّق
            نقاط النهاية في مكان واحد، وأعد استخدام مخططات التحقق الخاصة بك،
            واكتشف حالات عدم تطابق التوثيق قبل تقديم API الخاص بك.
          </P>
        </>
      </div>
    ),
  },

  testing: {
    title: "الاختبارات",
    eyebrow: "الإنتاج",
    description:
      "اختبر تطبيقات LykosJS باستخدام أداة الاختبار المدمجة في Bun: اختبارات الوحدات، والتحقق من البيانات، والوسائط البرمجية، والمصادقة، وGraphQL، واختبارات HTTP الحقيقية، وقواعد البيانات وWebSockets.",
    body: (
      <>
        <H>مقدمة</H>
        <P>
          تساعدك الاختبارات على التأكد من أن تطبيقك لا يزال يعمل بالشكل الصحيح
          بعد كل تغيير. فهي تكتشف الأخطاء الناتجة عن التعديلات مبكراً، وتوثّق
          السلوك المتوقع من الكود، وتجعل إعادة هيكلته أكثر أماناً.
        </P>
        <P>
          تُختبر تطبيقات LykosJS باستخدام أداة الاختبار المدمجة في Bun. لست
          بحاجة إلى Jest أو Vitest، إذ توفر لك <code>bun:test</code> الدوال{" "}
          <code>describe</code> و<code>test</code> و<code>expect</code>، وخطافات
          دورة حياة الاختبارات، والمحاكاة، والمراقبة، والمؤقتات الوهمية، وتغطية
          الاختبارات، وكل ذلك بشكل مدمج مع دعم TypeScript.
        </P>
        <P>
          يتبع هذا الدليل هيكل المشاريع الأولية الرسمية لـ REST وGraphQL، ويوضح
          كيفية اختبار كل طبقة من طبقات تطبيق LykosJS.
        </P>

        <div className="docs-feature-grid">
          <article>
            <b>01 / اختبارات الوحدات</b>
            <p>
              اختبار الخدمات والمحللات وأدوات التحقق والوسائط البرمجية بشكل
              مستقل، مع استبدال الاعتماديات بمحاكاة.
            </p>
          </article>
          <article>
            <b>02 / اختبارات التكامل</b>
            <p>
              تشغيل خادم LykosJS حقيقي على منفذ محلي، وإرسال الطلبات إليه
              باستخدام واجهة fetch القياسية.
            </p>
          </article>
          <article>
            <b>03 / اختبارات البيانات</b>
            <p>
              اختبار الاستعلامات والقيود والمعاملات باستخدام قاعدة بيانات اختبار
              معزولة.
            </p>
          </article>
        </div>

        <H>الإعداد</H>
        <P>
          يتعرف Bun تلقائياً على كل ملف ينتهي بالامتدادات <code>.test.ts</code>{" "}
          أو <code>_test_.ts</code> أو <code>.spec.ts</code> أو{" "}
          <code>_spec_.ts</code>. لا تحتاج إلى تثبيت أي شيء أو إجراء إعدادات
          إضافية.
        </P>
        <P>
          تحتفظ المشاريع الأولية المولّدة بمجلد <code>tests/</code> داخل كل ميزة
          وبجانب ملفاتها. حافظ على هذا التنظيم حتى تبقى الاختبارات قريبة من
          الكود الذي تتحقق منه.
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
        <Note title="الاختبارات المولّدة" type="info">
          تنشئ واجهة CLI اختبارات بنيوية أساسية تتحقق من إمكانية إنشاء الصنف
          واحتوائه على الدوال الخاصة به. اعتبرها نقطة بداية، وليست بديلاً عن
          كتابة اختبارات تتحقق من السلوك الفعلي.
        </Note>

        <H>تشغيل الاختبارات</H>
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
          أضف الأوامر التالية إلى ملف <code>package.json</code> حتى يستخدم
          الفريق بأكمله الأوامر نفسها:
        </P>
        <Code lang="json">{`{
  "scripts": {
    "test": "bun test",
    "test:watch": "bun test --watch",
    "test:coverage": "bun test --coverage"
  }
}`}</Code>

        <H>كتابة أول اختبار</H>
        <P>
          تستخدم <code>describe</code> لتجميع الاختبارات المرتبطة ببعضها، بينما
          تحدد <code>test</code> (أو الاسم البديل <code>it</code>) حالة اختبار
          واحدة، وتتحقق <code>expect</code> من النتيجة.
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

        <H>خطافات دورة حياة الاختبارات</H>
        <P>
          تتيح لك الخطافات تنفيذ عمليات الإعداد والتنظيف قبل الاختبارات أو
          بعدها. أنشئ كائنات جديدة داخل <code>beforeEach</code> حتى لا يعتمد أي
          اختبار على اختبار آخر.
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
        <Note title="حافظ على استقلالية الاختبارات" type="warning">
          يجب أن ينجح الاختبار عند تشغيله بمفرده وبأي ترتيب. لا تشارك بيانات
          قابلة للتغيير بين الاختبارات، واحرص على إعادة ضبط المحاكاة وسجلات
          قاعدة البيانات باستخدام الخطافات.
        </Note>

        <H>اختبار الخدمة بشكل مستقل</H>
        <P>
          تستقبل الخدمة اعتمادياتها من خلال المُنشئ، لذلك يمكن للاختبار تمرير
          كائن وهمي بسيط بدلاً من استخدام قاعدة بيانات حقيقية. في المثال التالي،
          تقرأ الخدمة مستخدماً من خلال نموذج يتم تمريره إليها.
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
        <Note title="عرّف الاعتمادية وفقاً لما تستخدمه" type="tip">
          يتيح لك تحديد نوع الاعتمادية باستخدام واجهة صغيرة مثل{" "}
          <code>UsersStore</code> تمرير كائن عادي إلى الاختبار. عندما يكون النوع
          الحقيقي عبارة عن صنف كبير، استخدم{" "}
          <code>{"fake as unknown as RealType"}</code> مرة واحدة فقط، في المكان
          الذي تنشئ فيه الخدمة. لا تستخدم <code>any</code>.
        </Note>

        <H>الكود غير المتزامن ومعالجة الأخطاء</H>
        <P>
          أعد أو انتظر كل Promise داخل الاختبار. استخدم <code>resolves</code> و
          <code>rejects</code> للتحقق من نتائج العمليات غير المتزامنة، واستخدم{" "}
          <code>toBeInstanceOf</code>
          للتحقق من صنف الاستثناء.
        </P>
        <Code lang="typescript">{`test('rejects with a conflict', async () => {
  await expect(service.create(input)).rejects.toBeInstanceOf(ConflictException)
})

test('rejects with a message', async () => {
  await expect(service.findOne('missing')).rejects.toThrow('User not found')
})`}</Code>
        <Note
          title="انتظر دائماً تأكيدات العمليات غير المتزامنة"
          type="warning"
        >
          من دون استخدام <code>await</code>، قد ينتهي الاختبار قبل تنفيذ عملية
          التحقق، وقد ينجح الاختبار رغم أن الكود لا يعمل بالشكل الصحيح.
        </Note>

        <H>المحاكاة والمراقبة</H>
        <P>
          تنشئ <code>mock()</code> دالة تسجل استدعاءاتها، بينما تقوم{" "}
          <code>spyOn()</code> بمراقبة دالة موجودة. أعد المراقبات إلى حالتها
          الأصلية بعد كل اختبار حتى لا تؤثر في الاختبارات الأخرى.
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
            <code>mockClear()</code> — يعيد ضبط سجل الاستدعاءات.
          </li>
          <li>
            <code>mockReset()</code> — يعيد ضبط الاستدعاءات والتنفيذ الداخلي
            للدالة.
          </li>
          <li>
            <code>mockResolvedValue(value)</code> /{" "}
            <code>mockRejectedValue(error)</code> — يحددان نتيجة المحاكاة غير
            المتزامنة.
          </li>
          <li>
            <code>mockRestore()</code> — يعيد الدالة الأصلية بعد استخدام{" "}
            <code>spyOn()</code>.
          </li>
        </ul>
        <Note title="حاكِ حدود النظام" type="info">
          استبدل قواعد البيانات ومزودي البريد الإلكتروني وواجهات API الخارجية
          بالمحاكاة. لا تحاكِ السلوك الذي يفترض أن يتحقق منه الاختبار نفسه.
        </Note>

        <H>التحكم بالوقت</H>
        <P>
          الاختبارات التي تعتمد على الوقت، مثل انتهاء الصلاحية وTTL ومدة صلاحية
          الرموز، يجب ألا تنتظر مرور الوقت الحقيقي. تتيح لك{" "}
          <code>setSystemTime()</code> تغيير ساعة النظام فوراً.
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

        <H>اختبار التحقق من البيانات</H>
        <P>
          تمثل عملية التحقق من البيانات الحد الفاصل بين المدخلات غير الموثوقة
          ومنطق التطبيق. اختبر البيانات الصحيحة، وكل حقل مطلوب، وكل قاعدة يمكن
          أن تفشل. استخدم دائماً <code>result.valid</code>
          لتحديد صلاحية النتيجة قبل قراءة <code>result.data</code>.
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
        <Note title="الحدود التي يجب اختبارها" type="info">
          تحقق من الحد الأدنى والأقصى لكل قيمة، والسلاسل النصية الفارغة، وحالة{" "}
          <code>null</code> للحقول التي تسمح بالقيم الفارغة، ومسارات الكائنات
          المتداخلة مثل <code>address.city</code>.
        </Note>

        <H>اختبار الوسائط البرمجية</H>
        <P>
          الوسيط البرمجي عبارة عن دالة عادية بالشكل{" "}
          <code>(ctx, reply, next)</code>، لذلك يمكنك استدعاؤه مباشرة باستخدام
          سياق مبسط ودالة <code>next</code> وهمية. أنشئ الكائنات الوهمية مرة
          واحدة داخل أداة مساعدة صغيرة.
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
          اختبر ثلاثة مسارات لكل وسيط برمجي: السماح للطلب بالاستمرار، وإيقاف
          الطلب، والتعامل بشكل صحيح عندما ترمي <code>next()</code> خطأً. اختبر
          أيضاً ترتيب عدة وسائط برمجية من خلال طلب حقيقي، لأن ترتيب تنفيذها يؤثر
          في النتيجة.
        </P>

        <H>اختبارات التكامل باستخدام خادم حقيقي</H>
        <P>
          يبدأ اختبار التكامل التطبيق على منفذ محلي ويرسل إليه الطلبات باستخدام{" "}
          <code>fetch</code>. يتيح لك ذلك التحقق من التوجيه والوسائط البرمجية
          وتحليل أجسام الطلبات والاستجابات معاً. تعيد <code>app.listen()</code>{" "}
          خادم Bun، لذلك يمكنك إيقافه عند انتهاء مجموعة الاختبارات.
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
        <Note title="منفذ مستقل لكل ملف اختبار" type="warning">
          يمكن لـ Bun تشغيل ملفات الاختبار ضمن العملية نفسها. خصص منفذاً مختلفاً
          لكل ملف يبدأ خادماً، واحرص دائماً على إيقاف الخادم داخل{" "}
          <code>afterAll</code>، وإلا فقد يفشل التشغيل التالي بسبب استخدام
          المنفذ مسبقاً.
        </Note>

        <H>اختبار أجسام الطلبات وطرق HTTP</H>
        <P>
          أرسل نوع المحتوى الصحيح <code>Content-Type</code>، وتحقق من استجابات
          النجاح والفشل معاً. يتحقق المعالج في المثال التالي من جسم الطلب ويعيد
          الحالة <code>422</code> عندما تكون البيانات غير صالحة.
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
          اتبع النهج نفسه مع كل طريقة HTTP تستخدمها: يجب أن تعيد الموارد غير
          الموجودة الحالة <code>404</code>، والطريقة غير المدعومة الحالة{" "}
          <code>405</code>، وجسم الطلب الذي يتجاوز الحجم المسموح الحالة{" "}
          <code>413</code>.
        </P>

        <H>اختبار المصادقة</H>
        <P>
          يجب أن ترفض المسارات المحمية الطلبات التي لا تحتوي على بيانات اعتماد
          صالحة، وأن تقبل الطلبات التي تحتوي عليها. أنشئ{" "}
          <code>AuthMiddleware</code> باستخدام أداة تحقق وهمية حتى لا تحتاج إلى
          رموز حقيقية أثناء الاختبار.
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
        <Note title="استخدم بيانات اعتماد مخصصة للاختبارات" type="warning">
          لا تضع رموزاً أو أسراراً أو مستخدمين حقيقيين من بيئة الإنتاج داخل
          الاختبارات. استخدم قيماً وهمية ثابتة، واختبر أيضاً الرموز منتهية
          الصلاحية والمستخدمين الذين لا يمتلكون الدور المطلوب.
        </Note>

        <H>اختبار معالجة الأخطاء</H>
        <P>
          ترمي الخدمات استثناءات HTTP، لذلك تحقق من صنف الاستثناء في اختبار
          الوحدة. أما حالة HTTP فيجب اختبارها من خلال الاستجابة الفعلية للتطبيق
          قيد التشغيل.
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
        <Note title="تحقق من سلوك معالج الأخطاء الفعلي" type="warning">
          يتعرف <code>ErrorHandler</code> المدمج على <code>HttpError</code>.
          اكتب اختبار HTTP للحالة التي تتوقعها من استثناء{" "}
          <code>HttpException</code> حتى تكتشف فوراً إذا تم تحويله إلى{" "}
          <code>500</code> بدلاً من الحالة الصحيحة.
        </Note>

        <H>اختبار GraphQL Resolvers</H>
        <P>
          الـ Resolvers عبارة عن أصناف عادية، لذلك يمكنك اختبارها دون تشغيل خادم
          GraphQL. قم بمحاكاة الخدمة، واستدعِ دالة Resolver باستخدام كائن
          الوسائط الخاص بها، ثم تحقق من تمرير الاستدعاء إلى الخدمة. توضع هذه
          الاختبارات داخل <code>tests/users.resolver.test.ts</code>.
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
          من السهل أيضاً اختبار معالج طلبات GraphQL بشكل مستقل: مرر إليه
          Executor وهمياً وتحقق من كيفية تعامله مع الاستعلام الفارغ.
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
        <Note title="حافظ على تطابق أسماء Resolver والخدمات" type="info">
          تتبع الأمثلة بنية المشروع الأولي المولّد: توفر الخدمة الدوال{" "}
          <code>findAll</code> و<code>findOne</code> و<code>create</code>،
          <code>update</code> و<code>delete</code>. عدّل الأسماء إذا كانت خدمتك
          تستخدم أسماء مختلفة.
        </Note>

        <H>ما الذي يجب التحقق منه في اختبارات Resolver؟</H>
        <List>
          <li>
            <b>الوسائط:</b> يتحقق الاختبار من أن Resolver يمرر الوسائط إلى دالة
            الخدمة الصحيحة.
          </li>
          <li>
            <b>القيمة المعادة:</b> يتم إرجاع نتيجة الخدمة دون تغيير.
          </li>
          <li>
            <b>الأخطاء:</b> يؤدي فشل الخدمة إلى رفض استدعاء Resolver.
          </li>
          <li>
            <b>حدود النظام:</b> اختبر نقطة النهاية كاملة بشكل منفصل من خلال
            اختبار تكامل يستهدف <code>POST /graphql</code>.
          </li>
        </List>

        <H>اختبار عمليات قاعدة البيانات</H>
        <P>
          لا تستطيع المحاكاة إخبارك ما إذا كان الاستعلام صالحاً أم لا، لذلك
          اختبر طبقة البيانات باستخدام قاعدة بيانات حقيقية ومعزولة: قاعدة بيانات
          مخصصة للاختبار، أو خادم MongoDB داخل الذاكرة، أو SQLite.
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
          <li>تحقق من عمليات الإنشاء والقراءة والتحديث والحذف.</li>
          <li>تحقق من القيود والعمليات غير الصالحة.</li>
          <li>تحقق من أن المعاملة الفاشلة تتراجع عن جميع التغييرات.</li>
          <li>
            نظّف البيانات قبل كل اختبار، وليس بعد انتهاء مجموعة الاختبارات فقط.
          </li>
        </ul>
        <Note title="لا تختبر باستخدام قاعدة بيانات الإنتاج" type="warning">
          وجّه الاختبارات إلى قاعدة بيانات مخصصة باستخدام متغير بيئة منفصل،
          واجعل تنفيذ عمليات التنظيف المدمرة مستحيلاً في أي بيئة أخرى.
        </Note>

        <H>اختبار WebSockets</H>
        <P>
          شغّل الخادم باستخدام Socket.IO، ثم اتصل به باستخدام عميل حقيقي، وانتظر
          الحدث من خلال Promise. احرص دائماً على قطع اتصال العميل وإيقاف الخادم
          عند الانتهاء.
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
          اختبر أيضاً رفض الاتصالات عند اشتراط المصادقة، وإرسال الرسائل إلى
          الغرفة الصحيحة، وتنظيف الاتصالات بعد انقطاع العميل.
        </P>

        <H>تغطية الاختبارات</H>
        <P>يعرض لك Bun أجزاء الكود التي تم تنفيذها بواسطة اختباراتك:</P>
        <Code lang="bash">{`bun test --coverage`}</Code>
        <P>
          استخدم التقرير للعثور على أجزاء الكود التي لم تصل إليها الاختبارات،
          خصوصاً فروع معالجة الأخطاء. ارتفاع نسبة التغطية لا يثبت صحة التطبيق،
          لذلك اكتب اختبارات للسلوك والحالات الطرفية بدلاً من التركيز على
          النسبة.
        </P>

        <H>التكامل المستمر (CI)</H>
        <P>
          شغّل مجموعة الاختبارات مع كل عملية Push وPull Request حتى تكتشف
          الأخطاء الناتجة عن التعديلات قبل دمجها.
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

        <H>استكشاف الأخطاء وإصلاحها</H>
        <ul className="docs-list">
          <li>
            <b>المنفذ مستخدم مسبقاً:</b> لم يتم إيقاف خادم من اختبار سابق، أو أن
            ملفين يستخدمان المنفذ نفسه. أوقف الخوادم داخل <code>afterAll</code>{" "}
            وخصص منفذاً مختلفاً لكل ملف.
          </li>
          <li>
            <b>الاختبار ينجح رغم أنه يفترض أن يفشل:</b> لم يتم انتظار نتيجة
            عملية غير متزامنة باستخدام <code>await</code>.
          </li>
          <li>
            <b>العملية لا تنتهي:</b> يوجد اتصال مفتوح بقاعدة البيانات، أو مؤقت،
            أو اتصال Socket. أغلقه داخل <code>afterAll</code>، أو استخدم{" "}
            <code>unref()</code> مع المؤقتات.
          </li>
          <li>
            <b>المحاكاة تحتفظ باستدعاءات قديمة:</b> استدعِ{" "}
            <code>mockClear()</code> داخل <code>beforeEach</code>.
          </li>
          <li>
            <b>المعالج يعيد 500 أثناء الاختبار:</b> لم يُرجع المعالج كائن{" "}
            <code>Response</code>. أعد نتيجة دالة الرد المستخدمة.
          </li>
        </ul>

        <H>أفضل الممارسات</H>
        <List>
          <li>اختبر السلوك والنتائج، وليس تفاصيل التنفيذ الداخلية.</li>
          <li>استخدم أسماء اختبارات تصف السلوك المتوقع بوضوح.</li>
          <li>
            أنشئ كائنات جديدة داخل beforeEach للحفاظ على استقلالية الاختبارات.
          </li>
          <li>
            اختبر حالات الفشل بنفس أهمية حالات النجاح: المدخلات غير الصالحة،
            والموارد غير الموجودة، والمستخدمون غير المصرح لهم، والأخطاء غير
            المتوقعة.
          </li>
          <li>
            حاكِ الاعتماديات الخارجية، واستخدم قواعد بيانات حقيقية لاختبارات
            البيانات.
          </li>
          <li>
            أغلق الخوادم والاتصالات والمؤقتات بعد انتهاء مجموعة الاختبارات.
          </li>
          <li>
            لا تستخدم بيانات الإنتاج أو بيانات الاعتماد أو قواعد بيانات الإنتاج.
          </li>
          <li>شغّل الاختبارات ضمن CI مع كل Pull Request.</li>
        </List>

        <Note title="ابدأ بما هو أكثر أهمية" type="tip">
          ابدأ بمنطق الأعمال داخل الخدمات، وقواعد التحقق من البيانات، والمصادقة.
          ثم أضف اختبارات التكامل لنقاط النهاية الأساسية. مجموعة اختبارات صغيرة
          وموثوقة أفضل من مجموعة كبيرة لا يثق بها أحد.
        </Note>
      </>
    ),
  },

  devtools: {
    title: "نظرة عامة",
    eyebrow: "DEVELOPER TOOLS",
    description:
      "اكتشف الأدوات وعمليات الأتمتة التي تدعم تطوير LykosJS، وتحافظ على جودة المشروع، وتسهّل المساهمة فيه.",
    body: (
      <>
        <H>أدوات تدعم دورة التطوير</H>
        <P>
          لا تقتصر تجربة تطوير LykosJS على كتابة الكود فقط، بل تشمل مجموعة من
          الأدوات والعمليات التي تساعد على تنظيم العمل، والتحقق من جودة
          التغييرات، وتسهيل التعاون والمساهمة في المشروع.
        </P>

        <P>
          يوفّر المشروع بنية مهيأة لدعم أدوات التطوير والأتمتة، بما في ذلك
          تكاملات GitHub التي تساعد على إدارة عمليات التطوير والتحقق من
          التغييرات بشكل أكثر اتساقاً.
        </P>

        <H>ماذا يغطي هذا القسم؟</H>
        <div className="docs-feature-grid">
          <div>
            <b>Development Workflow</b>
            <p>تنظيم سير العمل والأدوات المساعدة أثناء تطوير المشروع.</p>
          </div>
          <div>
            <b>Automation</b>
            <p>
              الاستفادة من الأتمتة لتقليل المهام اليدوية وتحسين موثوقية عمليات
              التطوير.
            </p>
          </div>
          <div>
            <b>Code Quality</b>
            <p>دعم جودة الكود والتحقق من التغييرات قبل دمجها.</p>
          </div>
          <div>
            <b>CI/CD Integration</b>
            <p>
              التعرف على تكامل GitHub Actions وعمليات التكامل والنشر المستمر.
            </p>
          </div>
        </div>

        <H>استكشف الأدوات</H>
        <P>
          ابدأ بصفحة GitHub Actions & CI/CD للتعرف على إعدادات الأتمتة وسير
          العمل المرتبط بتطوير LykosJS.
        </P>

        <Note title="مصمم لتطوير أكثر موثوقية">
          الهدف من هذه الأدوات هو جعل المساهمة في LykosJS أكثر تنظيماً، والحفاظ
          على جودة المشروع مع تطوره.
        </Note>
      </>
    ),
  },

  "github-actions": {
    title: "GitHub Actions وCI/CD",
    eyebrow: "أدوات التطوير",
    description:
      "أتمتة الاختبارات وعمليات البناء باستخدام GitHub Actions. تعرّف على سير عمل CI الافتراضي في LykosJS، ووسّعه بفحوصات إضافية، وجهّز مشروعك للنشر الآلي.",
    body: (
      <>
        <H>نظرة عامة</H>
        <P>GitHub Actions هي منصة الأتمتة المدمجة في GitHub. تنفّذ مهام سير العمل (Workflows) المعرّفة داخل مستودعك استجابةً لأحداث مثل الدفع (Push) أو طلب السحب (Pull Request)، وتُستخدم عادةً لتشغيل الاختبارات، وبناء التطبيقات، وفرض جودة الكود، ونشر الإصدارات.</P>
        <P>يتضمن LykosJS سير عمل مُعداً مسبقاً في الملف <code>.github/workflows/ci.yml</code>. يمثّل هذا الملف نقطة انطلاق للتكامل المستمر (CI): عند دفع تغييرات إلى الفرع <code>main</code>، أو عند فتح طلب سحب يستهدفه، يثبّت سير العمل الاعتماديات، ويشغّل الاختبارات، ويبني المشروع.</P>
        <Note title="CI وCD مرحلتان مختلفتان" type="info">
          يتحقق التكامل المستمر من كل تغيير تلقائياً عبر الاختبارات وعمليات البناء. أما النشر المستمر (CD) فيذهب خطوة أبعد، إذ يُصدر التغييرات التي اجتازت الفحوصات تلقائياً. يغطي سير العمل الافتراضي في LykosJS مرحلة CI فقط، ويُضاف النشر بشكل منفصل كما يوضح الجزء الأخير من هذه الصفحة.
        </Note>

        <H>سير العمل الافتراضي</H>
        <P>يكتشف GitHub كل ملف YAML داخل المجلد <code>.github/workflows/</code> وينفّذه عند وقوع أحد الأحداث المحددة فيه. هذا هو سير العمل الذي يوفره LykosJS:</P>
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

        <H>مكوّنات سير العمل</H>
        <P>يتكوّن الملف من أربعة عناصر أساسية: الاسم، والأحداث التي تشغّله، والمهام (Jobs)، والخطوات (Steps) التي تنفّذها كل مهمة.</P>

        <H>1. الاسم</H>
        <Code lang="yaml">{`name: CI`}</Code>
        <P>هذا هو الاسم الذي يعرضه GitHub في تبويب Actions وفي قائمة الفحوصات داخل طلب السحب.</P>

        <H>2. المحفّزات (Triggers)</H>
        <Code lang="yaml">{`on:
  push:
    branches: [main]
  pull_request:
    branches: [main]`}</Code>
        <P>يحدد المفتاح <code>on</code> الأحداث التي تبدأ تشغيل سير العمل.</P>
        <List>
          <li><b>push:</b> يعمل عند دفع Commits إلى الفرع <code>main</code>. لا تشغّل عمليات الدفع إلى الفروع الأخرى سير العمل.</li>
          <li><b>pull_request:</b> يعمل عند فتح طلب سحب يستهدف الفرع <code>main</code>، أو عند تحديثه بـ Commits جديدة.</li>
        </List>
        <Note title="الفرع في pull_request هو الفرع الهدف" type="info">
          الفرع المذكور ضمن <code>pull_request</code> هو الفرع الذي سيُدمج فيه طلب السحب، وليس الفرع الذي كُتبت عليه التغييرات. يُفحص فرع الميزة بمجرد وجود طلب سحب يستهدف <code>main</code>.
        </Note>

        <H>3. المهام وبيئات التشغيل</H>
        <Code lang="yaml">{`jobs:
  test:
    name: Test & Build
    runs-on: ubuntu-latest`}</Code>
        <P>يحتوي سير العمل على مهمة واحدة أو أكثر. يعرّف سير العمل الافتراضي مهمة واحدة معرّفها <code>test</code>، ويظهر اسمها <code>Test &amp; Build</code>. وهذا الاسم هو أيضاً اسم الفحص (Status Check) الذي يظهر في طلبات السحب.</P>
        <P>يحدد المفتاح <code>runs-on</code> الجهاز الذي يشغّل المهمة. القيمة <code>ubuntu-latest</code> تعني بيئة تشغيل مستضافة لدى GitHub بأحدث صورة من Ubuntu. تبدأ كل مهمة على بيئة جديدة، لذلك لا يُشارَك شيء بين المهام ما لم تمرّره صراحةً.</P>

        <H>4. الخطوات</H>
        <P>تُنفّذ الخطوات بالتتابع داخل المهمة. إذا فشلت إحدى الخطوات، تُتخطّى الخطوات المتبقية افتراضياً وتُعتبر المهمة فاشلة.</P>
        <table>
          <thead>
            <tr>
              <th>الخطوة</th>
              <th>الأمر</th>
              <th>الغرض</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Checkout repository</td>
              <td><code>actions/checkout@v4</code></td>
              <td>تنزيل الكود المصدري للمستودع إلى مساحة عمل البيئة لتستخدمه الخطوات اللاحقة.</td>
            </tr>
            <tr>
              <td>Setup Bun</td>
              <td><code>oven-sh/setup-bun@v2</code></td>
              <td>تثبيت Bun على بيئة التشغيل. يمكنك تحديد الإصدار عبر المدخل <code>bun-version</code>.</td>
            </tr>
            <tr>
              <td>Install dependencies</td>
              <td><code>bun install --frozen-lockfile</code></td>
              <td>تثبيت الإصدارات المسجلة في ملف القفل تماماً، والفشل إذا لم يتطابق ملف القفل مع <code>package.json</code>.</td>
            </tr>
            <tr>
              <td>Run tests</td>
              <td><code>bun test</code></td>
              <td>تشغيل اختبارات المشروع بمشغّل الاختبارات المدمج في Bun. يعيد أي اختبار فاشل رمز خروج غير صفري ويُفشل سير العمل.</td>
            </tr>
            <tr>
              <td>Build project</td>
              <td><code>bun run build</code></td>
              <td>تنفيذ سكربت <code>build</code> من <code>package.json</code> للتأكد من أن المشروع يُبنى بنجاح.</td>
            </tr>
          </tbody>
        </table>
        <Note title="سكربت البناء مطلوب" type="warning">
          تنفّذ خطوة البناء السكربت <code>build</code> الموجود في <code>package.json</code>. إذا لم يكن موجوداً فستفشل الخطوة. عرّفه، أو احذف الخطوة.
        </Note>

        <H>تسلسل التنفيذ</H>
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
        <P>يعرض GitHub نتيجة كل خطوة ونتيجة المهمة ككل. تعني العلامة الخضراء أن جميع الخطوات اكتملت بنجاح. أما الفشل في أي نقطة فيوقف المهمة ويضع فحص طلب السحب في حالة فشل.</P>

        <H>توسيع سير العمل</H>
        <P>صُمم سير العمل الافتراضي ليكون بسيطاً عن قصد. تصف الأقسام التالية أهم الإضافات، بدءاً من تثبيت بيئة التشغيل وصولاً إلى إعدادات أكثر أماناً.</P>

        <H>تثبيت إصدار Bun</H>
        <P>بدون إصدار صريح، قد يغيّر صدور نسخة جديدة من Bun سلوك CI دون أي تغيير في مستودعك. ثبّت الإصدار الذي يستهدفه مشروعك ليبقى التطوير المحلي وCI متوافقين.</P>
        <Code lang="yaml">{`- name: Setup Bun
  uses: oven-sh/setup-bun@v2
  with:
    bun-version: "1.4.0"`}</Code>
        <P>يتطلب LykosJS الإصدار 1.4 من Bun أو أحدث، لذلك لا تثبّت إصداراً أقل من ذلك.</P>

        <H>اختبار عدة إصدارات من Bun</H>
        <P>تشغّل استراتيجية المصفوفة (Matrix) المهمة نفسها مرة لكل قيمة تدرجها. وهي مفيدة للتحقق من التوافق مع أدنى إصدار مدعوم ومع أحدث إصدار.</P>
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
        <P>مع <code>fail-fast: false</code> لا يؤدي فشل أحد الإصدارات إلى إلغاء البقية، فترى صورة التوافق الكاملة في تشغيل واحد.</P>
        <Note title="اختبر الإصدارات المدعومة فقط" type="tip">
          استبدل القيم الموجودة في المثال بإصدارات Bun التي يدعمها مشروعك رسمياً. اختبار إصدارات غير مدعومة لا ينتج إلا ضجيجاً.
        </Note>

        <H>إضافة فحص الأنواع والتدقيق (Lint)</H>
        <P>شغّل فحوصات إضافية قبل البناء لتظهر المشكلات في أبكر وقت ممكن.</P>
        <Code lang="yaml">{`- name: Type check
  run: bun run typecheck

- name: Lint
  run: bun run lint`}</Code>
        <P>هذه الأوامر أمثلة فقط. أضفها إذا كانت السكربتات المقابلة موجودة في <code>package.json</code>.</P>

        <H>إلغاء التشغيلات القديمة وتحديد مهلة</H>
        <P>عند دفع عدة Commits متتالية لا تعود التشغيلات الأقدم مفيدة. يلغيها المفتاح <code>concurrency</code>، ويمنع <code>timeout-minutes</code> مهمة عالقة من استهلاك وقت بيئة التشغيل.</P>
        <Code lang="yaml">{`concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10`}</Code>

        <H>اشتراط نجاح CI قبل الدمج</H>
        <P>لا يحمي سير العمل فرعك إلا إذا مُنع الدمج عند فشله. افتح <b>Settings</b> في المستودع، ثم <b>Branches</b> (أو <b>Rules</b>)، وأنشئ قاعدة للفرع <code>main</code>، وفعّل <b>Require status checks to pass before merging</b>، ثم اختر الفحص <code>Test &amp; Build</code>.</P>
        <Note title="يجب أن يكون الفحص قد عمل مرة واحدة على الأقل" type="info">
          لا يعرض GitHub الفحص في هذه القائمة إلا بعد تشغيل سير العمل في المستودع. افتح طلب سحب أولاً، ثم اضبط القاعدة.
        </Note>

        <H>إعداد أساسي موصى به</H>
        <P>يجمع هذا الإصدار الممارسات السابقة في سير عمل واحد.</P>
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

        <H>النشر المستمر</H>
        <P>ينشر النشر المستمر تطبيقك تلقائياً بعد اجتياز الفحوصات المطلوبة. عرّفه كمهمة منفصلة تعتمد على مهمة الاختبار، حتى لا يصل أي اختبار فاشل إلى بيئة الإنتاج.</P>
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
          <li>يجعل <code>needs: test</code> المهمة تعمل بعد نجاح مهمة <code>test</code> فقط.</li>
          <li>يحصر الشرط <code>if</code> النشر في عمليات الدفع إلى <code>main</code>، فلا تنشر طلبات السحب أبداً.</li>
          <li>يربط <code>environment: production</code> المهمة ببيئة في GitHub، حيث يمكنك اشتراط موافقة يدوية وتخزين أسرار خاصة بالبيئة (من <b>Settings</b> ثم <b>Environments</b>).</li>
        </List>
        <Note title="النشر اختياري ولا يرتبط بمنصة محددة" type="info">
          لا يفرض LykosJS مزود استضافة معيناً. استبدل الأمر المؤقت بالإجراء أو السكربت الذي توفره منصتك.
        </Note>

        <H>الأسرار والمتغيرات</H>
        <P>تحتاج مهام سير العمل غالباً إلى بيانات اعتماد لمنصات النشر أو الخدمات الخارجية. خزّن القيم الحساسة كأسرار في GitHub Secrets بدلاً من كتابتها داخل ملفات سير العمل.</P>
        <List>
          <li>افتح المستودع وانتقل إلى <b>Settings</b>.</li>
          <li>اختر <b>Secrets and variables</b> ثم <b>Actions</b>.</li>
          <li>اختر <b>New repository secret</b> ثم أدخل الاسم والقيمة.</li>
        </List>
        <P>ارجع إلى السر عبر السياق <code>secrets</code>. أما الإعدادات غير الحساسة فمكانها <b>Variables</b> في الصفحة نفسها، وتُقرأ عبر السياق <code>vars</code>.</P>
        <Code lang="yaml">{`- name: Deploy application
  env:
    DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
  run: ./scripts/deploy.sh`}</Code>
        <Note title="الأسرار وطلبات السحب من النسخ المتفرعة" type="warning">
          لأسباب أمنية، لا تحصل مهام سير العمل التي تشغّلها طلبات سحب من نسخ متفرعة (Forks) على أسرار المستودع. ستفشل الخطوات التي تحتاج إلى سر هناك، لذلك أبقها خارج سير عمل CI أو شغّلها على الأحداث الموثوقة فقط.
        </Note>
        <Note title="احمِ بيانات الاعتماد" type="warning">
          لا تضف مفاتيح API أو كلمات المرور أو رموز الوصول إلى المستودع، ولا تطبعها في سجلات سير العمل. امنح كل بيانات اعتماد الوصول الذي تحتاجه فقط.
        </Note>

        <H>صلاحيات سير العمل</H>
        <P>يحصل كل تشغيل على رمز مؤقت اسمه <code>GITHUB_TOKEN</code> للتفاعل مع المستودع. حدّد الصلاحيات التي يحتاجها في أعلى ملف سير العمل، بجانب <code>on</code> و<code>jobs</code>.</P>
        <Code lang="yaml">{`permissions:
  contents: read`}</Code>
        <P>تكفي صلاحية القراءة على المحتوى لسير عمل يكتفي بجلب الكود. وإذا احتاج سير العمل إلى نشر حزم أو إنشاء إصدارات أو تعديل موارد المستودع، فامنحه الصلاحية الإضافية المطلوبة فقط، مثل <code>packages: write</code> أو <code>contents: write</code>.</P>

        <H>حافظ على تحديث الإجراءات (Actions)</H>
        <P>الإجراءات مثل <code>actions/checkout</code> و<code>oven-sh/setup-bun</code> كود تابع لجهات خارجية يعمل داخل خط الأنابيب الخاص بك. يستطيع Dependabot فتح طلبات سحب كلما توفر إصدار أحدث.</P>
        <Code lang="yaml">{`# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly`}</Code>
        <Note title="حماية أقوى لسلسلة التوريد" type="tip">
          يمكن أن تتحرك وسوم الإصدارات مثل <code>@v4</code>. لأقصى حماية، ثبّت الإجراءات الخارجية على معرّف Commit كامل (SHA) واترك Dependabot يحدّثه.
        </Note>

        <H>استكشاف الأخطاء</H>
        <P>تنتج معظم حالات فشل CI عن عدم تطابق ملف القفل، أو سكربتات مفقودة، أو اختلافات بين جهازك وبيئة التشغيل. استخدم الجدول التالي لتحديد السبب بسرعة.</P>
        <table>
          <thead>
            <tr>
              <th>العَرَض</th>
              <th>السبب المحتمل</th>
              <th>الحل</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>فشل <code>bun install --frozen-lockfile</code></td>
              <td>ملف القفل مفقود، أو لا يتطابق مع <code>package.json</code>.</td>
              <td>شغّل <code>bun install</code> محلياً وارفع <code>bun.lock</code> المحدّث مع <code>package.json</code>.</td>
            </tr>
            <tr>
              <td>خطوة البناء لا تجد السكربت</td>
              <td>لا يعرّف <code>package.json</code> السكربت <code>build</code>.</td>
              <td>أضف السكربت، أو عدّل سير العمل ليستخدم الأمر الصحيح.</td>
            </tr>
            <tr>
              <td>الاختبارات تنجح محلياً وتفشل في CI</td>
              <td>اختلاف إصدارات بيئة التشغيل، أو غياب متغيرات البيئة، أو الاعتماد على ملفات أو خدمات محلية، أو حساسية أسماء الملفات لحالة الأحرف على Linux، أو اعتماد الاختبارات على ترتيب التنفيذ.</td>
              <td>اقرأ سجل الفشل، وثبّت إصدار Bun، واجعل الاختبارات مستقلة عن الحالة الخاصة بجهازك.</td>
            </tr>
            <tr>
              <td>رفض الصلاحية أو HTTP 403</td>
              <td>ينقص <code>GITHUB_TOKEN</code> صلاحية معينة، أو تقيّده إعدادات المستودع.</td>
              <td>حدّد الحد الأدنى من <code>permissions</code> المطلوبة، وراجع <b>Settings</b> ثم <b>Actions</b> ثم <b>General</b>.</td>
            </tr>
            <tr>
              <td>لا يعمل سير العمل</td>
              <td>الملف ليس داخل <code>.github/workflows/</code>، أو مرشّح الفروع لا يتطابق، أو صياغة YAML غير صالحة، أو Actions معطّل.</td>
              <td>تحقق من المسار ومرشّحات الفروع وصياغة YAML، وتأكد من تفعيل Actions للمستودع.</td>
            </tr>
            <tr>
              <td>تتصرف حزمة بشكل مختلف عن الجهاز المحلي</td>
              <td>انجراف في الاعتماديات أو بيئة التشغيل بين البيئات.</td>
              <td>ارفع ملف القفل وثبّت إصدار Bun.</td>
            </tr>
          </tbody>
        </table>

        <H>تصحيح تشغيل فاشل</H>
        <P>يحتفظ GitHub بسجل تفصيلي لكل خطوة. استخدمه لمعرفة الأمر والخطأ اللذين تسببا في الفشل.</P>
        <List>
          <li>افتح المستودع على GitHub واختر تبويب <b>Actions</b>.</li>
          <li>افتح تشغيل سير العمل الفاشل، ثم المهمة الفاشلة.</li>
          <li>وسّع الخطوة الفاشلة واقرأ سجلها.</li>
          <li>إذا لم يتضح السبب، اختر <b>Re-run jobs</b> وفعّل <b>debug logging</b> للحصول على تفاصيل أكثر.</li>
          <li>أصلح المشكلة وادفع Commit جديداً لتشغيل سير العمل مرة أخرى.</li>
        </List>

        <H>أفضل الممارسات</H>
        <List>
          <li><b>ارفع ملف القفل:</b> يضمن تطابق إصدارات الاعتماديات في جميع البيئات.</li>
          <li><b>ثبّت إصدارات بيئة التشغيل:</b> تجنب الفروقات غير المتوقعة بين التطوير المحلي وCI.</li>
          <li><b>اجعل المهام محددة الغرض:</b> افصل المهام غير المترابطة عندما يحسّن ذلك الوضوح والسرعة.</li>
          <li><b>احمِ بيانات الاعتماد:</b> خزّنها في GitHub Secrets ولا تطبعها أبداً.</li>
          <li><b>طبّق مبدأ أقل الصلاحيات:</b> حدّد الحد الأدنى من <code>permissions</code> لكل سير عمل.</li>
          <li><b>امنع الدمج عند الفشل:</b> اشترط فحص CI على الفروع المهمة.</li>
          <li><b>حدّث الإجراءات بانتظام:</b> استخدم Dependabot وراجع ملاحظات الإصدار.</li>
          <li><b>تحقق من أسباب الفشل:</b> أصلح الفحوصات الفاشلة أو غير المستقرة بدل تجاوزها.</li>
        </List>

        <H>الخلاصة</H>
        <P>يتحقق سير العمل الافتراضي من نجاح الاختبارات وإمكانية بناء المشروع عند كل دفع وكل طلب سحب يستهدف الفرع الرئيسي. وانطلاقاً من هذا الأساس، يمكنك إضافة فحص الأنواع والفحوصات الأمنية والنشر الآلي لبناء خط أنابيب يناسب تطبيقك.</P>
        <Note title="استهدف ملاحظات سريعة وموثوقة" type="tip">
          يوفر خط CI الجيد نتائج سريعة ومتسقة ويكشف المشكلات قبل وصولها إلى الإنتاج. وإذا كان الفحص بطيئاً أو غير موثوق، تعلّم المطورون تجاهله، لذلك اجعله سريعاً وجديراً بالثقة.
        </Note>
      </>
    ),
  },

  deployment: {
    title: "النشر",
    eyebrow: "بيئة الإنتاج",
    description:
      "تعلّم كيفية تجهيز تطبيق LykosJS وبنائه وإعداده ونشره في بيئة الإنتاج.",
    body: (
      <>
        <H>مقدمة</H>
        <P>
          يعني نشر تطبيق LykosJS تجهيز مشروعك للعمل في بيئة الإنتاج، وبناء
          التطبيق، وإعدادات تشغيله، وإتاحته للمستخدمين.
        </P>
        <P>
          تعمل تطبيقات LykosJS باستخدام Bun، لذلك يجب أن توفر بيئة الإنتاج
          إصداراً متوافقاً من Bun. يغطي هذا الدليل عملية النشر، بدءاً من تجهيز
          المشروع وحتى تشغيل التطبيق وصيانته في بيئة الإنتاج.
        </P>

        <H>متطلبات بيئة الإنتاج</H>
        <P>قبل نشر تطبيقك، تأكد من أن بيئتك تستوفي المتطلبات التالية:</P>
        <List>
          <li>
            <b>Bun:</b> يجب تثبيت إصدار متوافق من Bun على خادم الإنتاج.
          </li>
          <li>
            <b>Dependencies:</b> يجب تثبيت جميع الاعتماديات المطلوبة لتشغيل
            التطبيق في بيئة الإنتاج.
          </li>
          <li>
            <b>Environment Variables:</b> يجب توفير إعدادات الإنتاج والأسرار
            بطريقة آمنة.
          </li>
          <li>
            <b>Network Access:</b> يجب أن يستمع التطبيق على عنوان ومَنفذ يمكن
            الوصول إليهما.
          </li>
          <li>
            <b>Database and External Services:</b> يجب أن تكون قواعد البيانات
            وذاكرات التخزين المؤقت والخدمات الخارجية المطلوبة متاحة.
          </li>
        </List>

        <H>تجهيز التطبيق</H>
        <P>
          قبل بناء التطبيق، تحقق من أن مشروعك مُعدّ بشكل صحيح للعمل في بيئة
          الإنتاج.
        </P>
        <P>
          يتضمن مشروع LykosJS نموذجي الأوامر التالية داخل ملف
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
        <Note title="أمر تشغيل الإنتاج">
          يجب أن ينفّذ أمر <code>start</code> ملف الدخول الناتج عن عملية البناء
          بدلاً من تشغيل ملف المصدر مباشرةً. يفترض المثال أعلاه أن عملية البناء
          تنشئ الملف <code>dist/launch.js</code>.
        </Note>

        <H>التحقق من التطبيق</H>
        <P>
          شغّل أداة فحص الأنواع قبل عملية البناء لاكتشاف أخطاء TypeScript
          مبكراً.
        </P>
        <Code lang="bash">{`bun run typecheck`}</Code>
        <P>
          يُنصح أيضاً بتشغيل مجموعة الاختبارات قبل النشر، خصوصاً عندما يحتوي
          تطبيقك على المصادقة أو عمليات قواعد البيانات أو أي منطق أعمال مهم.
        </P>
        <Code lang="bash">{`bun test`}</Code>

        <H>بناء التطبيق لبيئة الإنتاج</H>
        <P>
          يمكن لمشاريع LykosJS استخدام أداة البناء المدمجة في Bun لإنشاء نسخة
          مخصصة للإنتاج. تقوم عملية البناء بتجميع التطبيق، واستهداف بيئة تشغيل
          Bun، وتفعيل تصغير حجم الملفات.
        </P>
        <Code lang="bash">{`bun run build`}</Code>
        <P>
          بعد نجاح عملية البناء، سيحتوي مشروعك على مجلد
          <code> dist</code> الذي يضم الملفات الناتجة عن عملية البناء.
        </P>
        <Code lang="text">{`project/
├── src/
│   └── launch.ts
├── dist/
│   └── launch.js
├── package.json
├── bun.lock
└── tsconfig.json`}</Code>
        <Note title="مخرجات البناء">
          تعتمد الملفات الناتجة بدقة على ملفات الدخول وإعدادات البناء في Bun.
          تأكد من أن أمر تشغيل الإنتاج يشير إلى ملف الدخول الناتج فعلياً.
        </Note>

        <H>تثبيت اعتماديات الإنتاج</H>
        <P>على خادم الإنتاج، ثبّت الاعتماديات التي يحتاج إليها تطبيقك.</P>
        <Code lang="bash">{`bun install --frozen-lockfile`}</Code>
        <P>
          يضمن الخيار <code>--frozen-lockfile</code> استخدام ملف القفل الموجود
          دون تعديله. يساعد ذلك في الحفاظ على اتساق إصدارات الاعتماديات بين
          بيئتي التطوير والإنتاج.
        </P>
        <Note title="ملف القفل">
          أضف ملف <code>bun.lock</code> إلى نظام التحكم بالإصدارات، واحرص على
          إبقائه متزامناً مع ملف <code>package.json</code>.
        </Note>

        <H>تشغيل التطبيق في بيئة الإنتاج</H>
        <P>
          بعد الانتهاء من بناء التطبيق وتثبيت اعتمادياته، شغّله باستخدام أمر
          الإنتاج.
        </P>
        <Code lang="bash">{`bun run start`}</Code>
        <P>
          ينفّذ هذا الأمر ملف الدخول الخاص بالإنتاج والمحدد في ملف
          <code> package.json</code>.
        </P>
        <P>
          تجنب استخدام أمر التطوير في بيئة الإنتاج. فالخيار
          <code> --watch</code> مخصص لسير عمل التطوير، وليس لتشغيل التطبيقات في
          بيئة الإنتاج.
        </P>

        <H>متغيرات البيئة</H>
        <P>
          تحتاج تطبيقات الإنتاج عادةً إلى متغيرات البيئة الخاصة باتصالات قواعد
          البيانات، وأسرار المصادقة، والخدمات الخارجية، وإعدادات الخادم.
        </P>
        <P>
          احتفظ بالقيم الحساسة خارج الشيفرة المصدرية، ووفّرها من خلال منصة
          الاستضافة أو بيئة الخادم.
        </P>
        <Code lang="env">{`# Example production environment variables

NODE_ENV=production
PORT=4000
DATABASE_URL=your_database_connection
JWT_SECRET=your_secure_secret`}</Code>
        <Note title="إعدادات التطبيق">
          هذه أمثلة على متغيرات البيئة وليست إعدادات مدمجة في LykosJS. يجب على
          تطبيقك قراءة المتغيرات التي يحتاج إليها واستخدامها بشكل صريح.
        </Note>
        <P>
          لا ترفع أسرار الإنتاج أو مفاتيح API أو بيانات اعتماد قواعد البيانات
          إلى مستودع Git الخاص بك.
        </P>

        <H>إعداد منفذ الخادم</H>
        <P>
          تحدد العديد من منصات الاستضافة المنفذ بشكل ديناميكي من خلال متغير
          البيئة <code> PORT</code>. يجب أن يقرأ تطبيقك هذه القيمة عند تشغيل
          خادم HTTP.
        </P>
        <Code>{`const port = Number(process.env.PORT ?? 4000);

await app.listen(port);`}</Code>
        <P>
          إذا كانت منصة الاستضافة تتطلب عنوان استماع محدداً، فاضبط الخادم ليستمع
          على واجهة الشبكة المناسبة وفقاً لبيئة النشر لديك.
        </P>
        <Note title="مهم">
          يفترض هذا المثال أن تطبيقك يستخدم نسخة <code>app</code> تحتوي على دالة{" "}
          <code>listen()</code> متوافقة. اضبط المنفذ داخل ملف الدخول الفعلي
          لتطبيقك.
        </Note>

        <H>النشر على VPS</H>
        <P>
          يمنحك الخادم الافتراضي الخاص (VPS) تحكماً مباشراً في بيئة الإنتاج.
          يمكنك تثبيت Bun وإعداد تطبيقك وإدارة عملية تشغيله بشكل مستقل.
        </P>

        <H>1. الاتصال بالخادم</H>
        <P>اتصل بخادم VPS باستخدام SSH:</P>
        <Code lang="bash">{`ssh username@your-server-ip`}</Code>

        <H>2. تثبيت Bun</H>
        <P>
          ثبّت Bun باتباع تعليمات التثبيت الرسمية، ثم تحقق من أنه متاح على
          الخادم:
        </P>
        <Code lang="bash">{`bun --version`}</Code>

        <H>3. استنساخ المستودع</H>
        <P>استنسخ مشروعك وانتقل إلى مجلده:</P>
        <Code lang="git">{`git clone https://github.com/username/my-lykosjs-app.git
cd my-lykosjs-app`}</Code>

        <H>4. تثبيت الاعتماديات</H>
        <Code lang="bash">{`bun install --frozen-lockfile`}</Code>

        <H>5. بناء التطبيق</H>
        <Code lang="bash">{`bun run typecheck
bun test
bun run build`}</Code>

        <H>6. تشغيل التطبيق</H>
        <Code lang="bash">{`bun run start`}</Code>
        <P>
          يجب أن يكون تطبيقك الآن قيد التشغيل على المنفذ المُعدّ له. تحقق من أن
          الخادم بدأ العمل بنجاح وأن نقاط النهاية (Endpoints) متاحة ويمكن الوصول
          إليها.
        </P>

        <H>إبقاء التطبيق قيد التشغيل</H>
        <P>
          يجب أن يستمر تطبيق الإنتاج في العمل حتى بعد إغلاق جلسة SSH. استخدم
          مدير عمليات أو خدمة نظام لإدارة دورة حياة التطبيق.
        </P>
        <P>
          على سبيل المثال، يمكنك استخدام <code>systemd</code> في Linux لتشغيل
          التطبيق تلقائياً وإعادة تشغيله إذا توقفت العملية.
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
          احفظ الإعدادات في ملف خدمة، على سبيل المثال:
          <code> /etc/systemd/system/lykosjs.service</code>.
        </P>
        <Code lang="bash">{`sudo systemctl daemon-reload
sudo systemctl enable lykosjs
sudo systemctl start lykosjs
sudo systemctl status lykosjs`}</Code>
        <P>يمكنك الاطلاع على سجلات التطبيق باستخدام الأمر التالي:</P>
        <Code lang="bash">{`sudo journalctl -u lykosjs -f`}</Code>
        <Note title="تعديل إعدادات الخدمة">
          حدّث مسار مجلد العمل، ومستخدم الخدمة، ومسار ملف Bun التنفيذي، ومتغيرات
          البيئة لتتوافق مع إعدادات خادمك.
        </Note>

        <H>Reverse Proxy وHTTPS</H>
        <P>
          في عمليات النشر التقليدية على VPS، تعمل خدمة Reverse Proxy مثل Nginx
          أمام تطبيق LykosJS.
        </P>
        <P>
          تستقبل خدمة Reverse Proxy حركة مرور HTTP وHTTPS العامة، ثم تحوّل
          الطلبات إلى التطبيق الذي يعمل على منفذه الداخلي. ويمكنها أيضاً التعامل
          مع إنهاء اتصالات TLS وتوجيه الطلبات حسب اسم النطاق.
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
          أعدّ HTTPS باستخدام شهادة TLS موثوقة، واضبط إعادة توجيه حركة مرور HTTP
          الواردة إلى HTTPS.
        </P>
        <Note title="اتصالات WebSocket">
          إذا كان تطبيقك يستخدم Socket.IO، فتأكد من إعداد Reverse Proxy لدعم
          ترقية اتصالات WebSocket. وإلا فقد تفشل الاتصالات الفورية عند مرور
          الطلبات عبر الخادم الوسيط.
        </Note>

        <H>النشر باستخدام Docker</H>
        <P>
          يُعد Docker خياراً آخر لتغليف تطبيق LykosJS مع بيئة التشغيل الخاصة به.
          يساعد ذلك في جعل عمليات النشر أكثر اتساقاً بين الأجهزة والبيئات
          المختلفة.
        </P>
        <P>فيما يلي مثال على ملف Dockerfile لمشروع يستخدم Bun لبناء التطبيق:</P>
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
        <P>ابنِ صورة Docker وشغّل حاوية منها:</P>
        <Code lang="docker">{`docker build -t my-lykosjs-app .
docker run -d \
  --name my-lykosjs-app \
  -p 4000:4000 \
  --env-file .env \
  my-lykosjs-app`}</Code>
        <Note title="إعداد بناء Docker">
          يفترض هذا المثال أن تطبيقك قد تم تجميعه داخل
          <code> dist/launch.js</code>، وأن جميع الاعتماديات المطلوبة أثناء
          التشغيل متوفرة في صورة الإنتاج. عدّل Dockerfile إذا كان تطبيقك يحتاج
          إلى ملفات إضافية أو موارد أثناء التشغيل.
        </Note>
        <P>
          لا تنسخ ملف <code>.env</code> المحلي إلى صورة Docker. وفّر أسرار
          الإنتاج عند تشغيل الحاوية بدلاً من ذلك.
        </P>

        <H>نشر تطبيقات GraphQL</H>
        <P>
          إذا كان مشروعك يستخدم قالب GraphQL، فإن عملية النشر تتبع الخطوات نفسها
          المستخدمة مع أي تطبيق LykosJS آخر.
        </P>
        <P>
          تأكد من إمكانية الوصول إلى نقطة نهاية GraphQL عبر نطاقك العام، ومن أن
          بيئة الإنتاج تحتوي على إعدادات قواعد البيانات والخدمات المطلوبة.
        </P>
        <P>
          إذا كنت تستخدم GraphQL Subscriptions المعتمدة على WebSocket، فتحقق من
          أن بيئة الاستضافة وReverse Proxy تدعمان اتصالات WebSocket المطلوبة.
        </P>

        <H>النشر المستمر (Continuous Deployment)</H>
        <P>
          تعمل عملية النشر المستمر (CD) على أتمتة إصدار تحديثات التطبيق بعد رفع
          التغييرات إلى مستودعك. ويمكن إضافتها إلى سير عمل GitHub Actions
          الحالي.
        </P>
        <P>قد تتضمن عملية النشر النموذجية الخطوات التالية:</P>
        <List>
          <li>استنساخ المستودع.</li>
          <li>إعداد إصدار Bun المطلوب.</li>
          <li>تثبيت الاعتماديات.</li>
          <li>تشغيل فحص الأنواع والاختبارات.</li>
          <li>بناء نسخة الإنتاج من التطبيق.</li>
          <li>نشر التطبيق الناتج على منصة الاستضافة.</li>
          <li>إعادة تشغيل خدمة الإنتاج عند الحاجة.</li>
        </List>
        <Note title="النشر غير مفعّل افتراضياً">
          يقوم سير عمل CI الافتراضي في LykosJS بفحص المشروع وبنائه. لكنه لا ينشر
          التطبيق تلقائياً. يجب عليك إعداد مزود خدمة النشر وإضافة خطوات النشر
          وبيانات الاعتماد المطلوبة بنفسك.
        </Note>

        <H>أمان بيئة الإنتاج</H>
        <P>
          قبل إتاحة تطبيقك للعامة، راجع ممارسات الأمان التالية الخاصة ببيئة
          الإنتاج:
        </P>
        <List>
          <li>استخدم HTTPS لجميع اتصالات التطبيق العامة.</li>
          <li>خزّن الأسرار داخل متغيرات بيئة آمنة.</li>
          <li>لا تكشف بيانات اعتماد قواعد البيانات أو مفاتيح API الخاصة.</li>
          <li>استخدم مستخدماً مخصصاً غير root لتشغيل التطبيق.</li>
          <li>حافظ على تحديث Bun واعتماديات المشروع.</li>
          <li>قيّد الوصول العام إلى الخدمات الداخلية ومنافذ قواعد البيانات.</li>
          <li>اضبط سياسات CORS والمصادقة المناسبة.</li>
          <li>تجنب تسجيل المعلومات الحساسة في سجلات الإنتاج.</li>
          <li>أنشئ نسخاً احتياطية من بيانات التطبيق المهمة بشكل منتظم.</li>
        </List>

        <H>المراقبة والصيانة</H>
        <P>
          لا تنتهي عملية النشر بمجرد تشغيل التطبيق. تحتاج تطبيقات الإنتاج إلى
          مراقبة وصيانة مستمرتين للحفاظ على موثوقيتها.
        </P>
        <List>
          <li>
            <b>سجلات التطبيق:</b> راقب الأخطاء والتحذيرات والسلوك غير المتوقع
            للتطبيق.
          </li>
          <li>
            <b>استهلاك الموارد:</b> راقب استهلاك المعالج والذاكرة وموارد الخادم.
          </li>
          <li>
            <b>التوافر:</b> تحقق من إمكانية الوصول إلى التطبيق واستجابته للطلبات
            بشكل صحيح.
          </li>
          <li>
            <b>الاعتماديات:</b> راجع تحديثات الاعتماديات والتنبيهات الأمنية بشكل
            منتظم.
          </li>
          <li>
            <b>النسخ الاحتياطية:</b> احتفظ بنسخ احتياطية موثوقة من بيانات
            الإنتاج المهمة.
          </li>
        </List>

        <H>استكشاف الأخطاء وإصلاحها</H>

        <H>التطبيق لا يبدأ التشغيل</H>
        <P>
          إذا فشل التطبيق في بدء التشغيل، فتحقق من تثبيت Bun، وتوفر الاعتماديات،
          ووجود ملف الدخول الخاص بالإنتاج.
        </P>
        <Code lang="bash">{`bun --version
bun install --frozen-lockfile
bun run build
bun run start`}</Code>

        <H>تعذّر العثور على مخرجات البناء</H>
        <P>
          تأكد من اكتمال عملية البناء بنجاح، ومن أن أمر التشغيل يشير إلى ملف
          الدخول الناتج.
        </P>

        <H>المنفذ مستخدم بالفعل</H>
        <P>
          قد تكون هناك عملية أخرى تستمع بالفعل على المنفذ المُعدّ. تحقق من
          إعدادات المنفذ، وتأكد من أن تطبيقك يستخدم المنفذ الذي توفره منصة
          الاستضافة عند الحاجة.
        </P>

        <H>التطبيق يعمل محلياً لكنه يفشل في الإنتاج</H>
        <P>
          قد تؤدي الاختلافات بين بيئتي التطوير والإنتاج إلى حدوث أخطاء غير
          متوقعة. تحقق من متغيرات البيئة، وإصدارات الاعتماديات، وصلاحيات
          الملفات، والوصول إلى الشبكة، وتوفر الخدمات الخارجية.
        </P>

        <H>فشل اتصالات WebSocket</H>
        <P>
          إذا فشلت اتصالات Socket.IO بعد النشر، فتحقق من أن Reverse Proxy يدعم
          ترقية اتصالات WebSocket، وأن منصة الاستضافة تسمح بالاتصالات المستمرة.
        </P>

        <H>أفضل ممارسات النشر</H>
        <List>
          <li>احرص دائماً على بناء التطبيق واختباره قبل النشر.</li>
          <li>استخدم إصدار Bun نفسه في بيئتي التطوير والإنتاج.</li>
          <li>حافظ على وجود ملف القفل وتزامنه مع الاعتماديات.</li>
          <li>استخدم متغيرات بيئة مخصصة للإنتاج.</li>
          <li>شغّل تطبيقك باستخدام مدير عمليات.</li>
          <li>استخدم Reverse Proxy وHTTPS لعمليات النشر العامة.</li>
          <li>أتمت عمليات الاختبار والنشر عند الحاجة.</li>
          <li>راقب تطبيقك بعد كل عملية إصدار.</li>
          <li>احتفظ بخطة موثوقة للتراجع عن تحديثات الإنتاج.</li>
        </List>

        <H>الخلاصة</H>
        <P>
          يصبح نشر تطبيق LykosJS أمراً مباشراً عندما تكون بيئة الإنتاج مُعدّة
          بشكل صحيح. استخدم Bun لتثبيت الاعتماديات وبناء التطبيق، واضبط متغيرات
          البيئة المطلوبة، ثم شغّل ملف الدخول الناتج عن عملية البناء.
        </P>
        <P>
          من خلال الجمع بين ممارسات النشر الموثوقة وإدارة العمليات والإعدادات
          الآمنة والمراقبة المستمرة، يمكنك تشغيل تطبيق LykosJS بثقة في بيئة
          الإنتاج.
        </P>
      </>
    ),
  },

  "mit-license": {
    title: "رخصة MIT",
    eyebrow: "المجتمع",
    description: "LykosJS برنامج مفتوح المصدر مرخّص بموجب رخصة MIT.",
    body: (
      <div dir="rtl">
        <>
          <P>حقوق النشر (c) 2026 Zen Allaham — LykosJS</P>
          <div dir="ltr">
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
          </div>
        </>
      </div>
    ),
  },

  "code-of-conduct": {
    title: "مدونة قواعد السلوك",
    eyebrow: "المجتمع",
    description:
      "معاييرنا للحفاظ على مجتمع LykosJS يتسم بالاحترام والترحيب والتعاون البنّاء.",
    body: (
      <div dir="rtl">
        <>
          <H>تعهدنا</H>
          <P>
            نلتزم بجعل المشاركة في مجتمع LykosJS تجربة قائمة على الاحترام
            والترحيب وخالية من المضايقات للجميع، بغض النظر عن العمر أو الخلفية
            أو مستوى الخبرة أو الهوية أو الكفاءة التقنية.
          </P>
          <P>
            LykosJS مشروع مفتوح المصدر يقوم على التعلم والتميز الهندسي والتعاون
            والتحسين المستمر للبرمجيات.
          </P>
          <P>
            نتوقع من جميع أعضاء المجتمع المساهمة بطرق تعزز بيئة إيجابية ومهنية.
          </P>

          <H>معاييرنا</H>
          <P>تشمل أمثلة السلوكيات التي تساهم في توفير بيئة إيجابية ما يلي:</P>
          <ul>
            <li>التعامل مع الآخرين باحترام ومهنية ومراعاة مشاعرهم.</li>
            <li>
              تقديم ملاحظات بنّاءة حول التعليمات البرمجية والبنية المعمارية
              والقرارات التقنية.
            </li>
            <li>تقبّل النقد والآراء التقنية المختلفة بروح إيجابية.</li>
            <li>الترحيب بالأعضاء الجدد ومساعدتهم على فهم المشروع.</li>
            <li>تركيز النقاشات على الأفكار وتفاصيل التنفيذ والقيمة التقنية.</li>
            <li>احترام وقت وجهود القائمين على صيانة المشروع والمساهمين فيه.</li>
          </ul>

          <P>تشمل أمثلة السلوكيات غير المقبولة ما يلي:</P>
          <ul>
            <li>المضايقة أو التمييز أو التهديد أو الهجمات الشخصية.</li>
            <li>إهانة أعضاء المجتمع الآخرين أو إذلالهم أو ترهيبهم عمدًا.</li>
            <li>نشر المعلومات الخاصة دون إذن.</li>
            <li>
              الاستفزاز المتعمد أو التعطيل المستمر أو المشاركة في نقاشات عدائية
              عن قصد.
            </li>
            <li>أي سلوك آخر غير مناسب في مجتمع مهني مفتوح المصدر.</li>
          </ul>

          <H>نطاق التطبيق</H>
          <P>
            تنطبق مدونة قواعد السلوك هذه على جميع مساحات مجتمع LykosJS، بما في
            ذلك:
          </P>
          <ul>
            <li>Issues وPull Requests على GitHub.</li>
            <li>مراجعات التعليمات البرمجية ونقاشات المشروع.</li>
            <li>قنوات التواصل المجتمعية المتعلقة بـ LykosJS.</li>
            <li>المواقف الأخرى التي يمثل فيها شخص ما المشروع رسميًا.</li>
          </ul>

          <H>الإبلاغ عن المشكلات</H>
          <P>
            إذا تعرضت لسلوك غير مقبول أو شاهدته، فأبلغ عنه بشكل خاص إلى المسؤول
            عن صيانة المشروع، وذلك عبر معلومات التواصل المتوفرة في المستودع.
          </P>
          <P>
            يُرجى تضمين التفاصيل ذات الصلة، مثل روابط النقاشات ولقطات الشاشة عند
            الاقتضاء، ووصف للحادثة.
          </P>
          <P>
            ستتم مراجعة البلاغات بأكبر قدر ممكن من الإنصاف والسرية. ولن تتم
            مشاركة المعلومات إلا عند الضرورة للتحقيق في المشكلة أو معالجتها.
          </P>

          <H>تطبيق القواعد</H>
          <P>
            يتحمل القائمون على صيانة المشروع مسؤولية توضيح مدونة قواعد السلوك
            هذه وتطبيقها.
          </P>
          <P>
            اعتمادًا على خطورة المخالفة وظروفها، قد يتخذ القائمون على الصيانة
            الإجراءات التالية:
          </P>
          <ol>
            <li>توجيه تحذير وطلب إيقاف السلوك.</li>
            <li>حذف التعليقات أو المساهمات غير المناسبة.</li>
            <li>تقييد المشاركة مؤقتًا في نقاشات المشروع.</li>
            <li>رفض Pull Requests أو إغلاق Issues التي تخالف هذه المعايير.</li>
            <li>
              إزالة الشخص من مساحات المشروع في حال تكرار المخالفات أو ارتكاب
              مخالفات جسيمة.
            </li>
          </ol>
          <P>
            سيستخدم القائمون على الصيانة تقديرهم لتحديد الاستجابة المناسبة لكل
            حادثة.
          </P>

          <H>الخلافات التقنية</H>
          <P>الاختلاف في الآراء التقنية جزء طبيعي وقيّم من هندسة البرمجيات.</P>
          <P>
            نشجع المساهمين على نقد أساليب التنفيذ واقتراح البدائل ومناقشة
            المفاضلات والتساؤل حول القرارات المعمارية.
          </P>
          <P>
            ومع ذلك، يجب أن يركز النقد على التعليمات البرمجية والأفكار، لا على
            مهاجمة الأشخاص الذين يقفون وراءها.
          </P>
          <Note type="tip" title="مبدأ المجتمع">
            <strong>الاختلاف مرحّب به، أما عدم الاحترام فليس كذلك.</strong>
          </Note>

          <H>مسؤوليات المساهمين</H>
          <P>يُتوقع من جميع المساهمين الالتزام بما يلي:</P>
          <ul>
            <li>اتباع إرشادات المساهمة الخاصة بالمشروع.</li>
            <li>تقديم تغييرات تتوافق مع أهداف المشروع.</li>
            <li>التواصل بوضوح واحترام.</li>
            <li>احترام قرارات المراجعة ومعايير المشروع.</li>
            <li>المساعدة في الحفاظ على مجتمع آمن وبنّاء وتعاوني.</li>
          </ul>

          <H>الإسناد</H>
          <P>
            استُلهمت مدونة قواعد السلوك هذه من{" "}
            <a
              href="https://www.contributor-covenant.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contributor Covenant
            </a>
            ، وهو معيار واسع الاستخدام في مجتمعات البرمجيات مفتوحة المصدر.
          </P>
          <P>
            بمشاركتك في مشروع LykosJS، فإنك توافق على الالتزام بمدونة قواعد
            السلوك هذه.
          </P>
        </>
      </div>
    ),
  },

 

  contributing: {
    title: "المساهمة",
    eyebrow: "المجتمع",
    description:
      "تعرّف على كيفية المساهمة في LykosJS، والإبلاغ عن المشكلات، واقتراح التحسينات، وإرسال التغييرات إلى المشروع.",
    body: (
      <div dir="rtl">
        <>
          <P>
            شكرًا لاهتمامك بتحسين LykosJS! يوضح هذا الدليل كيفية الإبلاغ عن
            المشكلات، واقتراح التغييرات، وإرسال التعليمات البرمجية.
          </P>
          <P>
            يُرجى قراءة <a href="/docs/code-of-conduct">مدونة قواعد السلوك</a>{" "}
            قبل المشاركة، ومراجعة قسم{" "}
            <a href="/docs/license-and-contributions">الترخيص والمساهمات</a>{" "}
            بعناية. يتم توزيع LykosJS بموجب رخصة MIT، التي تسمح بالمساهمات
            مفتوحة المصدر وإعادة التوزيع وفقًا لشروطها.
          </P>

          <H>طرق المساهمة</H>
          <P>هناك عدة طرق للمساهمة في LykosJS:</P>
          <ul>
            <li>الإبلاغ عن الأخطاء والسلوكيات غير المتوقعة.</li>
            <li>اقتراح ميزات أو تحسينات.</li>
            <li>تحسين التوثيق.</li>
            <li>إضافة الاختبارات أو تحسينها.</li>
            <li>إصلاح الأخطاء أو تنفيذ الميزات المعتمدة.</li>
          </ul>

          <H>الإبلاغ عن الأخطاء</H>
          <P>
            إذا واجهت خطأً أو سلوكًا غير متوقع، فافتح GitHub Issue وأرفق
            المعلومات التالية:
          </P>
          <ul>
            <li>عنوان واضح ووصف للمشكلة.</li>
            <li>الخطوات اللازمة لإعادة إنتاج المشكلة.</li>
            <li>السلوك المتوقع مقارنةً بالسلوك الفعلي.</li>
            <li>
              بيئة العمل لديك، بما في ذلك نظام التشغيل وإصدار Bun وإصدار
              LykosJS.
            </li>
            <li>السجلات ذات الصلة أو مخرجات الأخطاء أو مثال برمجي مختصر.</li>
          </ul>
          <P>
            يساعد تقديم خطوات واضحة لإعادة إنتاج المشكلة والتفاصيل ذات الصلة
            القائمين على صيانة المشروع في التحقيق بالمشكلات وحلها بكفاءة أكبر.
          </P>

          <H>اقتراح الميزات</H>
          <P>
            افتح Issue يصف المشكلة التي تريد حلها، والحل الذي تقترحه، وأي بدائل
            فكرت فيها.
          </P>
          <Note type="warning" title="قبل البدء بتغييرات كبيرة">
            يُرجى انتظار ملاحظات القائمين على صيانة المشروع قبل البدء بالعمل على
            تغيير كبير، حتى لا يضيع جهدك في تنفيذ نهج قد لا يتوافق مع توجه
            المشروع.
          </Note>

          <H>إعداد بيئة التطوير</H>
          <P>
            يستخدم LykosJS منصة Bun لتشغيل JavaScript وإدارة الحزم. تأكد من
            تثبيت Bun قبل إعداد المشروع.
          </P>
          <div dir="ltr">
            <Code lang="bash">
              {`# Install dependencies
bun install

# Run the full test suite
bun test`}
            </Code>
          </div>

          <H>بنية المشروع</H>
          <P>
            المشروع منظم ضمن مجلدات التعليمات البرمجية المصدرية والاختبارات.
            وتعكس بنية الاختبارات تنظيم الملفات المصدرية حيثما ينطبق ذلك.
          </P>
          <div dir="ltr">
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
          </div>

          <H>إرشادات كتابة التعليمات البرمجية</H>
          <P>
            للحفاظ على اتساق قاعدة التعليمات البرمجية وسهولة صيانتها، يجب أن
            تلتزم جميع المساهمات بالإرشادات التالية:
          </P>
          <ul>
            <li>
              اكتب TypeScript باستخدام أنواع صارمة وصريحة. تجنب <code>any</code>
              .
            </li>
            <li>
              اتبع أسلوب الكتابة المعتمد في المشروع: استخدام علامات الجدولة
              للمسافات البادئة، وعلامات الاقتباس المفردة، وعدم استخدام الفواصل
              المنقوطة.
            </li>
            <li>
              اتبع اصطلاحات التسمية وواجهات API العامة المعتمدة في LykosJS.
            </li>
            <li>
              اجعل الدوال صغيرة ومحددة الهدف، وفضّل وضوح التعليمات البرمجية على
              التعقيد غير الضروري.
            </li>
            <li>لا تضف أي تبعيات جديدة دون مناقشتها أولًا في Issue.</li>
            <li>
              حافظ على اتساق رسائل الأخطاء الظاهرة للمستخدم مع أسلوب المشروع
              الحالي.
            </li>
            <li>
              حافظ على البنية المعمارية والواجهات العامة الحالية، ما لم يتطلب
              التغيير المقترح خلاف ذلك.
            </li>
          </ul>

          <H>متطلبات الاختبار</H>
          <P>
            تُعد الاختبارات جزءًا أساسيًا من الحفاظ على موثوقية LykosJS. ويجب أن
            تلتزم جميع المساهمات بمتطلبات الاختبار التالية:
          </P>
          <ul>
            <li>
              يجب أن يتضمن كل إصلاح لخطأ اختبارًا يفشل في حال عدم تطبيق الإصلاح.
            </li>
            <li>
              يجب أن تتضمن كل ميزة جديدة اختبارات وحدات، واختبارات شاملة من
              البداية إلى النهاية عند تأثيرها على سلوك الخادم.
            </li>
            <li>يجب اجتياز جميع الاختبارات قبل فتح Pull Request.</li>
          </ul>
          <div dir="ltr">
            <Code lang="bash">{`bun test`}</Code>
          </div>
          <P>
            يجب أن تعمل الاختبارات التي تتسبب عمدًا في حدوث أخطاء على إسكات
            مخرجات <code>console.error</code> أو <code>console.warn</code>{" "}
            المتوقعة باستخدام spy، ثم استعادتها بعد ذلك.
          </P>

          <H>رسائل Commit</H>
          <P>
            استخدم رسائل Commit قصيرة وواضحة ومكتوبة بصيغة الأمر. يجب أن تصف
            الرسائل التغيير بوضوح.
          </P>
          <div dir="ltr">
            <Code lang="text">
              {`Fix Allow header missing on 405 responses
Add maxLength rule to Validator
Update auth middleware to throw HttpError`}
            </Code>
          </div>

          <H>آلية تقديم Pull Request</H>
          <P>اتبع الخطوات التالية عند تقديم Pull Request:</P>
          <ol>
            <li>
              تأكد من وجود Issue، أو افتح واحدة، واحصل على موافقة القائمين على
              صيانة المشروع على النهج المقترح.
            </li>
            <li>
              أنشئ فرعًا من <code>main</code> باسم وصفي واضح.
            </li>
            <li>
              نفّذ تغييراتك، مع الحرص على أن يركز كل Pull Request على موضوع
              واحد.
            </li>
            <li>
              شغّل <code>bun test</code> وتأكد من اجتياز جميع الاختبارات.
            </li>
            <li>
              افتح Pull Request يوضح ما الذي تغيّر ولماذا، واربطه بـ Issue ذات
              الصلة.
            </li>
            <li>
              استجب لملاحظات المراجعة باحترام. قد يطلب القائمون على صيانة
              المشروع إجراء تعديلات أو يرفضون المساهمات التي لا تتوافق مع أهداف
              المشروع.
            </li>
          </ol>
          <P>مثال على اسم الفرع:</P>
          <div dir="ltr">
            <Code lang="bash">{`git checkout -b fix/405-allow-header`}</Code>
          </div>

          <H>الترخيص والمساهمات</H>
          <P>
            يتم إصدار LykosJS بموجب <strong>رخصة MIT</strong>.
          </P>
          <P>بمساهمتك في LykosJS، فإنك توافق على ما يلي:</P>
          <ol>
            <li>
              <strong>مساهماتك طوعية.</strong> تحتفظ بحقوق النشر الخاصة
              بمساهماتك الأصلية.
            </li>
            <li>
              <strong>الترخيص بموجب MIT.</strong> عند تقديم مساهمة إلى مستودع
              LykosJS الرسمي، فإنك توافق على توزيع مساهمتك كجزء من LykosJS بموجب
              رخصة MIT الخاصة بالمشروع.
            </li>
            <li>
              <strong>حقوق المساهمة.</strong> تؤكد امتلاكك الحق القانوني في
              تقديم التعليمات البرمجية أو الاختبارات أو التوثيق أو أي مواد أخرى
              تساهم بها.
            </li>
            <li>
              <strong>لا يوجد ضمان للقبول.</strong> لا يضمن تقديم المساهمة
              مراجعتها أو قبولها أو دمجها في المشروع.
            </li>
            <li>
              <strong>مواد الجهات الخارجية.</strong> لا تقدّم تعليمات برمجية أو
              مواد لا تملك الإذن بالمساهمة بها بموجب رخصة MIT.
            </li>
          </ol>
          <P>
            يحتفظ المساهمون بحقوق النشر لأعمالهم الأصلية، مع السماح باستخدامها
            وتعديلها وإعادة توزيعها بموجب رخصة MIT كجزء من LykosJS.
          </P>
          <P>
            تظل تطبيقاتك الخاصة المبنية باستخدام LykosJS ملكًا لك. ولا تلزمك
            رخصة MIT بجعل تطبيقاتك مفتوحة المصدر لمجرد أنها تستخدم LykosJS.
          </P>
          <P>
            للاطلاع على شروط الترخيص كاملة، راجع صفحة{" "}
            <a href="/docs/mit-license">رخصة MIT</a> أو ملف <code>LICENSE</code>{" "}
            الموجود في المستودع.
          </P>

          <H>الأسئلة</H>
          <P>
            إذا كان هناك أي أمر غير واضح، فافتح Issue أو تواصل مع المسؤول عن
            صيانة المشروع عبر معلومات التواصل المتوفرة في المستودع.
          </P>
          <Note type="tip" title="شكرًا لك">
            شكرًا لمساعدتك في جعل LykosJS أفضل. كل بلاغ عن خطأ أو تحسين أو
            اختبار أو مساهمة تساعد المشروع على النمو.
          </Note>
        </>
      </div>
    ),
  },

  security: {
    title: "سياسة الأمان",
    eyebrow: "المجتمع",
    description:
      "تعرّف على كيفية الإبلاغ عن الثغرات الأمنية وفهم سياسة الدعم الأمني الخاصة بـ LykosJS.",
    body: (
      <div dir="rtl">
        <>
          <P>
            يُعد أمان LykosJS والتطبيقات المبنية باستخدامه أمرًا مهمًا بالنسبة
            إلينا. توضح هذه السياسة الإصدارات التي تتلقى تحديثات أمنية وكيفية
            الإبلاغ بمسؤولية عن الثغرات الأمنية المحتملة.
          </P>

          <H>الإصدارات المدعومة</H>
          <P>
            يتم توفير التحديثات الأمنية للإصدارات التي لا تزال تخضع للصيانة بشكل
            نشط.
          </P>
          <table>
            <thead>
              <tr>
                <th>الإصدار</th>
                <th>مدعوم</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>أحدث إصدار</td>
                <td>نعم</td>
              </tr>
              <tr>
                <td>الإصدارات الأقدم</td>
                <td>لا</td>
              </tr>
            </tbody>
          </table>
          <P>قد تتغير حالة الدعم مع تطور المشروع.</P>

          <H>الإبلاغ عن ثغرة أمنية</H>
          <P>
            إذا اكتشفت ثغرة أمنية محتملة في LykosJS، فيُرجى الإبلاغ عنها بشكل
            خاص.
          </P>
          <Note type="warning" title="لا تفصح عن الثغرات الأمنية علنًا">
            لا تفصح عن الثغرات الأمنية علنًا من خلال GitHub Issues أو Pull
            Requests قبل مراجعتها.
          </Note>
          <P>
            يمكنك الإبلاغ عن الثغرة الأمنية من خلال ميزة الإبلاغ الخاص عن
            الثغرات الأمنية في GitHub، إذا كانت مفعّلة لهذا المستودع.
          </P>
          <P>يُرجى تضمين المعلومات التالية متى أمكن:</P>
          <ul>
            <li>وصف الثغرة الأمنية.</li>
            <li>الخطوات اللازمة لإعادة إنتاج المشكلة.</li>
            <li>التأثير الأمني المحتمل.</li>
            <li>إثبات مفهوم مختصر (Proof of Concept).</li>
            <li>أي إجراءات تخفيف أو إصلاح مقترحة.</li>
          </ul>
          <P>
            يُرجى تجنب تضمين بيانات اعتماد حقيقية أو بيانات شخصية أو معلومات
            حساسة من بيئة الإنتاج.
          </P>

          <H>آلية الاستجابة</H>
          <P>
            سيقوم المسؤول عن صيانة المشروع بمراجعة البلاغ وتقييم مدى خطورته
            وتحديد الإجراء المناسب لمعالجة المشكلة.
          </P>
          <P>
            سنسعى إلى تأكيد استلام البلاغات خلال <strong>7 أيام</strong> وتقديم
            تحديثات مع تقدم عملية التحقيق.
          </P>
          <Note type="info" title="وقت الاستجابة">
            تُعد أوقات الاستجابة هذه أهدافًا نسعى إلى تحقيقها، وليست مواعيد
            نهائية مضمونة.
          </Note>
          <P>
            بمجرد توفر الإصلاح، سينسق المسؤول عن صيانة المشروع عملية الإفصاح
            والإصدار المناسبة.
          </P>

          <H>أفضل ممارسات الأمان</H>
          <P>عند استخدام LykosJS، اتبع ممارسات الأمان التالية:</P>
          <ul>
            <li>حافظ على تحديث التبعيات.</li>
            <li>تحقق من صحة المدخلات غير الموثوقة.</li>
            <li>تجنب كشف تفاصيل الأخطاء الداخلية للعملاء.</li>
            <li>
              لا ترفع الأسرار أو مفاتيح API أو بيانات الاعتماد إلى المستودع
              مطلقًا.
            </li>
            <li>طبّق المصادقة والتفويض عند الحاجة.</li>
            <li>راجع إعدادات Middleware والمسارات بعناية.</li>
          </ul>

          <H>نطاق السياسة</H>
          <P>
            تنطبق هذه السياسة على الثغرات الأمنية الموجودة في LykosJS نفسه، بما
            في ذلك معالجة الطلبات والتوجيه وMiddleware والمكونات الأخرى التي
            تخضع للصيانة.
          </P>
          <P>
            قد يتطلب الإبلاغ عن الثغرات الموجودة في التبعيات التابعة لجهات
            خارجية التواصل مع القائمين على صيانتها.
          </P>

          <Note type="tip" title="شكرًا لك ❤️">
            شكرًا لمساعدتك في الحفاظ على أمان LykosJS ومستخدميه.
          </Note>
        </>
      </div>
    ),
  },


   developer: {
    title: "عن المطوّر",
    eyebrow: "الفريق",
    description:
      "تعرّف على مطوّر LykosJS، وخلفيته التقنية، ورحلته في تطوير البرمجيات .",
    body: (
      <div>
        <>
          <H>المطوّر</H>
          <div className="developer-profile">
            <img
              src="/images/image.png"
              alt="Zen Allaham"
              className="w-full max-w-md aspect-square rounded-2xl object-cover"
            />
            <H>زين اللحام</H>
            <P>مهندس انظمة خلفية</P>
            <P>العمر 18</P>
          </div>

          <H>نبذة شخصية</H>
          <P>
            أنا زين الدين اللحام، مهندس أنظمة خلفية (Backend Engineer)، أبلغ من
            العمر 18 عاماً، من سوريا ومقيم في تركيا. أركز على هندسة الأنظمة
            وتصميم البنى البرمجية القابلة للتوسع والاعتمادية، وأعمل على تطوير
            أنظمة Backend متكاملة تشمل REST APIs، وMulti-Tenant Architecture،
            وأنظمة الوقت الحقيقي، والمصادقة وإدارة العمليات غير المتزامنة. أنا
            مبتكر **LykosJS**، إطار عمل Backend مفتوح المصدر مبني من الصفر
            باستخدام Bun وTypeScript، يهدف إلى الجمع بين الأداء، وكفاءة الموارد،
            والمرونة الهندسية، مع توفير بيئة متكاملة لبناء تطبيقات حقيقية وقابلة
            للتوسع. إلى جانب تطوير الأنظمة، أهتم بنشر المعرفة التقنية ومشاركة
            خبراتي في Backend Development وNode.js وTypeScript وPHP وLaravel، مع
            تركيز مستمر على التصميم المعماري وجودة البرمجيات.
          </P>

          <H>رحلتي في تطوير البرمجيات</H>
          <P>
            اقرأ قصتي بالكامل من خلال{" "}
            <a href="https://zenallaham.com/my-story">موقعي الشخصي</a>
          </P>

          <H>الاهتمامات التقنية</H>
          <ul>
            <li>Your technical interests.</li>
            <li>Backend Engineering.</li>
            <li>System Design and Architecture.</li>
            <li>Open-Source Development.</li>
            <li>Performance and Scalability.</li>
          </ul>

          <H>التواصل والمتابعة</H>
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

          <Note type="tip" title="رؤية المطوّر">
            جاء LykosJS لحل مشكلة الاضطرار إلى الاختيار بين أطر عمل متعددة
            للحصول على مزايا مختلفة. فهو يجمع أربع فلسفات في إطار واحد: **تنظيم
            NestJS، ومرونة Express، والأداء الفائق لـ Elysia، والأدوات المتكاملة
            التي يوفرها Laravel.** ولم يتوقف الهدف عند ذلك، بل صُمم LykosJS
            ليكون صديقاً للذكاء الاصطناعي (AI-Friendly)، وجاهزاً لمستقبل تطوير
            البرمجيات الذي تتعاون فيه الأدوات والمطورون ووكلاء الذكاء الاصطناعي.
            **إطار واحد. أربع فلسفات. صُنع للمطورين، وجاهز لعصر الذكاء
            الاصطناعي.**
          </Note>
        </>
      </div>
    ),
  },
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
export function getSections(locale: Locale): DocSection[] {
  return locale === "ar" ? sectionsAr : sections;
}

/** Returns the Arabic page when translated, otherwise the English one. */
export function getDoc(slug: string, locale: Locale) {
  const ar = locale === "ar" ? docsAr[slug] : undefined;
  if (ar) return { doc: ar, translated: true as const };
  return { doc: docs[slug], translated: locale === "en" };
}
