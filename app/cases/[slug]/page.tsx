import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Sparkles,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { IntervieweeAvatar } from "@/components/cases/IntervieweeAvatar"
import { caseStudies, getCaseBySlug } from "@/lib/cases"

const CONTACT_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSd1-azWWsxWFq2rA_EWJ67oNpBntaajtu7kiVmsG5hrG-uF9A/viewform?usp=dialog"

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const caseStudy = getCaseBySlug(slug)
  if (!caseStudy) return {}
  return {
    title: `${caseStudy.title}｜支援事例｜株式会社GrowthCommit`,
    description: caseStudy.metaDescription,
    openGraph: {
      type: "article",
      title: `${caseStudy.title}｜支援事例`,
      description: caseStudy.metaDescription,
    },
  }
}

function SectionHeading({ en, ja }: { en: string; ja: string }) {
  return (
    <div className="border-l-4 border-blue-600 pl-4">
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">{en}</p>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">{ja}</h2>
    </div>
  )
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = getCaseBySlug(slug)
  if (!caseStudy) notFound()

  const overviewItems = [
    { icon: Building2, label: "対象企業", value: caseStudy.overview.client },
    { icon: Target, label: "支援テーマ", value: caseStudy.overview.theme },
    { icon: Calendar, label: "支援期間", value: caseStudy.overview.period },
    { icon: Briefcase, label: "提供内容", value: caseStudy.overview.deliverables },
  ]

  return (
    <div className="container mx-auto space-y-16 py-12 px-4">
      {/* ヒーロー */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 rounded-3xl px-6 py-12 md:px-12 md:py-16">
        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Cases</p>
            <span className="text-gray-300">|</span>
            <p className="text-sm text-gray-500">支援事例</p>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-gray-800 leading-snug">
            {caseStudy.title}
          </h1>
          <p className="text-lg md:text-2xl font-bold leading-relaxed bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            「{caseStudy.quote}」
          </p>
          <div className="flex flex-wrap gap-2">
            {caseStudy.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white border border-blue-200 px-4 py-1.5 text-sm text-blue-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 概要 */}
      <section className="space-y-8">
        <SectionHeading en="Overview" ja="概要" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md space-y-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <p className="text-sm font-semibold text-gray-500">{item.label}</p>
              </div>
              <p className="text-gray-800 text-sm leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 支援前の課題 */}
      <section className="space-y-8">
        <SectionHeading en="Challenge" ja="支援前の課題" />
        <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 md:p-8">
          <ul className="space-y-4">
            {caseStudy.challenges.map((challenge) => (
              <li key={challenge} className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-gray-700 leading-relaxed">{challenge}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 実施した支援内容 */}
      <section className="space-y-8">
        <SectionHeading en="Approach" ja="実施した支援内容" />
        <div className="space-y-0">
          {caseStudy.steps.map((step, index) => (
            <div key={step.title} className="flex gap-4 md:gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold">
                  {String(index + 1).padStart(2, "0")}
                </div>
                {index < caseStudy.steps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-blue-200 to-cyan-200 my-2" />
                )}
              </div>
              <div className="pb-10 flex-1">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md space-y-4">
                  <h3 className="text-lg md:text-xl font-bold text-gray-800">{step.title}</h3>
                  <ul className="space-y-2">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed">
                        <span className="text-blue-500 mt-1 shrink-0">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 成果・貢献 */}
      <section className="space-y-8">
        <SectionHeading en="Outcome" ja="成果・貢献" />
        <div className="grid gap-4 sm:grid-cols-3">
          {caseStudy.highlights.map((highlight) => (
            <div
              key={highlight.value}
              className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 text-center space-y-2"
            >
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {highlight.value}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">{highlight.label}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {caseStudy.outcomes.map((outcome) => (
            <div
              key={outcome}
              className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-md"
            >
              <CheckCircle2 className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
              <p className="text-gray-700 leading-relaxed">{outcome}</p>
            </div>
          ))}
        </div>
      </section>

      {/* インタビュー */}
      <section className="space-y-8">
        <SectionHeading en="Interview" ja="プロジェクトに関するインタビュー" />

        {/* インタビュイー紹介 */}
        <div className="grid gap-6 md:gap-10 md:grid-cols-[minmax(0,420px)_1fr] items-center">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 aspect-[4/3]">
            {caseStudy.interviewee.imageSrc ? (
              <img
                src={caseStudy.interviewee.imageSrc}
                alt={`${caseStudy.interviewee.affiliation}のイラスト`}
                className="w-full h-full object-cover"
              />
            ) : (
              <IntervieweeAvatar />
            )}
          </div>
          <div className="space-y-5">
            <p className="text-xl md:text-2xl font-bold text-gray-800 leading-snug">
              「{caseStudy.interviewee.catchphrase}」
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-rose-100 text-rose-700 px-4 py-1.5 text-sm font-medium">
                {caseStudy.interviewee.industry}
              </span>
              <span className="rounded-full bg-gray-800 text-white px-4 py-1.5 text-sm font-medium">
                {caseStudy.interviewee.interviewedAt}
              </span>
            </div>
            <p className="text-gray-700">{caseStudy.interviewee.affiliation}</p>
          </div>
        </div>

        <div className="space-y-10">
          {caseStudy.interview.map((item, index) => (
            <div key={item.q} className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="shrink-0 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-3 py-1 text-sm font-bold text-white">
                  Q{index + 1}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 leading-snug">{item.q}</h3>
              </div>
              <div className="border-l-2 border-gray-200 pl-6 ml-2 space-y-4">
                {item.a.map((paragraph) => (
                  <p key={paragraph} className="text-gray-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 leading-relaxed text-right">
          ※{caseStudy.interviewNote}
        </p>
      </section>

      {/* CTA */}
      <section className="rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-12 md:px-12 md:py-16 text-center space-y-6">
        <div className="flex justify-center">
          <Sparkles className="h-8 w-8 text-white/80" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">お問い合わせ</h2>
        <p className="text-blue-50 leading-relaxed max-w-2xl mx-auto">
          同様の課題をお持ちの企業様は、お気軽にご相談ください。
        </p>
        <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">
            無料で相談する
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </section>

      <div className="text-center">
        <Link
          href="/cases"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          支援事例一覧へ戻る
        </Link>
      </div>
    </div>
  )
}
