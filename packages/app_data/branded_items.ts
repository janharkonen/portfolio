// How to add a new branded item:
// 1. Say I want to add "Hugging Face" logo.
// 2. I go to https://svgl.app and search for "Hugging Face" on the search bar.
// 3. I click on the first result and save the SVG to my local machine.
// 4. I rename the file to "huggingface.svg" and save it to the "public/svgs" folder.
// 5. I add the following to the brandedItems object:
//    "HUGGINGFACE": {
//      displayName: "Hugging Face",
//      logoUrl: "/huggingface.svg",
//    },

type BrandedItem = {
  displayName: string;
  logoUrl: string;
};

export const brandedItems = {
  REACT: {
    displayName: "React",
    logoUrl: "/logos/react_dark.svg",
  },
  GOLANG: {
    displayName: "Go",
    logoUrl: "/logos/go.svg",
  },
  PYTHON: {
    displayName: "Python",
    logoUrl: "/logos/python.svg",
  },
  CONVEX: {
    displayName: "Convex",
    logoUrl: "/logos/convex.svg",
  },
  POSTGRESQL: {
    displayName: "Postgres",
    logoUrl: "/logos/postgresql.svg",
  },
  TAITOUNITED: {
    displayName: "Taito United Oy",
    logoUrl: "/companylogos/taitounited.svg",
  },
  PIONBLANC: {
    displayName: "Pion Blanc Oy",
    logoUrl: "/companylogos/pionblanc.svg",
  },
  POLYCON: {
    displayName: "Polycon Oy",
    logoUrl:
      "/images/polycon.png",
  },
  SEMANTUM: {
    displayName: "Semantum Oy",
    logoUrl:
      "/images/semantum.webp",
  },
  AALTOSCI: {
    displayName: "Aalto University School of Science",
    logoUrl:
      "/images/aalto-sci.webp",
  },
  KAIST: {
    displayName: "Korea Advanced Institute of Science and Technology (KAIST)",
    logoUrl:
      "/images/kaist.webp",
  },
  DELPHI: {
    displayName: "Delphi",
    logoUrl: "/logos/delphi.svg",
  },
  MSSQLSERVER: {
    displayName: "Microsoft SQL Server",
    logoUrl: "/logos/sql-server.svg",
  },
  JAVA: {
    displayName: "Java",
    logoUrl: "/logos/java.svg",
  },
  VSCODE: {
    displayName: "Visual Studio Code",
    logoUrl: "/logos/vscode.svg",
  },
  ANDROIDSTUDIO: {
    displayName: "Android Studio",
    logoUrl: "/logos/androidstudio.svg",
  },
  REDUX: {
    displayName: "Redux",
    logoUrl: "/logos/redux.svg",
  },
  SOURCETREE: {
    displayName: "Sourcetree",
    logoUrl: "/logos/sourcetree.svg",
  },
  GITLAB: {
    displayName: "Gitlab",
    logoUrl: "/logos/gitlab.svg",
  },
  GIT: {
    displayName: "Git",
    logoUrl: "/logos/git.svg",
  },
  RADSTUDIO: {
    displayName: "RAD Studio",
    logoUrl: "/logos/radstudio.svg",
  },
  SQL: {
    displayName: "SQL",
    logoUrl:
      "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsubstackcdn.com%2Fimage%2Ffetch%2Ff_auto%2Cq_auto%3Agood%2Cfl_progressive%3Asteep%2Fhttps%3A%2F%2Fbucketeer-e05bbc84-baa3-437e-9518-adb32be77984.s3.amazonaws.com%2Fpublic%2Fimages%2F85be1fac-45e8-4f67-88d0-cc3d042fbd01_935x935.png&f=1&nofb=1&ipt=4843986c2d499092d931f4ff467356dd3c2bfdcd9e8425aa171d0a71ac7959d7&ipo=images",
  },
  VITE: {
    displayName: "Vite",
    logoUrl: "/logos/vite.svg",
  },
  VITE_OLD: {
    displayName: "Vite",
    logoUrl: "/logos/vite_old.svg",
  },
  NODEJS_OLD: {
    displayName: "Node.js",
    logoUrl: "/logos/nodedotjs.svg",
  },
  NODEJS: {
    displayName: "Node.js",
    logoUrl: "/logos/nodejs.svg",
  },
  HTML: {
    displayName: "HTML",
    logoUrl: "/logos/html.svg",
  },
  CSS: {
    displayName: "CSS",
    logoUrl: "/logos/css.svg",
  },
  TAILWIND: {
    displayName: "Tailwind CSS",
    logoUrl: "/logos/tailwindcss.svg",
  },
  TANSTACK_1: {
    displayName: "TanStack",
    logoUrl: "/logos/tanstack_1.svg",
  },
  TANSTACK_START_1: {
    displayName: "TanStack Start",
    logoUrl: "/logos/tanstack_1.svg",
  },
  TANSTACK_QUERY_1: {
    displayName: "TanStack Query",
    logoUrl: "/logos/tanstack_1.svg",
  },
  TANSTACK_ROUTER_1: {
    displayName: "TanStack Router",
    logoUrl: "/logos/tanstack_1.svg",
  },
  TANSTACK_AI_1: {
    displayName: "TanStack AI",
    logoUrl: "/logos/tanstack_1.svg",
  },
  TANSTACK_2: {
    displayName: "TanStack",
    logoUrl: "/logos/tanstack_2.svg",
  },
  TANSTACK_START_2: {
    displayName: "TanStack Start",
    logoUrl: "/logos/tanstack_2.svg",
  },
  TANSTACK_QUERY_2: {
    displayName: "TanStack Query",
    logoUrl: "/logos/tanstack_2.svg",
  },
  TANSTACK_ROUTER_2: {
    displayName: "TanStack Router",
    logoUrl: "/logos/tanstack_2.svg",
  },
  TANSTACK_AI_2: {
    displayName: "TanStack AI",
    logoUrl: "/logos/tanstack_2.svg",
  },
  JAVASCRIPT: {
    displayName: "JavaScript",
    logoUrl: "/logos/javascript.svg",
  },
  TYPESCRIPT: {
    displayName: "TypeScript",
    logoUrl: "/logos/typescript.svg",
  },
  PYQT4: {
    displayName: "PyQT 4",
    logoUrl:
      "/images/pyqt4.webp",
  },
  TKINTER: {
    displayName: "Tkinter",
    logoUrl: "/logos/wing.webp",
  },
  PANDAS: {
    displayName: "Pandas",
    logoUrl: "/logos/pandas.svg",
  },
  VERCEL: {
    displayName: "Vercel",
    logoUrl: "/logos/vercel.svg",
  },
  RAILWAY: {
    displayName: "Railway",
    logoUrl: "/logos/railway.svg",
  },
  SHADCN: {
    displayName: "shadcn/ui",
    logoUrl: "/logos/shadcnui.svg",
  },
  LATEX_OLD: {
    displayName: "LaTeX",
    logoUrl: "/logos/latex.svg",
  },
  TYPST: {
    displayName: "Typst",
    logoUrl: "/logos/typst.svg",
  },
  FORTRAN: {
    displayName: "Fortran",
    logoUrl: "/logos/fortran.svg",
  },
  FLASK_OLD: {
    displayName: "Flask",
    logoUrl: "/logos/flask.svg",
  },
  HASKELL: {
    displayName: "Haskell",
    logoUrl: "/logos/haskell.svg",
  },
  HETZNER: {
    displayName: "Hetzner",
    logoUrl: "/logos/hetzner.svg",
  },
  AUTH0: {
    displayName: "Auth0",
    logoUrl: "/logos/auth0.svg",
  },
  BETTERAUTH: {
    displayName: "Better Auth",
    logoUrl: "/logos/betterauth.svg",
  },
  CLOUDFLARE: {
    displayName: "Cloudflare",
    logoUrl: "/logos/cloudflare.svg",
  },
  CLOUDFLARE_TUNNELS: {
    displayName: "Cloudflare Tunnels",
    logoUrl: "/logos/cloudflare.svg",
  },
  R2: {
    displayName: "Cloudflare R2",
    logoUrl: "/logos/cloudflare.svg",
  },
  TAILSCALE: {
    displayName: "Tailscale",
    logoUrl: "/logos/tailscale.svg",
  },
  CHATGPT: {
    displayName: "ChatGPT",
    logoUrl: "/logos/openai.svg",
  },
  GPT_6_1_LUNA: {
    displayName: "GPT-6.1 Luna",
    logoUrl: "/logos/openai.svg",
  },
  CLAUDE: {
    displayName: "Claude",
    logoUrl: "/logos/claude.svg",
  },
  JEV: {
    displayName: "Jev",
    logoUrl: "/logos/jev.svg",
  },
  V0: {
    displayName: "V0",
    logoUrl: "/logos/v0.svg",
  },
  ZUSTAND: {
    displayName: "Zustand",
    logoUrl: "/logos/zustand.webp",
  },
  DOCKER_1: {
    displayName: "Docker",
    logoUrl: "/logos/docker.svg",
  },
  DOCKER_2: {
    displayName: "Docker",
    logoUrl: "/logos/docker_2.svg",
  },
  SUBLIME: {
    displayName: "Sublime text",
    logoUrl: "/logos/sublime.svg",
  },
  SQLALCHEMY: {
    displayName: "SQLAlchemy",
    logoUrl: "/logos/sqlalchemy.svg",
  },
  NGINX: {
    displayName: "Nginx",
    logoUrl: "/logos/nginx.svg",
  },
  GUNICORN: {
    displayName: "Gunicorn",
    logoUrl:
      "/images/gunicorn.png",
  },
  LECHAT: {
    displayName: "Le Chat",
    logoUrl: "/logos/mistral.svg",
  },
  DEEPSEEK: {
    displayName: "Deepseek",
    logoUrl: "/logos/deepseek.svg",
  },
  HUGGINGFACE: {
    displayName: "Hugging Face",
    logoUrl: "/logos/huggingface.svg",
  },
  OPEN_ROUTER: {
    displayName: "OpenRouter",
    logoUrl: "/logos/openrouter.svg",
  },
  JWT: {
    displayName: "JSON Web Token",
    logoUrl: "/logos/jwt.svg",
  },
  SVELTE: {
    displayName: "Svelte",
    logoUrl: "/logos/svelte.svg",
  },
  SVELTEKIT: {
    displayName: "SvelteKit",
    logoUrl: "/logos/sveltekit.svg",
  },
  LUA: {
    displayName: "Lua",
    logoUrl: "/logos/lua.svg",
  },
  REDIS: {
    displayName: "Redis",
    logoUrl: "/logos/redis.svg",
  },
  REDISEARCH: {
    displayName: "RediSearch",
    logoUrl:
      "/images/redisearch.svg",
  },
  REDISJSON: {
    displayName: "RedisJSON",
    logoUrl:
      "/images/redisjson.png",
  },
  RESEND: {
    displayName: "Resend",
    logoUrl: "/logos/resend.svg",
  },
  AWS: {
    displayName: "AWS",
    logoUrl: "/logos/aws.svg",
  },
  EC2: {
    displayName: "EC2",
    logoUrl: "/logos/aws-ec2.svg",
  },
  LINUX: {
    displayName: "Linux",
    logoUrl: "/logos/linux.svg",
  },
  UBUNTU: {
    displayName: "Ubuntu",
    logoUrl: "/logos/ubuntu.svg",
  },
  GITKRAKEN: {
    displayName: "GitKraken",
    logoUrl: "/logos/gitkraken.svg",
  },
  INFLUXDB: {
    displayName: "InfluxDB",
    logoUrl: "/logos/influxdb.svg",
  },
  QUANTUMESPRESSO: {
    displayName: "Quantum ESPRESSO",
    logoUrl:
      "/images/quantum-espresso.webp",
  },
  CASINO: {
    displayName: "CASINO",
    logoUrl:
      "/images/casino.webp",
  },
  CSCMAHTI: {
    displayName: "CSC Mahti",
    logoUrl: "/logos/CSC_logo_no_text.svg",
  },
  MATLAB: {
    displayName: "Matlab",
    logoUrl: "/logos/matlab.svg",
  },
  GITHUB: {
    displayName: "GitHub",
    logoUrl: "/logos/github.svg",
  },
  GITHUBCOPILOT: {
    displayName: "GitHub Co-Pilot",
    logoUrl: "/logos/githubcopilot.svg",
  },
  EMACS: {
    displayName: "Emacs",
    logoUrl: "/logos/gnuemacs.svg",
  },
  OVERLEAF: {
    displayName: "Overleaf",
    logoUrl: "/logos/overleaf.svg",
  },
  DEBIAN: {
    displayName: "Debian",
    logoUrl: "/logos/debian.svg",
  },
  RASPBERRY_PI: {
    displayName: "Raspberry Pi",
    logoUrl: "/logos/raspberrypi.svg",
  },
  SQLITE: {
    displayName: "SQLite",
    logoUrl: "/logos/sqlite.svg",
  },
  VANILLAJS: {
    displayName: "Vanilla JavaScript",
    logoUrl: "/logos/vanillajs.svg",
  },
  NEXTJS: {
    displayName: "Next.js",
    logoUrl: "/logos/nextjs.svg",
  },
  CURSOR_OLD: {
    displayName: "Cursor",
    logoUrl: "/logos/cursor.svg",
  },
  CURSOR: {
    displayName: "Cursor",
    logoUrl: "/logos/cursor.svg",
  },
  GIN: {
    displayName: "Gin",
    logoUrl:
      "/images/gin.webp",
  },
  BASH: {
    displayName: "Bash",
    logoUrl: "/logos/bash.svg",
  },
  VIM: {
    displayName: "Vim",
    logoUrl: "/logos/vim.svg",
  },
  VUE: {
    displayName: "Vue",
    logoUrl: "/logos/vue.svg",
  },
  GITHUBACTIONS: {
    displayName: "GitHub Actions",
    logoUrl:
      "/images/github-actions.webp",
  },
  ECR: {
    displayName: "ECR",
    logoUrl:
      "/images/ecr.svg",
  },
  APPRUNNER: {
    displayName: "App Runner",
    logoUrl:
      "/images/app-runner.svg",
  },
  DOCKERHUB: {
    displayName: "DockerHub",
    logoUrl:
      "/images/dockerhub.png",
  },
  AZURE: {
    displayName: "Azure",
    logoUrl: "/logos/azure.svg",
  },
  AZUREVM: {
    displayName: "Azure VM",
    logoUrl:
      "/images/azure-vm.png",
  },
  BUN: {
    displayName: "Bun",
    logoUrl: "/logos/bun.svg",
  },
  NPM: {
    displayName: "npm",
    logoUrl: "/logos/npm.svg",
  },
  PNPM: {
    displayName: "pnpm",
    logoUrl: "/logos/pnpm.svg",
  },
  CADDY: {
    displayName: "Caddy",
    logoUrl:
      "/images/caddy.webp",
  },
  WATCHTOWER: {
    displayName: "Watchtower",
    logoUrl:
      "/images/watchtower.webp",
  },
  CLERK: {
    displayName: "Clerk",
    logoUrl: "/logos/clerk.svg",
  },
  WORKOS: {
    displayName: "WorkOS",
    logoUrl: "/logos/workos.svg",
  },
  NEON_OLD: {
    displayName: "Neon",
    logoUrl: "/logos/neon-tech.svg",
  },
  NEON: {
    displayName: "Neon",
    logoUrl: "/logos/neon.svg",
  },
  SUPABASE: {
    displayName: "Supabase",
    logoUrl: "/logos/supabase.svg",
  },
  STRIPE: {
    displayName: "Stripe",
    logoUrl: "/logos/stripe.svg",
  },
  SPRINGBOOT: {
    displayName: "Spring Boot",
    logoUrl:
      "/images/spring-boot.webp",
  },
  GCP: {
    displayName: "Google Cloud",
    logoUrl: "/logos/gcp.svg",
  },
  GRAPHQL: {
    displayName: "GraphQL",
    logoUrl: "/logos/graphql.svg",
  },
  DRIZZLE: {
    displayName: "Drizzle",
    logoUrl: "/logos/drizzle.svg",
  },
  PANDACSS: {
    displayName: "Panda CSS",
    logoUrl:
      "/images/panda-css.png",
  },
  UIKIT: {
    displayName: "UIKit",
    logoUrl:
      "/images/uikit.svg",
  },
  KEYCLOAK: {
    displayName: "Keycloak",
    logoUrl: "/logos/keycloak.svg",
  },
  KUBERNETES: {
    displayName: "Kubernetes",
    logoUrl: "/logos/kubernetes.svg",
  },
  PLAYWRIGHT: {
    displayName: "Playwright",
    logoUrl:
      "/images/playwright.webp",
  },
  T3CHAT: {
    displayName: "T3 Chat",
    logoUrl:
      "/images/t3chat.webp",
  },
  MCP: {
    displayName: "MCP",
    logoUrl:
      "/images/mcp.png",
  },
  ASTRO: {
    displayName: "Astro",
    logoUrl: "/logos/astro.svg",
  },
  BUBBLETEA: {
    displayName: "Bubble Tea",
    logoUrl:
      "/images/bubbletea.webp",
  },
} satisfies Record<string, BrandedItem>;

export type BrandedItemKey = keyof typeof brandedItems;
export default brandedItems;
