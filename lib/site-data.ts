export const author = {
  name: "Akihiro",
  roles: "Storyteller",
  email: "akihirosakurai@gmail.com",
  rolesLine: "Storyteller. Poet. Learner. Music lover. Medical enthusiast.",
  heroLine: "Storyteller · Poet · Learner · Music lover",
  sign: "Open to commissions, lectures, and translations.",
  available: "Currently taking commissions and lecture invitations for 2026.",
};

export const about = [
  "Yes, I'm Akihiro. I tell stories — sometimes in words, sometimes in a line of handwriting, sometimes in a song I can't quite stop humming. Storytelling is the first thing I'd call myself, but it isn't the whole of me. As I write some of them myself too!",
  "I'm a keen learner aswell. I've lived betwixt places, and most of what I know I learned somewhere are; languages, old books and the way of peace. I copy characters by hand because I still believe it is the better way to learn; please don't learn my way as it's stupid, but I hope you find your own.",
  "Music is one of the great pleasures of my life. I listen widely, and I notice how a piece can change the temperature of a room; Infact yes, I do mimic them with my voice as well. I'm also drawn to medicine — to the body, to care, to the stories people tell about being well or unwell. It makes me a more patient listener.",
  "I write poems and stories, and I try to be authentic and expressive rather than merely skilled. If you've come for the poetry, I'm glad. If you've come for the rest of me, stay a while.",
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
    title: "Nettarunuli",
    kind: "A fearceful call of feminine power within thyself.",
  },
  {
    title: "Distress",
    kind: "A broken signal found from an unknown place.",
  },
  {
    title: "and much more",
    kind: "All of these are few of my written works. Some are here and some which is not listed here, but you can find them in my writings.",
  },
];

/** The one page in the middle that is neither biography nor bibliography. */
export const notes = [
  "Most of what I make starts as a question I can't put down.",
  "I learn by doing, and I'm usually a little out of my depth — that's the point.",
  "Music is the background of most days; medicine is the question underneath.",
  "I write poems the way I take notes: quickly, and then more carefully.",
  "Stay as long as you like. Nothing here asks you to leave.",
]
