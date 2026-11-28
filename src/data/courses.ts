/**
 * COURSE CATALOGUE
 * ----------------
 * This is the single file to edit when real courses arrive.
 * Add, remove or change entries in `courses`; the whole site (catalogue,
 * dashboard, lessons, quizzes, assignments and certificates) reads from here.
 * The three entries below are sample courses used to preview the platform.
 */

export type Lesson = {
  id: string
  title: string
  minutes: number
  /** mp4 file in /public/video, or any direct video URL. Omit for a reading lesson. */
  video?: string
  poster?: string
  /** Lesson notes shown beneath the video (or as the lesson body). */
  notes: string[]
}

export type Question = {
  id: string
  prompt: string
  options: string[]
  answer: number
  explain: string
}

export type Course = {
  slug: string
  title: string
  tagline: string
  description: string
  category: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  image: string
  accent: string // tailwind gradient classes
  outcomes: string[]
  lessons: Lesson[]
  quiz: { passMark: number; questions: Question[] }
  assignment: { title: string; brief: string; checklist: string[] }
  sample?: boolean
}

export const courses: Course[] = [
  {
    slug: 'digital-skills-foundations',
    title: 'Digital Skills Foundations',
    tagline: 'Get confident with computers, files and the internet.',
    description:
      'A friendly start for anyone new to computers. You will learn how to use a laptop with confidence, stay organised, search the web well, write clear emails and keep your accounts safe.',
    category: 'Digital Skills',
    level: 'Beginner',
    image: '/img/lab-laptops.webp',
    accent: 'from-violet-600 to-fuchsia-500',
    sample: true,
    outcomes: [
      'Use a computer, folders and files without stress',
      'Search the internet and judge what you find',
      'Write a clear, polite professional email',
      'Protect your accounts with strong passwords',
    ],
    lessons: [
      {
        id: 'getting-started',
        title: 'Getting started with your computer',
        minutes: 1,
        video: '/video/digital-skills.mp4',
        poster: '/img/lab-class-sm.webp',
        notes: [
          'A computer has hardware (the parts you can touch, such as the screen, keyboard and mouse) and software (the programs that run on it).',
          'Always shut a computer down from the menu instead of holding the power button. This protects your work and your files.',
          'Practice: open a text program, type three sentences about yourself, and save the file with a clear name.',
        ],
      },
      {
        id: 'files-and-folders',
        title: 'Files, folders and staying organised',
        minutes: 6,
        notes: [
          'A file is a single piece of work, such as a document or a photo. A folder is a container that holds files so you can find them later.',
          'Give files names that you will understand in six months, for example "CV-Ada-2026.pdf" instead of "document1".',
          'Keep one main folder for each area of life, such as School, Work and Personal, and create sub-folders inside.',
          'Practice: create a folder called "My Learning" and put three files inside it.',
        ],
      },
      {
        id: 'searching-the-web',
        title: 'Searching the web and checking sources',
        minutes: 7,
        notes: [
          'Use short, specific words when you search. "Beginner video editing lessons" works better than "how do I learn everything about video".',
          'Check who published the page, when it was written and whether other trusted sites say the same thing.',
          'Be careful with pages that ask for money or personal details before showing you anything useful.',
        ],
      },
      {
        id: 'email-basics',
        title: 'Writing a clear professional email',
        minutes: 6,
        notes: [
          'A good email has a clear subject line, a short greeting, one main request and a polite closing.',
          'Keep paragraphs short. Put the most important point in the first two lines.',
          'Read your email aloud once before sending to catch mistakes.',
        ],
      },
      {
        id: 'staying-safe-online',
        title: 'Staying safe online',
        minutes: 6,
        notes: [
          'Use a different password for every important account, and make each one long. A phrase of several random words is strong and easy to remember.',
          'Turn on two-step verification wherever it is offered.',
          'Never share one-time codes, even with someone who says they are from a bank or a company.',
        ],
      },
    ],
    quiz: {
      passMark: 70,
      questions: [
        {
          id: 'q1',
          prompt: 'What is the best way to turn off a computer?',
          options: ['Hold the power button', 'Use the shut down option in the menu', 'Pull out the charger', 'Close the screen'],
          answer: 1,
          explain: 'Shutting down from the menu lets the computer close your work and files safely.',
        },
        {
          id: 'q2',
          prompt: 'Which file name is the most useful?',
          options: ['document1', 'new', 'CV-Ada-2026.pdf', 'final final 2'],
          answer: 2,
          explain: 'A clear, descriptive name helps you find the file later.',
        },
        {
          id: 'q3',
          prompt: 'What should you check before trusting a web page?',
          options: ['The colour of the page', 'Who published it and whether others agree', 'How many adverts it has', 'The length of the address'],
          answer: 1,
          explain: 'Knowing the publisher and comparing with other sources protects you from false information.',
        },
        {
          id: 'q4',
          prompt: 'Which password is the strongest?',
          options: ['12345678', 'myname2026', 'lantern-river-orange-seven-cloud', 'password'],
          answer: 2,
          explain: 'Long phrases made of random words are hard to guess and easy to remember.',
        },
        {
          id: 'q5',
          prompt: 'Someone asks you to read out the one-time code sent to your phone. What do you do?',
          options: ['Read it out quickly', 'Send it by text', 'Never share it with anyone', 'Share it only if they sound polite'],
          answer: 2,
          explain: 'One-time codes are private. Real companies never ask you to share them.',
        },
      ],
    },
    assignment: {
      title: 'Organise your digital space and write one email',
      brief:
        'Create a folder structure for your learning (School, Work, Personal, with at least one sub-folder), then write a short professional email to a tutor or employer introducing yourself. Paste your email and describe your folder structure below.',
      checklist: [
        'Your email has a clear subject line',
        'It has a greeting, one main request and a polite closing',
        'You described at least three folders you created',
      ],
    },
  },
  {
    slug: 'film-and-video-production',
    title: 'Film & Video Production Basics',
    tagline: 'Plan, shoot and tell a story with a camera.',
    description:
      'Learn how a film crew works, from the idea on paper to the shot on set. This course covers story planning, camera basics, sound and light, and how to work well as part of a team on location.',
    category: 'Film & Media',
    level: 'Beginner',
    image: '/img/hero-set.webp',
    accent: 'from-amber-500 to-fuchsia-500',
    sample: true,
    outcomes: [
      'Turn an idea into a simple shot list',
      'Frame a steady, well-composed shot',
      'Understand the main roles on a film crew',
      'Capture clear sound and good light',
    ],
    lessons: [
      {
        id: 'story-first',
        title: 'Story first: from idea to shot list',
        minutes: 1,
        video: '/video/film-basics.mp4',
        poster: '/img/field-crew-sm.webp',
        notes: [
          'Every film begins with a simple idea you can say in one sentence: who wants what, and what stands in the way?',
          'A shot list breaks the story into the pictures you need to capture, one shot at a time.',
          'Practice: write a one-sentence story and list five shots that would tell it.',
        ],
      },
      {
        id: 'camera-and-framing',
        title: 'Camera basics and framing',
        minutes: 8,
        notes: [
          'A wide shot shows the place, a medium shot shows a person and their actions, and a close-up shows emotion or detail.',
          'The rule of thirds divides the frame into a three-by-three grid. Placing your subject near a line or crossing point feels balanced.',
          'Keep the camera steady: use a tripod, or brace your elbows against your body.',
        ],
      },
      {
        id: 'sound-and-light',
        title: 'Sound and light on location',
        minutes: 7,
        notes: [
          'Audience will forgive a simple picture, but not poor sound. Get the microphone as close to the speaker as possible.',
          'Soft daylight from a window or open shade flatters faces. Avoid placing your subject with a bright window behind them.',
          'Always listen with headphones while recording.',
        ],
      },
      {
        id: 'crew-roles',
        title: 'Crew roles and teamwork',
        minutes: 6,
        notes: [
          'The director guides the story, the camera operator frames the shots, the sound recordist captures audio and the producer keeps the schedule and the budget.',
          'On small productions one person may do several jobs. Communicate clearly and say what you need before you roll.',
          'Always do a quick safety check of cables, stands and walking paths.',
        ],
      },
    ],
    quiz: {
      passMark: 70,
      questions: [
        {
          id: 'q1',
          prompt: 'What does a shot list help you do?',
          options: ['Choose actors', 'Plan the pictures you need to capture', 'Pick the music', 'Book a venue'],
          answer: 1,
          explain: 'A shot list turns the story into the exact pictures you need on the day.',
        },
        {
          id: 'q2',
          prompt: 'Which shot shows the place where a scene happens?',
          options: ['Close-up', 'Wide shot', 'Extreme close-up', 'Insert'],
          answer: 1,
          explain: 'A wide shot shows the surroundings and sets the scene.',
        },
        {
          id: 'q3',
          prompt: 'What is the best way to improve recorded speech?',
          options: ['Turn up the volume afterwards', 'Place the microphone close to the speaker', 'Record from far away', 'Use a louder room'],
          answer: 1,
          explain: 'Distance from the microphone is the biggest factor in clear sound.',
        },
        {
          id: 'q4',
          prompt: 'Who frames the shots on a film crew?',
          options: ['The producer', 'The camera operator', 'The sound recordist', 'The runner'],
          answer: 1,
          explain: 'The camera operator frames and captures the pictures.',
        },
      ],
    },
    assignment: {
      title: 'Plan a 60-second story',
      brief:
        'Write the one-sentence idea for a 60-second film, then list at least six shots (wide, medium or close-up) in the order you would film them. Say where you would place the microphone and where the light would come from.',
      checklist: [
        'Your story idea is one clear sentence',
        'You listed at least six shots and named each shot type',
        'You described microphone position and light direction',
      ],
    },
  },
  {
    slug: 'creative-arts-and-design',
    title: 'Creative Arts & Design Essentials',
    tagline: 'Develop your eye, your hands and your own style.',
    description:
      'A hands-on introduction to creative work. Learn how to gather inspiration, sketch ideas, choose colour, work with materials and present your finished piece with confidence.',
    category: 'Creative Arts',
    level: 'Beginner',
    image: '/img/creative-group.webp',
    accent: 'from-teal-500 to-violet-600',
    sample: true,
    outcomes: [
      'Gather and organise inspiration in a mood board',
      'Sketch ideas quickly before you commit',
      'Choose colours that work well together',
      'Present your work and ask for feedback',
    ],
    lessons: [
      {
        id: 'finding-inspiration',
        title: 'Finding inspiration and building a mood board',
        minutes: 1,
        video: '/video/creative-arts.mp4',
        poster: '/img/creative-group-sm.webp',
        notes: [
          'A mood board is a collection of pictures, colours, fabrics and words that show the feeling you want your work to have.',
          'Collect more than you need, then remove everything that does not fit until a clear direction appears.',
          'Practice: gather ten images or materials around one theme and pick your favourite three.',
        ],
      },
      {
        id: 'sketching-ideas',
        title: 'Sketching ideas fast',
        minutes: 6,
        notes: [
          'Sketching is thinking on paper. Do not aim for beautiful, aim for quick and clear.',
          'Draw the same idea in three different ways before choosing one.',
          'Label the parts of your sketch with notes about colour, size and materials.',
        ],
      },
      {
        id: 'colour-and-materials',
        title: 'Colour and materials',
        minutes: 7,
        notes: [
          'Choose one main colour, one supporting colour and one accent. Too many equally strong colours compete for attention.',
          'Test materials on a small piece before using them on the final work.',
          'Look at your work in daylight, because colours change under different light.',
        ],
      },
      {
        id: 'presenting-your-work',
        title: 'Presenting your work',
        minutes: 5,
        notes: [
          'Explain your idea in three parts: what inspired you, what you made and what you learned.',
          'Invite feedback by asking a clear question, such as "Which part feels strongest to you?"',
          'Listen without defending. Write down what you hear and decide later what to use.',
        ],
      },
    ],
    quiz: {
      passMark: 70,
      questions: [
        {
          id: 'q1',
          prompt: 'What is a mood board?',
          options: ['A list of prices', 'A collection of images, colours and words showing a feeling', 'A school timetable', 'A final artwork'],
          answer: 1,
          explain: 'A mood board gathers references that guide the look and feel of your work.',
        },
        {
          id: 'q2',
          prompt: 'What is the purpose of a quick sketch?',
          options: ['To make a perfect picture', 'To explore ideas on paper', 'To avoid planning', 'To replace the final piece'],
          answer: 1,
          explain: 'Quick sketches let you explore and compare ideas before committing.',
        },
        {
          id: 'q3',
          prompt: 'A balanced colour scheme usually has...',
          options: ['Ten equal bright colours', 'One main, one supporting and one accent colour', 'Only black', 'Random colours'],
          answer: 1,
          explain: 'A clear main colour with support and accent keeps the work balanced.',
        },
        {
          id: 'q4',
          prompt: 'When you receive feedback you should...',
          options: ['Argue quickly', 'Listen and write it down', 'Ignore it', 'Leave the room'],
          answer: 1,
          explain: 'Listening and noting feedback lets you decide thoughtfully what to use.',
        },
      ],
    },
    assignment: {
      title: 'Create your mood board and three sketches',
      brief:
        'Choose a theme, gather at least ten images or materials, and pick your three favourites. Describe the colours you chose (main, supporting, accent) and explain how you would turn them into a finished piece.',
      checklist: [
        'You named your theme and described your three favourites',
        'You identified a main, supporting and accent colour',
        'You explained how you would make the finished piece',
      ],
    },
  },
]

export const getCourse = (slug?: string) => courses.find((c) => c.slug === slug)
export const totalMinutes = (c: Course) => c.lessons.reduce((a, l) => a + l.minutes, 0)
