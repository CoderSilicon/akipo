export type FontKey = 'fraunces' | 'instrument' | 'space' | 'sora' | 'mono' | 'caveat'

export type QuizQuestion = {
  prompt: string
  options: string[]
  answer: number
  note: string
}

export type BuilderSet = {
  label: string
  options: string[]
}

export type DemoSpec =
  | { kind: 'mood' }
  | { kind: 'orrery' }
  | { kind: 'timeline'; eras: { title: string; text: string }[] }
  | { kind: 'line' }
  | { kind: 'draw' }
  | { kind: 'beat' }
  | { kind: 'pendulum' }
  | { kind: 'gates' }
  | { kind: 'quiz'; questions: QuizQuestion[] }
  | { kind: 'haiku' }
  | { kind: 'builder'; mode: 'story' | 'scene'; sets: BuilderSet[] }
  | { kind: 'debate'; motion: string; sides: { label: string; arguments: string[] }[] }
  | { kind: 'plot' }
  | { kind: 'voice' }
  | { kind: 'piano' }
  | { kind: 'vitals' }
  | { kind: 'thought'; scenario: string; options: { label: string; reflection: string }[] }
  | { kind: 'game' }
  | { kind: 'cards'; label: string; cards: { title: string; text: string }[] }

export type Field = {
  slug: string
  number: string
  group: 'Field' | 'Role'
  title: string
  short: string
  blurb: string
  paragraphs: string[]
  notes: string[]
  keywords: string[]
  demoTitle: string
  demoNote: string
  demo: DemoSpec
  display: FontKey
  body: FontKey
}

export const fontClasses: Record<FontKey, string> = {
  fraunces: 'font-fraunces',
  instrument: 'font-instrument',
  space: 'font-space',
  sora: 'font-sora',
  mono: 'font-mono',
  caveat: 'font-caveat',
}

export const fields: Field[] = [
  {
    slug: 'psychology',
    number: '01',
    group: 'Field',
    title: 'Psychology',
    short: 'How minds learn, feel, and defend themselves.',
    blurb:
      'The study of behaviour and the processes behind it, studied carefully rather than guessed.',
    paragraphs: [
      'Psychology looks at attention, memory, emotion, development, and the situations that shape all of them. I like that it refuses to treat people as either simple machines or mysterious spirits. There is usually a mechanism and a meaning.',
      'My interest is in the ordinary: why a habit sticks, why a room can feel unsafe, how sleep changes a mood, how a story can make someone feel understood. Good psychology is specific and testable; good practice is patient and humane. Both matter.',
    ],
    notes: [
      'A hypothesis should be falsifiable, or it is a poem rather than a finding.',
      'Context is part of the result, not noise around it.',
      'Empathy is a skill of attention, not a substitute for evidence.',
    ],
    keywords: ['Cognitive', 'Clinical', 'Research', 'Empathy', 'Behaviour'],
    demoTitle: 'A small mood map',
    demoNote: 'Choose the closest word. This is a prompt for reflection, not a diagnosis.',
    demo: { kind: 'mood' },
    display: 'sora',
    body: 'sora',
  },
  {
    slug: 'astronomy',
    number: '02',
    group: 'Field',
    title: 'Astronomy',
    short: 'The sky as a clock, an archive, and a reason to look up.',
    blurb: 'The study of objects and processes beyond Earth, measured with patience.',
    paragraphs: [
      'Astronomy covers planets, moons, stars, galaxies, and the geometry of the cosmos. Many answers arrive years after the question, because the universe is slow and the light is old.',
      'I like the scale and the humility. A spectrum can tell us what a star is made of without sending anyone there. The sky is not decoration; it is data, and a dark sky is a scientific instrument as much as a pleasure.',
    ],
    notes: [
      'A light-year is a distance, not a time.',
      'Redshift and spectra are clues about motion and composition.',
      'Observation conditions change what can be claimed.',
    ],
    keywords: ['Orbits', 'Spectroscopy', 'Deep sky', 'Seasons', 'Observation'],
    demoTitle: 'A small orrery',
    demoNote: 'The dots orbit at different speeds. Pause it if you want to look rather than watch.',
    demo: { kind: 'orrery' },
    display: 'space',
    body: 'space',
  },
  {
    slug: 'history',
    number: '03',
    group: 'Field',
    title: 'History',
    short: 'The long argument about how we got here, told from evidence.',
    blurb: 'The study of the past through sources, context, and the questions we bring to them.',
    paragraphs: [
      'History is not a list of dates. It is an argument about causes, context, and consequences, built from documents, objects, images, landscapes, and the traces people leave behind.',
      'I like reading against the grain: who wrote the record, who was omitted, and what a source cannot tell us. Good history makes the familiar strange and the strange familiar, and it admits what it does not know.',
    ],
    notes: [
      'A source is a claim with an author, a purpose, and a gap.',
      'Contrast is often more revealing than a single timeline.',
      'The past is not a wardrobe to copy from; it is a set of solved and unsolved problems.',
    ],
    keywords: ['Sources', 'Context', 'Change', 'Memory', 'Evidence'],
    demoTitle: 'Six eras, one argument',
    demoNote: 'Pick an era. The point is the connection between periods, not the period itself.',
    demo: {
      kind: 'timeline',
      eras: [
        { title: 'Deep time', text: 'Geological and human deep time shrinks the story of a life into a thin layer.' },
        { title: 'Early states', text: 'Writing, cities, and bureaucracy make records possible, and records make power visible.' },
        { title: 'Trade and contact', text: 'Routes move goods, germs, ideas, and people; change rarely travels alone.' },
        { title: 'Revolutions', text: 'New political and industrial ideas reorganize work, time, and who counts as a citizen.' },
        { title: 'World wars', text: 'Total conflict shows how industrial systems and ideology can scale destruction.' },
        { title: 'The present', text: 'Digital records and global networks change what can be remembered and who gets to tell it.' },
      ],
    },
    display: 'fraunces',
    body: 'fraunces',
  },
  {
    slug: 'literature',
    number: '04',
    group: 'Field',
    title: 'Literature',
    short: 'Language made deliberate: what a form can hold that a summary cannot.',
    blurb: 'Writing that attends to voice, image, structure, and the pressure of language.',
    paragraphs: [
      'Literature is writing that cares about form as well as message: rhythm, image, voice, structure, and the possibilities of a language. It is not the same as poetry, though poetry is one of its forms.',
      'I care about precision and strangeness: the sentence that makes you hear something differently. A good text can be summarised, but the summary is not the experience. Literature trains attention to what is chosen and what is left out.',
    ],
    notes: [
      'Form is not decoration; it is part of the argument.',
      'Interpretation is a conversation with the text, not a projection onto it.',
      'The best writing leaves room for the reader to think.',
    ],
    keywords: ['Form', 'Voice', 'Image', 'Interpretation', 'Craft'],
    demoTitle: 'Mix a line',
    demoNote: 'Choose an image, a verb, and a place. The result is a prompt, not a poem.',
    demo: { kind: 'line' },
    display: 'instrument',
    body: 'sora',
  },
  {
    slug: 'drawing-painting',
    number: '05',
    group: 'Field',
    title: 'Drawing & Painting',
    short: 'Looking closely, then making a mark that argues back.',
    blurb: 'Visual making built on observation, decisions, and revision.',
    paragraphs: [
      'Drawing and painting make seeing visible. They involve observation, edge, tone, colour, composition, and the willingness to revise. A mark is not a copy of what the eye reports; it is a claim about what matters.',
      'I like the physicality of it: pressure, grain, bleed, and the way a surface changes a decision. Painting can be analytical and abstract at once; drawing can be precise or loose. The medium sets problems, and the problems are useful.',
    ],
    notes: [
      'Studies and failed attempts are part of the work, not an embarrassment before it.',
      'Value often matters more than colour at first.',
      'A surface is a collaborator, not a neutral backdrop.',
    ],
    keywords: ['Observation', 'Value', 'Colour', 'Composition', 'Studies'],
    demoTitle: 'Drawing desk',
    demoNote: 'Draw on the canvas, change the brush, and clear the page when you want a fresh start.',
    demo: { kind: 'draw' },
    display: 'caveat',
    body: 'space',
  },
  {
    slug: 'science-experiments',
    number: '07',
    group: 'Field',
    title: 'Science Experiments',
    short: 'Questions made testable, and mistakes made useful.',
    blurb: 'Observation, hypothesis, prediction, test, and revision.',
    paragraphs: [
      'Experimental science is a cycle: observation, question, hypothesis, prediction, test, analysis, revision. The method is not a magic formula; it is a set of checks against self-deception. Controls, repetition, and clear measurement do a lot of the work.',
      'I like a good experiment because it can fail informatively. A result that contradicts the hypothesis is not a waste; it is information. The hard part is often designing a test that could actually change the conclusion.',
    ],
    notes: [
      'A result is only as good as the question it can answer.',
      'A contradiction is data, not defeat.',
      'Method needs curiosity, and curiosity needs method.',
    ],
    keywords: ['Hypothesis', 'Controls', 'Measurement', 'Repetition', 'Revision'],
    demoTitle: 'Pendulum lab',
    demoNote: 'Change the length or gravity, then compare the swing. The period changes with length, not mass.',
    demo: { kind: 'pendulum' },
    display: 'mono',
    body: 'space',
  },
  {
    slug: 'singing',
    number: '16',
    group: 'Role',
    title: 'Singing',
    short: 'Singer, vocalist, performer — voice, breath, pitch, presence.',
    blurb: 'The voice as an instrument, shaped by breath, pitch, rhythm, and expression.',
    paragraphs: [
      'Singing is the use of the voice as an instrument. It spans vocal technique, repertoire, improvisation, and performance. The body is the instrument, and its habits, health, and context all matter.',
      'I like the directness of it: sound leaves the body and enters a room immediately. There is no way to fake breath support for long, and a small change in pitch or timing can alter the whole effect.',
    ],
    notes: [
      'Breath support is a coordination skill, not a matter of pushing harder.',
      'Listening to other singers is part of the craft; blend and balance matter.',
      'Vocal health is part of technique, not a separate concern.',
    ],
    keywords: ['Breath', 'Pitch', 'Tone', 'Repertoire', 'Performance'],
    demoTitle: 'Note ladder',
    demoNote: 'Choose a note and hold the button to hear a tone. This is a pitch reference, not a substitute for a teacher.',
    demo: { kind: 'voice' },
    display: 'caveat',
    body: 'space',
  },
  {
    slug: 'storytelling',
    number: '17',
    group: 'Role',
    title: 'Storytelling',
    short: 'Storyteller, writer, author, narrator — sequencing events so care matters.',
    blurb: 'Selecting and ordering events so meaning emerges through tension and change.',
    paragraphs: [
      'Storytelling is the craft of selecting and ordering events so that meaning emerges through tension, change, and attention. It includes oral tradition, fiction, nonfiction, film, games, and everyday narration. A story is not just a sequence; it is a sequence with a point of view.',
      'I like the economics of story: what to delay, what to reveal, what to leave out. A strong opening creates a question; a strong turn changes the stakes; an ending can resolve, deepen, or refuse closure.',
    ],
    notes: [
      'What to leave out is as important as what to include.',
      'Audience and context shape what lands.',
      'A retelling is a new interpretation, not a copy.',
    ],
    keywords: ['Structure', 'Tension', 'Point of view', 'Audience', 'Retelling'],
    demoTitle: 'Story builder',
    demoNote: 'Pick a protagonist, setting, problem, and twist. The story is a prompt to continue.',
    demo: {
      kind: 'builder',
      mode: 'story',
      sets: [
        { label: 'Protagonist', options: ['A mapmaker who is afraid of open water', 'A repairwoman who finds a letter', 'A student who can hear the weather', 'A guard who loves the archive'] },
        { label: 'Setting', options: ['A coastal town at low tide', 'a city after the rain', 'An observatory in winter', 'A library with no windows'] },
        { label: 'Problem', options: ['A map that is one day out of date', 'A message with no sender', 'A sound that arrives before the storm', 'A door that opens onto a room that was removed'] },
        { label: 'Twist', options: ['The map is a memory', 'The letter was written by the future', 'The sound is a warning', 'The room is still being built'] },
      ],
    },
    display: 'fraunces',
    body: 'sora',
  },
  {
    slug: 'musical-instruments',
    number: '19',
    group: 'Role',
    title: 'Musical Instruments',
    short: 'Instrumentalist, musician, composer — touch, resonance, and craft.',
    blurb: 'The use of a physical or electronic instrument to produce organised sound.',
    paragraphs: [
      'Instrumental music is the use of an instrument to produce organised sound. Each instrument has a range, timbre, response, and set of techniques; the player’s body and the instrument’s design shape what is possible.',
      'I like the feedback loop of practice: a passage, a slow attempt, a correction, a repetition. An instrument is not a neutral background for music; it participates in the phrasing and limits the interpretation.',
    ],
    notes: [
      'Timbre is part of the message, not just colour.',
      'Practice is a loop of attempt, feedback, and variation.',
      'Instruments carry culture, technique, and history.',
    ],
    keywords: ['Technique', 'Timbre', 'Practice', 'Resonance', 'Repertoire'],
    demoTitle: 'Keyboard',
    demoNote: 'Click or hold the keys to sound tones. A simple synth, not an instrument you can depend on for performance.',
    demo: { kind: 'piano' },
    display: 'space',
    body: 'space',
  },
]

export const publicFields = [
  'psychology',
  'astronomy',
  'history',
  'literature',
  'drawing-painting',
  'science-experiments',
  'singing',
  'storytelling',
  'musical-instruments',
]
  .map((slug) => fields.find((field) => field.slug === slug))
  .filter((field): field is Field => Boolean(field))