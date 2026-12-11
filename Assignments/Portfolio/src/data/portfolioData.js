export const PROFILE = {
  name: 'Kunwar Bansal',
  roleBadge: 'CSE · AI/ML Engineer',
  avatarUrl: '/assets/developer_portrait.jpg',
  locationNote: 'Rajpura, Punjab · Seeking SDE & AI/ML Internships',
  degreeShort: 'Backend APIs, Full-Stack & Applied AI',
  heroSubtitle:
    'I enjoy building dependable backend services, multi-agent MCP workflows, and practical computer vision & NLP applications.',
  email: 'bansalkunwar753@gmail.com',
  universityEmail: 'kunwar2954.beai24@chitkara.edu.in',
  recipientEmails: ['bansalkunwar753@gmail.com', 'kunwar2954.beai24@chitkara.edu.in'],
  phone: '+91-7973620411',
  phoneHref: 'tel:+917973620411',
  githubDisplay: 'github.com/kunwar2021',
  githubUrl: 'https://github.com/kunwar2021',
};

export const TERMINAL_TABS = {
  mcp: {
    label: 'mcp-workflow.json',
    lines: [
      { key: null, val: '{', type: 'brace' },
      { key: '"protocol"', val: '"JSON-RPC 2.0 (stdio / SSE)",' },
      { key: '"gateway"', val: '"Azure AI Foundry Load-Balanced",' },
      { key: '"grounding"', val: '"Vector RAG (Logistics SOPs)",' },
      { key: '"route_solver"', val: '"2-Opt over OSRM (+2°C to +8°C)"' },
      { key: null, val: '}', type: 'brace' },
    ],
  },
  benchmarks: {
    label: 'ml-pipeline.json',
    lines: [
      { key: null, val: '{', type: 'brace' },
      { key: '"vision_model"', val: '"YOLO11 fine-tuned on FER-2013",' },
      { key: '"dataset_scale"', val: '"35,000+ images across 7 classes",' },
      { key: '"inference"', val: '"OpenCV Haar Cascade (Live Webcam)",' },
      { key: '"nlp_pipeline"', val: '"NLTK Lemmatization + TF-IDF + CV"' },
      { key: null, val: '}', type: 'brace' },
    ],
  },
};

export const RIDO_TABS = {
  overview: {
    label: 'Overview',
    text: 'Autonomous logistics assistant solving multi-stop vehicle routing under cold-chain (+2°C to +8°C) and driver shift constraints, comparing EV energy cost against diesel fuel & tolls on interactive corridor maps.',
  },
  mcp: {
    label: 'Architecture',
    transport: 'JSON-RPC 2.0 over stdio & SSE/HTTP',
    balancer: 'Dual-Account Azure AI Foundry routing',
    rag: 'Vector RAG grounded on logistics SOPs',
  },
  live: {
    label: 'Live App',
    headline: 'EV vs Diesel Route Comparison & Co-Optimizer',
    subtext: 'India Post PIN lookup + live corridor pricing',
    liveUrl: 'https://rido-react-website.vercel.app/optimizer',
    githubUrl: 'https://github.com/kunwar2021/RIDO',
  },
};

export const PROJECTS = [
  {
    id: 'rido',
    category: 'agentic',
    categoryLabel: 'Featured Project · Full-Stack & MCP',
    title: 'RIDO — Fleet Intelligence & Route Co-Optimizer',
    image: '/assets/rido_logo.png',
    isLogo: true,
    tech: ['Azure AI Foundry', 'MCP', 'Vector RAG', 'JSON-RPC 2.0', '2-Opt OSRM', 'Leaflet.js'],
    liveUrl: 'https://rido-react-website.vercel.app/optimizer',
    githubUrl: 'https://github.com/kunwar2021/RIDO',
    highlights: [
      'Connected Azure AI Foundry to MCP servers over JSON-RPC 2.0 supporting both stdio and SSE/HTTP.',
      'Added dual-account Azure load balancing paired with a Vector RAG retrieval layer over logistics SOPs.',
      'Solved multi-stop vehicle routing with a 2-Opt heuristic over OSRM distances under +2°C to +8°C cold-chain and shift limits.',
      'Integrated OSRM and India Post PIN APIs on Leaflet.js maps, comparing EV battery usage vs. diesel fuel cost and tolls.',
    ],
    featured: true,
  },
  {
    id: 'emotion-mirror',
    category: 'vision',
    categoryLabel: 'Computer Vision · PyTorch',
    icon: 'eye',
    title: 'Emotion Mirror — Facial Emotion Recognition',
    shortDesc:
      'Classifies seven facial expressions in real time on browser webcam feeds from a Colab GPU model trained on 35,000+ images with dropout and early stopping.',
    image: '/assets/emotion_mirror_logo.svg',
    isLogo: true,
    tech: ['Python', 'YOLO11', 'PyTorch', 'OpenCV', 'FER-2013'],
    githubUrl: 'https://github.com/kunwar2021',
    highlights: [
      'Fine-tuned YOLO11 in PyTorch on the FER-2013 dataset (35,000+ images) on Colab GPU to classify 7 facial expressions.',
      'Applied dropout and early stopping to curb overfitting, validating performance with accuracy scores and confusion matrices.',
      'Detected faces via OpenCV Haar Cascades and ran real-time live inference directly on browser webcam feeds.',
    ],
    featured: false,
  },
  {
    id: 'blogix',
    category: 'agentic',
    categoryLabel: 'Backend · Django MTV',
    icon: 'server',
    title: 'Blogix — Multi-User Blogging Platform',
    shortDesc:
      'Multi-author publishing system supporting full post & category CRUD, threaded discussions, hashed-password auth, RBAC, search, and pagination.',
    image: '/assets/blogix_logo.svg',
    isLogo: true,
    tech: ['Python', 'Django', 'PostgreSQL', 'SQLite', 'Bootstrap'],
    githubUrl: 'https://github.com/kunwar2021',
    highlights: [
      "Built on Django's Model-Template-View (MTV) architecture with full CRUD for posts and categories.",
      'Implemented threaded comments and relational ORM models across PostgreSQL and SQLite.',
      'Added hashed-password login, role-based access control (RBAC), pagination, search, and tuned ORM queries.',
    ],
    featured: false,
  },
  {
    id: 'fake-news',
    category: 'vision',
    categoryLabel: 'NLP · Classification',
    icon: 'chart',
    title: 'True & Fake News Detection — NLP Classifier',
    shortDesc:
      'Text preprocessing pipeline with regex cleaning and lemmatization comparing multiple supervised classifiers via cross-validation, confusion matrices, and F1 scores.',
    image: '/assets/truthlens_logo.svg',
    isLogo: true,
    tech: ['Python', 'Scikit-learn', 'NLTK', 'TF-IDF'],
    githubUrl: 'https://github.com/kunwar2021',
    highlights: [
      'Cleaned raw articles with regex, tokenization, stop-word removal, and NLTK lemmatization.',
      'Vectorized text features using TF-IDF and trained multiple supervised classification models.',
      'Benchmarked classifiers via cross-validation, confusion matrices, precision, recall, and F1 score.',
    ],
    featured: false,
  },
];

export const SKILLS = [
  { name: 'Python', cat: 'languages' },
  { name: 'Java', cat: 'languages' },
  { name: 'C++', cat: 'languages' },
  { name: 'C', cat: 'languages' },
  { name: 'JavaScript', cat: 'languages' },
  { name: 'SQL', cat: 'languages' },
  { name: 'HTML5', cat: 'languages' },
  { name: 'CSS3', cat: 'languages' },

  { name: 'React', cat: 'frameworks' },
  { name: 'Django', cat: 'frameworks' },
  { name: 'Flask', cat: 'frameworks' },
  { name: 'FastAPI', cat: 'frameworks' },
  { name: 'Node.js', cat: 'frameworks' },
  { name: 'Express.js', cat: 'frameworks' },
  { name: 'Bootstrap', cat: 'frameworks' },

  { name: 'PyTorch', cat: 'aiml' },
  { name: 'TensorFlow', cat: 'aiml' },
  { name: 'YOLO11', cat: 'aiml' },
  { name: 'OpenCV', cat: 'aiml' },
  { name: 'Scikit-learn', cat: 'aiml' },
  { name: 'XGBoost', cat: 'aiml' },
  { name: 'NumPy', cat: 'aiml' },
  { name: 'Pandas', cat: 'aiml' },
  { name: 'NLTK', cat: 'aiml' },
  { name: 'Vector RAG', cat: 'aiml' },
  { name: 'MCP', cat: 'aiml' },

  { name: 'PostgreSQL', cat: 'cloud' },
  { name: 'MySQL', cat: 'cloud' },
  { name: 'MongoDB', cat: 'cloud' },
  { name: 'Mongoose', cat: 'cloud' },
  { name: 'SQLite', cat: 'cloud' },
  { name: 'Microsoft Azure', cat: 'cloud' },
  { name: 'Azure AI Foundry', cat: 'cloud' },
  { name: 'REST APIs', cat: 'cloud' },
  { name: 'JSON-RPC 2.0', cat: 'cloud' },
  { name: 'JWT', cat: 'cloud' },
  { name: 'bcrypt', cat: 'cloud' },
  { name: 'RBAC', cat: 'cloud' },
];

export const RESUME_QA = [
  {
    q: 'How does RIDO combine MCP, Azure AI Foundry & OSRM?',
    a: 'RIDO connects Azure AI Foundry to custom MCP servers over JSON-RPC 2.0 (stdio & SSE/HTTP) with dual-account load balancing and Vector RAG over SOPs, paired with a 2-Opt OSRM solver respecting +2°C to +8°C cold-chain and driver shift limits.',
  },
  {
    q: 'How was Emotion Mirror trained and tested?',
    a: 'Fine-tuned YOLO11 in PyTorch on 35,000+ FER-2013 images to classify 7 emotions using dropout and early stopping, paired with OpenCV Haar Cascades for live browser webcam inference.',
  },
  {
    q: 'What is Kunwar’s academic & certification background?',
    a: 'B.E. CSE (Artificial Intelligence) at Chitkara University (2024–2028) with 9.19 latest SGPA & 7.81 CGPA, plus Microsoft Certified Azure AI Fundamentals (AI-900, Nov 2024) and Azure Fundamentals (AZ-900, Jul 2025).',
  },
];
