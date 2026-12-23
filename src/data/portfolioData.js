export const PROFILE = {
  name: 'Muhammad Aqib Akhter',
  role: 'AI Engineer | Machine Learning & Computer Vision',
  email: 'aqibmuhammad418@gmail.com',
  phone: '+92 315 2831226',
  github: 'https://github.com/MuhammadAqib1232',
  linkedin: 'https://www.linkedin.com/in/muhammad-aqib-akhter/',
  cvUrl: '/Muhammad_Aqib_Akhter_CV.pdf',
};

export const PROJECT_FILTERS = [
  { id: 'featured', label: 'All Projects' },
  { id: 'cv', label: 'AI & Computer Vision' },
  { id: 'genai', label: 'Generative AI & AI Engineering' },
  { id: 'ml', label: 'Machine Learning & Data Science' },
  { id: 'flutter', label: 'Mobile App Development' },
  { id: 'web', label: 'Web Development' },
];

export const PROJECTS = [
  {
    id: 'xray-fracture-cnn',
    title: 'X-Ray Fracture Detection & Anatomy Multi-Task CNN',
    category: 'cv',
    categoryLabel: 'AI & COMPUTER VISION',
    place: 'Academic Project',
    placeType: 'academic',
    metric: '>80% Multi-Task Accuracy',
    featured: true,
    imageSrc: '/assets/projects/fracture-detection.png',
    description:
      'Fine-tuned ResNet50 on Stanford University’s MURA X-ray dataset using Multi-Task Learning to predict fracture presence and anatomical body part, integrated with FastAPI and a Flutter mobile app.',
    tags: ['ResNet50', 'Stanford MURA', 'Multi-Task Learning', 'FastAPI', 'Flutter'],
    details: {
      overview:
        'Final Year Project leading end-to-end model research, X-ray preprocessing, multi-task training, FastAPI deployment, and mobile integration.',
      problemStatement:
        'Automated musculoskeletal X-ray screening requires both identifying fracture abnormalities and recognizing anatomical body parts while handling severe class imbalance.',
      dataset: 'Stanford University MURA (Musculoskeletal Radiographs) dataset.',
      methodology:
        'Preprocessed X-ray images in Python, built custom image data generators, and applied class-weighting to adjust minority class weights.',
      architecture:
        'Pre-trained ResNet50 CNN backbone extended with a Multi-Task Learning head for joint fracture and body-part classification.',
      implementation:
        'Compiled the trained model and exposed inference endpoints via FastAPI, integrated directly with a Flutter mobile client.',
      evaluation: 'Achieved over 80% accuracy across multi-task fracture and body-part prediction.',
      githubUrl: 'https://github.com/MuhammadAqib1232',
    },
  },
  {
    id: 'satellite-segmentation',
    title: 'Satellite Imagery Point-Supervised Segmentation',
    category: 'cv',
    categoryLabel: 'AI & COMPUTER VISION',
    imageSrc: '/assets/projects/remote_segmentation_portfolio.png',
    place: 'Academic Project',
    placeType: 'academic',
    metric: '6 Land-Cover Classes',
    featured: true,
    visualType: 'satellite',
    description:
      'Developed a point-supervised U-Net segmentation model with a MobileNetV2 encoder to classify remote-sensing imagery into six land-cover classes using sparse pixel annotations.',
    tags: ['MobileNetV2 U-Net', 'Semantic Segmentation', 'Remote Sensing', 'Masked Loss'],
    details: {
      overview:
        'Semantic segmentation pipeline designed to classify satellite imagery under limited supervision without dense pixel-level masks.',
      problemStatement:
        'Dense pixel-wise annotation of high-resolution remote-sensing imagery is costly; models must learn accurate segmentation boundaries from sparse point labels.',
      dataset: 'Remote-sensing satellite imagery with sparse six-class point annotations.',
      methodology:
        'Implemented class-aware point sampling and custom masked loss functions to compute gradients only on labeled sparse pixels.',
      architecture: 'U-Net segmentation decoder paired with a lightweight MobileNetV2 encoder.',
      implementation:
        'Trained and evaluated end-to-end in Python with modular loss and sampling pipelines.',
      evaluation: 'Evaluated using mIoU, Dice/F1 score, and pixel accuracy.',
      githubUrl: 'https://github.com/MuhammadAqib1232',
    },
  },
  {
    id: 'cctv-threat-detection',
    title: 'Real-Time CCTV Threat Detection',
    category: 'cv',
    categoryLabel: 'AI & COMPUTER VISION',
    place: 'SwiftVision AI',
    placeType: 'employer',
    metric: 'Real-Time RTSP',
    featured: true,
    imageSrc: '/assets/projects/threat-detection.png',
    description:
      'Fine-tuned and trained YOLOv8 on custom CCTV footage datasets for automated threat detection, using OpenCV for RTSP stream handling, frame extraction, and real-time video processing.',
    tags: ['YOLOv8', 'OpenCV', 'RTSP Streams', 'Object Detection', 'Python'],
    details: {
      overview:
        'Intelligent surveillance system built during my Computer Vision & AI Research Engineer internship at SwiftVision AI.',
      problemStatement:
        'Manual monitoring of live CCTV feeds is error-prone; automated real-time detection is needed to flag threats from live RTSP streams.',
      dataset: 'Custom CCTV footage datasets curated for threat identification.',
      methodology:
        'Handled live RTSP stream ingestion, frame extraction, preprocessing, and real-time inference optimization in Python.',
      architecture: 'Fine-tuned YOLOv8 object detection pipeline integrated with OpenCV stream processing.',
      implementation:
        'Built real-time video frame processing and automated threat identification pipelines.',
      evaluation: 'Verified on live RTSP video streams for real-time object detection and tracking.',
    },
  },
  // {
  //   id: 'gemma3b-calorie-counter',
  //   title: 'Gemma-3B AI Calorie Counter',
  //   category: 'cv',
  //   categoryLabel: 'ON-DEVICE VLM · iOS',
  //   place: 'SwiftVision AI',
  //   placeType: 'employer',
  //   metric: 'Quantized On-Device LLM',
  //   featured: true,
  //   visualType: 'gemma',
  //   description:
  //     'Researched on-device LLMs for iOS and built an AI food calorie estimation feature inside a fitness app by downloading, quantizing, and optimizing Gemma-3B for resource-constrained local execution.',
  //   tags: ['Gemma-3B', 'Model Quantization', 'On-Device iOS', 'Edge AI'],
  //   details: {
  //     overview:
  //       'On-device AI calorie counter feature engineered for an existing iOS fitness application at SwiftVision AI.',
  //     problemStatement:
  //       'Cloud-only LLM inference introduces latency and API costs; running food calorie estimation locally on iOS requires aggressive model selection and quantization.',
  //     dataset: 'In-depth comparative evaluation of compact LLMs suitable for iOS hardware.',
  //     methodology:
  //       'Conducted LLM benchmarking, downloaded Gemma-3B, and applied quantization and optimization techniques for local mobile execution.',
  //     architecture: 'Quantized Gemma-3B model integrated into the fitness application workflow.',
  //     implementation:
  //       'Optimized memory footprint and local execution efficiency on resource-constrained devices.',
  //     evaluation: 'Successfully enabled local AI-powered food calorie estimation on iOS.',
  //   },
  // },
  // {
  //   id: 'enterprise-rag-agents',
  //   title: 'Enterprise AI Agents & Context-Aware RAG',
  //   category: 'genai',
  //   categoryLabel: 'GENERATIVE AI',
  //   place: 'Artistic Milliners',
  //   placeType: 'employer',
  //   metric: 'Oracle Fusion ERP',
  //   featured: false,
  //   visualType: 'rag',
  //   description:
  //     'Developed AI agents within Oracle Fusion ERP and AI Agent Studio to automate enterprise workflows, alongside a custom RAG-based chatbot (FastAPI + React) and predictive analytics pipelines.',
  //   tags: ['Oracle AI Agent Studio', 'RAG', 'FastAPI', 'React', 'VectorDB'],
  //   details: {
  //     overview:
  //       'End-to-end enterprise AI automation and context-aware retrieval-augmented generation solutions at Artistic Milliners.',
  //     problemStatement:
  //       'Enterprise ERP workflows and internal knowledge retrieval involve manual bottlenecks across cross-functional business operations.',
  //     dataset: 'Enterprise operational data and internal knowledge bases.',
  //     methodology:
  //       'Collaborated with business stakeholders to identify automation opportunities, build predictive analytics pipelines, and deploy RAG indexing.',
  //     architecture:
  //       'Oracle Fusion Cloud & AI Agent Studio workflows paired with a FastAPI backend, VectorDB retrieval layer, and React frontend.',
  //     implementation:
  //       'Delivered end-to-end AI solutions from data processing and ERP integration to production deployment.',
  //     evaluation: 'Deployed in enterprise workflows to streamline operations and support data-driven decisions.',
  //   },
  // },
  {
    id: 'heart-disease-prediction',
    title: 'Heart Disease Prediction',
    category: 'ml',
    categoryLabel: 'ML & DATA SCIENCE',
    place: 'Academic Project',
    placeType: 'academic',
    metric: '70% → 90%+ Accuracy',
    featured: true,
    imageSrc: '/assets/projects/heart-disease.png',
    description:
      'Performed comprehensive EDA, skewness detection, and outlier removal with Pandas & Matplotlib. Compared and hyperparameter-tuned Logistic Regression and Random Forest models from 70% to 90%+ accuracy.',
    tags: ['Scikit-learn', 'Logistic Regression', 'Random Forest', 'EDA', 'Hyperparameter Tuning'],
    details: {
      overview:
        'Supervised clinical classification project comparing linear and ensemble models after rigorous data cleaning and tuning.',
      problemStatement:
        'Raw tabular clinical features contain skewness, missing values, and outliers that degrade baseline classification accuracy.',
      dataset: 'Structured heart disease clinical dataset.',
      methodology:
        'Exploratory Data Analysis, per-feature outlier removal, missing value imputation, Matplotlib feature correlation analysis, and hyperparameter tuning.',
      architecture: 'Logistic Regression and Random Forest Classifier models.',
      implementation: 'Built in Python using Pandas, NumPy, Matplotlib, and Scikit-learn.',
      evaluation: 'Improved classification accuracy from 70% baseline to 90%+ after hyperparameter tuning.',
      githubUrl: 'https://github.com/MuhammadAqib1232',
    },
  },
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction',
    category: 'ml',
    categoryLabel: 'ML & DATA SCIENCE',
    place: 'Academic Project',
    placeType: 'academic',
    metric: 'MSE & R² Evaluated',
    featured: false,
    imageSrc: '/assets/projects/house-price.png',
    description:
      'Conducted EDA to understand distributions and skewness on large-scale housing datasets, cleaned outliers per feature with Pandas, and evaluated regression models using MSE and R-squared.',
    tags: ['Regression', 'Pandas', 'Matplotlib', 'Feature Engineering', 'MSE / R²'],
    details: {
      overview: 'End-to-end regression modeling and exploratory data analysis pipeline for housing price estimation.',
      problemStatement: 'Large-scale tabular housing data exhibits skewness, missing entries, and outliers that distort regression predictions.',
      dataset: 'Large-scale housing features and price dataset.',
      methodology: 'Per-feature outlier removal, missing value handling, Matplotlib visualization for feature selection, and multi-model regression comparison.',
      architecture: 'Multiple supervised regression models.',
      implementation: 'Implemented in Python with Pandas, Matplotlib, and Scikit-learn.',
      evaluation: 'Evaluated predictive accuracy using Mean Squared Error (MSE) and R-squared (R²).',
      githubUrl: 'https://github.com/MuhammadAqib1232',
    },
  },
  // {
  //   id: 'handwritten-digit-rnn',
  //   title: 'Handwritten Digit Recognition',
  //   category: 'ml',
  //   categoryLabel: 'ML & DATA SCIENCE',
  //   place: 'Academic Project',
  //   placeType: 'academic',
  //   metric: 'MNIST Dataset',
  //   featured: false,
  //   description:
  //     'Designed and developed a custom Recurrent Neural Network (RNN) trained on the MNIST dataset using gradient descent and backpropagation to classify handwritten digits.',
  //   tags: ['RNN', 'Deep Learning', 'MNIST', 'Backpropagation'],
  //   details: {
  //     overview: 'Custom sequence/neural classification model built to study weight optimization and loss minimization.',
  //     problemStatement: 'Accurate handwritten digit classification while understanding low-level gradient descent and backpropagation mechanics.',
  //     dataset: 'MNIST handwritten digits dataset.',
  //     methodology: 'Trained and tested custom RNN architecture applying gradient descent and backpropagation for weight and bias updates.',
  //     architecture: 'Custom Recurrent Neural Network (RNN).',
  //     implementation: 'Implemented and evaluated in Python.',
  //     evaluation: 'Verified classification accuracy across MNIST test samples.',
  //     githubUrl: 'https://github.com/MuhammadAqib1232',
  //   },
  // },
  {
    id: 'llm-json-manipulator',
    title: 'LLM JSON Manipulator',
    category: 'genai',
    categoryLabel: 'ML & DATA SCIENCE',
    place: 'Academic Project',
    placeType: 'academic',
    metric: 'Llama-3.2-1B + FastAPI',
    featured: false,
    imageSrc: '/assets/projects/json-manipulator.png',
    description:
      'Built a Python script and FastAPI service using the Llama-3.2-1B model to tokenize prompt instructions, manipulate input JSON payloads, and return transformed JSON responses.',
    tags: ['Llama-3.2-1B', 'FastAPI', 'Prompt Engineering', 'JSON'],
    details: {
      overview: 'Lightweight local LLM microservice for prompt-driven JSON transformation.',
      problemStatement: 'Automating arbitrary structural modifications on JSON files via natural-language prompts.',
      dataset: 'Prompt-instruction and JSON schema test payloads.',
      methodology: 'Tokenized prompt text with Llama-3.2-1B and exposed a FastAPI endpoint accepting and returning JSON files.',
      architecture: 'Llama-3.2-1B local model wrapped in a FastAPI REST service.',
      implementation: 'Python + FastAPI API receiving JSON input and returning manipulated JSON output.',
      evaluation: 'Validated structured JSON output across test transformation prompts.',
      githubUrl: 'https://github.com/MuhammadAqib1232',
    },
  },
  {
    id: 'payables-ai-agent',
    title: 'Custom Payables AI Agent & Agentic App (AI Agent Studio)',
    category: 'genai',
    categoryLabel: 'GENERATIVE AI · AGENT STUDIO',
    place: 'Artistic Milliners',
    placeType: 'employer',
    metric: 'Agentic ERP Analytics',
    featured: false,
    imageSrc: '/assets/projects/payables-agent.png',
    description:
      'Designed and built a custom workflow agent and agentic payables dashboard in Oracle AI Agent Studio using Oracle REST APIs and BI Publisher—delivering paid/overdue metrics, supplier balances, monthly trends, and 15–90+ day aging.',
    tags: ['Oracle AI Agent Studio', 'Oracle REST APIs', 'BI Publisher', 'Agentic App'],
    details: {
      overview:
        'Custom enterprise Payables AI Agent and connected Agentic App built to replace Oracle Fusion’s seeded agent where business-specific payables insights were required.',
      problemStatement:
        'Oracle Fusion’s seeded payables agent did not cover business requirements for granular supplier balances, monthly paid vs. overdue trends, individual invoice inspection, and multi-bucket overdue aging.',
      methodology:
        'Analyzed full finance business requirements, engineered a custom multi-branch workflow agent in Oracle AI Agent Studio, and connected Oracle Fusion REST APIs and BI Publisher data reports to an interactive Agentic App.',
      architecture: 'Oracle AI Agent Studio workflow agent + Oracle Fusion REST APIs + Oracle Fusion BI Publisher + Agentic Analytics UI.',
      implementation:
        'Implemented supplier-wise pending/paid/overdue queries, monthly trend breakdowns, invoice-level drilldowns, and aging buckets (1–15, 16–30, 31–60, 61–90, and Over 90 Days).',
      evaluation: 'Delivered complete natural-language and visual payables intelligence tailored to enterprise finance workflows.',
    },
  },
  {
    id: 'flutter-voice-ai-agent',
    title: 'Flutter Voice AI Agent',
    category: 'genai',
    categoryLabel: 'GENERATIVE AI · VOICE',
    place: 'Academic Project',
    placeType: 'academic',
    metric: 'In Active Development',
    ongoing: true,
    featured: true,
    imageSrc: '/assets/projects/voice-agent.jpg',
    description:
      'Implemented: Flutter client integrated with Agora WebRTC real-time audio and FastAPI backend routing. Ongoing: OpenAI Speech-to-Text (STT) and Text-to-Speech (TTS) conversational loop.',
    tags: ['Agora WebRTC', 'FastAPI', 'OpenAI STT / TTS', 'Flutter'],
    details: {
      overview: 'Real-time voice AI agent combining mobile WebRTC audio streaming with FastAPI and OpenAI speech pipelines.',
      problemStatement: 'Enabling low-latency bidirectional voice interaction with an AI assistant on mobile devices.',
      methodology: 'Separated real-time audio transport (Agora WebRTC) from backend speech-to-text, LLM reasoning, and text-to-speech synthesis.',
      architecture: 'Flutter + Agora WebRTC client connected to a FastAPI backend.',
      implementation: 'Implemented: Flutter + Agora audio transport and FastAPI routing. Ongoing: OpenAI STT/TTS turn-taking optimization.',
      evaluation: 'Active development; audio transport verified.',
    },
  },
  {
    id: 'spotlight-qa-app',
    title: 'Spotlight QA — National Media & AI Assistant App',
    category: 'flutter',
    categoryLabel: 'FLUTTER & MOBILE',
    place: 'Freelance',
    placeType: 'freelance',
    metric: 'Media · Video · AI',
    featured: false,
    imageSrc: '/assets/projects/spotlight-qa.png',
    description:
      'Built a cross-platform mobile application celebrating Qatar’s 2030 Vision—featuring Qatar Youth Empowerment, School & Kidz Magazines, embedded video playback, live weather updates, lifestyle categories, and a floating AI assistant.',
    tags: ['Flutter', 'Dart', 'AI Assistant', 'Video Streaming', 'Weather API'],
    details: {
      overview:
        'Cross-platform national community, education, and media mobile application built for Spotlight QA to showcase stories across Qatar’s education, food, hospitality, arts, and sports sectors.',
      problemStatement:
        'Unifying editorial magazines (School Mag, Kidz Mag), multimedia video reels, live local weather, and multi-category discovery into a single responsive mobile experience with instant user assistance.',
      methodology:
        'Designed a clean multi-tab mobile navigation architecture pairing editorial feed cards, embedded media playback controls, live weather/date telemetry, and a persistent AI assistant chat widget.',
      architecture:
        'Flutter cross-platform mobile client with modular category views, custom video player controls, weather integration, and an interactive floating AI assistant overlay.',
      implementation:
        'Implemented the Home & Qatar Youth Empowerment landing experience, School Mag & Kidz Mag feeds, interactive video player (play/pause, ±10s seek, audio/fullscreen), 6-tab category navigation, and the floating AI assistant widget.',
      evaluation:
        'Delivered a responsive, production-ready mobile UI validated across editorial, video, and interactive assistant flows.',
    },
  },
  {
    id: 'lol-short-video',
    title: 'LOL — Short Video & Live Streaming App',
    category: 'flutter',
    categoryLabel: 'FLUTTER & MOBILE',
    place: 'VativeApps',
    placeType: 'employer',
    metric: 'Shorts · Live · Calls',
    featured: false,
    imageSrc: '/assets/projects/lol-short-video.png',
    description:
      'Engineered short-form video feed, creator profiles, real-time live streaming, video & voice calls, and interactive chat using Flutter, MVC, WebSockets, and Agora Video SDK.',
    tags: ['Flutter', 'Agora Video SDK', 'WebSockets', 'MVC'],
    details: {
      overview: 'Social short-video and live streaming mobile application developed at VativeApps.',
      problemStatement: 'Delivering smooth short-video playback alongside real-time live streaming, calling, and chat.',
      methodology: 'Structured using MVC architecture with WebSockets and Agora Video SDK integration plus debugging and integration testing.',
      architecture: 'Flutter MVC mobile client with WebSockets and Agora SDK.',
      implementation: 'Built real-time chat, video/voice calling, live streaming, and feed interactions.',
      evaluation: 'Verified across Android & iOS through integration testing.',
    },
  },
  {
    id: 'reelvybe-app',
    title: 'Reelvybe — Social Streaming & Marketplace',
    category: 'flutter',
    categoryLabel: 'FLUTTER & MOBILE',
    place: 'VativeApps',
    placeType: 'employer',
    metric: 'Reels · Live · Shop',
    featured: false,
    imageSrc: '/assets/projects/reelvybe.png',
    description:
      'Built social streaming features using MVC, WebSockets, and Agora Video SDK—supporting reel uploads/sharing, live streaming, video & voice calls, and an in-app marketplace module.',
    tags: ['Flutter', 'Agora SDK', 'WebSockets', 'Marketplace'],
    details: {
      overview: 'Multi-feature social streaming and marketplace Flutter app built at VativeApps.',
      problemStatement: 'Combining creator reels, live streaming, real-time calls, and in-app commerce in a single responsive mobile app.',
      methodology: 'Modular MVC architecture with real-time WebSocket messaging and Agora Video SDK.',
      architecture: 'Flutter client with MVC, WebSockets, and Agora Video SDK.',
      implementation: 'Implemented reel upload/sharing, live streaming, video/voice calls, and marketplace flows.',
      evaluation: 'Code-reviewed and integration-tested for stability and performance.',
    },
  },
  // {
  //   id: 'al-mushaf-app',
  //   title: 'Al Mushaf — Quranic Application',
  //   category: 'flutter',
  //   categoryLabel: 'FLUTTER & MOBILE',
  //   place: 'NextxAi',
  //   placeType: 'employer',
  //   metric: 'Google Play MVP',
  //   featured: false,
  //   description:
  //     'Independently designed and developed using BLoC state management, MVVM, Repository Pattern, Singleton services, reactive Streams, Python data scripts, and Google Play Console MVP testing.',
  //   tags: ['Flutter', 'BLoC & MVVM', 'Repository Pattern', 'Google Play'],
  //   details: {
  //     overview: 'Full-featured Quranic mobile application developed independently at NextxAi.',
  //     problemStatement: 'Managing dynamic themes, audio recitations, translations, and offline/online data cleanly at scale.',
  //     methodology: 'Applied BLoC + MVVM + Repository + Singleton patterns and automated Quranic data collection with Python scripts.',
  //     architecture: 'Flutter BLoC & MVVM architecture with reactive Streams.',
  //     implementation: 'Built core services, collaborated on scalable database design, and deployed MVP on Google Play Console.',
  //     evaluation: 'Completed internal and closed testing tracks on Google Play Console.',
  //   },
  // },
  {
    id: 'doclink-app',
    title: 'Doclink — Telemedicine Mobile & Backend',
    category: 'flutter',
    categoryLabel: 'FLUTTER & MOBILE',
    place: 'SoftThrive',
    placeType: 'employer',
    metric: 'Android & iOS',
    featured: false,
    imageSrc: '/assets/projects/doclink.png',
    description:
      'Built cross-platform doctor-patient matching, Agora video consultations, Firebase real-time messaging/notifications, and a Laravel admin backend with Paystack payment gateway.',
    tags: ['Flutter', 'Laravel', 'Agora SDK', 'Paystack', 'Firebase'],
    details: {
      overview: 'End-to-end telemedicine platform (mobile app + Laravel admin/backend) developed at SoftThrive.',
      problemStatement: 'Connecting patients and doctors in real time with secure video consultations and online payments.',
      methodology: 'Built relational database & Laravel backend alongside cross-platform Flutter app for Android and iOS.',
      architecture: 'Flutter mobile client + Laravel REST backend + Firebase + Agora + Paystack.',
      implementation: 'Implemented real-time Careem/Uber-style doctor-patient matching, Agora video calls, and Paystack payments.',
      evaluation: 'Configured and tested across both Android and iOS.',
    },
  },
  {
    id: 'mon-ami-app',
    title: 'Mon Ami — Real-Time Social & Video App',
    category: 'flutter',
    categoryLabel: 'FLUTTER & MOBILE',
    place: 'Freelance',
    placeType: 'freelance',
    metric: '40% Faster Messaging',
    featured: false,
    imageSrc: '/assets/projects/monami.png',
    description:
      'Integrated ZegoCloud SDK for high-quality real-time video communication and optimized Firebase real-time messaging, reducing message delivery time by 40%.',
    tags: ['Flutter', 'ZegoCloud SDK', 'Firebase', 'Real-Time Chat'],
    details: {
      overview: 'Freelance mobile engagement upgrade focusing on video communication and Firebase latency.',
      problemStatement: 'High message delivery latency and need for reliable real-time video interactions.',
      methodology: 'Profiled and optimized Firebase real-time messaging queries and integrated ZegoCloud SDK.',
      architecture: 'Flutter mobile app with ZegoCloud SDK and Firebase.',
      implementation: 'Integrated real-time video communication and optimized chat delivery pipelines.',
      evaluation: 'Reduced message delivery time by 40% while improving responsiveness.',
    },
  },
  {
    id: 'export-invoice-integration',
    title: 'Export Invoice Integration App (FastAPI + Oracle ERP)',
    category: 'web',
    categoryLabel: 'FASTAPI · ORACLE FUSION ERP',
    place: 'Artistic Milliners',
    placeType: 'employer',
    metric: 'EBS → Fusion ERP',
    featured: false,
    imageSrc: '/assets/projects/export-invoice.png',
    description:
      'Built an enterprise integration workflow where a FastAPI SQL LIKE API fetches export invoices from Oracle EBS and users select and save them against payable invoices in Oracle Fusion ERP Custom Business Objects.',
    tags: ['JavaScript', 'FastAPI', 'Oracle Fusion REST APIs', 'SQL Database'],
    details: {
      overview:
        'Enterprise export transportation & invoice integration application bridging Oracle EBS and Oracle Fusion ERP.',
      problemStatement:
        'Finance teams needed to search export invoices stored in Oracle EBS and link selected invoices individually against payable invoices in Oracle Fusion ERP.',
      methodology:
        'Developed a FastAPI backend endpoint querying Oracle EBS via SQL LIKE filters and returning matching export invoices to a JavaScript frontend that saves selected lines into Oracle Fusion Custom Business Objects via REST APIs.',
      architecture: 'JavaScript frontend + FastAPI SQL query API + Oracle Fusion REST APIs & Custom Business Objects.',
      implementation:
        'Implemented interactive search-as-you-type invoice selection, line-by-line review, and batch saving against payable invoices.',
      evaluation: 'Streamlined export invoice linking against payable invoices in production ERP workflows.',
    },
  },
  {
    id: 'cash-position-vbs',
    title: 'Daily Cash Position Application (Oracle Fusion VBS)',
    category: 'web',
    categoryLabel: 'ENTERPRISE WEB · ORACLE VBS',
    place: 'Artistic Milliners',
    placeType: 'employer',
    metric: 'Oracle Fusion REST',
    featured: false,
    imageSrc: '/assets/projects/cash-position.png',
    description:
      'Built an enterprise daily cash recording application in Oracle Fusion Visual Builder Studio using Plain JavaScript, HTML5, CSS3, SQL / Custom Business Objects, and Oracle Fusion REST APIs.',
    tags: ['Plain JavaScript', 'HTML5 / CSS3', 'SQL', 'Oracle Fusion REST APIs'],
    details: {
      overview:
        'Enterprise daily cash position recording and management application built for recording, filtering, and reviewing daily cash balances across business organizations.',
      problemStatement:
        'Finance teams needed a streamlined, searchable interface to record, filter by date and organization, and audit daily cash positions inside Oracle Fusion.',
      methodology:
        'Developed a responsive UI in Oracle Visual Builder Studio using Plain JavaScript, HTML5, and CSS3, backed by SQL / Custom Business Objects and Oracle Fusion REST APIs.',
      architecture: 'Plain JavaScript + HTML5/CSS3 frontend connected to Oracle Fusion REST APIs and SQL data objects.',
      implementation:
        'Implemented date-range and organization filtering, status tracking, and daily cash record creation/editing flows.',
      evaluation: 'Deployed for daily enterprise cash position recording and management.',
    },
  },
  {
    id: 'trademark-hornet',
    title: 'Trademark Hornet — Search & Registration',
    category: 'web',
    categoryLabel: 'WEB & WORDPRESS',
    place: 'Freelance',
    placeType: 'freelance',
    metric: 'US USPTO API',
    featured: false,
    imageSrc: '/assets/projects/trademark-hornet.png',
    description:
      'Integrated the official US USPTO Trademark API in PHP on WordPress and built a multi-step trademark registration workflow using Gravity Forms.',
    tags: ['WordPress', 'PHP', 'USPTO API', 'Gravity Forms'],
    details: {
      overview: 'Custom WordPress trademark search and multi-step registration portal.',
      problemStatement: 'Enabling live trademark availability checks directly against official US USPTO records.',
      methodology: 'Integrated USPTO API in custom PHP and structured multi-step user intake via Gravity Forms.',
      architecture: 'WordPress + custom PHP API integration + Gravity Forms.',
      implementation: 'Built search endpoints and multi-step registration forms.',
      evaluation: 'Delivered live USPTO search and registration workflow.',
    },
  },
  {
    id: 'mb-homes',
    title: 'MB Homes — Real Estate Portal',
    category: 'web',
    categoryLabel: 'WEB & WORDPRESS',
    place: 'Freelance',
    placeType: 'freelance',
    metric: 'Houzez & Elementor',
    featured: false,
    imageSrc: '/assets/projects/mbhomes.png',
    description:
      'Customized the Houzez WordPress theme with custom meta fields on property posts and enhanced Elementor listing functionality for MB Homes Real Estate Services.',
    tags: ['WordPress', 'Houzez Theme', 'Elementor', 'Custom Fields'],
    details: {
      overview: 'Modern real estate showcase and property listing website for MB Homes Real Estate Services.',
      problemStatement: 'Standard theme fields did not cover custom property attributes and client listing workflows.',
      methodology: 'Extended Houzez theme with custom meta fields and tailored Elementor listing widgets.',
      architecture: 'WordPress + Houzez + Elementor.',
      implementation: 'Added custom property meta fields and improved listing UX.',
      evaluation: 'Enhanced client engagement and property showcase.',
    },
  },
  {
    id: 'comet-estimating',
    title: 'Comet Estimating — Construction Cost Portal',
    category: 'web',
    categoryLabel: 'WEB & WORDPRESS',
    place: 'Freelance',
    placeType: 'freelance',
    metric: '30%+ Conversion',
    featured: false,
    imageSrc: '/assets/projects/cometestimating.png',
    description:
      'Built a responsive construction website with an interactive cost estimation calculator (Contact Form 7) and SEO optimization capturing 30%+ visitor-to-customer conversion.',
    tags: ['WordPress', 'Contact Form 7', 'SEO', 'Responsive Web'],
    details: {
      overview: 'Responsive construction business website with cost estimation and SEO optimization.',
      problemStatement: 'Converting website visitors into qualified construction estimating leads.',
      methodology: 'Implemented Contact Form 7 cost estimation calculator and on-page SEO optimization.',
      architecture: 'WordPress + Contact Form 7.',
      implementation: 'Built responsive pages, calculator logic, and SEO improvements.',
      evaluation: 'Captured more than 30% of website visitors as customers.',
    },
  },
];

export const RESEARCH_INTERESTS = [
  {
    code: 'RI-01',
    title: 'Medical Imaging & Computer Vision',
    wide: false,
    description:
      'Deep learning approaches for medical image analysis, fracture detection, anatomical understanding and computer-assisted diagnostic applications.',
  },
  {
    code: 'RI-02',
    title: 'Deep Learning for Image Analysis',
    wide: false,
    description:
      'CNN architectures, vision transformers, image classification, semantic segmentation and multi-task learning.',
  },
  {
    code: 'RI-03',
    title: 'Remote Sensing & Satellite Image Analysis',
    wide: false,
    description:
      'Satellite imagery analysis, land-cover classification and semantic segmentation.',
  },
  {
    code: 'RI-04',
    title: 'Generative AI & Multimodal Learning',
    wide: true,
    description:
      'Large language models, vision-language models, retrieval-augmented generation and multimodal AI.',
  },
  {
    code: 'RI-05',
    title: 'Efficient & Deployable AI',
    wide: true,
    description:
      'Model optimization, quantization, inference acceleration and lightweight architectures.',
  },
];

export const ACADEMIC_WORK = [
  {
    badge: 'Research Paper — In Preparation',
    isPaper: true,
    title: 'Manuscript in Preparation (Computer Vision & Imaging)',
    summary:
      'Currently preparing an academic research manuscript building on my applied deep learning and image analysis work. Not yet submitted or published.',
    highlights: [
      'Focuses on deep learning-based visual understanding and practical model evaluation.',
      'Prepared alongside ongoing graduate scholarship and Master’s research applications.',
    ],
  },
  {
    badge: 'Final Year Research Project · SMIU',
    isPaper: false,
    title: 'Multi-Task X-Ray Fracture & Anatomy Classification (Stanford MURA)',
    summary:
      'Investigated multi-task convolutional neural networks (ResNet50) with custom data generators and class-weighting to address severe class imbalance in musculoskeletal radiographs (>80% accuracy).',
    highlights: [
      'Dataset: Stanford University MURA X-ray radiographs.',
      'Methodology: Class-weighting for minority classes + multi-task joint prediction.',
    ],
  },
  {
    badge: 'Academic Deep Learning Study',
    isPaper: false,
    title: 'Point-Supervised Satellite Land-Cover Segmentation',
    summary:
      'Explored weakly supervised semantic segmentation (MobileNetV2 U-Net) for six-class remote sensing imagery using sparse pixel annotations, class-aware point sampling, and masked loss functions.',
    highlights: [
      'Evaluation: Mean Intersection over Union (mIoU), Dice/F1, and pixel accuracy.',
      'Goal: Reducing annotation overhead in geospatial segmentation.',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    code: 'A',
    title: 'AI & Machine Learning',
    featured: false,
    skills: [
      'Deep Learning',
      'Machine Learning',
      'Computer Vision',
      'Image Processing',
      'CNNs',
      'Vision Transformers',
      'Image Classification',
      'Semantic Segmentation',
      'Multi-Task Learning',
      'NLP',
      'LLMs',
      'RAG',
      'AI Agents',
      'Model Optimization',
    ],
  },
  {
    code: 'B',
    title: 'Data Science & Analytics',
    featured: false,
    skills: [
      'Python',
      'NumPy',
      'Pandas',
      'Exploratory Data Analysis',
      'Data Preprocessing',
      'Feature Engineering',
      'Statistical Analysis',
      'Data Visualization',
      'Predictive Modeling',
      'Model Evaluation',
    ],
  },
  {
    code: 'C',
    title: 'Backend & AI Engineering',
    featured: false,
    skills: [
      'Python',
      'FastAPI',
      'REST APIs',
      'Laravel',
      'PHP',
      'SQL',
      'Firebase',
      'Vector Databases',
      'AI Integration',
    ],
  },
  {
    code: 'D',
    title: 'Frontend & Mobile Development',
    featured: false,
    skills: [
      'Flutter',
      'Dart',
      'React',
      'JavaScript',
      'HTML',
      'CSS',
      'Responsive Web Development',
    ],
  },
  {
    code: 'E',
    title: 'Tools & Engineering Practices',
    featured: false,
    skills: [
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'CI/CD',
      'Model Deployment',
      'API Integration',
    ],
  },
];
