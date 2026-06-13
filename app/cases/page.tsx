import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { caseStudies } from "@/lib/cases"

export default function CasesPage() {
  return (
    <div className="container mx-auto space-y-16 py-12 px-4">
      <section className="space-y-6 text-center py-16 bg-gradient-to-br from-blue-50 via-white to-cyan-50 rounded-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Cases</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          支援事例
        </h1>
        <p className="mx-auto max-w-[700px] text-lg text-gray-600 leading-relaxed px-4">
          お客様の課題に寄り添い、AI活用・業務効率化を実務に定着させた支援の実例をご紹介します。
        </p>
      </section>

      <section className="space-y-6 max-w-4xl mx-auto">
        {caseStudies.map((caseStudy) => (
          <Link
            key={caseStudy.slug}
            href={`/cases/${caseStudy.slug}`}
            className="block rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-md hover:shadow-lg hover:border-blue-300 transition-all duration-200 space-y-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
              {caseStudy.category}
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-snug">
              {caseStudy.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs text-blue-700"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">{caseStudy.summary}</p>
            <p className="inline-flex items-center gap-1 text-blue-600 font-semibold text-sm">
              詳しく見る
              <ArrowRight className="h-4 w-4" />
            </p>
          </Link>
        ))}
      </section>
    </div>
  )
}
