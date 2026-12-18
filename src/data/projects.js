const projects = [
  {
    id: 'kova-3d',
    title: 'KOVA 3D',
    subtitle: 'Interactive 3D Runway & Lookbook',
    category: '3D & Creative Web',
    featured: true,
    description: 'An interactive 3D fashion runway and lookbook experience featuring a six-look depth-of-field ring carousel, interactive garment pins, and a curated styling bag.',
    longDescription: `KOVA 3D ("Try the Look") is an interactive 3D runway showcase built with custom Web Components and spatial CSS/JS depth-of-field transitions. Users rotate through six editorial silhouettes on a 3D stage, inspect individual garment pieces via interactive pins, browse the AW26 Lookbook modal, and export a curated outfit shortlist.`,
    stack: ['Web Components', 'CSS 3D', 'JavaScript', 'Responsive UI'],
    features: [
      '6-look interactive 3D ring stage with depth-of-field blur and smooth morph transitions',
      'Interactive garment pins ("In this look") with piece-level inspection and size selection',
      'AW26 Lookbook modal to jump directly to any silhouette on the 3D runway stage',
      'Curated styling bag drawer with outfit shortlist export',
      'Keyboard, swipe, and autoplay navigation controls'
    ],
    technicalHighlights: [
      'Custom <runway-section> Web Component architecture with zero framework overhead',
      'Hardware-accelerated 3D stage positioning and perspective depth blur',
      'Accessible ARIA live regions, dialog modals, and keyboard navigation'
    ],
    images: [
      '/projects/kova3d/preview.png'
    ],
    videos: [],
    apk: null,
    liveUrl: 'https://kova3d.vercel.app/',
    github: '#',
    color: '#aa88ff',
  },
  {
    id: 'alpencrest',
    title: 'AlpenCrest',
    subtitle: 'Luxury Alpine Residences Experience',
    category: '3D & Creative Web',
    featured: true,
    description: 'A luxury architectural showcase for AlpenCrest Residences featuring atmospheric twilight visuals, scroll-driven elevation jumps, and editorial typography.',
    longDescription: `AlpenCrest Residences ("Live Above the Pines") is an architectural and luxury real-estate web experience. Designed with Playfair Display and Montserrat typography over an alpine twilight backdrop, it guides visitors through residences, amenities, architecture, location, and gallery views with smooth scroll-driven transitions.`,
    stack: ['React', 'Vite', 'React Router', 'CSS3'],
    features: [
      'Atmospheric architectural hero showcasing glass-and-timber alpine tower',
      'Scroll-driven section progression ("Jump to Arrival" through "Jump to Level 32")',
      'Dedicated navigation for Chalets, Amenities, Architecture, Location, and Gallery',
      'Interactive "Book a Viewing" and "Explore the Chalets" flows'
    ],
    technicalHighlights: [
      'Client-side routing with React Router and smooth view transitions',
      'Editorial serif + geometric sans typographic pairing',
      'Responsive viewport-fit layout across desktop and mobile'
    ],
    images: [
      '/projects/alpencrest/preview.png'
    ],
    videos: [],
    apk: null,
    liveUrl: 'https://alpencrest.vercel.app/',
    github: '#',
    color: '#aa88ff',
  },
  {
    id: 'cinder-and-crumb',
    title: 'Cinder & Crumb',
    subtitle: 'Interactive Culinary & Motion Showcase',
    category: '3D & Creative Web',
    featured: true,
    description: 'A dark editorial restaurant concept website featuring an exploded layered burger centerpiece, scroll-driven ingredient assembly, and warm gold-on-charcoal aesthetics.',
    longDescription: `Cinder & Crumb is a concept culinary web experience built around a deep charcoal (#110E09) palette and high-contrast editorial typography. Its centerpiece features a suspended, exploded-layer burger that assembles dynamically as the visitor scrolls through Burgers, Shawarma, Fries, Drinks, and Menu sections.`,
    stack: ['React', 'Vite', 'CSS3', 'Motion'],
    features: [
      'Exploded 3D-style layered burger centerpiece with progressive loading and scroll assembly',
      'Dark charcoal (#110E09) and warm gold editorial visual identity',
      'Sectioned menu navigation for Burgers, Shawarma, Fries, Drinks, and Order Now',
      'High-contrast editorial typography with smooth interactive CTAs'
    ],
    technicalHighlights: [
      'Scroll-linked visual staging and layered composition',
      'Custom asset preloading progress indicator',
      'Responsive layout tailored for culinary storytelling'
    ],
    images: [
      '/projects/cinderandcrumb/preview.png'
    ],
    videos: [],
    apk: null,
    liveUrl: 'https://cinderandcrumb.vercel.app/',
    github: '#',
    color: '#aa88ff',
  },
  {
    id: 'easycar',
    title: 'Easy Car',
    subtitle: 'AI/ML Automotive Diagnostics Platform',
    category: 'AI/ML',
    featured: true,
    description: 'A microservices-powered mobile platform for AI-driven vehicle diagnostics, featuring real-time ML predictions, conversational AI troubleshooting, and generative AI vehicle customization.',
    longDescription: `Architected a full microservices system decoupling a Python/FastAPI ML inference service from the main Node.js/Express backend to serve real-time vehicle diagnostics predictions. The platform integrates 3 trained Scikit-learn models, a conversational AI assistant powered by LLaMA 3.3 70B, and a generative AI customization pipeline using FLUX.1 and Stable Diffusion XL.`,
    stack: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'Groq API', 'LLaMA 3.3 70B', 'Hugging Face', 'React Native', 'Expo', 'Node.js', 'Express.js', 'MongoDB Atlas'],
    features: [
      '3 trained ML models — Random Forest Classifier (risk level), Gradient Boosting Classifier (failing component), Random Forest Regressor (health score 0–100)',
      'Conversational diagnostics assistant powered by LLaMA 3.3 70B — translates OBD-II fault codes into plain-language explanations & repair recommendations',
      'Generative AI vehicle customization — photorealistic 3D modification previews from natural-language prompts (FLUX.1, Stable Diffusion XL)',
      'Real-time vehicle dashboard with live engine telemetry data',
      'Synthetic data generation pipeline using NumPy statistical distributions (5,000 records)',
      'Production FastAPI server with Pydantic validation & /predict REST endpoint',
      'Exponential backoff for model cold-starts & rate-limiting for generation endpoints',
      'Service booking, service history, video tutorials, AR repair guides',
      '16+ screens in the mobile application'
    ],
    technicalHighlights: [
      'Microservices architecture — Python ML service decoupled from Node.js backend',
      'Automated ML training pipeline with 80/20 split, accuracy score & MAE evaluation',
      'Dynamic prompt engineering grounded in live vehicle state data',
      'Fault-tolerant API handling with retry/backoff logic'
    ],
    images: [
      '/projects/easycar/images/Succesfully_fetching_data_from_carECU.jpeg'
    ],
    videos: [
      '/projects/easycar/videos/EasyCar_Walkthrough.mp4',
      '/projects/easycar/videos/Successfull_testing_video.mp4'
    ],
    apk: null,
    github: 'https://github.com/hassan26150/easyCarV4.git',
    color: '#00D4FF',
  },
  {
    id: 'pennywise',
    title: 'Penny Wise',
    subtitle: 'AI-Powered Price Discovery Engine',
    category: 'AI/ML',
    featured: true,
    description: 'A cross-platform price comparison engine with an AI-powered conversational shopping assistant, smart product matching, and personalized recommendations across 80,000+ products.',
    longDescription: `Built an end-to-end price discovery platform that combines conversational AI (LLaMA 3.3 70B via Groq), fuzzy string matching, and personalized recommendation systems. The platform scrapes and matches products across multiple e-commerce platforms, offering users real-time price comparisons and AI-powered shopping assistance.`,
    stack: ['Python', 'FastAPI', 'RapidFuzz', 'Groq API', 'LLaMA 3.3 70B', 'Redis', 'React Native', 'Expo', 'Vite', 'Node.js', 'Express.js', 'MongoDB Atlas', 'BeautifulSoup4'],
    features: [
      'AI Shopping Assistant — LLaMA 3.3 70B chatbot with intent extraction, multi-turn memory (Redis), structured JSON output (Zod)',
      'Cross-platform product matching — fuzzy string matching (RapidFuzz, Levenshtein) + Jaccard Index token-matching',
      'Personalized recommendation engine — per-user category affinity scores, pre-cached for O(1) reads',
      'Full-text relevance search across 80,000+ product catalog (MongoDB Text Indexes, TF-IDF textScore)',
      'Decoupled scraper microservice (Python, FastAPI, BeautifulSoup4, httpx, APScheduler)',
      'Multi-role system — Buyer, Seller, Admin dashboards',
      'Shopping cart, checkout, favorites, price alerts, order management',
      'Dispute resolution & seller/product approval workflows'
    ],
    technicalHighlights: [
      '3-tier microservices architecture — Node.js API → Python ML/Scraper → MongoDB + Redis',
      'NLP intent extraction into structured JSON validated with Zod',
      'Batch-computed recommendation scores with pre-caching for instant reads',
      'High-IO scraper service decoupled from core API for platform availability'
    ],
    images: [],
    videos: [
      '/projects/pennywise/videos/demo.mp4'
    ],
    apk: '/projects/pennywise/apk/application-c2b85de5-0867-408d-903b-afa07dc57a6c.apk',
    github: 'https://github.com/hassan26150/PennyWiseProject.git',
    color: '#8B5CF6',
  },
  {
    id: 'video-conferencing',
    title: 'Video Conferencing Platform',
    subtitle: 'Real-Time Collaboration Suite',
    category: 'Full Stack',
    featured: false,
    description: 'Production-ready video conferencing platform inspired by Zoom & Google Meet, with multi-user video calls, screen sharing, collaborative whiteboard, and real-time messaging.',
    longDescription: 'Built during the CodeAlpha internship, this platform features WebRTC-powered multi-user video calls, Socket.io real-time messaging, screen sharing, collaborative whiteboard, file sharing, and secure authentication.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'WebRTC', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Multi-user video calls with WebRTC peer connections',
      'Screen sharing & collaborative whiteboard',
      'Real-time chat with Socket.io',
      'File sharing & secure authentication',
      'Responsive design inspired by Zoom & Google Meet'
    ],
    images: [],
    videos: [],
    apk: null,
    github: 'https://github.com/hassan26150/CodeAlpha_ProductionReady_VideoConfrencingApp_full_stack_internProject.git',
    color: '#00D4FF',
  },
  {
    id: 'social-media',
    title: 'Social Media Platform',
    subtitle: 'Full-Stack Social Network',
    category: 'Full Stack',
    featured: false,
    description: 'Full-stack social media platform with user profiles, posts, image uploads, likes, comments, follow system, notifications, and user search.',
    longDescription: 'A scalable social media application built during the CodeAlpha internship, featuring complete social networking capabilities with a secure, scalable architecture.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'User profiles with image uploads',
      'Posts with likes & comments',
      'Follow system & notifications',
      'User search & secure authentication',
      'Scalable architecture'
    ],
    images: [],
    videos: [],
    apk: null,
    github: '#',
    color: '#8B5CF6',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Platform',
    subtitle: 'Full-Stack Shopping Experience',
    category: 'Full Stack',
    featured: false,
    description: 'Production-ready e-commerce platform with product catalog, shopping cart, order management, admin dashboard, and secure checkout workflows.',
    longDescription: 'A complete e-commerce solution built during the CodeAlpha internship, featuring user authentication, product management, search & filtering, shopping cart, and admin capabilities.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Product catalog with search & filtering',
      'Shopping cart & secure checkout',
      'Order management system',
      'Admin dashboard with product management',
      'Image uploads via Cloudinary'
    ],
    images: [],
    videos: [],
    apk: null,
    github: '#',
    color: '#00D4FF',
  }
];

export default projects;
