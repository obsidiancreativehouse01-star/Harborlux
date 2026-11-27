import {ArrowUpRight, Play} from 'lucide-react';
import {useState} from 'react';
import {LocaleDictionary, ResidenceProfile} from '../data/harborluxContent';

interface ResidencesSectionProps {
  firmCopy: LocaleDictionary['firm'];
  homesCopy: LocaleDictionary['homes'];
  onPreviewChapter: (scrollStop: number) => void;
  onRequestDossier: (residenceName: string) => void;
}

type FilterMode = 'all' | 'pool' | 'crown';

export default function ResidencesSection({
  firmCopy,
  homesCopy,
  onPreviewChapter,
  onRequestDossier,
}: ResidencesSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');

  const filteredResidences = homesCopy.residences.filter((residence) => {
    if (filter === 'all') return true;
    return residence.category === filter;
  });

  return (
    <div className="relative z-10 bg-[#0D0A22] text-white">
      {/* Section 01: The Firm */}
      <section
        id="the-firm"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-6 py-24 sm:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#F2B8C0] uppercase">
              {firmCopy.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              {firmCopy.heading}
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-white/80 sm:text-lg">
              <p className="text-white">{firmCopy.lead}</p>
              <p>{firmCopy.body}</p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {firmCopy.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <p className="text-3xl font-semibold tracking-tight text-white tabular-nums sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="text-sm leading-snug text-white/65">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Skyline Homes */}
      <section
        id="skyline-homes"
        className="mx-auto max-w-[1200px] border-t border-white/10 px-6 py-24 sm:px-10 lg:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#F2B8C0] uppercase">
              {homesCopy.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              {homesCopy.heading}
            </h2>
          </div>

          {/* Interactive Suite Filter */}
          <div
            role="tablist"
            aria-label="Filter residences"
            className="inline-flex w-fit items-center gap-1 rounded-full bg-white/8 p-1 ring-1 ring-white/10">
            {(
              [
                {key: 'all', label: homesCopy.filters.all},
                {key: 'pool', label: homesCopy.filters.pool},
                {key: 'crown', label: homesCopy.filters.crown},
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    active
                      ? 'bg-white font-semibold text-[#180F3C]'
                      : 'text-white/80 hover:text-white'
                  }`}>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Residence Rows */}
        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {filteredResidences.map((residence: ResidenceProfile) => (
            <article
              key={residence.id}
              className="grid gap-8 py-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 text-xs text-white/65">
                  <span>{residence.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{residence.level}</span>
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-white">
                  {residence.name}
                </h3>
                <p className="mt-3 text-base font-medium text-white/90">{residence.headline}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                  {residence.description}
                </p>

                <ul className="mt-5 space-y-1.5 text-sm text-white/75">
                  {residence.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F2B8C0]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-white/10 bg-[#141030] p-6 sm:grid-cols-4">
                  <div>
                    <dt className="text-xs text-white/55">{homesCopy.specsLabels.interior}</dt>
                    <dd className="mt-1.5 text-base font-semibold text-white tabular-nums">
                      {residence.interiorArea}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/55">{homesCopy.specsLabels.terrace}</dt>
                    <dd className="mt-1.5 text-base font-semibold text-white tabular-nums">
                      {residence.terraceArea}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/55">{homesCopy.specsLabels.exposure}</dt>
                    <dd className="mt-1.5 text-base font-semibold text-white">
                      {residence.exposure}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/55">{homesCopy.specsLabels.guide}</dt>
                    <dd className="mt-1.5 text-base font-semibold text-[#F2B8C0] tabular-nums">
                      {residence.guidePrice}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onPreviewChapter(residence.chapterStop)}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:border-white/45 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <Play className="h-3.5 w-3.5 text-[#F2B8C0]" aria-hidden="true" />
                    <span>{homesCopy.previewTour}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestDossier(residence.name)}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F2B8C0] px-6 text-sm font-semibold text-[#180F3C] whitespace-nowrap transition-all hover:-translate-y-[1px] hover:bg-[#F7C9D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <span>{homesCopy.requestDossier}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
