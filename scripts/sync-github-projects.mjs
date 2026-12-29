import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import prettier from 'prettier';

const GITHUB_USER = process.env.GITHUB_USER || 'tuannm3812';
const TOKEN = process.env.GITHUB_TOKEN;
const OUTPUT_PATH = new URL('../src/data/githubProjects.ts', import.meta.url);
const RESUME_PATH = new URL('../src/data/resume.ts', import.meta.url);
const IGNORED_REPOS = new Set(
  (process.env.GITHUB_PROJECT_IGNORE || '')
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)
);

async function fetchRepos(page = 1, repos = []) {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&page=${page}&sort=updated&type=owner`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {})
      }
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`);
  }

  const pageRepos = await response.json();
  const nextRepos = [...repos, ...pageRepos];
  return pageRepos.length === 100 ? fetchRepos(page + 1, nextRepos) : nextRepos;
}

export function getCuratedGithubLinks(resumeSource) {
  return new Set(
    [...resumeSource.matchAll(new RegExp(`https://github\\.com/${GITHUB_USER}/[^"',\\s]+`, 'g'))].map(
      ([url]) => url.replace(/\/$/, '')
    )
  );
}

export function toTitle(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace(/\bAi\b/g, 'AI')
    .replace(/\bNlp\b/g, 'NLP')
    .replace(/\bElt\b/g, 'ELT')
    .replace(/\bCsiro\b/g, 'CSIRO')
    .replace(/\bRogii\b/g, 'ROGII')
    .replace(/\bNeurogolf\b/g, 'NeuroGolf')
    .replace(/\bNfl\b/g, 'NFL')
    .replace(/\bS6e4\b/g, 'S6E4')
    .replace(/\bS6e5\b/g, 'S6E5')
    .replace(/\bS6e6\b/g, 'S6E6')
    .replace(/\bS6e7\b/g, 'S6E7')
    .replace(/\bS6e8\b/g, 'S6E8')
    .replace(/\bS6e9\b/g, 'S6E9')
    .replace(/\bS6e10\b/g, 'S6E10')
    .replace(/\bRsna\b/g, 'RSNA')
    .replace(/\bUnsw\b/g, 'UNSW')
    .replace(/\bUts\b/g, 'UTS')
    .replace(/\bAisoc\b/g, 'AiSoc')
    .replace(/\bF1\b/g, 'F1')
    .replace(/\bFaostat\b/g, 'FAOSTAT')
    .replace(/\bYoutube\b/g, 'YouTube')
    .replace(/\bFoodlens\b/g, 'FoodLens')
    .replace(/\bImage2biomass\b/g, 'Image2Biomass')
    .replace(/\bMulti Class\b/g, 'Multi-Class');
}

export function inferCategory(repo) {
  const text = `${repo.name} ${repo.description || ''}`.toLowerCase();

  if (/kaggle|playground|competition|catboost|lightgbm|biomass|irrigation|pit-stop|pit stop/.test(text)) {
    return 'Machine Learning & Kaggle';
  }

  if (/(bird|vision|image|caption|computer vision|deep learning|pytorch|cnn|lstm)/.test(text)) {
    return 'Deep Learning & Vision';
  }

  if (/(solana|forecast|price|time-series|time series|mlops|fastapi)/.test(text)) {
    return 'MLOps & Forecasting';
  }

  if (/(nlp|text|sql|agent|llm|generative|prompt|transformer|token|transcript)/.test(text)) {
    return 'AI Agents & LLM Products';
  }

  if (/(elt|warehouse|airflow|dbt|dashboard|analytics|faostat|data|pipeline)/.test(text)) {
    return 'Data Engineering & Analytics';
  }

  return 'AI Agents & LLM Products';
}

export function inferStack(repo) {
  const text = `${repo.name} ${repo.description || ''} ${repo.homepage || ''}`.toLowerCase();
  const stack = [];

  if (/pyspark|spark/.test(text)) stack.push('PySpark');
  if (/databricks/.test(text)) stack.push('Databricks');
  if (/delta lake|delta/.test(text)) stack.push('Delta Lake');
  if (/snowflake/.test(text)) stack.push('Snowflake');
  if (/streamlit/.test(text)) stack.push('Streamlit');
  if (/fastapi/.test(text)) stack.push('FastAPI');
  if (/react|vite/.test(text)) stack.push('React');
  if (/typescript/.test(text)) stack.push('TypeScript');
  if (/tailwind/.test(text)) stack.push('Tailwind CSS');
  if (/scikit-learn|sklearn/.test(text)) stack.push('Scikit-learn');
  if (/catboost/.test(text)) stack.push('CatBoost');
  if (/lightgbm/.test(text)) stack.push('LightGBM');
  if (/joblib/.test(text)) stack.push('joblib');
  if (/pytorch|torch/.test(text)) stack.push('PyTorch');
  if (/keras|jax/.test(text)) stack.push('Keras/JAX');
  if (/airflow/.test(text)) stack.push('Airflow');
  if (/dbt/.test(text)) stack.push('dbt');
  if (/bigquery|gcp|google cloud/.test(text)) stack.push('GCP');
  if (/api/.test(text)) stack.push('API');
  if (/plotly/.test(text)) stack.push('Plotly');
  if (/llm|agent|gemini|prompt/.test(text)) stack.push('LLMs');
  if (/gemini/.test(text)) stack.push('Gemini API');
  if (/nlp|text|token|transformer/.test(text)) stack.push('NLP');
  if (repo.language && !['Jupyter Notebook', 'Python'].includes(repo.language)) {
    stack.push(repo.language);
  }

  return [...new Set(stack)].slice(0, 6);
}

export function getDemoUrl(repo) {
  const homepage = repo.homepage?.trim();
  if (!homepage) return undefined;
  return /^https?:\/\//.test(homepage) ? homepage : `https://${homepage}`;
}

const PROJECT_COPY_OVERRIDES = {
  // Curated in src/data/resume.ts as 'Sydney Transit Live Lakehouse'; this entry
  // only keeps the placeholder guard green when the repo is synced.
  'sydney-transit-lakehouse': {
    title: 'Sydney Transit Live Lakehouse',
    category: 'Data Engineering & Analytics',
    impact: 'Live lakehouse on Transport for NSW real-time feeds',
    stack: ['Python', 'AWS EC2', 'Docker', 'Apache Iceberg', 'DuckDB', 'dbt'],
    points: [
      'Built a live lakehouse on Transport for NSW real-time feeds for buses, trains, metro, light rail and ferries: an always-on collector on AWS, replayable raw snapshots and Apache Iceberg tables.',
      'Judged 490,857 trips to show which scheduled ones went missing from the live feed (400) and where buses bunch (27,076 events), on a live public dashboard with a plain-English analyst that writes the SQL.'
    ]
  },
  'NYC-Taxi-Databricks': {
    category: 'Data Engineering & Analytics',
    impact: 'Databricks lakehouse analytics for NYC taxi trips',
    stack: ['PySpark', 'Databricks', 'Delta Lake', 'Spark SQL', 'Ridge Regression'],
    points: [
      'Built a Databricks lakehouse workflow for large-scale NYC green and yellow taxi trip analytics, borough-level business questions, and fare prediction modeling.',
      'Applied PySpark, Spark SQL, Delta Lake curation, schema harmonization, trip feature engineering, quality filtering, ridge regression, segment diagnostics, and reusable artifacts.'
    ]
  },
  'Deep-Learning-Group-10': {
    impact: 'Deep learning notebook workspace for group experimentation',
    points: [
      'Maintained a Jupyter-based deep learning project workspace for collaborative model experimentation and analysis.',
      'Kept as supporting academic evidence while higher-signal portfolio cards focus on documented, reproducible repos.'
    ]
  },
  'kaggle-birdclef-2026': {
    title: 'Kaggle BirdCLEF 2026',
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle BirdCLEF 2026 audio classification baseline and Google Perch v2 feature extraction workflow',
    stack: ['EfficientNet-B0', 'Google Perch v2', 'PyTorch', 'Audio ML', 'EDA', 'Training Utilities'],
    points: [
      'Built a Kaggle BirdCLEF 2026 competition workspace for identifying wildlife species from Pantanal audio recordings.',
      'Applied EfficientNet-B0 fine-tuning, Google Perch v2 embeddings, audio data preparation, and reusable training pipelines.'
    ]
  },
  'kaggle-csiro-image2biomass': {
    title: 'Kaggle CSIRO Image2Biomass',
    category: 'Machine Learning & Kaggle',
    impact: 'Pasture biomass prediction workflow with grouped validation and embedding experiments',
    stack: ['ExtraTrees', 'HistGradientBoosting', 'GroupKFold', 'EfficientNet-B0', 'PCA', 'Constraint Checks'],
    points: [
      'Built a CSIRO Image2Biomass competition workflow for pasture biomass prediction using image metadata, color features, and submission-ready post-processing.',
      'Applied grouped validation, ExtraTrees and HistGradientBoosting sweeps, OOF blending, EfficientNet-B0 embedding probes, PCA experiments, and biomass constraint checks.'
    ]
  },
  'kaggle-maze-crawler': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle simulation agent with replay-driven BFS experiments',
    stack: ['Jump BFS', 'Wall Memory', 'Danger Gating', 'Simulation/RL', 'Replay Analysis'],
    points: [
      'Built a Kaggle Maze Crawler workflow for turn-based maze navigation, simulation review, agent iteration, and Kaggle-safe submission generation.',
      'Applied jump-preferred BFS, known-wall memory, mirrored-wall inference, active scout replacement, south-bound danger gating, and replay diagnostics.'
    ]
  },
  'kaggle-ROGII-Wellbore-Geology-Prediction': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle wellbore TVT reconstruction with Beam/PF trajectory modeling',
    stack: ['Beam Search', 'Particle Filter', 'LightGBM', 'CatBoost', 'Artifact Replay', 'Masked Validation'],
    points: [
      'Built a ROGII Wellbore Geology workflow for reconstructing hidden TVT trajectories from horizontal wells, paired typewells, and gamma-ray log signals.',
      'Applied held-out-well masked-tail validation, typewell GR alignment, feature-tree residuals, spatial formation imputation, Beam/PF trajectory candidates, and artifact replay.'
    ]
  },
  'kaggle-neurogolf-2026': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle NeuroGolf 2026 ARC-style solver and ONNX submission workflow',
    stack: ['ONNX', 'ARC Solvers', 'Connected Components', 'One-Hot Tensors', 'Rule Diagnostics'],
    points: [
      'Built a NeuroGolf 2026 workflow for ARC-style grid reasoning, task profiling, solver routing, and ONNX submission packaging.',
      'Applied shape and palette diagnostics, connected-component analysis, same-shape and shape-changing solver queues, static one-hot tensors, and solved-task manifests.'
    ]
  },
  'kaggle-nfl-player-contact-detection': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle NFL contact-detection workflow for player-safety analytics',
    stack: ['LightGBM', 'Tracking Features', 'Helmet Features', 'Temporal Smoothing', 'Video Probes'],
    points: [
      'Built an NFL player-contact detection workflow for identifying player-player and player-ground contact from tracking data, labels, helmet boxes, and video context.',
      'Applied game-play grouped validation, distance and motion features, type-specific contact modeling, temporal smoothing, blended LightGBM models, and helmet-derived video feature probes.'
    ]
  },
  'kaggle-orbit-wars': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle simulation agent for orbital strategy and replay-driven iteration',
    stack: ['Simulation/RL', 'Orbital Mechanics', 'Strategy Agents', 'BFS', 'Replay Analysis'],
    points: [
      'Built a Kaggle Orbit Wars simulation agent for turn-based orbital strategy, combining deterministic solvers with rule-based heuristics and submission-ready packaging.',
      'Applied orbital physics modeling, BFS-based path planning, agent iteration from replay diagnostics, and Kaggle-safe submission generation workflows.'
    ]
  },
  'kaggle-s6e4-predict-irrigation-need': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle Playground S6E4 irrigation-need prediction workflow',
    stack: ['CatBoost', 'Stratified CV', 'Model Diagnostics', 'Feature Interactions', 'Class Weighting', 'EDA Diagnostics'],
    points: [
      'Built a Kaggle Playground irrigation-need prediction workflow for classifying crop water demand from agronomic and weather-style tabular features.',
      'Applied CatBoost tuning, stratified validation, agronomic interaction features, threshold features, class-weight experiments, feature importance review, and reusable submission validation.'
    ]
  },
  'kaggle-s6e5-predict-f1-pit-stops': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle F1 pit-stop prediction with model diagnostics',
    stack: ['LightGBM', 'XGBoost', 'CatBoost', 'Stratified CV', 'Calibration', 'Feature Engineering'],
    points: [
      'Built a Kaggle F1 pit-stop prediction workflow for estimating next-lap pit probability from race, stint, tyre, lap-time, and position context.',
      'Applied race-context feature engineering, stratified validation, LightGBM tuning, XGBoost and CatBoost challenger checks, calibration diagnostics, and race-level error review.'
    ]
  },
  'kaggle-s6e6-predicting-stellar-class': {
    title: 'Kaggle S6E6 Predicting Stellar Class',
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle stellar-object classification with probability stacking and threshold calibration',
    stack: ['Probability Stacking', 'Threshold Calibration', 'Nelder-Mead', 'Ensembling', 'Astronomical Data'],
    points: [
      'Built a Kaggle Playground stellar class prediction workflow for classifying stars, galaxies, and quasars from spectroscopic and photometric survey features.',
      'Applied multi-model probability stacking, Nelder-Mead threshold calibration, public-consensus hybrid blending, astronomical feature review, and reusable submission validation.'
    ]
  },
  'foodlens-calibrated-food-recognition': {
    title: 'FoodLens: Calibrated Food Recognition',
    category: 'Deep Learning & Vision',
    impact: 'Full-stack food recognition app with confidence-based routing and FastAPI + React delivery',
    stack: ['ResNet50', 'PyTorch', 'FastAPI', 'React', 'Calibration', 'Multi-food Detection'],
    points: [
      'Built FoodLens, a calibrated Food-101 recognition system with confidence-based decision routing, multi-food crop detection, and image, video, and URL analysis workflows.',
      'Applied PyTorch ResNet50 fine-tuning, temperature scaling calibration, confidence-gated routing, FastAPI serving, and React interface delivery.'
    ]
  },
  'multi-class-food-recognition': {
    category: 'Deep Learning & Vision',
    impact: 'Food-101 image classification with transfer learning and model diagnostics',
    stack: ['ResNet50', 'ConvNeXt-Tiny', 'EfficientNet-B0', 'PyTorch', 'Calibration'],
    points: [
      'Built a Food-101 image classification workflow for fine-grained food recognition across visually similar dish categories and ranked prediction use cases.',
      'Applied ResNet50 fine-tuning, modern backbone comparison, stratified evaluation, augmentation, label smoothing, calibration analysis, hard-class review, and deterministic inference packaging.'
    ]
  },
  'ScriptClean-AI': {
    category: 'AI Agents & LLM Products',
    impact: 'Transcript-to-study-guide app powered by Gemini',
    stack: ['React', 'TypeScript', 'Gemini API', 'Transcript Processing', 'Rich Text Export'],
    points: [
      'Built a transcript-to-study-guide app for converting raw YouTube lecture transcripts into structured study notes and learning materials.',
      'Applied React, TypeScript, Tailwind, Gemini prompting, speaker structure, topic headers, bilingual vocabulary support, and rich-text export for Docs or Word workflows.'
    ]
  },
  'sydney-rainfall-forecasting': {
    category: 'MLOps & Forecasting',
    impact: 'Live Streamlit dashboard for Sydney rainfall forecasts',
    stack: ['Open-Meteo', 'Scikit-learn', 'joblib', 'Streamlit', 'Forecasting'],
    points: [
      'Built a Sydney rainfall forecasting app with Open-Meteo observations, scikit-learn models, joblib artifacts, and Streamlit delivery.',
      'Applied future-weather target handling, feature-order checks, model metadata, and dashboard-ready inference validation.'
    ]
  },
  'uts-techfest-2026-genai-hackathon': {
    title: 'UTS Tech Festival 2026 GenAI Hackathon',
    category: 'AI Agents & LLM Products',
    impact: 'Resilient infrastructure, smart intersection, and autonomous worksite solutions for civil & environmental engineering challenges',
    stack: ['Generative AI', 'Austroads Smart Intersection', 'Sustainable Asphalt', 'Telemetry & Fleet Spec', 'Prompt Engineering', 'Project Strategy'],
    points: [
      'Developed comprehensive technical submissions for three engineering scenarios: LEGO resilient infrastructure, a Caterpillar/WesTrac future worksite fleet spec, and an Austroads-aligned smart intersection.',
      'Applied generative AI prompting strategy, adaptive signal logic design, sustainable mix design, telemetry planning, and automated HTML/PDF document compilation.'
    ]
  },
  'youtube-trending-snowflake-lakehouse': {
    title: 'YouTube Trending Snowflake Lakehouse',
    category: 'Data Engineering & Analytics',
    impact: 'Snowflake pipeline for multi-country YouTube trends',
    stack: ['Snowflake', 'API Ingestion', 'SQL Analytics', 'Data Modeling'],
    points: [
      'Built a Snowflake analytics workflow for ingesting, cleaning, and analyzing multi-country YouTube Trending data.',
      'Applied API ingestion, SQL-based data modeling, repeatable trend analysis, country-level comparisons, and warehouse-ready documentation.'
    ]
  },
  'CircleU': {
    category: 'AI Agents & LLM Products',
    impact: 'Privacy-first iOS reflection journal with ambient voice check-ins and AI emotional analysis',
    stack: ['SwiftUI', 'Apple Intelligence', 'Firebase', 'Speech Framework', 'LLM Schemas'],
    points: [
      'Built CircleU, a privacy-first iOS reflection and support circles application featuring ambient voice journaling and speech-to-text integration using Apple\'s native Speech framework.',
      'Implemented cognitive extraction for emotions and automated Daily Growth Quests using LLM schemas and Apple Intelligence, backed by firewalled Firestore group sharing.'
    ]
  },
  'kaggle-ai-agent-security': {
    title: 'Kaggle AI Agent Security',
    category: 'Machine Learning & Kaggle',
    impact: 'Adversarial attack algorithms for multi-step tool failures in LLM agents',
    stack: ['Python', 'Adversarial Prompting', 'Tool Injection', 'Replay Manifests', 'Jupyter'],
    points: [
      'Developed attack algorithms for the Kaggle AI Agent Security competition to identify reproducible, multi-step failures in tool-using LLM agents.',
      'Mapped agent policy and tool failure surfaces, replicated the local evaluation environment, and implemented manifest tracking to log and validate deterministic attacks.'
    ]
  },
  'kaggle-s6e7-predicting-student-health-risk': {
    title: 'Kaggle S6E7 Predicting Student Health Risk',
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle Playground S6E7 student health-risk classification with class-balanced gradient boosting ensembles',
    stack: ['LightGBM', 'XGBoost', 'Class-Balanced Ensembling', 'Categorical Encoding', 'OOF Blending', 'Experiment Ledger'],
    points: [
      'Built a Kaggle Playground S6E7 workflow for predicting student health risk from sleep, activity, stress, diet, and lifestyle survey features.',
      'Applied domain-ordered categorical encoding, class-balanced LightGBM and XGBoost ensembling, OOF probability blending, and a documented experiment ledger for leaderboard decisions.'
    ]
  },
  'kaggle-biohub-cell-tracking-during-development': {
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle Biohub 3D cell-tracking workflow combining a detect-and-link pipeline with a custom graph-repair stage',
    stack: ['TemporalUNet3D', 'Cross-Attention Transformer', 'ILP Graph Optimization', 'Graph Repair', '3D Cell Tracking'],
    points: [
      'Built a Kaggle Biohub Cell Tracking workflow for detecting and linking cells across 3D+time zebrafish embryo microscopy video as a genuine code-competition submission.',
      'Applied a TemporalUNet3D center-detection and cross-attention node-transformer pipeline with ILP graph optimization, plus a custom short-track pruning and gap-recovery repair stage validated through iterative experiment logging.'
    ]
  },
  'kaggle-pokemon-tcg-ai-battle': {
    title: 'Kaggle Pokémon TCG AI Battle',
    category: 'Machine Learning & Kaggle',
    impact: 'Gaussian skill simulation agent and self-play evaluation for Pokémon TCG',
    stack: ['Python', 'Simulator Ingestion', 'Gaussian Skill Estimator', 'Self-play Evaluation', 'EDA'],
    points: [
      'Built a legal decision agent and optimized 60-card decks for the Kaggle Pokémon TCG AI Battle simulation competition.',
      'Established an offline self-play evaluation framework using win/draw/loss tracking, Gaussian skill uncertainty estimates, and action-sequence experiment logging to screen policy changes.'
    ]
  },
  'kaggle-rsna-knee-abnormality-detection': {
    title: 'Kaggle RSNA Knee Abnormality Detection',
    category: 'Machine Learning & Kaggle',
    impact: 'Multimodal knee MRI workflow pairing DICOM series with free-text radiology reports for multi-label abnormality detection',
    stack: ['DICOM I/O', 'Multimodal ML', 'Weak Labeling', 'Macro AUC', 'Medical Imaging', 'Study-Level Datasets'],
    points: [
      'Built a Kaggle RSNA Knee Abnormality workflow for predicting twelve clinical knee MRI findings, spanning ligament and meniscus injury, osteoarthritis, effusion, and fracture, across a multi-terabyte-scale DICOM and report corpus.',
      'Applied tested DICOM ingestion, report-derived weak-label mining, study-level dataset assembly, macro-AUC evaluation, and a documented weak-label go/no-go review before committing to a modeling phase.'
    ]
  },
  'kaggle-s6e9-predicting-electric-vehicle-purchases': {
    title: 'Kaggle S6E9 Predicting Electric Vehicle Purchases',
    category: 'Machine Learning & Kaggle',
    impact:
      'Kaggle Playground S6E9 EV-purchase classification where one diagnostic beat nine tuning steps combined',
    stack: [
      'Target Encoding',
      'ROC AUC',
      'Fixed-Fold OOF',
      'Paired-Bootstrap Gates',
      'Seed Averaging',
      'Experiment Ledger',
    ],
    points: [
      'Built a Kaggle Playground S6E9 workflow predicting EV purchase intent across 669k training rows, reaching 0.94570 public AUC through ten gated experiments and a bit-identical reproduction run.',
      'Diagnosed that the nominally numeric columns were value identities rather than magnitudes, and target-encoding them added +0.00337 AUC \u2014 five times the combined gain of the other nine experiments \u2014 with every run, kept or rejected, recorded against a gate predeclared before execution.',
    ],
  },
  'kaggle-s6e10-predicting-airline-satisfaction': {
    title: 'Kaggle S6E10 Predicting Airline Satisfaction',
    category: 'Machine Learning & Kaggle',
    impact:
      'Kaggle Playground S6E10 airline-satisfaction classification with a predeclared promotion gate between LightGBM and CatBoost',
    stack: ['LightGBM', 'CatBoost', 'ROC AUC', 'Stratified K-Fold', 'OOF Alignment', 'Experiment Ledger'],
    points: [
      'Built a Kaggle Playground S6E10 workflow predicting airline-satisfaction probability across 699,635 training rows, reaching 0.95790 public ROC AUC with a LightGBM champion.',
      'Promoted LightGBM over a CatBoost baseline on a predeclared 0.0005 mean paired-fold AUC gap (actual 0.000633), then held the champion after two further LightGBM arms, zero-value indicators and a 2,000-tree budget, both failed to clear the same bar.',
    ],
  },
  'kaggle-s6e8-predicting-smartphone-addiction': {
    title: 'Kaggle S6E8 Predicting Smartphone Addiction',
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle Playground S6E8 behavioural risk classification with a gated model-promotion workflow',
    stack: ['LightGBM', 'CatBoost', 'HistGradientBoosting', 'Stratified CV', 'Paired Bootstrap', 'OOF Alignment'],
    points: [
      'Built a Kaggle Playground S6E8 workflow for predicting smartphone addiction from behavioural and usage survey features.',
      'Applied fixed-fold OOF alignment across candidate models, a budget-matched LightGBM, CatBoost, and HistGradientBoosting search, and paired-bootstrap promotion gates that also justified stopping ensemble work when candidate correlation failed a predeclared diversity bar.'
    ]
  },
  'kaggriculture': {
    title: 'Kaggriculture Farm Economy Agent',
    category: 'Machine Learning & Kaggle',
    impact: 'Kaggle featured-competition simulation agent for a two-player farm economy, iterated behind statistical promotion gates',
    stack: ['Simulation Agents', 'Task Scheduling', 'Economy Modeling', 'Paired Evaluation', 'Confidence Intervals', 'Agent Packaging'],
    points: [
      'Built a Kaggriculture competition agent for a two-player farm-economy simulation, combining a tested economy-math library with a multi-tile task scheduler, daily hiring, and bounded multi-unit assignment.',
      'Applied local tournament self-play, paired evaluation with Hoeffding confidence intervals as an explicit promotion gate, a versioned agent-iteration log recording non-promotions, and reproducible submission packaging.'
    ]
  },
  'unsw-aisoc-hack-2026': {
    title: 'Spatial Brain: UNSW AiSoc Hackathon 2026',
    category: 'AI Agents & LLM Products',
    impact: 'Shared semantic canvas where a Mistral agent roster turns cross-disciplinary artifacts into linked, reviewable context',
    stack: ['Mistral AI', 'Multi-Agent Roster', 'OCR Ingestion', 'MCP Tools', 'Knowledge Graph', 'Jira Integration'],
    points: [
      'Built Spatial Brain for the UNSW AiSoc, Atlassian, and Mistral hackathon: a shared canvas that ingests PDFs, whiteboard photos, and spreadsheets as typed nodes so multi-disciplinary teams keep the reasoning behind each handoff.',
      'Applied a Mistral specialist agent roster across sense, present, align, and review workflows, with OCR and multimodal ingest, human-in-the-loop promotion of candidates, MCP tool exposure, and Jira outbound integration.'
    ]
  },
  'unsw-ma-hackathon-2026': {
    title: 'UNSW MA Hackathon 2026',
    category: 'Data Engineering & Analytics',
    impact: 'Prosocial crowdfunding analysis predicting Kiva micro-lending funding speeds',
    stack: ['Python', 'NLP Text Framing', 'Feature Engineering', 'Ridge Regression', 'Random Forest'],
    points: [
      'Analyzed loan-level Kiva data (2016-2025) for the UNSW Marketing Analytics Hackathon to identify drivers of prosocial crowdfunding speed in subsistence markets.',
      'Engineered NLP text-framing metrics on borrower narratives, borrower demographics, and repayment interval features, training Ridge and Random Forest pipelines.'
    ]
  },
  'uts-mdsi': {
    title: 'UTS MDSI LLM Wiki',
    category: 'AI Agents & LLM Products',
    impact: 'Curated LLM-ready markdown knowledge base for Master of Data Science course materials',
    stack: ['Markdown', 'Obsidian/Vault', 'Course Synthesis', 'Prompt Engineering'],
    points: [
      'Built a persistent course-material knowledge vault (UTS MDSI LLM Wiki) spanning multiple semesters, optimized for LLM tutor ingestion and assignment review.',
      'Structured markdown subject guides, assessment calendars, and prompt libraries covering Machine Learning, Big Data, Applied NLP, and Decision Support systems.'
    ]
  },
  FarmLens: {
    title: 'FarmLens: NSW Crop Suitability Explorer',
    category: 'Data Engineering & Analytics',
    impact: 'Explainable crop suitability screening for NSW land, built on eight open climate, soil and imagery sources',
    stack: ['Python', 'Leaflet', 'Open-Meteo', 'CSIRO SLGA Soil', 'NSW Spatial Imagery', 'FAO EcoCrop', 'Streamlit'],
    points: [
      'Built a map-first land explorer that pulls ten years of climate, a seven-day forecast, modelled Australian soil and dated aerial imagery for any NSW point, then scores up to three crop candidates against 15 sourced crop profiles with visible per-factor reasons.',
      'Designed the scoring as a transparent screening index with centralized weights, source-linked NSW agronomy checks and an optional LLM guide (Finn) that explains but never sets the scores; tested offline with saved fixtures and blocked live HTTP in CI.'
    ]
  },
  'ms-pl-insidethegame-2026': {
    title: 'Half-time Briefing: Microsoft x Premier League Hackathon',
    category: 'AI Agents & LLM Products',
    impact: 'Multi-agent football briefing on Microsoft Agent Framework that turns match events into coaching calls and fan stories',
    stack: ['Microsoft Agent Framework', 'Azure AI Foundry', 'FastAPI', 'MCP', 'Expected Threat (xT)', 'Azure Container Apps'],
    points: [
      'Built a stats -> tactics -> explainer -> coach/fan -> overlay agent pipeline for the Microsoft x Premier League Inside the Game hackathon, computing xG, expected threat, PPDA and momentum in code so model-backed agents only explain and decide.',
      'Guarded every model reply against hallucinated numbers with rule-based fallbacks, exposed the match tools over MCP, and shipped a single container to Azure Container Apps with keyless managed-identity auth; 39 offline tests.'
    ]
  }
};

// Fallback copy used when a repo has no PROJECT_COPY_OVERRIDES entry. These are
// placeholders, not publishable copy: a card still wearing any of them reached
// the card generator without a human writing for it. Named here (rather than
// inlined below) so findPlaceholderProjects can detect them without the two
// definitions drifting apart. See findPlaceholderProjects.
export const FALLBACK_STACK = ['GitHub', 'Project'];
export const FALLBACK_IMPACT = (repo) =>
  `Public ${repo.language || 'technical'} project from GitHub`;
export const FALLBACK_POINT_NO_DESCRIPTION = (repo) =>
  `Public repository for ${toTitle(repo.name)}, maintained on GitHub.`;
export const FALLBACK_POINT_DEMO =
  'Includes a live project link from the repository homepage metadata.';
export const FALLBACK_POINT_NO_DEMO =
  'Maintained as a public GitHub project and ready for deeper portfolio documentation.';

export function buildProject(repo) {
  const stack = inferStack(repo);
  const description = repo.description?.trim();
  const demo = getDemoUrl(repo);
  const copy = PROJECT_COPY_OVERRIDES[repo.name];

  return {
    title: copy?.title || toTitle(repo.name),
    category: copy?.category || inferCategory(repo),
    github: repo.html_url,
    ...(demo ? { demo } : {}),
    impact: copy?.impact || description || FALLBACK_IMPACT(repo),
    stack: copy?.stack || (stack.length ? stack : [...FALLBACK_STACK]),
    points:
      copy?.points || [
        description
          ? description.replace(/\s+/g, ' ')
          : FALLBACK_POINT_NO_DESCRIPTION(repo),
        demo ? FALLBACK_POINT_DEMO : FALLBACK_POINT_NO_DEMO
      ]
  };
}

// Guard against the failure mode that has now reached production twice: the
// weekly workflow syncs a repo that has no override entry, and the placeholder
// copy is committed to main and deployed with no human in the loop. Reports the
// reasons rather than a bare boolean so the CI log names what to fix.
export function findPlaceholderProjects(projects) {
  return projects
    .map((project) => {
      const reasons = [];
      const [firstPoint, secondPoint] = project.points;

      if (
        project.stack.length === FALLBACK_STACK.length &&
        project.stack.every((item, index) => item === FALLBACK_STACK[index])
      ) {
        reasons.push(
          `placeholder stack ${JSON.stringify(FALLBACK_STACK)} (inferStack matched nothing, no stack override)`
        );
      }
      if (/^Public .+ project from GitHub$/.test(project.impact)) {
        reasons.push('placeholder impact (repo has no description)');
      }
      if (firstPoint === project.impact) {
        reasons.push('points[0] duplicates impact verbatim');
      }
      if (/^Public repository for .+, maintained on GitHub\.$/.test(firstPoint)) {
        reasons.push('placeholder points[0]');
      }
      if (secondPoint === FALLBACK_POINT_DEMO || secondPoint === FALLBACK_POINT_NO_DEMO) {
        reasons.push('placeholder points[1]');
      }

      return { title: project.title, github: project.github, reasons };
    })
    .filter((result) => result.reasons.length > 0);
}

async function serializeProjects(projects) {
  const source = `import type { Project } from './resume';

// Auto-generated by scripts/sync-github-projects.mjs.
// Curated projects in resume.ts take priority when GitHub URLs overlap.
export const githubProjects: Project[] = ${JSON.stringify(projects, null, 2)};
`;

  // JSON.stringify always emits double-quoted keys/strings, which fails this
  // repo's single-quote Prettier/ESLint rule. Format through the project's
  // own .prettierrc before writing so the generated file always matches
  // hand-written style, instead of failing CI's lint step.
  const filepath = fileURLToPath(OUTPUT_PATH);
  const config = (await prettier.resolveConfig(filepath)) || {};
  return prettier.format(source, { ...config, filepath });
}

async function main() {
  const resumeSource = await readFile(RESUME_PATH, 'utf8');
  const curatedGithubLinks = getCuratedGithubLinks(resumeSource);
  const repos = await fetchRepos();

  const projects = repos
    .filter((repo) => !repo.private)
    .filter((repo) => !repo.fork)
    .filter((repo) => !repo.archived)
    .filter((repo) => !repo.disabled)
    .filter((repo) => repo.size > 0)
    .filter((repo) => repo.name.toLowerCase() !== GITHUB_USER.toLowerCase())
    .filter((repo) => !IGNORED_REPOS.has(repo.name))
    .filter((repo) => !curatedGithubLinks.has(repo.html_url.replace(/\/$/, '')))
    .map(buildProject)
    .sort((a, b) => a.title.localeCompare(b.title));

  // Written before the guard runs, so a failing sync still leaves an inspectable
  // diff to work from rather than only an error message.
  await writeFile(OUTPUT_PATH, await serializeProjects(projects), 'utf8');
  console.log(`Synced ${projects.length} generated GitHub project(s).`);

  const placeholders = findPlaceholderProjects(projects);
  if (placeholders.length > 0) {
    console.error(
      `\n${placeholders.length} generated card(s) still carry placeholder copy:\n`
    );
    for (const { title, github, reasons } of placeholders) {
      console.error(`  ${title}  (${github})`);
      for (const reason of reasons) {
        console.error(`    - ${reason}`);
      }
    }
    console.error(
      '\nAdd a PROJECT_COPY_OVERRIDES entry for each repo above. inferStack() reads\n' +
        'only the repo name, description and homepage - never topics - so a richer\n' +
        'description may help, but an override is the reliable fix. The generated\n' +
        'file has been written, so the diff is there to review, but it must not be\n' +
        'published as-is.\n'
    );
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
