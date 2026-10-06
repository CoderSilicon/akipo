export const author = {
  name: "Sakurai Akihiro",
  native: "櫻井 明宏",
  roles: "Author",
  email: "sourishkumar8@gmail.com",
  fakeEmail: "hello@sakuraiakihiro.com",
  rolesLine: "Writer and calligrapher. I write essays, poems, and books.",
  sign: "Open to commissions, lectures, and translations.",
  available: "Currently taking commissions and lecture invitations for 2026.",
};

export const about = [
  "The above is my name. I am a author who loves to do calligraphy and learn languages in free time. I have lived in many places, and most of what stories I know I learned somewhere in between while living there.",
  "I write stories, poems, and the occasional book. I also am a keen bookworm and have a urge to collect and read books - more old, more better. I copy characters by hand, and I still believe that is the better way to learn a language. Please don't learn my way, but I do hope you find your own way to learn languages.",
  "I might not be the most skilled writer, but I try to be the most authentic and most expressive as far as I can.",
];

export type Work = {
  title: string;
  kind: string;
};

export const works: Work[] = [
  {
    title: "First Sight",
    kind: "A poem on the first time two people look at each other.",
  },
  {
    title: "Quoi ca ?",
    kind: "A quick glimpse of how fear is experienced.",
  },
  {
    title: "Room 486",
    kind: "A short story about a apartment room which shouldn't exist.",
  },
  {
    title: "Distress",
    kind: "A broken signal found from unknown place",
  },  
    {
    title: "and much more",
    kind: "which is not listed here, but you can find them in my writings.",
  },  
];

/** The one page in the middle that is neither biography nor bibliography. */
export const notes = [
  "Above all the things you saw, were few of my works - which I brag.",
  "I wrote them in the quiet of my room, and I hope you read them in the quiet of yours.",
  "Stay as long as you like seeing the images, ",
  "No one is going to ask you to leave!",
];
