import type { Metadata } from "next";
import { Evolution } from "@/components/evolution/Evolution";

const title = "Эволюция увлечений · Vladimir";
const description = "От первого бота в архиве .rar до проверки 10 000 репозиториев: как менялись мои проекты с 2022 года.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/evolution" },
  openGraph: {
    title,
    description,
    type: "article",
    url: "/evolution",
    siteName: "Vladimir · Portfolio",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/api/og"] },
};

export default function EvolutionPage() {
  return <Evolution />;
}
