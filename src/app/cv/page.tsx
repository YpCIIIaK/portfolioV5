import type { Metadata } from "next";
import { SUMMARY } from "@/lib/profile";
import { Resume } from "./Resume";

export const metadata: Metadata = {
  title: "Владимир — резюме (Frontend / Full-Stack Developer)",
  description: SUMMARY,
  robots: { index: true },
};

export default function CvPage() { return <Resume en={false} />; }
