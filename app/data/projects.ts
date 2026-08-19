export const profile = {
  name: "Shahanawaz Khan",
  title: "Senior Technical Artist",
  tagline:
    "Bridging art and technology across XR, shaders, lighting, optimization, tools, WebGL, and real-time visualization.",
  intro:
    "I help teams bridge art and engineering through performance optimization, shader and material workflows, asset pipeline standards, lighting practices, C# integration support, and scalable real-time content delivery across AR, VR, WebGL, mobile, and PC projects.",
  location: "Raipur, India",
  phone: "+91-8800545021",
  email: "shahanawaz.khan005@gmail.com",
  linkedIn: "https://www.linkedin.com/in/shahanawaz-khan-a3271a28/",
  github: "https://github.com/SpoonbenderPro",
  vimeoProfile: "https://vimeo.com/user102328738",
  twineProfile: "https://www.twine.net/shahanawaz",
  resumeUrl: "/Shahanawaz_Khan_Senior_Technical_Artist.pdf",
  availability: "Available for full-time, contract, and freelance technical art roles.",
};

export const portfolioCategories = [
  "Featured",
  "AR",
  "VR",
  "WebGL",
  "PC",
  "Shaders",
  "VFX",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export const heroCapabilities = [
  { label: "Unity", mark: "U" },
  { label: "Shaders", mark: "SH" },
  { label: "VFX", mark: "FX" },
  { label: "Lighting", mark: "LT" },
  { label: "Optimization", mark: "OP" },
  { label: "Tools & Pipelines", mark: "TP" },
  { label: "AR Integration", mark: "AR" },
  { label: "VR Integration", mark: "VR" },
  { label: "WebGL / WebGPU", mark: "WG" },
  { label: "Real-Time 3D", mark: "RT" },
] as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  categories: PortfolioCategory[];
  vimeoUrl: string;
  thumbnail?: string;
  summary: string;
  role: string;
  tools: string[];
  platform: string;
  engine: string;
  challenges: string[];
  solutions: string[];
  results: string[];
  objective: string;
  responsibilities: string[];
  artisticChallenges: string[];
  developmentProcess: string[];
  optimizationWork: string[];
  finalResult: string;
  learnings: string[];
  featured: boolean;
};

type DerivedProjectFields =
  | "solutions"
  | "objective"
  | "responsibilities"
  | "artisticChallenges"
  | "developmentProcess"
  | "optimizationWork"
  | "finalResult"
  | "learnings";

type ProjectDraft = Omit<Project, DerivedProjectFields> &
  Partial<Pick<Project, DerivedProjectFields>>;

function createProject(input: ProjectDraft): Project {
  return {
    slug: input.slug,
    title: input.title,
    category: input.category,
    categories: input.categories,
    vimeoUrl: input.vimeoUrl,
    thumbnail: input.thumbnail,
    summary: input.summary,
    role: input.role,
    tools: input.tools,
    platform: input.platform,
    engine: input.engine,
    challenges: input.challenges,
    solutions:
      input.solutions ??
      [
        "Balanced visual quality, interaction behavior, and runtime performance through focused technical art passes.",
        "Adjusted materials, lighting, assets, and scene setup for the target platform and delivery format.",
      ],
    results: input.results,
    objective: input.objective ?? input.summary,
    responsibilities: input.responsibilities ?? [input.role],
    artisticChallenges:
      input.artisticChallenges ??
      [
        "Maintain a polished visual presentation while keeping the scene readable, responsive, and comfortable on the target platform.",
      ],
    developmentProcess:
      input.developmentProcess ??
      [
        "Built the experience through scene setup, interaction integration, visual polish, and target-platform review.",
        "Iterated on technical art, content structure, and runtime behavior until the experience felt stable and presentation-ready.",
      ],
    optimizationWork:
      input.optimizationWork ??
      [
        "Reviewed rendering settings, materials, textures, lighting, and scene content against the target platform budget.",
        "Reduced expensive visual features where needed while preserving the intended presentation quality.",
      ],
    finalResult: input.finalResult ?? input.results[0],
    learnings:
      input.learnings ??
      [
        "Strong technical art work comes from judging visuals and performance together, not as separate passes.",
        "The best real-time presentations feel simple to users because the platform constraints have already been solved.",
      ],
    featured: input.featured,
  };
}

/*
  HOW TO ADD A VIMEO VIDEO
  1. Open the project video on Vimeo and copy the full URL, for example:
     https://vimeo.com/123456789
  2. Paste it into the matching project's vimeoUrl field below.
  3. Add or change categories in the categories array if that video should
     appear under Featured, AR, VR, WebGL, PC, Shaders, or VFX.
  4. Optional: add a custom thumbnail URL in thumbnail. If omitted, the site
     automatically uses https://vumbnail.com/<video-id>.jpg for Vimeo videos.
*/
export const projects: Project[] = [
  createProject({
    slug: "ar-product-visualization-app",
    title: "AR Product Visualization App",
    category: "AR / Product Visualization",
    categories: ["Featured", "AR"],
    vimeoUrl: "https://vimeo.com/1131597802",
    summary:
      "An interactive AR product visualization application that allows users to place, explore, and customize virtual products within a real-world environment.",
    role: "Developed the complete AR experience in Unity, including AR placement, product interaction, customization features, UI integration, material setup, lighting, and performance optimization.",
    tools: ["Unity", "URP", "AR Foundation", "C#"],
    platform: "Mobile AR",
    engine: "Unity URP",
    challenges: [
      "Maintaining accurate and stable AR placement across real-world surfaces.",
      "Keeping the 3D product visually consistent under different real-world lighting conditions.",
      "Creating intuitive mobile interactions while preserving smooth performance.",
    ],
    solutions: [
      "Implemented AR placement, interaction, customization, and UI flows directly in Unity.",
      "Tuned product materials, lighting response, and asset settings for mobile AR presentation.",
      "Optimized scene content so the showcase remained responsive without reducing visual quality.",
    ],
    results: [
      "Delivered a polished and responsive AR product showcase.",
      "Enabled users to examine and interact with products in their own environment.",
      "Demonstrated mobile AR, Unity URP, interactive product visualization, and real-time optimization experience.",
    ],
    objective:
      "Create a mobile AR product presentation that lets users place, inspect, and customize products in their real environment.",
    responsibilities: [
      "Build AR placement and product interaction behavior.",
      "Integrate customization UI and material controls.",
      "Set up lighting, materials, and optimized product assets for mobile AR.",
    ],
    artisticChallenges: [
      "Make the virtual product feel stable and believable in changing real-world lighting.",
      "Keep interaction feedback clear on a mobile screen without visually cluttering the product.",
    ],
    optimizationWork: [
      "Reduced material and texture cost for mobile AR performance.",
      "Checked product assets, lighting setup, and interaction behavior against mobile device constraints.",
    ],
    finalResult:
      "A polished AR product showcase that presents products clearly, interactively, and responsively on mobile hardware.",
    featured: true,
  }),
  createProject({
    slug: "dynamic-music-reactive-vr-event",
    title: "Dynamic Music-Reactive VR Event",
    category: "VR / Music-Reactive Experience",
    categories: [
      "Featured",
      "VR",
      "VFX",
      "Shaders",
    ],
    vimeoUrl: "https://vimeo.com/1113157159",
    summary:
      "An immersive VR event experience where lighting, visual effects, and environmental elements react dynamically to music rhythm and beat.",
    role: "Developed the VR environment and music-reactive event system in Unity, including lighting, audio-synchronized VFX, environment transitions, shaders, VR integration, and Meta Quest optimization.",
    tools: ["Unity", "URP", "Meta XR SDK", "C#", "Shader Graph", "VFX"],
    platform: "Meta Quest VR",
    engine: "Unity URP",
    challenges: [
      "Synchronizing lighting and visual effects accurately with the music.",
      "Balancing dynamic effects, transitions, and visual quality inside standalone VR hardware limits.",
      "Maintaining smooth performance and comfortable headset playback.",
    ],
    solutions: [
      "Built audio-reactive lighting and VFX behavior tied to the rhythm of the experience.",
      "Optimized scene content, effects intensity, lighting, and rendering settings for Meta Quest.",
      "Structured environment transitions to feel responsive without destabilizing frame rate.",
    ],
    results: [
      "Created an optimized and visually engaging VR music-reactive experience.",
      "Delivered real-time lighting, VFX, and environment responses that support the event atmosphere.",
      "Showcased VR development, audio-reactive systems, Unity URP lighting, and Meta Quest optimization.",
    ],
    objective:
      "Build a VR event environment where music drives lighting, effects, and atmosphere in real time.",
    responsibilities: [
      "Create music-reactive visual systems and environment transitions.",
      "Set up VR integration, materials, shaders, and lighting.",
      "Optimize the scene for standalone Meta Quest performance.",
    ],
    artisticChallenges: [
      "Make the environment feel energetic without overwhelming the viewer in VR.",
      "Keep lighting and effects synchronized with music while preserving spatial readability.",
    ],
    optimizationWork: [
      "Controlled particle, shader, lighting, and post-processing cost for standalone VR.",
      "Reduced expensive visual combinations while keeping the music-reactive look intact.",
    ],
    finalResult:
      "A responsive VR event experience where the environment reacts to music while staying optimized for Meta Quest.",
    featured: true,
  }),
  createProject({
    slug: "temple-interior-vr-experience",
    title: "Temple Interior VR Experience",
    category: "VR / Environment Design",
    categories: [
      "Featured",
      "VR",
      "Shaders",
    ],
    vimeoUrl: "https://vimeo.com/1112897591",
    summary:
      "An immersive temple interior experience for Meta Quest, focused on atmospheric architecture, realistic materials, lighting, reflections, and smooth 360-degree exploration.",
    role: "Optimized the complete real-time VR environment in Unity, including scene assembly, lighting, material and texture setup, reflection configuration, atmosphere, VR integration, camera flow, and standalone performance.",
    tools: [
      "Unity",
      "URP",
      "Meta XR SDK",
      "C#",
      "Shader Graph",
      "Reflection Probes",
    ],
    platform: "Meta Quest VR",
    engine: "Unity URP",
    challenges: [
      "Maintaining detailed architecture, high-quality lighting, reflections, and atmosphere on standalone VR hardware.",
      "Balancing visual richness with stable headset performance.",
      "Keeping 360-degree exploration smooth and comfortable.",
    ],
    solutions: [
      "Configured lighting, reflection probes, materials, textures, and camera flow for VR presentation.",
      "Optimized geometry, materials, texture usage, and rendering settings for Meta Quest.",
      "Balanced atmospheric detail with platform-safe rendering choices.",
    ],
    results: [
      "Delivered a polished and optimized temple environment for Meta Quest.",
      "Created a smooth and immersive VR architectural experience.",
      "Demonstrated Unity URP lighting, environment design, architectural visualization, and standalone headset optimization.",
    ],
    objective:
      "Create a visually rich sacred interior that feels atmospheric in VR while remaining smooth on Meta Quest.",
    responsibilities: [
      "Assemble the VR environment and camera presentation.",
      "Set up materials, lighting, reflections, and atmosphere.",
      "Optimize the full scene for standalone headset performance.",
    ],
    artisticChallenges: [
      "Preserve sacred architectural atmosphere while controlling rendering cost.",
      "Use light, reflection, and material contrast to make the interior feel detailed without heavy runtime expense.",
    ],
    optimizationWork: [
      "Optimized textures, materials, lighting, geometry, reflections, and rendering settings.",
      "Reviewed headset performance constraints throughout the lighting and environment pass.",
    ],
    finalResult:
      "A refined temple interior VR experience with strong atmosphere, readable detail, and smooth Meta Quest performance.",
    featured: true,
  }),
  createProject({
    slug: "parliament-themed-vr-experience",
    title: "Parliament-Themed VR Experience",
    category: "VR / Immersive Experience",
    categories: [
      "Featured",
      "VR",
      "VFX",
    ],
    vimeoUrl: "https://vimeo.com/1075572191",
    summary:
      "An immersive Parliament-themed VR experience featuring multiple interactive scenes, smooth transitions, intuitive VR controls, and real-time visual effects.",
    role: "Handled Unity development and technical implementation, including scene transitions, VR interactions and controls, gameplay functionality, VFX implementation, and Meta Quest optimization.",
    tools: ["Unity", "URP", "Meta XR SDK", "C#", "Shader Graph", "VFX"],
    platform: "Meta Quest VR",
    engine: "Unity URP",
    challenges: [
      "Creating smooth transitions between multiple VR scenes.",
      "Keeping VR controls responsive and intuitive across the full experience.",
      "Optimizing scene content, scripts, visual effects, and rendering settings for standalone VR.",
    ],
    solutions: [
      "Developed a scene-transition system with consistent user flow across environments.",
      "Implemented VR controls, interactions, gameplay functionality, and visual effects.",
      "Optimized scripts, rendering, and scene content to maintain stable headset performance.",
    ],
    results: [
      "Delivered a smooth VR experience with seamless scene transitions and intuitive controls.",
      "Created engaging real-time visual effects while maintaining stable performance.",
      "Demonstrated VR interaction systems, scene management, VFX implementation, and Meta Quest optimization.",
    ],
    objective:
      "Present a Parliament-themed environment as an engaging interactive VR experience rather than a passive walkthrough.",
    responsibilities: [
      "Build scene transitions and VR interaction controls.",
      "Integrate gameplay functionality and visual effects.",
      "Optimize the full experience for standalone Meta Quest hardware.",
    ],
    artisticChallenges: [
      "Keep the presentation visually impactful while making transitions feel calm and readable in VR.",
      "Use effects to support the environment without distracting from navigation and interaction.",
    ],
    optimizationWork: [
      "Reviewed scripts, visual effects, rendering settings, and scene content for standalone performance.",
      "Reduced runtime cost while preserving smooth transitions and visual impact.",
    ],
    finalResult:
      "A polished Parliament-themed VR experience with responsive controls, transitions, VFX, and optimized headset performance.",
    featured: true,
  }),
  createProject({
    slug: "unity-emissive-lighting-bloom-effects",
    title: "Unity Emissive Lighting and Bloom Effects",
    category: "Real-Time VFX / Lighting",
    categories: ["VFX", "Shaders", "PC"],
    vimeoUrl: "https://vimeo.com/431386030",
    summary:
      "A real-time Unity lighting and VFX demonstration focused on emissive materials, bloom, glowing environmental elements, and atmospheric post-processing.",
    role: "Developed the complete VFX demonstration in Unity, including emissive materials, bloom/post-processing, animated lighting effects, particle effects, and scene look development.",
    tools: [
      "Unity",
      "C#",
      "Post-Processing",
      "Emissive Materials",
      "Bloom",
      "Particle Effects",
    ],
    platform: "PC / Real-Time 3D",
    engine: "Unity",
    challenges: [
      "Creating strong glow effects without overexposing the scene.",
      "Maintaining visibility of surrounding objects while pushing emissive visual impact.",
      "Balancing emission, bloom thresholds, lighting values, materials, and post-processing.",
    ],
    solutions: [
      "Configured emissive materials, animated lighting, bloom, and particle effects as a unified look.",
      "Adjusted post-processing values to keep glow attractive but controlled.",
      "Balanced lighting and material intensity for readable real-time presentation.",
    ],
    results: [
      "Created a polished real-time lighting and VFX demonstration.",
      "Achieved animated emissive elements, bloom, and atmospheric visual effects.",
      "Demonstrated Unity lighting, material configuration, post-processing, particles, and VFX development.",
    ],
    objective:
      "Explore how emissive materials, bloom, lighting, and particles can create a vibrant real-time atmosphere.",
    responsibilities: [
      "Set up emissive materials and bloom behavior.",
      "Create animated lighting and particle effects.",
      "Balance scene exposure, visibility, and final visual style.",
    ],
    artisticChallenges: [
      "Push a strong glow aesthetic without losing scene readability.",
      "Keep the final image vibrant but controlled.",
    ],
    optimizationWork: [
      "Balanced post-processing and particle usage for real-time playback.",
      "Adjusted emission and bloom intensity to avoid unnecessary visual noise and overdraw.",
    ],
    finalResult:
      "A focused real-time lighting study with controlled emissive materials, bloom, particles, and atmospheric polish.",
    featured: false,
  }),
  createProject({
    slug: "real-time-car-configurator",
    title: "Real-Time Car Configurator",
    category: "WebGL / Automotive Configurator",
    categories: [
      "Featured",
      "WebGL",
      "Shaders",
    ],
    vimeoUrl: "https://vimeo.com/1112883492",
    summary:
      "An interactive real-time car configurator developed in Unity URP and deployed with WebGPU, supporting interior/exterior views, material customization, and browser-based reflections.",
    role: "Handled application optimization, UI implementation, and interaction development, including material/color selection, camera controls, vehicle system integration, and browser performance work.",
    tools: ["Unity", "URP", "WebGPU", "C#", "UI Toolkit", "Shader Graph"],
    platform: "WebGL / WebGPU",
    engine: "Unity URP",
    challenges: [
      "Delivering high-quality vehicle visuals, reflections, responsive interactions, and camera transitions in a browser.",
      "Reducing loading time while keeping materials and presentation quality strong.",
      "Optimizing vehicle assets, textures, rendering settings, scripts, and UI systems for web delivery.",
    ],
    solutions: [
      "Integrated configurator UI, material controls, color selection, and camera interactions.",
      "Connected UI systems with vehicle presentation logic for smooth interior and exterior exploration.",
      "Optimized assets, materials, rendering settings, and scripts for browser-based performance.",
    ],
    results: [
      "Delivered a responsive web-based car configurator with intuitive controls.",
      "Supported real-time customization, interior/exterior camera views, and dynamic presentation.",
      "Demonstrated Unity optimization, interactive UI implementation, WebGPU deployment, and automotive visualization.",
    ],
    objective:
      "Build an interactive automotive visualization experience that feels responsive and visually premium inside a web browser.",
    responsibilities: [
      "Implement UI, material customization, color selection, and camera controls.",
      "Connect interaction systems with vehicle presentation logic.",
      "Optimize browser loading time and runtime performance.",
    ],
    artisticChallenges: [
      "Make vehicle materials and reflections feel high-quality within browser limits.",
      "Keep configurator interactions clean, premium, and easy to understand.",
    ],
    optimizationWork: [
      "Reduced loading and runtime cost through asset, texture, script, and rendering-setting review.",
      "Optimized UI and material interaction behavior for smooth WebGPU playback.",
    ],
    finalResult:
      "A polished browser-based vehicle configurator with real-time customization, camera control, and optimized web performance.",
    featured: true,
  }),
  createProject({
    slug: "interactive-browser-game-dynamic-weather",
    title: "Interactive Browser Game with Dynamic Weather",
    category: "WebGL / Dynamic Weather",
    categories: ["WebGL", "VFX", "Shaders"],
    vimeoUrl: "https://vimeo.com/579391850",
    summary:
      "An interactive Unity WebGL browser game featuring real-time gameplay, environmental interactions, and dynamic weather conditions such as rain, snow, fog, storms, and lighting changes.",
    role: "Worked on Unity development and technical implementation, including gameplay interactions, environment setup, VFX, weather-system integration, UI functionality, and WebGL performance optimization.",
    tools: [
      "Unity",
      "C#",
      "Particle System",
      "Shader Effects",
      "Lighting",
      "Post-Processing",
    ],
    platform: "Web Browser / WebGL",
    engine: "Unity",
    challenges: [
      "Creating visually appealing weather effects while maintaining stable browser performance.",
      "Balancing particles, lighting, shaders, post-processing, textures, and gameplay systems.",
      "Keeping the experience responsive across different browser/device contexts.",
    ],
    solutions: [
      "Integrated multiple weather states with atmospheric VFX and lighting changes.",
      "Implemented gameplay, interaction, UI, and environmental systems in Unity.",
      "Optimized shaders, particles, textures, and scene setup for WebGL responsiveness.",
    ],
    results: [
      "Delivered an interactive and optimized Unity WebGL game with responsive controls.",
      "Created multiple weather-based VFX states including rain, snow, fog, storms, and lighting changes.",
      "Demonstrated browser-game development, environmental systems, VFX, gameplay implementation, and WebGL optimization.",
    ],
    objective:
      "Create a browser-based interactive experience where changing weather transforms the environment and gameplay atmosphere.",
    responsibilities: [
      "Build gameplay interactions and UI functionality.",
      "Implement dynamic weather effects and environment systems.",
      "Optimize visual effects and runtime behavior for WebGL.",
    ],
    artisticChallenges: [
      "Make each weather state feel distinct without making the browser scene too heavy.",
      "Use atmosphere and lighting changes to improve immersion while keeping readability.",
    ],
    optimizationWork: [
      "Reduced particle, shader, lighting, post-processing, and texture cost for browser playback.",
      "Reviewed environmental systems for responsiveness across different devices.",
    ],
    finalResult:
      "A responsive WebGL game with dynamic weather, atmospheric VFX, and browser-conscious real-time performance.",
    featured: false,
  }),
  createProject({
    slug: "parliament-idc-exterior-visualization",
    title: "Parliament IDC Exterior Visualization",
    category: "Architectural Visualization / PC",
    categories: ["PC", "Shaders"],
    vimeoUrl: "https://vimeo.com/1112873494",
    summary:
      "A real-time Parliament IDC exterior visualization built in Unity URP, presenting detailed architecture, materials, atmospheric lighting, landscaping, and smooth camera transitions.",
    role: "Worked on technical art and real-time environment development, including scene assembly, material and shader setup, lighting, camera-transition implementation, visual polish, and PC presentation readiness.",
    tools: ["Unity", "URP", "C#", "Shader Graph", "Lighting", "Post-Processing"],
    platform: "PC / Desktop",
    engine: "Unity URP",
    challenges: [
      "Presenting a large architectural environment with high visual quality and smooth real-time performance.",
      "Managing geometry, textures, materials, lighting, shadows, post-processing, and camera movement.",
      "Keeping the exterior environment detailed but presentation-ready on desktop.",
    ],
    solutions: [
      "Assembled the environment, materials, shaders, lighting, landscaping, and camera transitions.",
      "Balanced shadows, post-processing, and material detail for real-time architectural presentation.",
      "Prepared the scene for smooth desktop playback and visual review.",
    ],
    results: [
      "Delivered a polished architectural visualization with detailed exterior elements.",
      "Achieved balanced lighting, smooth camera transitions, and stable desktop performance.",
      "Demonstrated Unity URP, technical art, architectural visualization, lighting, level design, and real-time environment development.",
    ],
    objective:
      "Present a detailed Parliament exterior as a polished real-time architectural visualization on PC.",
    responsibilities: [
      "Assemble the scene and architectural environment.",
      "Set up materials, shaders, lighting, post-processing, and camera transitions.",
      "Optimize the scene for smooth desktop presentation.",
    ],
    artisticChallenges: [
      "Make a large exterior read clearly from presentation cameras.",
      "Balance architectural detail, landscaping, lighting, and atmospheric polish.",
    ],
    optimizationWork: [
      "Managed geometry, textures, shadows, materials, and camera presentation for real-time playback.",
      "Adjusted rendering and post-processing choices to maintain stable desktop performance.",
    ],
    finalResult:
      "A smooth desktop architectural visualization with detailed exterior presentation, polished lighting, and controlled real-time performance.",
    featured: false,
  }),
  createProject({
    slug: "silicon-valley-real-time-environment",
    title: "Silicon Valley Real-Time Environment",
    category: "Environment Design / Real-Time Visualization",
    categories: ["PC"],
    vimeoUrl: "https://vimeo.com/843667573",
    summary:
      "A Silicon Valley-inspired real-time environment built in Unity, focused on level composition, environmental presentation, materials, lighting, and visual scene balance.",
    role: "Worked on Unity level setup and technical implementation, including scene assembly, asset placement, material configuration, lighting setup, environmental detailing, camera presentation, and performance optimization.",
    tools: [
      "Unity Built-in Render Pipeline",
      "C#",
      "Lighting",
      "Materials",
      "Post-Processing",
    ],
    platform: "PC / Real-Time 3D",
    engine: "Unity Built-in Render Pipeline",
    challenges: [
      "Creating a detailed and visually balanced environment while maintaining smooth real-time performance.",
      "Managing lighting, materials, textures, geometry, and rendering settings.",
      "Keeping the environment visually appealing without making the scene unnecessarily heavy.",
    ],
    solutions: [
      "Built level composition, asset placement, lighting, and camera presentation inside Unity.",
      "Adjusted materials, textures, and environmental detail for visual balance.",
      "Optimized scene structure and rendering settings for smooth real-time playback.",
    ],
    results: [
      "Delivered a polished real-time environment with balanced lighting and detailed scene composition.",
      "Maintained smooth performance through practical content and rendering decisions.",
      "Demonstrated Unity environment development, level setup, lighting, materials, scene composition, and optimization.",
    ],
    objective:
      "Create a visually appealing real-time environment that demonstrates level setup, lighting, and production-ready scene composition.",
    responsibilities: [
      "Assemble the environment and place assets.",
      "Configure materials, lighting, post-processing, and camera presentation.",
      "Optimize the scene for smooth real-time performance.",
    ],
    artisticChallenges: [
      "Create a convincing environment through composition, lighting, and detail balance.",
      "Avoid visual clutter while preserving a developed scene feel.",
    ],
    optimizationWork: [
      "Adjusted lighting, materials, textures, geometry, and render settings for real-time playback.",
      "Kept scene detail balanced against runtime cost.",
    ],
    finalResult:
      "A polished Unity environment with balanced composition, lighting, materials, and smooth real-time presentation.",
    featured: false,
  }),
  createProject({
    slug: "vr-flight-simulator",
    title: "VR Flight Simulator",
    category: "VR / Simulation",
    categories: ["VR", "PC"],
    vimeoUrl: "https://vimeo.com/579371703",
    summary:
      "An immersive VR flight simulation experience for Oculus Rift, placing users inside an interactive aircraft cockpit with responsive controls and real-time movement.",
    role: "Worked on Unity development and technical implementation, including flight and VR control systems, user interactions, Oculus Rift functionality, cockpit experience configuration, and VR performance optimization.",
    tools: ["Unity", "C#", "Oculus SDK", "VR Interaction System", "Lighting"],
    platform: "Oculus Rift / PC VR",
    engine: "Unity",
    challenges: [
      "Developing responsive and comfortable flight controls in VR.",
      "Maintaining a stable frame rate while handling aircraft movement, camera behavior, user input, scene content, and rendering settings.",
      "Reducing discomfort during motion-heavy VR gameplay.",
    ],
    solutions: [
      "Implemented flight controls, VR interactions, Oculus integration, and cockpit presentation.",
      "Adjusted movement, camera behavior, and input response for comfort.",
      "Optimized scene content and rendering settings for smooth PC VR performance.",
    ],
    results: [
      "Delivered an interactive VR flight simulation with responsive controls.",
      "Created an immersive cockpit perspective with smooth real-time performance.",
      "Demonstrated Unity VR development, simulation controls, Oculus integration, interaction development, and PC VR optimization.",
    ],
    objective:
      "Build a comfortable VR flight simulation that combines responsive cockpit interaction with smooth real-time movement.",
    responsibilities: [
      "Implement flight and VR control systems.",
      "Integrate Oculus Rift functionality and cockpit interactions.",
      "Optimize movement, input, scene content, and rendering for VR comfort.",
    ],
    artisticChallenges: [
      "Keep the cockpit experience immersive without increasing motion discomfort.",
      "Balance simulation presentation with readable, comfortable first-person VR interaction.",
    ],
    optimizationWork: [
      "Adjusted aircraft movement, camera behavior, input response, rendering settings, and scene content for VR frame stability.",
      "Reduced sources of discomfort by tuning motion and interaction behavior.",
    ],
    finalResult:
      "A smooth PC VR flight simulation with responsive controls, cockpit immersion, and performance-conscious implementation.",
    featured: false,
  }),
];

export const experience = [
  {
    period: "Oct 2025 - Present",
    title: "Freelance XR Technical Artist / Technical Consultant",
    studio: "Contract",
    focus:
      "Delivers XR product prototypes and Unity production support, including scene setup, build readiness, profiling, shader/material optimization, lighting, asset import standards, C# integration support, and pipeline consultation.",
  },
  {
    period: "Dec 2022 - Sep 2025",
    title: "Lead Technical Artist",
    studio: "Mayaaverse Creations Pvt. Ltd. | Noida, India",
    focus:
      "Owned technical art delivery across XR, WebGL, and mobile Unity projects, standardizing assets, documentation, prefabs, scene setup checklists, materials, lighting, and WebAR prototype workflows.",
  },
  {
    period: "May 2019 - Nov 2022",
    title: "Senior Technical Artist",
    studio: "Kompanions | Mohali, India",
    focus:
      "Implemented 2D/3D assets, UGUI/TMP UI systems, interactions, reusable prefabs, and runtime content optimizations for interactive Unity experiences.",
  },
  {
    period: "Sep 2015 - Apr 2019",
    title: "Technical Artist / Level Designer",
    studio: "StudioTrinetra Pvt. Ltd. | New Delhi, India",
    focus:
      "Designed level layouts and environment blockouts, integrated DCC assets into Unity, supported LOD planning, light baking, and readable playable environments.",
  },
  {
    period: "Mar 2014 - Aug 2015",
    title: "Game Designer",
    studio: "Klap Edutainment | Bangalore, India",
    focus:
      "Designed gameplay loops, UI flows, interaction systems, wireframes, and documentation for mobile educational experiences.",
  },
];

export const skillGroups = [
  {
    title: "Engines & Rendering",
    items: [
      "Unity",
      "Unreal Engine",
      "URP",
      "HDRP",
      "Shader Graph",
      "HLSL basics",
      "Materials",
      "Lighting",
      "VFX",
    ],
  },
  {
    title: "Optimization & Platforms",
    items: [
      "Performance profiling",
      "Draw-call optimization",
      "Texture optimization",
      "Mesh optimization",
      "Mobile optimization",
      "WebGL optimization",
      "VR optimization",
      "AR",
      "VR",
      "WebGL",
      "PC",
      "Meta Quest",
    ],
  },
  {
    title: "Tools & Production",
    items: [
      "C# integration support",
      "UI integration",
      "UGUI",
      "TextMesh Pro",
      "Prefab workflows",
      "Editor tooling",
      "Blender",
      "Maya",
      "Substance Painter",
      "Photoshop",
      "Git",
      "Jira",
    ],
  },
];

export const capabilityHighlights = [
  "Improves frame stability on Quest, mobile, and WebGL targets through profiling-driven content decisions.",
  "Standardizes assets, prefabs, materials, imports, and documentation so teams reduce rework.",
  "Supports artists and engineers with C# debugging, UI/interaction integration, and build-readiness checks.",
  "Balances visual quality with mobile rendering constraints, memory budgets, draw calls, and build size.",
];

export function getVimeoId(url: string) {
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  return match?.[1] ?? null;
}

export function getVimeoThumbnail(project: Project) {
  const id = getVimeoId(project.vimeoUrl);
  return project.thumbnail ?? (id ? `https://vumbnail.com/${id}.jpg` : "");
}
