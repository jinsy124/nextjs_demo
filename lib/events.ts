// lib/events.ts

export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Conference 2026",
    image: "/images/event1.png",
    slug: "react-conference-2026",
    location: "Bangalore, India",
    date: "March 15, 2026",
    time: "10:00 AM",
  },
  {
    title: "Next.js Global Meetup",
    image: "/images/event2.png",
    slug: "nextjs-global-meetup",
    location: "Chennai, India",
    date: "April 2, 2026",
    time: "2:00 PM",
  },
  {
    title: "Full Stack Hackathon",
    image: "/images/event3.png",
    slug: "full-stack-hackathon",
    location: "Hyderabad, India",
    date: "May 10, 2026",
    time: "9:00 AM",
  },
  {
    title: "AI & Web Dev Summit",
    image: "/images/event4.png",
    slug: "ai-web-dev-summit",
    location: "Mumbai, India",
    date: "June 22, 2026",
    time: "11:00 AM",
  },
  {
    title: "JavaScript Community Meetup",
    image: "/images/event5.png",
    slug: "javascript-community-meetup",
    location: "Kochi, India",
    date: "July 5, 2026",
    time: "4:00 PM",
  },
  {
    title: "Open Source Contributors Day",
    image: "/images/event6.png",
    slug: "open-source-contributors-day",
    location: "Pune, India",
    date: "August 18, 2026",
    time: "10:30 AM",
  },
  
];
