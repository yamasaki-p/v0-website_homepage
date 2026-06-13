import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "支援事例｜株式会社GrowthCommit",
  description:
    "株式会社GrowthCommitの支援事例一覧。AI活用推進、業務効率化、研修・伴走支援など、企業の課題解決に向けた実績をご紹介します。",
}

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return children
}
