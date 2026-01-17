// src/data/executives.ts

export interface ExecutiveMember {
  name: string;
  role: string;
  image?: string;    // public path like /execs/jane.jpg
  linkedin?: string;
}

export const executives: ExecutiveMember[] = [
  {
    name: "Raina Saffron",
    role: "President",
    image: "/execs/Raina.jpeg",
    linkedin: "https://www.linkedin.com/in/raina-saffron-1386a7216/",
  },
  {
    name: "Elizabeth Spiridon",
    role: "Co-Vice President",
    image: "/execs/lizspiridon.jpeg",
    linkedin: "https://www.linkedin.com/in/elizabeth-spiridon-98277b269/",
  },
  {
    name: "Musbah Ahmida",
    role: "Co-Vice President",
    image: "/execs/musbah.jpeg",
    linkedin: "https://www.linkedin.com/in/musbah-ahmida/",
  },
];
