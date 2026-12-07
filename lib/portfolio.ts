// Personal portfolio content for the home page. Edit freely — every section reads from here.

export const profile = {
  name: 'Saif Ur Rehman',
  role: 'AI Engineer & Software Engineer',
  location: 'Pakistan · working remotely worldwide',
  intro:
    'I build production AI — LLM apps, agents, RAG and generative video pipelines — and the full-stack products around them: React websites, React Native apps and FastAPI, Flask or PHP backends. Full-time engineer for a Belgium-based company, with 30+ freelance projects shipped for clients across Europe, the US and New Zealand.',
  available: 'Open to freelance projects and remote roles',
  /** Put your CV in /public (e.g. /public/saif-ur-rehman-cv.pdf) and set the path here to show a download button. */
  cvUrl: '',
}

export const numbers = [
  { value: '30+', label: 'Projects delivered' },
  { value: '10+', label: 'Websites shipped' },
  { value: '100%', label: 'Upwork Job Success' },
  { value: '5.0', label: 'Client rating' },
]

/** Selected work, shown as a numbered index. `href` links to a case study when one exists. */
export const selectedWork = [
  {
    title: 'AI Video Generation SaaS',
    summary: 'Full-stack generative AI product: LoRA image-to-image for consistent characters and Wan 2.2 image-to-video, rendered in parallel on serverless GPUs. One minute of video in about six minutes, with per-client job isolation.',
    tags: ['ComfyUI', 'Wan 2.2', 'Qwen Image Edit', 'RunPod', 'TypeScript'],
    kind: 'Generative media',
    year: '2026',
    href: '/projects/ai-video-avatar-pipeline',
  },
  {
    title: 'Teachify — AI lecture generation',
    summary: 'Turns a topic or document into a complete narrated lecture video using RAG over FAISS embeddings, LLMs, text-to-speech, AI visuals and an Azure virtual avatar. Final-year project at COMSATS.',
    tags: ['RAG', 'FAISS', 'FastAPI', 'React', 'MongoDB'],
    kind: 'LLM product',
    year: '2026',
    href: '/projects/teachify-automated-lecture-generation',
  },
  {
    title: 'Multi-store retail recommendations',
    summary: 'For Todin: cleaned and merged Excel, CSV and transactional data across stores, removed product duplication, and shipped a real-time engine recommending the single best product per query.',
    tags: ['Python', 'ETL', 'Recommendation systems', 'Forecasting'],
    kind: 'Data & ML',
    year: '2024–25',
    href: '/projects/retail-data-unification-pipeline',
  },
  {
    title: 'Multi-agent climate reports',
    summary: 'A meta agent writes search queries, agents retrieve and fill dataset gaps from the web, and a final agent compiles city-specific reports that go beyond the source data.',
    tags: ['LLM agents', 'Hybrid retrieval', 'Web search'],
    kind: 'AI agents',
    year: '2025',
    href: '/projects/multi-agent-data-retrieval-reports',
  },
  {
    title: 'Speech-driven facial animation',
    summary: 'A pretrained model predicting 52 facial blendshapes for lip sync, combined with RAG and TTS so characters answer questions and speak naturally.',
    tags: ['52 blendshapes', 'TTS', 'RAG', 'Python'],
    kind: 'Generative media',
    year: '2025',
  },
  {
    title: 'AI email reply system',
    summary: 'LLaMA on Groq answering inbound email with batching, caching and rate limiting — scaled to 1,000 users at 30 requests per minute.',
    tags: ['LLaMA', 'Groq', 'Streamlit', 'Caching'],
    kind: 'LLM automation',
    year: '2024',
    href: '/projects/llm-email-reply-automation',
  },
  {
    title: 'Document QA with 4-bit LLaMA 2',
    summary: 'Question answering over structured and unstructured meeting data, using 4-bit quantization to cut memory use while keeping accuracy.',
    tags: ['Quantization', 'LLaMA 2', 'Document QA'],
    kind: 'LLM fine-tuning',
    year: '2024',
  },
]

/** Live websites you have built. Add entries and the "Websites" section appears on the home page. */
export const websites: { name: string; url: string; note: string }[] = [
  // { name: 'Client store', url: 'https://example.com', note: 'Shopify store setup + custom theme' },
]

/** What I do — services offered. */
export const capabilities = [
  {
    title: 'LLM apps, RAG & AI agents',
    desc: 'Chatbots grounded in your documents, multi-agent workflows with CrewAI and LangChain, MCP servers and Claude agent skills — taken to production with auth, logging and monitoring.',
  },
  {
    title: 'Generative image & video',
    desc: 'ComfyUI workflows, LoRA training, image-to-video with Wan 2.2 and Qwen Image Edit, deployed as autoscaling GPU APIs on RunPod serverless.',
  },
  {
    title: 'Websites & web apps with React',
    desc: '10+ functional websites and web apps built with React, Next.js and TypeScript — from landing pages and business sites to complete SaaS products deployed on Vercel.',
  },
  {
    title: 'Mobile apps with React Native',
    desc: 'Cross-platform iOS and Android apps in React Native, sharing logic with the web app and connected to the same backend and auth.',
  },
  {
    title: 'Backends & APIs — FastAPI, Flask, PHP',
    desc: 'REST APIs and backends in Python (FastAPI, Flask) and PHP: authentication, payments, file uploads, background jobs and AI model endpoints, documented and tested with Postman.',
  },
  {
    title: 'Databases — MySQL, Supabase, MongoDB',
    desc: 'Schema design, migrations and queries in MySQL, Supabase (Postgres) and MongoDB, with auth, row-level security, backups and the indexes that keep things fast.',
  },
  {
    title: 'Deployment — RunPod, AWS, Vercel, Railway',
    desc: 'Getting it live and keeping it up: serverless GPU workers on RunPod, AWS services, frontends on Vercel and APIs and databases on Railway — with custom domains, environment secrets, logging and monitoring.',
  },
  {
    title: 'Shopify apps & store setup',
    desc: 'Complete Shopify store setup — theme, products, payments, apps — and custom Shopify apps that automate the parts of running a store that eat your time.',
  },
  {
    title: 'Pinterest Ads',
    desc: 'Campaign setup, targeting, creatives and conversion tracking for Pinterest ads, tied back to the store or site so you can see what actually sells.',
  },
  {
    title: 'Video editing with Claude',
    desc: 'AI-assisted video editing with Claude: scripts, cuts, captions, b-roll and turning long videos into short clips for Reels, TikTok, Shorts and Pinterest — finished faster than on a manual timeline.',
  },
  {
    title: 'Machine learning & data',
    desc: 'Data cleaning and ETL, recommendation systems, LSTM / BiLSTM time-series forecasting, model fine-tuning and 4-bit quantization.',
  },
]

export const experience = [
  {
    role: 'Software Engineer (Full-time)',
    org: 'Clochie Records · Belgium, remote',
    period: 'Oct 2026 — Present',
    points: ['Full-time remote software engineer with a Belgium-based team.'],
  },
  {
    role: 'Freelance AI Engineer',
    org: 'Upwork · Rising Talent',
    period: 'Sep 2025 — Present',
    points: [
      'High-complexity AI engineering and backend projects with a 100% Job Success Score and 5.0 rating.',
      'Built LLM applications and AI agents and took them to production.',
    ],
  },
  {
    role: 'Freelance AI Engineer & Software Developer',
    org: 'Fiverr · Level 1 Seller',
    period: 'Jan 2023 — Present',
    points: [
      '30+ projects for international clients: LLM fine-tuning, AI agents, generative AI, APIs and optimisation.',
      'Turned research GitHub code into production REST APIs with FastAPI, validated with Postman.',
    ],
  },
  {
    role: 'AI Engineer (Contract)',
    org: 'Helix Capital Corp',
    period: 'Nov — Dec 2025',
    points: [
      'Root-cause analysis on production automation pipelines through logging and output tracing.',
      'Found a clash between TensorRT optimisation and model masking logic and restored accurate output.',
    ],
  },
  {
    role: 'Machine Learning Engineer (Contract)',
    org: 'New Zealand Experimental Limited',
    period: 'Jun — Aug 2025',
    points: ['Turned messy spreadsheets into model-ready sequences; built and benchmarked an LSTM against a formula-driven model.'],
  },
  {
    role: 'AI / ML Engineer (Contract)',
    org: 'Todin',
    period: 'Feb 2024 — Sep 2025',
    points: ['Led a recommendation project across multiple retail shops, from data pipelines to real-time predictions.'],
  },
]

export const toolkit = [
  { group: 'AI & ML', items: ['Machine learning', 'Deep learning', 'NLP', 'Computer vision', 'LLM fine-tuning', '4-bit quantization', 'LSTM / BiLSTM', 'Recommendation systems'] },
  { group: 'LLMs & agents', items: ['RAG', 'Prompt engineering', 'Multi-agent systems', 'LangChain', 'CrewAI', 'MCP', 'Claude Agent Skills', 'LLaMA', 'Groq', 'FAISS'] },
  { group: 'Generative media', items: ['ComfyUI', 'LoRA', 'Wan 2.2', 'Qwen Image Edit', 'Text-to-speech', 'Blendshapes', 'TensorRT'] },
  { group: 'Frontend & mobile', items: ['React', 'Next.js', 'React Native', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Shopify'] },
  { group: 'Backend & data', items: ['Python', 'FastAPI', 'Flask', 'PHP', 'REST APIs', 'MySQL', 'Supabase', 'MongoDB', 'Streamlit'] },
  { group: 'Cloud & growth', items: ['RunPod serverless', 'AWS', 'Vercel', 'Railway', 'Model serving', 'Caching & rate limiting', 'Monitoring', 'Pinterest Ads', 'Video editing with Claude'] },
]

export const education = {
  degree: 'BS Artificial Intelligence',
  school: 'COMSATS University Islamabad, Attock Campus',
  year: '2026',
}

export const certifications = [
  { name: 'Claude AI for Agent Development', by: 'Anthropic' },
  { name: 'Advanced MCP (Model Context Protocol)', by: 'Anthropic' },
  { name: 'FastAPI with Security Protocols', by: 'Coursera' },
]
