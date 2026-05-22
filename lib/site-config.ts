import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  FileText,
  FolderGit2,
  House,
  Mail,
  Newspaper,
  UserRound,
} from "lucide-react";

function resolveSiteUrl() {
  const rawUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.URL ??
    process.env.CF_PAGES_URL;

  if (!rawUrl) {
    return "http://localhost:3000";
  }

  return rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`;
}

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const siteConfig: {
  title: string;
  url: string;
  description: string;
  author: {
    name: string;
    role: string;
    summary: string;
    location: string;
    availability: string;
    twitterHandle?: string;
  };
  contact: {
    email: string;
    phone: string;
    mapUrl: string;
  };
  navigation: NavItem[];
  socialLinks: SocialLink[];
} = {
  title: "Deepali Tyagi",
  url: resolveSiteUrl(),
  description:
    "Senior Software Engineer delivering production fintech systems, from real-time transaction ledgers to onboarding automation and cross-squad backend ownership.",
  author: {
    name: "Deepali Tyagi",
    role: "Senior Software Engineer",
    summary:
      "Senior software engineer with 7 years of experience building fintech and cybersecurity platforms using Python, Django, PostgreSQL, Kafka, Redis, Celery, and TDD, with measurable impact across ledgers, onboarding, and platform reliability.",
    location: "Calgary, AB, Canada",
    availability: "Fintech · Backend systems · TDD",
  },
  contact: {
    email: "deepalityagi00@gmail.com",
    phone: "+1 5877008539",
    mapUrl: "https://maps.google.com/?q=Calgary,+AB",
  },
  navigation: [
    { href: "/", label: "Home", icon: House },
    { href: "/about", label: "About", icon: UserRound },
    { href: "/resume", label: "Resume", icon: FileText },
    { href: "/projects", label: "Projects", icon: BriefcaseBusiness },
    { href: "/blog", label: "Blogs", icon: Newspaper },
    { href: "/contact", label: "Contact", icon: Mail },
  ],
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/deepalityagi00",
      icon: FolderGit2,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/deepali-tyagi",
      icon: BriefcaseBusiness,
    },
    { label: "Email", href: "mailto:deepalityagi00@gmail.com", icon: Mail },
  ],
};
