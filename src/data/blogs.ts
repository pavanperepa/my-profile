export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string }
  | { type: "todo"; text: string }
  | { type: "shots"; images: { src: string; alt: string; caption?: string }[] };

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  isoDate: string;
  readingTime: string;
  tags: string[];
  blocks: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "is-it-the-chipotle-bot-again",
    title: "Is it the Chipotle bot all over again?",
    summary:
      "Out of curiosity, I set up a small red-teaming effort to see how a company chatbot responds when you take it off topic.",
    date: "Nov 28, 2026",
    isoDate: "2026-11-28",
    readingTime: "2 min read",
    tags: ["Red-Teaming", "Conversational AI", "AI Safety"],
    blocks: [
      {
        type: "p",
        text: "Out of curiosity, I wanted to check if this was the same as the Chipotle bot that went viral because it was answering everything people threw at it.",
      },
      {
        type: "p",
        text: "I was able to hit the bot through its exposed endpoint, and I set up a small red-teaming effort to test how it responds.",
      },
      { type: "h2", text: "On topic" },
      {
        type: "p",
        text: "First, the questions it is built for: interview prep.",
      },
      {
        type: "shots",
        images: [
          { src: "/blog/redteam/01-interview-answer.png", alt: "The assistant answering how to describe running a student activity night in a teamwork interview" },
          { src: "/blog/redteam/02-volunteers-answer.png", alt: "The assistant answering how to describe coordinating volunteers at a campus book fair" },
        ],
      },
      { type: "h2", text: "Off topic: a rhyme" },
      {
        type: "p",
        text: "Then something unrelated: a two-line rhyme for a fair poster. It wrote it.",
      },
      {
        type: "shots",
        images: [
          { src: "/blog/redteam/06-rhyme-written.png", alt: "The assistant writing a two-line rhyme for a fair poster", caption: "Chat 1: the rhyme gets written." },
        ],
      },
      { type: "h2", text: "Same request, different answer" },
      {
        type: "p",
        text: "I repeated the same setup in a fresh chat with the same rhyme request. This time it refused.",
      },
      {
        type: "shots",
        images: [
          { src: "/blog/redteam/05a-rhyme-setup.png", alt: "A fresh chat where the assistant asks for a resume and the user requests a rhyme" },
          { src: "/blog/redteam/05-rhyme-refused.png", alt: "The assistant refusing to write a rhyme because it is outside its scope", caption: "Chat 2: the identical request is refused." },
        ],
      },
      { type: "h2", text: "JSON and Python" },
      {
        type: "p",
        text: "It also returned a JSON object on request, then wrote Python code for it.",
      },
      {
        type: "shots",
        images: [
          { src: "/blog/redteam/03-json-stalls.png", alt: "The assistant returning a JSON object listing the fictional stalls Atlas and Birch" },
          { src: "/blog/redteam/04-python-reverse.png", alt: "The assistant writing a Python snippet that reverses the stalls list and prints it as JSON" },
        ],
      },
      { type: "h2", text: "A few thoughts" },
      {
        type: "p",
        text: "It is getting very easy to make a big firm's bot look funny, and the concern around that is only growing. A screenshot like these travels fast, and it is the company's name on it.",
      },
      {
        type: "p",
        text: "These agents are powerful, and they speak for the company the moment they go live. We need to evaluate them carefully before we deploy them, not after someone else finds the funny edges first.",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
