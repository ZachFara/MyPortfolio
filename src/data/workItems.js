/**
 * @typedef {object} WorkLinks
 * @property {string} github
 * @property {string | null} paper
 * @property {string | null} blog
 * @property {string | null} demo
 */

/**
 * @typedef {object} WorkItem
 * @property {string} num
 * @property {string} cat
 * @property {string} title
 * @property {string} desc
 * @property {string} tech
 * @property {string} lang
 * @property {string} repo GitHub "owner/name"; the build-time sync script reads this
 * @property {string} image
 * @property {string} [imageAttribution]
 * @property {'contain'} [imageFit]
 * @property {WorkLinks} links
 */

/** @type {WorkItem[]} */
const WORK = [
  {
    num: '01',
    cat: 'Robotics',
    title: 'SkySearch UAVs',
    desc: 'Open-source, multi-modal autonomous drone search with open-vocabulary target identification driven by multimodal LLMs. My MS thesis; 95% live-flight success.',
    tech: 'Python · Computer Vision · MLLM · DJI Tello',
    lang: 'Python',
    repo: 'ZachFara/SkySearch',
    image: 'images/skysearch-local.png',
    links: {
      github: 'https://github.com/ZachFara/SkySearch',
      paper: 'https://github.com/ZachFara/skysearch-paper/releases/latest/download/skysearch.pdf',
      blog: null,
      demo: null,
    },
  },
  {
    num: '02',
    cat: 'Generative AI',
    title: 'Denoising Diffusion Models',
    desc: 'Improving denoising-diffusion image generation through optimized noise scheduling for adversarial purification.',
    tech: 'PyTorch · Diffusion Models',
    lang: 'Python',
    repo: 'ZachFara/Penn-State-REU-2021-DenoisingDiffusionForAdversarialPurification',
    image: 'images/diffusion-noise.webp',
    imageAttribution:
      'Stable Diffusion visualization from https://medium.com/@ps.cs.engg/getting-started-with-stable-diffusion-535648ac0ce2',
    links: {
      github:
        'https://github.com/ZachFara/Penn-State-REU-2021-DenoisingDiffusionForAdversarialPurification',
      paper: null,
      blog: null,
      demo: null,
    },
  },
  {
    num: '03',
    cat: 'Machine Learning',
    title: 'Predicting COVID-19 Length of Stay',
    desc: 'Neural-network length-of-stay prediction on high-dimensional EHR data, and the basis of an IEEE Big Data conference paper.',
    tech: 'ANN · SMOTE · Bayesian Optimization',
    lang: 'Python',
    repo: 'ZachFara/Oversampling-Techniques-for-Predicting-COVID-19-Patient-Length-of-Stay',
    image: 'images/covid-transparent.png',
    imageFit: 'contain',
    links: {
      github:
        'https://github.com/ZachFara/Oversampling-Techniques-for-Predicting-COVID-19-Patient-Length-of-Stay',
      paper: 'https://arxiv.org/abs/2511.15048',
      blog: null,
      demo: null,
    },
  },
  {
    num: '04',
    cat: 'Distributed Systems',
    title: 'Autonomous Weather Trading',
    desc: 'A multi-server platform that simulates a trading environment and trades commodities on weather-derived signals.',
    tech: 'Distributed Systems · Signals',
    lang: 'Python',
    repo: 'ZachFara/RealTime-AutonamousWeatherTrading',
    image: 'images/distributed-computing.png',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/ZachFara/RealTime-AutonamousWeatherTrading',
      paper: null,
      blog: null,
      demo: null,
    },
  },
  {
    num: '05',
    cat: 'Generative AI',
    title: 'Chartwell Insurance Assistant',
    desc: 'A production RAG-powered email-automation assistant that answers Chartwell’s most frequent support questions.',
    tech: 'GPT-4 · Pinecone · RAG',
    lang: 'Python',
    repo: 'ZachFara/Chartwell-Insurance-AI',
    image: 'images/chartwell-tile.png',
    links: {
      github: 'https://github.com/ZachFara/Chartwell-Insurance-AI/tree/revamp',
      paper: null,
      blog: null,
      demo: null,
    },
  },
  {
    num: '06',
    cat: 'Visualization',
    title: 'Galaxy Graph',
    desc: 'An Obsidian plugin that renders an entire vault as a navigable 3D force-directed graph with orbit, zoom, inspector, and timeline replay modes.',
    tech: 'TypeScript · Obsidian Plugin API · 3D Graph Visualization',
    lang: 'TypeScript',
    repo: 'ZachFara/galaxy-graph',
    image: 'images/galaxygraph-transparent.png',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/ZachFara/galaxy-graph',
      paper: null,
      blog: null,
      demo: null,
    },
  },
  {
    num: '07',
    cat: 'Machine Learning',
    title: 'Transformer Translation',
    desc: 'Custom Transformer architectures for language translation, implemented in both PyTorch and TensorFlow with NVIDIA T4-backed training workflows.',
    tech: 'PyTorch · TensorFlow · Transformers · NLP',
    lang: 'Jupyter Notebook',
    repo: 'ZachFara/TransformerTranslation',
    image: 'images/translate-transparent.png',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/ZachFara/TransformerTranslation',
      paper: null,
      blog: null,
      demo: null,
    },
  },
  {
    num: '08',
    cat: 'Developer Tools',
    title: 'cost-lens',
    desc: 'A Claude Code mod that shows where tokens and dollars go, warns before a message rebuilds a cold prompt cache, and recommends the model that fits each prompt.',
    tech: 'TypeScript · Claude Code Plugin · LLM Cost Analytics',
    lang: 'TypeScript',
    repo: 'ZachFara/cost-lens',
    image: 'images/cost-lens.png',
    links: {
      github: 'https://github.com/ZachFara/cost-lens',
      paper: null,
      blog: null,
      demo: null,
    },
  },
  {
    num: '09',
    cat: 'Machine Learning',
    title: 'orbital-gym',
    desc: 'A Gymnasium environment where a two-stage rocket learns to reach orbit, plus missions to return, land on a moon and fly to a Mars-like planet. A PPO policy lands on the moon site 16 of 16 times from orbit.',
    tech: 'Python · Gymnasium · PPO · Orbital Mechanics',
    lang: 'Python',
    repo: 'ZachFara/orbital_ai_gym',
    image: 'images/orbital-gym.png',
    links: {
      github: 'https://github.com/ZachFara/orbital_ai_gym',
      paper: null,
      blog: null,
      demo: null,
    },
  },
];

export default WORK;
