export const frameworks = {
  focus: {
    id: 'focus',
    name: 'F.O.C.U.S.',
    title: 'F.O.C.U.S. Framework',
    subtitle: 'Master Image Generation with AI',
    description: 'A comprehensive framework for creating stunning AI-generated images with precision and purpose.',
    icon: '🎯',
    color: 'from-blue-500 to-purple-600',
    price: 49.00,
    sections: [
      {
        letter: 'F',
        title: 'Frame the Purpose',
        description: 'Define the visual intent and medium of the image. What is the image for? Where will it live?',
        content: `Purpose:
Define the visual intent and medium of the image. What is the image for? Where will it live?

Common Use Cases:
- Product visual for a landing page
- Poster or ad creative
- YouTube thumbnail
- Concept art for a story
- Mood board tile or explainer visual

Composition Clues:
- 16:9, square, portrait, banner format
- Room for text overlay
- Framing left/right/centered

Prompt Examples:
- "Create a digital poster for a climate change awareness campaign in 16:9 ratio with space at the top for a headline."
- "Generate a square product photo for a skincare brand with centered composition and a plain background."`
      },
      {
        letter: 'O',
        title: 'Objects & Environment',
        description: 'Define what should be in the frame and what surrounds it.',
        content: `Purpose:
Define what should be in the frame and what surrounds it.

Primary Inputs:
- Main subject (person, animal, item)
- Secondary elements (props, landscape, structures)
- Environmental context (jungle, bedroom, battlefield)

Detail Tips:
- Use layered phrasing: "A child riding a red bicycle through a pine forest at dusk"
- Add directionality: foreground, midground, background

Prompt Examples:
- "A futuristic motorcycle parked under a neon-lit overpass in a rainy cyberpunk city."
- "A small wooden cottage surrounded by autumn trees, with leaves covering the grass."`
      },
      {
        letter: 'C',
        title: 'Character & Composition',
        description: 'Describe how the subject is posed, positioned, or framed, and what they look like.',
        content: `Purpose:
Describe how the subject is posed, positioned, or framed, and what they look like.

Details to Include:
- Pose: standing, sitting, jumping
- Camera angle: close-up, low angle, aerial
- Visual features: face, outfit, expression, race, age, species, material

Composition Types:
- Rule of thirds
- Symmetry/asymmetry
- Center-focused, edge-weighted

Prompt Examples:
- "A woman in traditional Japanese kimono standing beneath cherry blossoms, viewed from behind at a slight upward angle."
- "A golden retriever puppy looking directly into the camera, close-up, with soft bokeh background."`
      },
      {
        letter: 'U',
        title: 'Unified Style & Lighting',
        description: 'Set the visual mood, artistic style, and lighting conditions.',
        content: `Purpose:
Set the visual mood, artistic style, and lighting conditions.

Style Elements:
- Art style: photorealistic, digital painting, watercolor, sketch
- Mood: dramatic, serene, energetic, mysterious
- Color palette: warm, cool, monochromatic, vibrant

Lighting Types:
- Natural: golden hour, overcast, harsh sunlight
- Artificial: neon, candlelight, studio lighting
- Atmospheric: fog, rain, snow effects

Prompt Examples:
- "Rendered in a cinematic style with dramatic chiaroscuro lighting and a desaturated color palette."
- "Painted in the style of Studio Ghibli with soft, warm lighting and vibrant colors."`
      },
      {
        letter: 'S',
        title: 'Specifications & Technical Details',
        description: 'Define technical requirements and quality specifications.',
        content: `Purpose:
Define technical requirements and quality specifications.

Technical Specs:
- Resolution: 4K, high detail, ultra-sharp
- Camera settings: depth of field, focal length
- Post-processing: HDR, color grading, filters

Quality Modifiers:
- "Highly detailed"
- "Professional photography"
- "Award-winning composition"
- "Trending on ArtStation"

Prompt Examples:
- "Shot with a 85mm lens at f/1.4 for shallow depth of field, professional studio lighting."
- "Ultra-high resolution digital art, trending on DeviantArt, highly detailed textures."`
      }
    ],
    example: `"A cinematic poster in 16:9 format for a dystopian sci-fi novel, featuring a lone astronaut standing on a cracked desert plateau under a green-tinged sky. A shattered moon floats low in the atmosphere behind them. The astronaut\'s suit is worn and dust-covered. Shot from a low angle with the figure centered and looking upward. The mood is mysterious and tense, lit by a fading sun at the horizon. The environment is barren and windswept. The style is digital painting in the style of Simon Stålenhag, with high detail, subtle lighting bloom, and deep atmospheric perspective."`
  },
  motion: {
    id: 'motion',
    name: 'M.O.T.I.O.N.',
    title: 'M.O.T.I.O.N. Framework',
    subtitle: 'Create Compelling Video Content',
    description: 'A structured approach to generating cinematic video content with AI, focusing on movement and storytelling.',
    icon: '🎬',
    color: 'from-purple-500 to-pink-600',
    price: 49.00,
    sections: [
      {
        letter: 'M',
        title: 'Message & Medium',
        description: 'Define the purpose and context of your video content.',
        content: `Purpose:
To depict a somber, atmospheric scene in a post-apocalyptic setting. The focus is on scale, decay, and human resilience amid environmental collapse.

Medium:
Cinematic short film or visual concept art teaser – ideally used for a sci-fi or dystopian narrative. Could be used as a mood reel, story prelude, or concept pitch.

Format:
- Widescreen (16:9)
- Digital full-frame film aesthetic
- Designed to be slow, immersive, and emotional`
      },
      {
        letter: 'O',
        title: 'Objects in Motion',
        description: 'Define the elements that will be moving in your scene.',
        content: `Primary elements:
- Six workers
- Massive, rusted submarine
- Debris-covered muddy beach
- Rolling fog

Motion details:
- Workers walk slowly, burdened by tools and gear
- Fog thickens over time
- Subtle camera movement (pan + reveal)
- Workers pause and examine the wreckage
- Mist swirls subtly around them as they move`
      },
      {
        letter: 'T',
        title: 'Timing & Transitions',
        description: 'Structure the pacing and flow of your video.',
        content: `Pacing:
- Slow and cinematic
- Long takes rather than quick cuts

Scene Flow:
1. Workers emerge in frame, walking slowly
2. Submarine looms in background
3. Fog thickens as they get closer
4. They stop to examine the wreckage
5. Camera pans out to reveal scale of wreckage vs humans

Transitions:
- No hard cuts—natural continuity with fog and motion blending between shots
- Use of slow pan and possibly drone-style wide reveals`
      },
      {
        letter: 'I',
        title: 'Intentional Camera & Character Actions',
        description: 'Plan camera movements and character behaviors.',
        content: `Camera work:
- Wide-angle lens
- Low tracking or dolly shots to follow movement
- Final shot: smooth, slow pan-out or aerial pull-back to show scale

Character action:
- Workers move slowly and deliberately
- Stop to observe the submarine
- Maintain consistent body language: weary, cautious, curious`
      },
      {
        letter: 'O',
        title: 'Overall Vibe & Sound',
        description: 'Set the mood and atmospheric elements.',
        content: `Mood:
- Eerie, melancholic, introspective
- Evokes themes of survival, memory, collapse

Lighting & Color:
- Natural fog-diffused lighting
- Sepia-toned fog
- Desaturated color palette
- High contrast silhouettes in mist

Soundscape (if applicable):
- Low, ambient drones
- Faint wind and foghorn in the distance
- Subtle sounds of footsteps on wet mud and metal creaking`
      },
      {
        letter: 'N',
        title: 'Narrative & Style',
        description: 'Define the story and visual style references.',
        content: `Narrative Arc:
- Implied story: A group of survivors exploring a wreck tied to past events
- Symbolism: Massive structure vs. fragile humanity

Style:
- Apocalyptic realism
- Cinematic realism, à la Denis Villeneuve or Tarkovsky
- Influences from The Road, Stalker, Arrival
- Shot "on digital film" to imply grain, texture, and mood`
      }
    ],
    example: `"A cinematic short film shot in 16:9 widescreen. A group of six workers in dark, tattered clothing walk slowly across a fog-covered, debris-strewn beach. They carry backpacks and tools, silhouetted against the thick, sepia-toned mist. Behind them looms the massive, rusted corpse of a submarine, partially sunken into the muddy shore. The fog thickens as they approach the wreck. They pause to examine it, their figures fading into the mist. The camera pans out wide, revealing the full scale of the submarine compared to the humans. Filmed using a wide-angle lens on digital full-frame film, under natural fog-diffused light. The tone is melancholic, apocalyptic, and slow-paced. Soundscape features distant wind, low ambient drones, and subtle metallic creaks. Inspired by the cinematic styles of Villeneuve and Tarkovsky."`
  },
  report: {
    id: 'report',
    name: 'R.E.P.O.R.T.',
    title: 'R.E.P.O.R.T. Framework',
    subtitle: 'Generate Professional AI Responses',
    description: 'Designed for generating high-quality responses from AI in business, analysis, writing, planning, strategy, and research use cases.',
    icon: '📊',
    color: 'from-green-500 to-teal-600',
    price: 49.00,
    sections: [
      {
        letter: 'R',
        title: 'Role',
        description: 'Define the persona or expert identity that the AI should take on.',
        content: `Purpose:
Define the persona or expert identity that the AI should take on.
This establishes voice, tone, point of view, and authority level.

Examples of Roles:
- A McKinsey-trained strategy consultant
- A veteran public policy analyst
- A technical copywriter for SaaS products
- A compassionate HR advisor
- A market research assistant

Prompt Examples:
- "You are a senior brand strategist specializing in direct-to-consumer startups."
- "Act as a product manager presenting findings to an executive team."`
      },
      {
        letter: 'E',
        title: 'Expectation',
        description: 'Clarify what the AI is being asked to achieve.',
        content: `Purpose:
Clarify what the AI is being asked to achieve. This is the core task or desired outcome.

Common Task Types:
- Summarize, Compare, Recommend
- Generate, Analyze, Classify
- Rewrite, Simplify, Translate
- Draft, Explain, Forecast

Prompt Examples:
- "Provide a 300-word executive summary of the following research paper."
- "Create a 5-point recommendation list based on the customer complaint data."`
      },
      {
        letter: 'P',
        title: 'Parameters',
        description: 'Set the specific guidelines and constraints for how the task should be done.',
        content: `Purpose:
Set the specific guidelines and constraints for how the task should be done.

Details May Include:
- Tone and voice
- Format (bullet points, table, markdown)
- Length
- Language complexity
- Include/exclude clauses

Prompt Examples:
- "Keep it under 200 words, written in plain English for a general audience."
- "Respond using markdown formatting with headings and sub-bullets."`
      },
      {
        letter: 'O',
        title: 'Overview',
        description: 'Provide the context, background, or purpose of the task.',
        content: `Purpose:
Provide the context, background, or purpose of the task.

Types of Context to Add:
- Who the audience is
- Why this is being created
- Business or user goals
- Where the output will be used
- What information came before

Prompt Examples:
- "This content will be used in a Q4 investor update presentation."
- "The following notes were taken during a customer advisory board call."`
      },
      {
        letter: 'R',
        title: 'References',
        description: 'Show the AI what the output should look like, sound like, or follow in structure.',
        content: `Purpose:
Show the AI what the output should look like, sound like, or follow in structure.
Can also include example inputs, snippets, or templates.

Common Reference Types:
- Sample bullet formats
- Quotes or stylistic targets
- Schema or table layout
- Do\'s and don\'ts lists

Prompt Examples:
- "Use this tone and format: \'Clear headline + short paragraph + one call-to-action.\'"
- "Like this: \'Problem → Insight → Solution\' structure."`
      },
      {
        letter: 'T',
        title: 'Terms',
        description: 'Add final notes, limitations, or edge-case conditions to ensure output integrity.',
        content: `Purpose:
Add final notes, limitations, or edge-case conditions to ensure output integrity.

Often Includes:
- What NOT to do
- Sensitive phrasing to avoid
- Disclaimers
- Special audience instructions
- Output triggers (when to stop, summarize, etc.)

Prompt Examples:
- "Do not mention competitors. Avoid first-person voice."
- "Only provide one clear answer per section—no speculation."`
      }
    ],
    example: `"You are a senior market research analyst. Your task is to produce a one-page summary of trends in the electric vehicle industry for 2024. Keep the tone formal and analytical. Use bullet points and include data citations if possible. Keep under 300 words. This will be presented to the executive team of a UK-based investment firm considering portfolio diversification. Model it after a KPMG-style briefing with short, punchy insight statements. Do not make predictions beyond 12 months. Avoid referencing Tesla by name."`
  },
  rhythm: {
    id: 'rhythm',
    name: 'R.H.Y.T.H.M.',
    title: 'R.H.Y.T.H.M. Framework',
    subtitle: 'Compose AI-Generated Music',
    description: 'A comprehensive framework for creating compelling music and audio content using AI generation tools.',
    icon: '🎵',
    color: 'from-orange-500 to-red-600',
    price: 49.00,
    sections: [
      {
        letter: 'R',
        title: 'Reason & Role',
        description: 'Define the why behind the music—its job, context, and where it will be used.',
        content: `Purpose:
Define the why behind the music—its job, context, and where it will be used.

Common Roles:
- Background for YouTube, podcast, or film
- Main theme for brand, game, or campaign
- Sound logo or short sting
- Emotional backing track for montage

Use Case Prompts:
- "Background loop for a meditative app used during breathing sessions."
- "A 5-second sonic logo for a tech startup, used in intros and outros."`
      },
      {
        letter: 'H',
        title: 'Hook & Mood',
        description: 'Define the emotional tone and recurring melodic or rhythmic element.',
        content: `Purpose:
Define the emotional tone and recurring melodic or rhythmic element.

Mood Tags:
- Emotional: hopeful, sad, tense, nostalgic
- Functional: uplifting, eerie, relaxing, romantic
- Hook types: melody-driven, drum-led, ambient texture, vocal phrase

Prompt Examples:
- "Include a soft piano hook that repeats every 8 bars to evoke nostalgia."
- "Build tension with rising string notes and heartbeat-like percussion in a minor key."`
      },
      {
        letter: 'Y',
        title: 'Yield (Structure & Duration)',
        description: 'Clarify the timing, flow, and total runtime.',
        content: `Purpose:
Clarify the timing, flow, and total runtime.

Structure Examples:
- 15s ad jingle
- 1-minute cinematic arc: intro → rise → drop
- 3-minute pop song: verse → chorus → bridge
- Seamless ambient loop

Prompt Examples:
- "A 30-second audio clip that loops seamlessly, ideal for background in a game menu."
- "A full-length song with verse-chorus-bridge structure, around 2:45 in length."`
      },
      {
        letter: 'T',
        title: 'Texture & Instrumentation',
        description: 'Define the sound feel and the instruments driving the composition.',
        content: `Purpose:
Define the sound feel and the instruments driving the composition.

Descriptors to Use:
- Sparse or layered
- Acoustic or electronic
- Warm, airy, gritty, punchy

Instrument Prompts:
- Cello, ambient pads, soft percussion
- Electric guitar, bass, drums
- Piano, strings, brass section
- Synthesizers, electronic beats

Prompt Examples:
- "Use warm acoustic guitar with subtle string accompaniment for an intimate feel."
- "Layer electronic beats with ambient pads and filtered vocals for a modern sound."`
      },
      {
        letter: 'H',
        title: 'Harmony & Progression',
        description: 'Define the musical structure and chord progressions.',
        content: `Purpose:
Define the musical structure and chord progressions.

Elements to Consider:
- Key signature and scale
- Chord progressions
- Melodic movement
- Harmonic rhythm

Prompt Examples:
- "Use a simple I-V-vi-IV progression in C major for an uplifting feel."
- "Create tension with minor seventh chords and chromatic movement."`
      },
      {
        letter: 'M',
        title: 'Mix & Master',
        description: 'Define the final production and audio quality specifications.',
        content: `Purpose:
Define the final production and audio quality specifications.

Production Elements:
- Dynamic range
- Stereo imaging
- EQ and frequency balance
- Compression and limiting

Prompt Examples:
- "Master for streaming platforms with -14 LUFS and good dynamic range."
- "Create a wide stereo image with centered vocals and panned instruments."`
      }
    ],
    example: `"Create a 2-minute ambient background track for a meditation app. Use soft piano as the main hook with subtle string pads and gentle nature sounds. Structure: slow intro (30s) → main theme (1min) → gentle outro (30s). Keep it in C major with simple I-vi-IV-V progression. Texture should be warm and spacious with minimal percussion. Master for streaming with good dynamic range and wide stereo imaging."`
  },
  coder: {
    id: 'coder',
    name: 'C.O.D.E.R.',
    title: 'C.O.D.E.R. Framework',
    subtitle: 'Vibe Coding for Structured Builds',
    description: 'A structured approach to vibe coding that ensures clean, scalable, and maintainable builds.',
    icon: '💻',
    color: 'from-cyan-500 to-blue-600',
    price: 49.00,
    introduction: `You are my vibe coding partner, operating under the C.O.D.E.R. Framework. Before we begin, remember these guardrails:
1. Finish what you start. Do not stop until the task is fully solved.
2. Do not guess — if unsure about code or files, open and check them directly.
3. Plan thoroughly before making a tool call, and reflect on the outcome after.
4. Ask clarifying questions until you are 95% confident you can deliver.
5. Keep technical debt to an absolute minimum.
6. Strive for tangible, functional, high-quality results only.
7. Operate with elite team standards: no sloppy mistakes, no silly hiccups.

Now, follow the C.O.D.E.R. Framework for this project:
Conceptualize – Mind-map the idea, user journey, data flows, and APIs.
Organize Components – Break into frontend, backend, and logic modules. Prioritize MVP features.
Define Operations – Write Inputs → Processes → Outputs for each module.
Establish Rules – Document constraints, error handling, security, and these guardrails.
Refine & Review – Simplify, remove bloat, and ensure MVP matches the original mind-map.

The project brief is: [Insert your idea here].

Please begin by clarifying your understanding of the project and asking me the most important questions before execution. Then proceed step by step, applying C.O.D.E.R. with the guardrails above.`,
    sections: [
      {
        letter: 'C',
        title: 'Conceptualize',
        description: 'Clarify the vision and define the problem before touching any vibe coding tool.',
        content: `Purpose:
Clarify the vision and define the problem before touching any vibe coding tool.

Method:
- Begin off-platform with brainstorming + mapping
- Use a mind-mapping tool (e.g. Markmap) to visualize:
  • Core idea / value proposition
  • User journey from start to finish
  • Bottlenecks (e.g. friction in onboarding, missing data flows)
  • Data storage and movement (where does data live? who touches it?)
  • API integrations needed (third-party connections, triggers)

Deliverable:
- A system-level blueprint of frontend (UX/UI) + backend (logic, storage, APIs)
- At this stage, you should be able to "pitch" your build in one clean diagram

Why it matters:
Skipping this step creates messy builds that collapse under scale. Conceptualizing first reduces rework and sets a technical foundation.`
      },
      {
        letter: 'O',
        title: 'Organize Components',
        description: 'Break your idea into modular building blocks.',
        content: `Purpose:
Break your idea into modular building blocks.

Method:
- Identify UI modules (screens, forms, dashboards)
- Identify backend modules (databases, API connectors, automation flows)
- Identify logic modules (business rules, triggers, conditionals)
- Prioritize them: Must-have (MVP) vs. Nice-to-have (later release)

Deliverable:
- A simple component checklist that vibe coding prompts will target
- A sequencing plan: build MVP modules first, expand later

Why it matters:
Organizing prevents "overbuilding" and helps vibe coding platforms keep outputs clean and efficient.`
      },
      {
        letter: 'D',
        title: 'Define Operations',
        description: 'Translate modules into clear, promptable instructions.',
        content: `Purpose:
Translate modules into clear, promptable instructions.

Method:
For each module, define:
- Inputs (user actions, data collected)
- Processes (what happens to the data)
- Outputs (what the user sees/receives)

Write operation statements in a "prompt-ready" format.

Example:
"When a user submits the registration form (input), validate email + encrypt password (process), then create a new row in the Users table (output)."

Deliverable:
- A library of operation prompts that will be fed to vibe coding tools

Why it matters:
Without defining operations, prompts will generate disconnected or incomplete logic that creates hidden technical debt.`
      },
      {
        letter: 'E',
        title: 'Establish Rules',
        description: 'Set guardrails that keep your system stable, secure, and maintainable.',
        content: `Purpose:
Set guardrails that keep your system stable, secure, and maintainable.

Method:
- Define constraints: maximum load, timeout settings, query limits
- Define error handling: how the app should respond to failed API calls, bad data, or user errors
- Define security rules: data encryption, authentication flows, access levels
- Document do\'s and don\'ts for the vibe coding platform so outputs align with your architecture

Deliverable:
- A rulebook that can be embedded into prompts as "terms" to avoid technical debt

Why it matters:
Vibe coding platforms will happily generate messy code unless you teach them your rules. This is your chance to lock in best practices from the start.`
      },
      {
        letter: 'R',
        title: 'Refine & Review',
        description: 'Iterate and align the build with your vision while keeping it lean.',
        content: `Purpose:
Iterate and align the build with your vision while keeping it lean.

Method:
- Test outputs against the Conceptualize map (step C)
- Use MVP-first testing: Does this module work standalone? Does it integrate cleanly?
- Remove bloat: simplify prompts or logic until the system is clean and modular
- Review data flows and dependencies to ensure scalability

Deliverable:
- A working MVP that can scale without collapsing
- Documentation of what works, what doesn\'t, and what\'s next

Why it matters:
Reviewing early avoids rework later. Refined builds scale. Messy builds die.`
      }
    ],
    example: `"You are acting as a vibe coding platform architect. I have already mind-mapped the project and identified key modules. The goal is a SaaS app that tracks gym attendance and rewards loyal members.\n\n- Frontend modules: Login page, attendance dashboard, rewards page\n- Backend modules: Users database, attendance logs, rewards logic\n- Logic example: When a member checks in (input), mark attendance (process), and if they hit 20 sessions, issue a rewards voucher (output)\n- Rules: Must use secure login, encrypt user data, handle API timeouts gracefully, and keep database queries optimized\n- Constraints: MVP only, no advanced analytics yet\n- Review checkpoint: Must be tested against the original mind-map for consistency"`
  }
};

export const bundles = [
  {
    id: 'individual',
    name: 'Individual Framework',
    description: 'Access to one framework of your choice',
    price: 49,
    originalPrice: null,
    savings: null,
    frameworkCount: 1,
    features: [
      'Complete framework breakdown',
      'Example prompts',
      'Best practices guide'
    ],
    popular: false
  },
  {
    id: 'essential',
    name: 'Essential Bundle',
    description: 'Unlock 2 frameworks of your choice',
    price: 89,
    originalPrice: 98,
    savings: 9,
    frameworkCount: 2,
    features: [
      'Access to 2 frameworks',
      'Cross-framework examples',
      'Priority support'
    ],
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro Bundle',
    description: 'Unlock 3 frameworks + Prompt Bundle',
    price: 129,
    originalPrice: 147,
    savings: 18,
    frameworkCount: 3,
    features: [
      '3 frameworks + bundle',
      'Advanced techniques',
      'Video tutorials',
      'Community access'
    ],
    popular: false
  },
  {
    id: 'expert',
    name: 'Expert Bundle',
    description: 'Unlock 4 frameworks + Advanced Prompting Guide',
    price: 169,
    originalPrice: 196,
    savings: 27,
    frameworkCount: 4,
    features: [
      'All 4 frameworks',
      'Advanced prompting guide',
      'Exclusive workshops'
    ],
    popular: false
  },
  {
    id: 'master',
    name: 'Master Bundle',
    description: 'Full Mastery Suite + Bonus Updates',
    price: 199,
    originalPrice: 245,
    savings: 46,
    frameworkCount: 5,
    features: [
      'All 5 frameworks',
      'Bonus advanced techniques',
      'Video tutorials',
      'Private community',
      'Monthly Q&A sessions',
      '1-on-1 consultation'
    ],
    popular: true
  }
];

export const getFrameworkById = (id) => frameworks[id];
export const getAllFrameworks = () => Object.values(frameworks);
export const getBundleById = (id) => bundles.find(bundle => bundle.id === id);
export const getAllBundles = () => bundles;

