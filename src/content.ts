// All site text lives here.

export const profile = {
  name: 'Hoang Pham Viet Quang',
  role: { lead: 'Final-year student', place: 'NTU Singapore', status: 'Open to research assistant and research engineer roles' },
  headline: ['I like taking systems apart to see ', 'where they break.'],
  // Small HTML is allowed here: <a> links, <mark> highlights, and data-mail for the email link.
  story: [
    'I started research through URECA, under <a href="https://personal.ntu.edu.sg/wslin/">Prof. Lin Weisi</a>, to see if I would like it. I picked <mark>machine unlearning</mark> because it <mark>pokes at a neural network from the inside</mark>, and I liked that.',
    'My internship at SMART, with <a href="https://arunv3rma.github.io/">Dr. Arun Verma</a>, gave me the confidence to commit to this path. I took the same approach to <mark>RAG</mark> systems and mostly found failures, which led me to a question I still care about: <mark>how can models remember things flexibly and put them to use</mark>, as well as people do but at scale?',
    'Now I am looking at <mark>robots</mark> too, for my final year project with <a href="https://mreallab.github.io/">Prof. Zhang Hanwang</a>. I still start from what fails, but I am exploring. I am drawn to the beautiful application of <mark>diffusion models</mark> to robot policies, and how much is still left to improve.',
  ],
  noPubs:
    'I am looking for <mark>research assistant and research engineer opportunities</mark> in robot learning, agentic memory and continual learning. If that fits your group, <a href="#" data-mail>get in touch</a>.',
  // The email is split so the full address never appears in the page source.
  emailUser: 'quanghpv0212',
  emailDomain: 'gmail.com',
  github: 'https://github.com/QuangHPV',
  linkedin: 'https://www.linkedin.com/in/quang-hoang-pham-viet',
  photo: '/headshot.jpg',
  description:
    'Hoang Pham Viet Quang, a computer science undergraduate at NTU Singapore, doing research on agentic memory, continual learning and robot learning.',
  url: 'https://quanghpv.github.io/',
};

// `current` puts a red dot on the entry. `unpublished` adds the marker after the result.
export const experience = [
  {
    title: 'Final Year Project',
    org: 'NTU',
    orgHref: 'https://www.ntu.edu.sg/',
    advisors: [{ name: 'Prof. Zhang Hanwang', href: 'https://mreallab.github.io/' }],
    dates: '2026 to now',
    current: true,
    body: 'I am making RL for vision-language-action (VLA) robot policies converge faster by learning more from each rollout, using dense reward models and dynamic sampling. Dense reward modeling turned out to be hard: the reward model ignored the task instruction, which I fixed by training it on more trajectories.',
    unpublished: true,
  },
  {
    title: 'Visiting Student, previously Research Intern',
    org: 'SMART',
    orgHref: 'https://smart.mit.edu/',
    advisors: [{ name: 'Dr. Arun Verma', href: 'https://arunv3rma.github.io/' }],
    dates: 'Jul 2025 to now',
    current: true,
    body: 'I am building a parametric memory for LLM and VLM agents, starting with long video. Along the way I found that graph-RAG methods break on smaller models because entity extraction is unstable, not because retrieval is bad. I also built the evaluation pipeline the group now uses, and with it ruled out hierarchical retrieval, which never beat flat retrieval. I contributed to the brainstorming, implementation and extensive experimental analysis.',
    unpublished: true,
  },
  {
    title: 'Undergraduate Research Student',
    org: 'URECA, NTU',
    orgHref: 'https://www.ntu.edu.sg/education/undergraduate-research-experience-on-campus-(ureca)',
    advisors: [{ name: 'Prof. Lin Weisi', href: 'https://personal.ntu.edu.sg/wslin/' }],
    dates: 'Aug 2024 to Jun 2025',
    current: false,
    body: 'My first project, on machine unlearning in vision models. I investigated gradient-based selective unlearning, where non-salient weights are frozen and salient weights are fine-tuned on randomly relabeled data to induce forgetting. I proposed using the unlearning query to guide the relabeling distribution, instead of sampling it purely at random.',
    media: {
      type: 'carousel', ratio: '1440 / 810',
      slides: [
        { src: '/media/ureca-1-diagram.png', alt: 'Diagram of machine unlearning.', caption: 'Figure 1. Machine unlearning: make a trained model forget some data, so it matches a model trained without it. Diagram from the <a href="https://cvpr.thecvf.com/virtual/2024/tutorial/23724">CVPR 2024 machine unlearning tutorial</a>.' },
        { src: '/media/ureca-2-dist.png', alt: 'Output distribution of a model that never saw cats, on cat images.', caption: 'Figure 2. Output distribution of a model that never saw cats, on cat images. Classes closer to cat (by cosine similarity or MMD) are predicted more often, which guides my relabeling.' },
        { src: '/media/ureca-3-tables.png', alt: 'Class forgetting results on CIFAR10 and CIFAR100.', caption: 'Tables 1 and 2. Class forgetting on CIFAR10 and CIFAR100.', spotlight: [{cx:1335,cy:119,rx:88,ry:19},{cx:1335,cy:232,rx:88,ry:34},{cx:1335,cy:499,rx:88,ry:34},{cx:1335,cy:641,rx:88,ry:19}] },
      ],
    },
    unpublished: true,
  },
];

// An empty `href` hides the Code link.
export const projects = [
  {
    title: 'Argonomy: Two Robot Arms, One Agent',
    date: 'Nov 2026',
    body: 'A hackathon team project (Hebbian x Gemini Robotics). One Gemini agent controlled two SO-101 arms together to put two cubes in a basket, with memory and in-context learning, and no teleoperation. I added a second tabletop camera, streamed through LiveKit, as a multi-view input.',
    href: 'https://github.com/KarinaKKarinaK/argonomy',
  },
  {
    title: 'Analysis of Quantization and Mixed-Precision Kernels',
    date: 'May 2026',
    body: 'I implemented AWQ and GPTQ from scratch and compared them with plain round-to-nearest. On Qwen, AWQ was marginal and sometimes worse than GPTQ. I also extended the Marlin W4A16 CUDA kernel to asymmetric quantization so AWQ checkpoints could run.',
    href: 'https://github.com/QuangHPV/mlsys-awq',
    media: {
      type: 'carousel', ratio: '2000 / 1000',
      slides: [
        { src: '/media/mlsys-1-roofline.png', alt: 'Roofline plots of the W4A16 GEMM.', caption: 'Figure 1. Roofline of the W4A16 GEMM on an NVIDIA A10. Marlin and vLLM reach the roofline; Triton and the vanilla path stay well below it.' },
        { src: '/media/mlsys-2-pipeline-marlin.png', alt: 'Marlin kernel diagrams: L2 cache use and pipelining.', caption: 'Figure 2. The Marlin kernel. (a) Activations stay in L2 cache, so loading is bound by the weights. (b) Memory loads overlap with tensor-core compute. From Frantar et al.' },
        { src: '/media/mlsys-3-marlin-partition.png', alt: 'Marlin kernel diagrams: warp split and striped partitioning.', caption: 'Figure 3. Marlin work split. (a) Splitting K across warps needs a reduction but adds parallelism. (b) Striped partitioning fits any matrix size. From Frantar et al.' },
      ],
    },
  },
  {
    title: 'Improving the Original NOCS 6D Pose Estimation',
    date: 'May 2026',
    body: 'Changing only the training recipe (GroupNorm and AdamW) beat the published baseline, so I fixed the recipe before crediting any architecture. An MAE-pretrained ViT with a simple feature pyramid then improved 3D IoU further.',
    href: 'https://github.com/QuangHPV/nocs-torch',
    media: { type: 'video', src: '/media/nocs-demo.mp4', poster: '/media/nocs-demo.jpg', ratio: '960 / 598', alt: 'Demo of the NOCS app: an RGB image, detections and the predicted NOCS map.' },
  },
];

// Projects for myself, shown at the bottom.
export const sideQuests = [
  /* Hidden for now
  {
    title: 'Another Cup: a coffee atlas for Singapore roasters',
    date: 'Nov 2026',
    body: 'A Mac server scans specialty roasters every day and uses Claude to label each bean (how funky, how dark) as a range, with the quotes from the listing that support it. An Android app keeps my wish list. The phone and the Mac are peers: the phone keeps its own copy and sends changes when the Mac is reachable. Nothing is hosted.',
    href: '',
    media: { type: 'frame', src: '/media/another-cup.html', ratio: '16 / 10', alt: 'Animation of the Another Cup desktop app.' },
  },
  */
  {
    title: 'Reckon: food, training and energy tracker',
    date: 'Dec 2026',
    body: ['An Android app for my own phone.', 'It reads Health Connect (Cronometer, Hevy, Strava), corrects what those apps get wrong with a rule engine, and keeps the raw records so any day can be recomputed.', 'It is local-first: a small Mac hub on a private network runs the Claude requests and serves app updates, with no cloud.'],
    href: '',
    codeNote: 'Code to be released',
    media: { type: 'frame', src: '/media/reckon.html', ratio: '420 / 860', alt: 'Animation of the Reckon mobile app.', narrow: true, side: true },
  },
];

export const education = [
  {
    title: 'B.Comp. in Computer Science',
    school: 'Nanyang Technological University',
    href: 'https://www.ntu.edu.sg/',
    dates: '2023 to 2027',
    current: true,
    note: 'CGPA 4.86/5, Dean’s List 2025, ASEAN Undergraduate Scholarship',
  },
  {
    title: 'Exchange semester',
    school: 'Tsinghua University, IIIS',
    href: 'https://iiis.tsinghua.edu.cn/en/',
    dates: 'Feb to Jun 2026',
    current: false,
    note: '3D Vision, MLSys, NLP and Graphics',
  },
];
