import type { Metadata } from "next";
import { SkillHub } from "./skill-hub";

export const metadata: Metadata = {
  title: "Agent skills with standards",
  description:
    "Browse tested Codex skills, inspect their operating limits, and install them from source.",
};

export default function Home() {
  return <SkillHub />;
}
