const common = {
  title: {
    navigation: 'Main navigation',
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    portfolio: 'Portfolio',
    blog: 'Blog',
    contact: 'Contact',
    language: 'English',
  },
  occupation: {
    lead: 'Lead Frontend Engineer',
    teamLead: 'Frontend Team Lead',
    senior: 'Senior Frontend Developer',
    middle: 'Frontend Developer',
    junior: 'Junior Frontend Developer',
    consult: 'Frontend Development Consultant',
    support: 'Technical Support Engineer',
  },
}

const EN = {
  title: common.title,
  theme: {
    light: 'Light',
    dark: 'Dark',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
  },
  month: {
    january: 'january',
    february: 'february',
    march: 'march',
    april: 'april',
    may: 'may',
    june: 'june',
    july: 'july',
    august: 'august',
    september: 'september',
    october: 'october',
    november: 'november',
    december: 'december',
  },
  home: {
    hi: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      night: 'Good night',
    },
    iam: "I'm",
    occupation: {
      part1: 'frontend',
      part2: 'engineer',
      part3: 'creator',
    },
    subtitle: 'Banner',
    laptop: {
      loading: 'Loading model',
      open: 'Open lid',
      close: 'Close lid',
      control: 'Manual rotation and zoom',
      enableControl: 'Enable controls',
      disableControl: 'Disable controls',
      pauseAnimation: 'Pause animation',
      playAnimation: 'Resume animation',
      play: 'Play',
      pause: 'Pause',
      animationSpeed: 'Animation speed',
      slowDownAnimation: 'Slow down animation',
      speedUpAnimation: 'Speed up animation',
      label: '3D MacBook Pro 16-inch (2021), Space Gray, with technology logos',
    },
  },
  about: {
    text: `I'm a <0>software engineer</0> with {{0}} years of experience in <0>frontend development</0>. I build <1>projects</1> of different sizes && complexity, bringing <0>{{1}}</0> ideas to life. I run a <2>${common.title.blog}</2> on <3>{{2}}</3>. Based in Auckland, New Zealand`,
    feature: {
      projects: {
        label: '{{0}} commercial projects',
        text: `My portfolio includes commercial projects of different sizes: from landing pages to large web applications. You can find most of them in <0>${common.title.portfolio}</0>`,
      },
      position: {
        label: 'Lead Frontend Engineer',
        text: `I build projects from scratch: design architecture, write business logic, create layouts, test, optimize and maintain code. Plan tasks, review code and mentor teammates. More in <0>${common.title.skills}</0>`,
      },
      experience: {
        label: '{{0}} years of experience',
        text: `Built my first website at {{0}}. Went from junior developer to team lead. I work for a New Zealand company and consult on frontend development. More in <0>${common.title.experience}</0>`,
      },
      organizing: {
        label: 'Organized and independent',
        text: 'I have built most projects independently and like owning the client side end to end: from discussing the idea and research to prototyping, development, launch and production support',
      },
      programming: {
        label: 'Love coding',
        text: "Frontend is my main hobby. I experiment with {{0}}, {{1}} and AI tools. I'm interested in web design, cross-platform development and language models",
      },
      blogger: {
        label: '{{0}} creator',
        text: `I run a channel on <1>{{0}}</1>, where I share my life, experience and knowledge. Enjoy the whole process of making a video: from the idea and script to editing and publishing. More on the <0>${common.title.blog}</0>`,
      },
      growing: {
        label: 'Constantly learning',
        text: 'I keep sharpening the saw by studying new technologies, documentation, articles, courses, videos, books and talks. Interested in popular science and personal development books. Always look for methods and tools that help me be more productive',
      },
      perfect: {
        label: 'Prone to perfectionism',
        text: 'Quality is my core principle. I care about every detail of a project, but experience and deadlines help me balance speed and results. Value consistency, simplicity and order',
      },
      education: {
        label: 'Two university degrees',
        text: 'I graduated from Moscow State University of Instrument Engineering and Computer Science and the Russian State Institute of Cinematography. My second degree helped me improve my soft skills',
      },
      actor: {
        label: 'Former actor',
        text: 'I used to act in movies, TV series and commercials, host events, work as an entertainer and perform in a student theatre. There was a time when I wrote {{0}} in the office during the day and performed on stage in a play in the evening. More in the <0>video</0>',
      },
      geek: {
        label: 'Tech geek',
        text: "I like technology, games, anime and {{0}} culture. Love {{1}}, especially the {{2}} and {{3}} series, and I'm a huge fan of Arcane. Also interested in gadgets and hardware. Built my <0>dreamdesk</0>",
      },
      resident: {
        label: 'New Zealand resident',
        text: "I moved to New Zealand {{0}} years ago and got residency as a {{1}}. New Zealand is now my home, the country I've always dreamed of",
      },
      sport: {
        label: 'Into sports',
        text: "Physical activity is especially important for a developer, so I move every day. Love calisthenics, fitness and hiking. When all the tasks are done and the surf forecast looks good, you'll find me out on my board in the waves",
      },
      travel: {
        label: 'Love traveling',
        text: "Visited <0>{{0}} countries</0>. Once I climbed Mount Fuji, had an ale at Hobbiton's Green Dragon Inn, saw Oasis live in Australia and encountered a wild bear at Dyatlov Pass",
      },
      love: {
        label: 'Happy husband',
        text: "<0>She</0> is my best friend and biggest source of inspiration. We've been together for {{0}} years. I once built a progressive web app to ask her to marry me",
      },
      coffee: {
        label: 'Coffee lover',
        text: '"A programmer is someone who turns coffee into code." I start my workday with a cup of freshly brewed coffee. Like grinding whole beans and making flat whites on my {{0}}',
      },
    },
    country: {
      abkhazia: 'Abkhazia',
      albania: 'Albania',
      australia: 'Australia',
      belarus: 'Belarus',
      bosniaHerzegovina: 'Bosnia & Herzegovina',
      china: 'China',
      cyprus: 'Cyprus',
      czechRepublic: 'Czech Republic',
      egypt: 'Egypt',
      france: 'France',
      germany: 'Germany',
      greece: 'Greece',
      italy: 'Italy',
      japan: 'Japan',
      latvia: 'Latvia',
      maldives: 'Maldives',
      montenegro: 'Montenegro',
      newZealand: 'New Zealand',
      russia: 'Russia',
      serbia: 'Serbia',
      spain: 'Spain',
      sriLanka: 'Sri Lanka',
      thailand: 'Thailand',
      turkey: 'Turkey',
      ukraine: 'Ukraine',
      vaticanCity: 'Vatican City',
    },
    subtitle: 'Avatar and social media',
  },
  skills: {
    text: 'Develop <0>applications</0>, <1>multi-page websites</1>, <2>landing pages</2> && <3>admin panels</3>. Love the <4>{{0}}</4> ecosystem and also work with <4>{{1}}</4>. Use <4>{{3}}</4> || <4>{{4}}</4> for {{2}} projects. Work with AI agents <4>{{5}}</4> && <4>{{6}}</4>. Create <5>{{7}} videos</5> && edit them in <4>{{8}}</4>',
    feature: {
      interface: {
        label: 'Creating usable and reliable interfaces',
        text: 'I build polished interfaces with clear interactions and well-thought-out business logic. Understand when to use a specific element, component or widget. Handle edge cases and pay attention to security and {{0}}',
      },
      performance: {
        label: 'Writing modern and performant code',
        text: 'I work with {{0}}, {{1}}, {{2}}, {{3}}, {{4}} and other modern technologies. Avoid unnecessary operations and memory leaks. Memoize heavy computations and optimize performance',
      },
      architecture: {
        label: 'Designing modular and scalable architecture',
        text: 'I think through architecture for each project. Use a modular approach, custom {{0}} and {{1}} principles. Create a clear code structure with a clean separation of concerns, so it is easy to maintain and extend',
      },
      code: {
        label: 'Writing clean and maintainable code',
        text: 'I write self-documenting code in a declarative style. Use {{0}}, {{1}} and proven style guides. Follow {{2}}, {{3}} and {{4}} principles. Refactor regularly. Readable code matters more than micro-optimizations',
      },
      state: {
        label: 'Managing application state',
        text: 'I separate local, global, server and {{0}} state. Build predictable data flow without duplication. Think through data loading, caching, synchronization and updates',
      },
      tools: {
        label: 'Using modern libraries and tools',
        text: 'I keep up with technology updates. Like the {{0}} ecosystem. Add dependencies intentionally, so each one solves a specific problem. Choose frameworks, libraries, utilities and tools based on the project. My <0>core toolkit</0>',
      },
      patterns: {
        label: 'Applying various patterns and techniques',
        text: 'Memoization, virtualization, lazy loading, optimistic updates, destructuring, decorator, currying, delegation, recursion, module, observer, proxy, mixin, throttling, debouncing, hydration..',
      },
      server: {
        label: 'Handling server requests',
        text: 'Deduplication, interceptors, caching, prefetching, aborting, retries, authentication, mutations, pagination, infinite scroll, progress tracking, offline mode, streams, parallel and dependent requests..',
      },
      markup: {
        label: 'Creating semantic, cross-browser and {{0}} markup',
        text: 'I build layouts pixel by pixel. Use modern {{0}} features and semantic {{1}} tags. Avoid "div soup". Account for browser differences and care about accessibility',
      },
      responsive: {
        label: 'Adapting interfaces for different devices',
        text: 'I use {{0}} approaches. Set up breakpoints and create flexible responsive layouts for different devices and resolutions. Test interfaces across screen widths down to the minimum size',
      },
      animation: {
        label: 'Creating advanced animations',
        text: 'I create performant {{0}}, {{1}}, {{2}} and {{3}} animations: smooth transitions, interactive flows, scroll animations and 3D effects. Keep them smooth and purposeful. Like {{4}}, {{5}} and {{6}}',
      },
      media: {
        label: 'Working with media and design',
        text: 'I work with raster and vector images, video and documents. Choose suitable file formats and optimize media without visible quality loss. Prototype layouts and contribute to design. Work in {{0}} and {{1}}',
      },
      test: {
        label: 'Testing and optimizing',
        text: 'I write unit, integration and end-to-end tests. Prefer {{0}} and {{1}}. Create and integrate {{2}} tests to validate product hypotheses. Optimize resource loading, {{3}} scores and {{4}}',
      },
      ai: {
        label: 'Using AI tools',
        text: 'I use AI agents for development, mainly {{0}} and {{1}}. Use prompt engineering, validate AI output, create skills and work with {{2}}. Integrate AI into workflows. Understand the capabilities and limits of generative AI',
      },
      integrations: {
        label: 'Integrating third-party services',
        text: 'I connect payment systems, {{0}}, analytics and external platforms. Have experience integrating {{1}}s and {{2}}s for {{3}}, {{4}}, {{5}}, {{6}}, {{7}}, {{8}}, {{9}} and other services. Adapt integrations to project requirements',
      },
      cicd: {
        label: 'Working with infrastructure and {{0}}',
        text: 'I use {{0}}, {{1}}, {{2}}, {{3}}, {{4}}, {{5}} and other cloud services for deployment. Set up build pipelines, automated tests, scripts and environments for stable releases',
      },
      tasks: {
        label: 'Planning and decomposing tasks',
        text: 'I plan the backlog, decompose and estimate tasks. Account for priorities, dependencies, risks and acceptance criteria. Turn ideas into a clear work plan. Combine {{0}}, {{1}} and my own planning system',
      },
      ownership: {
        label: 'Taking responsibility for the result',
        text: "I don't wait for step-by-step instructions. Clarify requirements, notice problems and propose solutions. Own tasks end to end and bring them to a finished result. Care about project quality and consistency. Work directly with the team and stakeholders",
      },
      mentor: {
        label: 'Reviewing code and mentoring',
        text: 'I mentor developers, give constructive feedback in pull requests and share experience with the team. Developed a corporate internship program and have experience conducting technical interviews',
      },
      blog: {
        label: 'Creating content for {{0}}',
        text: 'I write and edit scripts, speak on camera and think through video structure. Shoot, edit, process audio, color grade and create thumbnails. Prepare publications and communicate with subscribers',
      },
    },
    subtitle: 'Technologies',
    technologyGroup: {
      logic: 'Logic',
      ai: 'AI',
      markup: 'Markup',
      styles: 'Styles',
      utils: 'Utils',
      build: 'Build',
      deploy: 'Deploy',
      services: 'Services',
      misc: 'Misc',
      software: 'Software',
      hardware: 'Hardware',
    },
  },
  experience: {
    text: `<0>${common.occupation.lead}</0> at <1>{{0}}</1>. Built my <0>first website</0> at {{1}}. I've been working <0>professionally</0> in frontend development since {{2}}. Went from <0>junior developer</0> to <0>team lead</0>. I share my life, experience && knowledge on my <2>${common.title.blog}</2>`,
    projects: 'Projects',
    tools: 'Tools',
    duties: 'Duties',
    achievements: 'Achievements',
    current: 'Current position',
    occupation: common.occupation,
    job: {
      duty: {
        logicApps: 'Developing application business logic',
        logicAppsSites:
          'Developing business logic for applications and websites',
        logicModules: 'Developing business logic for application components',
        structureProjects: 'Designing project architecture',
        responsive: 'Building cross-browser, responsive layouts',
        rest: 'Working with {{0}}',
        restSocket: 'Working with {{0}} and {{1}}',
        refactor: 'Refactoring and maintaining code',
        tests: 'Writing unit, functional and end-to-end tests',
        support: 'Maintaining and improving projects',
        performance: 'Optimizing performance and {{0}}',
        tasks: 'Breaking down and estimating tasks',
        tasksTeam: 'Planning, breaking down and estimating team tasks',
        manage: 'Managing and developing the team',
        review: 'Conducting code reviews and interviews',
        serviceDesk: 'Handling {{0}} requests',
        hardwareInstall:
          'Installing, configuring and troubleshooting software and hardware',
        consult: 'Advising employees on technical issues',
        stakeholders: 'Working with stakeholders',
        marketingStakeholders:
          'Working with the marketing team and stakeholders',
        design: 'Prototyping, making design decisions and improving UX',
        graphics: 'Preparing graphics and editing images and PDF documents',
        graphicsImages: 'Preparing graphics and editing images',
        integration: 'Integrating and configuring third-party services',
        aiAgents: 'Integrating and configuring AI agents in workflows',
      },
      achievement: {
        frontendOwnership: 'Own frontend development across the company',
        frontendOwnershipPast: 'Owned frontend development across the company',
        corporateApps: 'Developed several projects for major clients',
        foreignProjects: 'Developed {{0}} diverse international projects',
        complexApp:
          'Developed dozens of components and sections for the application',
        analyticsCharts: 'Built an analytics section with custom charts',
        businessPlanPdf:
          'Created {{0}} templates for generating multi-page business plans in {{1}} format',
        pathLead: 'Progressed from developer to team lead',
        pathFront: 'Progressed from junior to frontend developer',
        internship: 'Created a corporate internship program',
        mentor: 'Mentored several interns',
        mobile:
          'Built a corporate mobile app from scratch with {{0}} and released it on the {{1}} and {{2}}',
        interview:
          'Conducted dozens of interviews and hired a dozen developers',
        technologiesBase: 'Got better at {{0}}, {{1}} and {{2}}',
        independent: 'Became more autonomous and organized',
        visa: 'Relocated to New Zealand on a company-sponsored work visa',
        work: 'Improved my teamwork skills',
        orders: 'Handled thousands of support requests',
        hardware: 'Gained experience with software and hardware',
        softSkills: 'Improved my communication skills',
        animations: 'Built dozens of sections with advanced animations',
        interfaces:
          'Built multi-step forms, interactive maps, virtualised lists, drag-and-drop interactions, content editors and interfaces for analytics and data visualisation',
        financeApp:
          'Built a financial application from scratch with extensive business logic',
        pagesComponents:
          'Created new pages and components, expanded functionality and improved performance across the public website and internal platform',
        seoRoadmap:
          'Optimized the website for {{0}} and increased organic traffic',
        convertExperiments:
          'Integrated and configured {{0}} on the public website for {{1}} tests run by the SEO team',
        wordpressMigration:
          'Migrated content from a legacy {{0}} website to a server-rendered {{1}} application with a {{2}}',
        cmsIntegration:
          'Integrated {{0}} {{1}} and configured the visual editor, enabling the marketing team to manage content independently',
        cmsArchitecture:
          'Designed a scalable architecture for blocks and components',
        externalBugFixes:
          'Initiated bug fixes in third-party plugins and widgets',
        docs: 'Created corporate documentation using {{0}}',
        flp: 'Completed a corporate program focused on leadership, communication and teamwork',
        resident:
          "Obtained a New Zealand resident visa with the company's support",
        ai: 'Built and rolled out AI agent infrastructure for the team by configuring skills, {{0}} servers, access to third-party services and structured documentation covering the architecture and codebase',
        aiQa: 'Developed an AI tool for automated website content validation and report generation for the {{0}} team',
        newPortal:
          'Built a new version of the internal business platform from scratch using a modern tech stack',
      },
      feature: {
        busyFull: 'full-time',
        busyPart: 'part-time',
        remote: 'remote',
        office: 'office',
        hybrid: 'hybrid',
        moscow: 'Moscow, Russia',
        auckland: 'Auckland, New Zealand',
      },
    },
    subtitle: 'Timeline',
    next: 'Next',
    back: 'Back',
    refresh: 'Reset',
    continue: 'To be continued',
    other: 'Other',
    stepper: {
      step1: `Built my first multi-page website. Graduated from high school and enrolled at Moscow State University of Instrument Engineering and Computer Science. While studying, I started working as a <0>${common.occupation.support}</0> at {{0}}`,
      step2: `Worked as a <0>${common.occupation.support}</0> at {{0}}`,
      step3:
        'I graduated from university. Expanded my horizons in other areas of activity. I decided to become an actor and enrolled in the "Russian State University of Cinematography"',
      step4:
        'While studying at VGIK, I built personal projects and learned to code',
      step5: `Passed the interview, completed the test tasks and I got a job as a <0>${common.occupation.junior}</0> in the {{0}} company`,
      step6: `Worked as a <0>${common.occupation.junior}</0> in the {{0}}`,
      step7: `Was promoted to <0>${common.occupation.middle}</0> at {{0}}`,
      step8: `Worked as a <0>${common.occupation.middle}</0> at {{0}}. In my spare time, I built a project for {{1}}`,
      step9: `I was invited to the company {{0}} for the position of a <0>${common.occupation.middle}</0>. Made a decision to move from {{1}} to {{2}}`,
      step10: `Worked remotely as a <0>${common.occupation.middle}</0> in the {{0}}. Graduated from VGIK and obtained a second higher education`,
      step11: `Agreed with the {{0}} to continue working on projects in part-time mode. Received several offers for the position of a <0>${common.occupation.middle}</0>, chose the {{1}} company`,
      step12: `Worked as a <0>${common.occupation.middle}</0> at {{0}}`,
      step13: `Became a <0>${common.occupation.senior}</0> at {{0}}`,
      step14: `Worked as a <0>${common.occupation.senior}</0> in the {{0}}`,
      step15: `Expanded my responsibilities and was promoted to <0>${common.occupation.teamLead}</0> at {{0}}`,
      step16: `Worked as a <0>${common.occupation.teamLead}</0> in the {{0}}. Continued to collaborate on projects with the {{1}}`,
      step17:
        'Switched to mobile development. Built a cross-platform corporate mobile app from scratch and released it on {{0}} and {{1}}. Recruited a team to continue developing the app',
      step18: `Received an offer from the {{0}} for the position of <0>${common.occupation.lead}</0> with the possibility of relocation to New Zealand. Completed all tasks, handed over projects to successor at {{1}}. Accepted the offer from {{0}}`,
      step19: `Worked remotely as a <0>${common.occupation.lead}</0> in the New Zealand company {{0}}. I also provided frontend development consultations`,
      step20:
        'Moved to Montenegro and continued working remotely. Prepared the documents needed to relocate to New Zealand on a work visa sponsored by {{0}}. Launched my <0>{{1}} channel</0> and received the visa',
      step21:
        'I moved to New Zealand on a work visa from the {{0}} company. Worked, settled in, built relationships with hobbits and alpacas',
      step22: `Agreed with {{0}} to look for a new role as the company began winding down its core business. Completed the interview process and a technical assessment, then received an offer from {{1}} for a <0>${common.occupation.lead}</0> position. While waiting for my updated work visa, I continued working on projects with {{2}}`,
      step23: `I received an updated work visa and started as a <0>${common.occupation.lead}</0> at {{0}}. Obtained a New Zealand resident visa through the {{1}} pathway with the company's support`,
    },
  },
  portfolio: {
    limit: 'Projects without an {{0}} that I can showcase {{1}}',
    developed: 'Developed at',
    filterLabel: 'Filter projects by type',
    filter: {
      all: 'All projects',
      app: 'Application',
      site: 'Website',
      landing: 'Landing page',
      admin: 'Admin panel',
    },
    mobileApp: 'Mobile application',
    project: {
      'go-rentals': {
        text: 'Car rental and New Zealand trip planning website',
        description:
          'I develop and maintain the project using {{0}}. Build new pages and {{1}} components, using {{2}} for styling. Design sections and create prototypes aligned with the corporate brand guidelines and overall visual direction. Expand functionality and improve performance. Migrated content from a legacy {{3}} website to a server-rendered application with a {{4}}. Integrated {{5}}, configured the visual editor and designed a scalable architecture for content blocks and components. Optimize the website for {{6}}. Implemented application-level support for page caching at the edge. Update {{7}} tests in {{8}} and adapt them for automated execution in the pipeline. Develop and roll out infrastructure for AI agents: create skills, connect {{9}} servers, configure agent access to systems used by the team and maintain structured documentation covering the architecture and codebase',
      },
      'madfit-2': {
        text: 'Website for a fitness creator and mobile fitness app',
        description:
          'I developed the website from scratch using {{0}}. Built a {{1}}, responsive interface from the design. Created advanced scroll-driven animations. Implemented a subscription management section with payments through {{2}}',
      },
      'best-me': {
        text: 'AI service for creating personalised action plans',
        description:
          'I developed the application from scratch using {{0}}. Designed the architecture and implemented business logic. Integrated the backend API for working with {{1}} assistants, which generate questions and personalised plans based on user responses. Set up response streaming. Created an engine for building quizzes with branching flows from {{2}} configurations. Built a responsive interface with {{3}}. Set up {{4}} testing for user flows in {{5}}. Added {{6}} and {{7}} subscription payments',
      },
      'help-ai': {
        text: 'AI assistant for personal growth',
        description:
          'I developed the application from scratch using {{0}}. Designed the architecture and implemented business logic. Integrated the backend API for working with {{1}} assistants, which generate questions and personalised content based on user responses. Set up response streaming. Built a responsive interface with {{2}}. Added {{3}} subscription payments',
      },
      'reps-rest': {
        text: 'Interval training application',
        description:
          'I developed the application from scratch using {{0}} and {{1}}. Designed the architecture and implemented business logic. Set up server-state management with {{2}} and global state management with {{3}}. Built a {{4}}, responsive interface from the design. Implemented an offline-first approach with data stored in {{5}} and synchronised with the backend. Added {{6}} support and subscription management with payments through {{7}}',
      },
      'ally-2': {
        text: 'Landing page for a mobile app with interactive {{0}} figures',
        description:
          'I developed the landing page from scratch using {{0}}. Built a {{1}}, responsive interface from the design. Created advanced scroll-driven animations. Animated a {{4}} game scene using native {{2}} elements and {{3}} properties',
      },
      'strongher-cms': {
        text: 'Content management system for a mobile fitness app',
        description:
          'I developed the admin panel from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Set up server-state management with {{1}} and global state management with {{2}}. Prototyped the interface and built it with {{3}}. Developed video processing and conversion functionality using the WebAssembly version of {{4}}',
      },
      pridefit: {
        text: 'Subscription management service for a mobile fitness app',
        description:
          'I developed the application from scratch. Built a {{0}}, responsive interface from the design and implemented subscription management with payments through {{1}}',
      },
      'ally-cms': {
        text: 'Content management system for a mobile app with interactive {{0}} figures',
        description:
          'I developed the admin panel from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Set up server-state management with {{1}} and global state management with {{2}}. Prototyped the interface and built it with {{3}}',
      },
      'pridefit-cms': {
        text: 'Content management system for a mobile fitness app',
        description:
          'I developed the admin panel from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Set up server-state management with {{1}} and global state management with {{2}}. Prototyped the interface and built it with {{3}}. Developed video processing and conversion functionality using the WebAssembly version of {{4}}',
      },
      madfit: {
        text: 'Landing page and subscription service for a mobile fitness app',
        description:
          'I developed the landing page from scratch, then continued improving and maintaining it. Built a {{0}}, responsive interface from the design and added animations. Implemented a separate subscription management app with {{1}} payments',
      },
      'madfit-cms': {
        text: 'Content management system for a mobile fitness app',
        description:
          'I developed the admin panel from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Set up global state management and asynchronous data handling with {{1}}. Prototyped the interface and built it with {{2}}. Developed video processing and conversion functionality using the WebAssembly version of {{3}}',
      },
      'vibe-media': {
        text: 'Landing page for a digital marketing agency',
        description:
          'I developed the landing page from scratch using {{0}}. Built a {{1}}, responsive interface from the design. Created advanced scroll-driven animations',
      },
      tradease: {
        text: 'Construction order management service',
        description:
          "I developed the project from scratch using {{0}} and {{1}}. Designed the architecture and implemented the application's business logic. Set up global state management and asynchronous data handling with {{2}}. Built a {{3}}, responsive interface from the design",
      },
      't1-online': {
        title: 'T1 Online',
        text: 'Corporate mobile app for employees',
        description:
          'I developed the mobile app from scratch using {{0}}, {{1}} and {{2}}. Led the frontend team responsible for its ongoing development and maintenance. Designed the architecture and implemented the business logic. Set up global state management and asynchronous data handling with {{3}}. Prototyped and built the interface. Independently released the app on {{4}} and {{5}}',
      },
      'road-ninja-landing': {
        text: 'Landing page for a truck driver hiring service',
        description:
          'I developed the landing page from scratch using {{0}}. Built a {{1}}, responsive interface from the design and added animations',
      },
      'road-ninja': {
        text: 'Truck driver hiring service',
        description:
          "I developed the project from scratch using {{0}} and {{1}}. Led the frontend team responsible for its ongoing development and maintenance. Designed the architecture and implemented the application's business logic. Set up global state management and asynchronous data handling with {{2}}. Integrated {{3}} for real-time data exchange. Built the {{4}} interface from the design and added {{5}} components. Implemented a subscription management section with {{6}} payments",
      },
      celebration: {
        text: "New Year's mini app for sending greetings to company employees",
        description:
          'I developed the mini app from scratch using {{0}}. Prototyped the interface and built it with {{1}}. Implemented the business logic and added {{2}} support',
      },
      ally: {
        text: 'Landing page for a mobile app with interactive {{0}} figures',
        description:
          'I developed the landing page from scratch, then continued improving and maintaining it. Built a {{0}}, responsive interface from the design and added animations',
      },
      'present-me-landing': {
        text: 'Landing page for a jobseeker profile creation service',
        description:
          'I developed the landing page from scratch using {{0}}. Built a {{1}}, responsive interface from the design and added animations',
      },
      'present-me-portal': {
        text: 'Portal for a jobseeker profile creation service',
        description:
          'I developed the portal from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Set up global state management and asynchronous data handling with {{1}}. Prototyped the interface and built it with {{2}}',
      },
      'present-me': {
        text: 'Service for creating a jobseeker profile',
        description:
          'I developed the service from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Set up global state management and asynchronous data handling with {{1}}. Built a {{2}}, responsive interface from the design and added {{3}} components. Implemented custom routing and dynamic forms',
      },
      dropdrone: {
        text: 'Agricultural startup website',
        description:
          'I developed the website from scratch using the {{0}} template engine. Built a {{3}}, responsive interface from the design and added animations. Set up the project build using {{1}} and {{2}}',
      },
      'just-hatched': {
        text: 'Landing page for a newborn baby tracker app',
        description:
          'I developed the landing page from scratch using {{0}}. Built a {{1}}, responsive interface from the design and added animations',
      },
      uls: {
        text: "Unified account for a company's services",
        description:
          'I developed the project from scratch and led the frontend team responsible for its ongoing development and maintenance. Designed the architecture and implemented business logic for the {{0}} application. Prototyped the interface and built it with {{1}}. Integrated authentication with {{2}}',
      },
      'proximal-coffee': {
        text: 'Landing page for a coffee shop',
        description:
          'I developed the landing page from scratch using the {{0}} template engine. Built a {{3}}, responsive interface from the design and added animations. Set up the project build using {{1}} and {{2}}',
      },
      embp: {
        title: 'EMBP',
        text: 'Admin panel for a biometric platform',
        description:
          "I developed the project from scratch using {{0}} and {{1}}. Led the frontend team responsible for its ongoing development and maintenance. Designed the architecture and implemented the application's business logic. Set up global state management and asynchronous data handling with {{2}}. Prototyped the interface, built it with {{3}} and added a dark theme. Implemented a role system with a dedicated interface for each role",
      },
      '7glyphs-lite': {
        text: 'Landing page for a website development service',
        description:
          'I developed the landing page from scratch. Built a {{0}}, responsive interface from the design and added animations',
      },
      'melissa-chalmers': {
        text: 'Landing page for a fitness trainer',
        description:
          'I developed the landing page from scratch. Built a {{0}}, responsive interface from the design and added animations',
      },
      foodprint: {
        text: 'Mobile app for a service that lets users order food from restaurants at a discount',
        description:
          'Maintained the mobile app. Fixed layout issues, made changes to the business logic and upgraded libraries. Gained hands-on experience with {{0}}',
      },
      'foodprint-portal': {
        text: 'Portal for a service that lets users order food from restaurants at a discount',
        description:
          'I developed the portal from scratch, then continued improving and maintaining it. Designed the architecture and implemented business logic for the {{0}} application. Configured global state management with {{1}} and asynchronous data handling with {{2}}. Prototyped the interface and built it with {{3}}. Implemented role-based access with a dedicated interface for each role. Later migrated the project build from {{4}} to {{5}}',
      },
      'foodprint-landing': {
        text: 'Landing page for a service that lets users order food from restaurants at a discount',
        description:
          'I developed the landing page from scratch, then continued improving and maintaining it. Built a {{0}}, responsive interface from the design and added animations',
      },
      sds: {
        text: 'Enterprise document management system',
        description:
          "I developed the project from scratch using {{0}}. Led the frontend team responsible for its ongoing development and maintenance. Designed the architecture and implemented the application's business logic. Configured global state management with {{1}} and asynchronous data handling with {{4}}. Optimised computations with {{5}}. Prototyped the interface and built it with {{2}}. Integrated {{3}} and implemented role-based access control with a dedicated interface for each role",
      },
      strongher: {
        text: 'Website for a mobile fitness app',
        description:
          'I developed the website from scratch, then continued improving and maintaining it. Built a {{1}}, responsive interface from the design and added animations. Created a blog section and a subscription management section with {{0}} payments',
      },
      '7glyphs-2': {
        text: 'Digital agency website',
        description:
          'I improved and maintained the website. Built the responsive interface and added animations. Implemented the blog section and integrated the services page I had developed as a standalone landing page',
      },
      'rogue-travel': {
        text: 'Group booking service for flights and hotels',
        description:
          "I developed the project from scratch using {{0}}. Designed the architecture and implemented the application's business logic. Configured global state management with {{1}} and asynchronous data handling with {{2}}. Optimised computations with {{3}}. Integrated third-party services, including payments through {{4}}. Developed a design system with a UI component library and built a {{5}}, responsive interface from the design. Added virtualisation for large lists to improve performance",
      },
      'quarry-trucks': {
        text: 'Truck traffic monitoring service',
        description:
          "I joined a {{0}} and {{1}} project with basic markup and functionality. Built a new interface, implemented the application's full business logic and improved its performance",
      },
      'service-packages': {
        text: "Landing page for a digital agency's service packages",
        description:
          "I developed the landing page from scratch. Built a {{0}}, responsive interface from the design and added animations. The landing page later became part of the agency's main website",
      },
      '12-saffron': {
        text: 'Landing page for sale of the private home in New Zealand',
        description:
          'I developed the landing page from scratch. Built a {{2}}, responsive interface from the design and added animations. Configured the project build using {{0}} and {{1}}. The website helped sell the house',
      },
      'whip-around': {
        text: 'Vehicle inspection service',
        description:
          'I developed and maintained a {{0}} project using {{1}} and {{2}}. Built the interface, wrote scripts for interactive elements and set up requests to the {{4}}. Gained hands-on experience with {{3}}',
      },
      'lazyaz-dashboard': {
        text: 'Admin panel for a delivery service',
        description:
          "I adapted a {{0}} admin panel based on {{1}} and {{2}} to the project's needs. Built the UI, wrote scripts for interactive elements and set up {{3}} requests, gaining hands-on experience with {{4}}",
      },
      lazyaz: {
        text: 'Web platform for a delivery service',
        description:
          'This was the first commercial project I built from scratch, developed and maintained. Designed the architecture and implemented business logic for the {{4}} application. Configured global state management with {{0}} and asynchronous data handling with {{5}}. Integrated an interactive map with address search using the {{1}}. Developed a design system with a UI component library and built a {{6}}, responsive interface from the design. Set up the project build using {{2}} and {{3}}',
      },
      '7glyphs': {
        text: 'Digital agency website',
        description:
          'I improved and maintained the website. Rewrote the codebase from {{0}} to {{1}} and converted the multi-page website into a single-page application. Implemented client-side routing, made the layout responsive and added animations. Configured the project build using {{2}} and {{3}}',
      },
      msp: {
        title: 'Business navigator MSP',
        text: 'Service for entrepreneurs looking to start or grow a business',
        description:
          'This was my first commercial project as part of a frontend team. I strengthened my {{0}}, {{1}} and {{2}} skills. Developed dozens of application components and screens. Built an analytics section with custom charts. Created {{3}} templates for generating multi-page business plans in {{4}} format',
      },
    },
    subtitle: 'Screenshots',
    screenshot: 'Screenshot',
    mobile: 'mobile',
    screen: 'project screen',
  },
  blog: {
    description:
      "<0>Hi there! {{0}}</0><0>My name is Michael. I've been professionally engaged in frontend development for {{1}} years. I create projects of any complexity and bring UI/UX ideas to life. I went from junior coder to lead developer. Working at the New Zealand company {{2}}</0><0>In April 2023 I moved from Russia to New Zealand {{3}}</0><0>On this channel, I share my journey in programming and life, as well as my experience and knowledge. I hope it will be interesting and, perhaps, even a little useful {{4}}</0><0>Peace and love to everyone {{5}}",
    sortLabel: 'Sort videos by date',
    sort: {
      new: 'Latest',
      old: 'Oldest',
    },
    video: {
      'day-in-a-life-montenegro': {
        title:
          'A day in the life of a software engineer in Montenegro {{0}} Remote work',
        text: 'I will provide a detailed overview of my typical day in Montenegro and how I work remotely for a New Zealand-based company. I enjoy watching similar videos, so I decided to create my own',
      },
      'my-dreamdesk': {
        title: 'My dreamdesk {{0}} New no monitors setup',
        text: "I've finally fulfilled my dream — created a beautiful and convenient workspace. In this video, I'll provide a detailed explanation and showcase how it's set up, the devices I use, why I often work standing and why I don't need a large monitor",
      },
      'day-in-a-life-new-zealand': {
        title:
          'A day in the life of a software engineer in New Zealand {{0}} POV',
        text: "I was gifted the {{0}}, and someday I'll be filming myself surfing the waves of the Pacific Ocean in New Zealand. But for now, I invite you to spend a typical day with me in this distant and beautiful country through my eyes, that is, from a first-person point of view",
      },
      'how-i-became-software-engineer': {
        title:
          'How I became a software engineer at 27 {{0}} From actor to developer',
        text: "In this video, I'll share the story of how I made a drastic career change at the age of 27 and became a front-end developer. I'll talk about myself, the challenges I faced, where and how I learned, what helped me along the way and how I found my first job in {{0}}",
      },
    },
  },
  contact: {
    text: {
      part1: 'Do you need my <0>help</0>',
      part2: 'Have a <0>suggestion</0> for me',
      part3: 'Send me a <0>message</0> to <1>{{0}}</1> or use the form',
    },
    marker: 'I live here now',
    form: {
      name: 'Name',
      message: 'Message',
      send: 'Send',
    },
    success: {
      thank: 'Message sent. Thank you',
      callback: 'I will contact you shortly',
      ok: 'Good',
    },
  },
  copyright: {
    crafted: 'Crafted by',
    me: 'me',
    with: 'with',
  },
  other: {
    more: 'Details',
    expand: 'Expand all',
    collapse: 'Collapse all',
    see: 'See it live',
    error: 'Server connection error',
  },
  message: {
    newYear: '<0>Merry Christmas and Happy New Year!</0>',
  },
}

export default EN
