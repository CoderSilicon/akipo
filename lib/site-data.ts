export type Work = {
  slug: string
  title: string
  language: string
  type: string
  year: string
  description: string
  featured?: boolean
}

export type FloatingScript = {
  char: string
  position: string
}

export type NavLink = {
  href: string
  label: string
}

export const author = {
  name: 'Sakurai Akihiro',
  nameNative: '櫻井 明宏',
  email: 'hello@sakuraiakihiro.com',
  roles: 'Writer · Calligrapher · Linguist',
  location: 'Tokyo, Japan',
  tagline: 'I write stories; Few which might haunt you and Few which will remind you the beauty of this world.',
  bio: [
    'I publish essays, poetry, and calligraphic books. I translate contemporary fiction across languages that do not always agree.',
    'My writing begins in one tongue and is revised in another. I teach myself occasional workshops on brush and translation, in my household.',
  ],
  availability:
    'Available for book commissions, translation projects, editorial work, exhibitions, and lectures.',
}

export const navLinks: NavLink[] = [
  { href: '/works', label: 'Works' },
  { href: '/#words', label: 'Words' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]

export const works: Work[] = [
  {
    slug: 'first-sight',
    title: 'First Sight',
    language: 'English',
    type: 'Poem',
    year: '2025',
    description:
      'It is a poem which tells you about that beautiful moment when your eyes meet her/his eyes for the first time.',
    featured: true,
  },
  {
    slug: 'quoi-ca',
    title: 'Quoi ca?',
    language: 'Français',
    type: 'Poem',
    year: '2024',
    description:
      'A book of brush-written poems with parallel texts in Japanese, English, and Hindi. Each spread pairs one calligraphic composition with a short prose note on how the piece was made.',
    featured: true,
  },
  {
    slug: 'zaiku-being-here',
    title: '在空 — Being Here',
    language: '中文 / Français / বাংলা',
    type: 'Poetry translation',
    year: '2023',
    description:
      'Translations of contemporary Chinese and Bengali poets into French, with an introductory essay on carrying tone across scripts and sound systems.',
    featured: true,
  },
  {
    slug: 'letters-from-the-studio',
    title: 'Letters from the Studio',
    language: 'English / 日本語',
    type: 'Essay series',
    year: '2022',
    description:
      'Monthly essays on reading, revision, and the daily practice of writing by hand. Originally published in a literary magazine and collected here in bilingual form.',
  },
  {
    slug: 'ink-notes',
    title: 'Ink Notes',
    language: '日本語',
    type: 'Calligraphy monograph',
    year: '2021',
    description:
      'A study of single-stroke compositions, with photographs of the working process and notes on paper, ink, and pressure.',
  },
  {
    slug: 'paris-tokyo-notebook',
    title: 'Paris–Tokyo Notebook',
    language: 'Français / English',
    type: 'Travel writing',
    year: '2020',
    description:
      'Observations from residencies in Paris and Tokyo on language, city rhythm, and what changes when a sentence crosses an ocean.',
  },
  {
    slug: 'small-voices',
    title: 'Small Voices',
    language: '中文 / English',
    type: 'Translation anthology',
    year: '2019',
    description:
      'An anthology of short fiction by women writers from Taiwan and Hong Kong, translated into English with contextual notes for each author.',
  },
]

export const featuredWorks = works.filter((work) => work.featured)

export const floatingScripts: FloatingScript[] = [
  { char: '永', position: 'top-[18%] left-[23%] text-[5.5rem] max-[760px]:text-[3rem] max-[760px]:left-[8%] max-[760px]:top-[5%]' },
  { char: '한', position: 'top-[36%] right-[9%] text-[5.1rem] max-[760px]:text-[2.8rem] max-[760px]:right-[6%] max-[760px]:top-[5%]' },
  { char: 'अ', position: 'top-[12%] right-[32%] text-[4.7rem] max-[760px]:text-[2.6rem] max-[760px]:right-[35%] max-[760px]:top-[5%]' },
  { char: 'ع', position: 'top-[42%] left-[6%] text-[4.6rem] max-[760px]:text-[2.5rem] max-[760px]:left-[6%] max-[760px]:top-[18%]' },
  { char: 'ก', position: 'bottom-[25%] right-[28%] text-[4.5rem] max-[760px]:text-[2.4rem] max-[760px]:right-[8%] max-[760px]:top-[18%]' },
  { char: 'অ', position: 'bottom-[18%] left-[12%] text-[4.2rem] max-[760px]:text-[2.3rem] max-[760px]:left-[35%] max-[760px]:top-[18%]' },
  { char: 'ა', position: 'top-[58%] left-[27%] text-[3.6rem] max-[760px]:text-[2rem] max-[760px]:left-[6%] max-[760px]:top-[31%]' },
  { char: 'Ω', position: 'bottom-[8%] right-[7%] text-[3.8rem] max-[760px]:text-[2.1rem] max-[760px]:right-[8%] max-[760px]:top-[31%]' },
  { char: 'Я', position: 'top-[70%] left-[56%] text-[4rem] max-[760px]:text-[2.2rem] max-[760px]:left-[35%] max-[760px]:top-[31%]' },
  { char: 'א', position: 'top-[8%] left-[42%] text-[3.4rem] max-[760px]:text-[1.9rem] max-[760px]:left-[6%] max-[760px]:top-[44%]' },
  { char: 'ა', position: 'top-[34%] left-[34%] text-[3.6rem] max-[760px]:text-[2rem] max-[760px]:right-[35%] max-[760px]:top-[44%]' },
  { char: 'ሀ', position: 'top-[62%] left-[7%] text-[3.5rem] max-[760px]:text-[1.9rem] max-[760px]:left-[35%] max-[760px]:top-[44%]' },
  { char: 'あ', position: 'bottom-[12%] right-[40%] text-[3.4rem] max-[760px]:text-[1.9rem] max-[760px]:right-[8%] max-[760px]:top-[44%]' },
  { char: 'ა', position: 'top-[58%] left-[27%] text-[3.6rem] max-[760px]:text-[2rem] max-[760px]:left-[6%] max-[760px]:top-[57%]' },
  { char: 'ក', position: 'top-[62%] right-[6%] text-[3.7rem] max-[760px]:text-[2rem] max-[760px]:right-[8%] max-[760px]:top-[57%]' },
  { char: 'ä', position: 'top-[8%] left-[5%] text-[3.2rem] max-[760px]:text-[1.8rem] max-[760px]:left-[35%] max-[760px]:top-[57%]' },
  { char: 'அ', position: 'bottom-[9%] left-[39%] text-[5rem] max-[760px]:text-[2.7rem] max-[760px]:left-[6%] max-[760px]:top-[70%]' },
  { char: 'ক', position: 'top-[62%] right-[6%] text-[3.7rem] max-[760px]:text-[2rem] max-[760px]:right-[8%] max-[760px]:top-[70%]' },
  { char: 'œ', position: 'top-[32%] left-[45%] text-[2.6rem] max-[760px]:text-[1.5rem] max-[760px]:left-[35%] max-[760px]:top-[70%]' },
]
