import { Fragment, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Download,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  computeTotalScore,
  PRIVATE_UNIVERSITIES_DATA,
  SCORING_FEATURES,
  type UniversityEntry,
  type UniversityScoreBreakdown,
} from '../data/universities';

type SortKey = 'total' | keyof UniversityScoreBreakdown | 'name';

const DEFAULT_WEIGHTS: Record<keyof UniversityScoreBreakdown, number> = {
  nationalStanding: 25,
  aiResearchLabs: 20,
  aiCurriculum: 15,
  industryEcosystem: 15,
  techHubAccess: 15,
  campusAutonomy: 10,
};

export function UniversitiesPanel() {
  const [weights, setWeights] = useState<Record<keyof UniversityScoreBreakdown, number>>(DEFAULT_WEIGHTS);
  const [regionFilter, setRegionFilter] = useState<'All' | 'South' | 'North' | 'West' | 'East'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('total');
  const [sortAsc, setSortAsc] = useState(false);
  const [showWeights, setShowWeights] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const scoredAll = useMemo(() => {
    const items = PRIVATE_UNIVERSITIES_DATA.map((uni) => ({
      uni,
      total: computeTotalScore(uni, weights),
    }));
    items.sort((a, b) => b.total - a.total || a.uni.name.localeCompare(b.uni.name));
    return items.map((item, idx) => ({ ...item, rank: idx + 1 }));
  }, [weights]);

  const topFive = scoredAll.slice(0, 5);

  const filteredSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = scoredAll.filter(({ uni }) => {
      if (regionFilter !== 'All' && uni.region !== regionFilter) return false;
      if (!q) return true;
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q) ||
        uni.state.toLowerCase().includes(q) ||
        uni.aiLabs.toLowerCase().includes(q) ||
        uni.nirfEngg2025.toLowerCase().includes(q)
      );
    });

    list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'total') cmp = a.total - b.total;
      else if (sortKey === 'name') cmp = a.uni.name.localeCompare(b.uni.name);
      else cmp = a.uni.scores[sortKey] - b.uni.scores[sortKey];
      return sortAsc ? cmp : -cmp;
    });

    return list;
  }, [scoredAll, regionFilter, searchQuery, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((v) => !v);
    else {
      setSortKey(key);
      setSortAsc(key === 'name');
    }
  };

  const totalWeightSum = Object.values(weights).reduce((a, b) => a + b, 0);

  const handleExportCsv = () => {
    const headers = [
      'Rank',
      'University',
      'City',
      'State',
      'Region',
      'Type',
      'NIRF Engg 2025',
      'NAAC',
      'Total Score (/100)',
      'National Standing (/25)',
      'AI Research Labs (/20)',
      'AI Curriculum (/15)',
      'Industry CoEs (/15)',
      'Tech Hub (/15)',
      'Autonomy (/10)',
      'Public Sources',
    ];
    const rows = scoredAll.map(({ uni, total, rank }) =>
      [
        rank,
        `"${uni.name}"`,
        `"${uni.city}"`,
        `"${uni.state}"`,
        uni.region,
        `"${uni.type}"`,
        `"${uni.nirfEngg2025}"`,
        `"${uni.naacGrade}"`,
        total,
        uni.scores.nationalStanding,
        uni.scores.aiResearchLabs,
        uni.scores.aiCurriculum,
        uni.scores.industryEcosystem,
        uni.scores.techHubAccess,
        uni.scores.campusAutonomy,
        `"${uni.publicSources}"`,
      ].join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = 'india_25_private_universities_ai_campus_scores.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderFallbackRationale = (uni: UniversityEntry) =>
    uni.whyTopFive ||
    `${uni.highlights} Public strengths include ${uni.nirfEngg2025} NIRF standing, NAAC ${uni.naacGrade}, and ${uni.city} access.`;

  return (
    <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain workbench-scroll bg-[#F4F6F8] px-5 py-8 lg:px-10">
      <div className="max-w-[1200px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div className="max-w-[68ch]">
            <h1 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#0F172A] leading-[1.15]">
              25 private universities in India for an AI-enabled campus
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
              Scored using public data only — NIRF 2024–2025 Engineering &amp; University rankings, NAAC grades, published AI lab directories, academic catalogs, and announced industry Centers of Excellence.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowWeights((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                showWeights
                  ? 'bg-[#0F172A] border-[#0F172A] text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Adjust weights</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0D9488] text-[#FFFFFF] text-[13px] font-medium hover:bg-[#0F766E] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download CSV</span>
            </button>
          </div>
        </div>

        {/* Collapsible interactive feature weight adjuster */}
        {showWeights && (
          <section className="p-5 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[13.5px] font-semibold text-[#0F172A]">
                Sensitivity testing — normalized weight sum: <span className="font-mono tabular-nums">{totalWeightSum}</span>
              </p>
              <button
                type="button"
                onClick={() => setWeights(DEFAULT_WEIGHTS)}
                className="inline-flex items-center gap-1 text-[12.5px] text-[#475569] hover:text-[#0F172A] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset defaults</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {SCORING_FEATURES.map((feat) => (
                <label key={feat.key} className="space-y-1.5 block">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium text-[#1E293B]">{feat.label}</span>
                    <span className="font-mono tabular-nums text-[#0D9488]">{weights[feat.key]}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    step={5}
                    value={weights[feat.key]}
                    onChange={(e) =>
                      setWeights((prev) => ({
                        ...prev,
                        [feat.key]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#0D9488]"
                  />
                </label>
              ))}
            </div>
          </section>
        )}

        {/* Why the Top Five are at the Top */}
        <section aria-labelledby="top5-heading" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="top5-heading" className="font-display text-[20px] font-semibold text-[#0F172A]">
              Why the top five are at the top
            </h2>
            <span className="text-[12px] text-[#64748B] tabular-nums">
              Ranked dynamically by weighted score (/100)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {topFive.map(({ uni, total, rank }) => (
              <article
                key={uni.id}
                className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2 text-[12px] font-mono tabular-nums">
                    <span className="font-semibold text-[#0D9488]">#{rank}</span>
                    <span className="font-semibold text-[#0F172A]">{total.toFixed(1)} / 100</span>
                  </div>
                  <h3 className="font-display text-[15.5px] font-semibold text-[#0F172A] leading-[1.25]">
                    {uni.shortName}
                  </h3>
                  <p className="text-[11.5px] text-[#64748B]">
                    {uni.city} · NIRF {uni.nirfEngg2025} · NAAC {uni.naacGrade}
                  </p>
                  <p className="text-[12.5px] leading-[1.52] text-[#334155]">
                    {renderFallbackRationale(uni)}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#E2E8F0] text-[11px] font-mono tabular-nums text-[#64748B] flex justify-between">
                  <span>Labs {uni.scores.aiResearchLabs}/20</span>
                  <span>NIRF {uni.scores.nationalStanding}/25</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Scoring Rubric Feature Explanations */}
        <section aria-labelledby="features-heading" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <h2 id="features-heading" className="font-display text-[20px] font-semibold text-[#0F172A]">
            Features scored (100-point public-data rubric)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg p-6">
            {SCORING_FEATURES.map((feat, idx) => (
              <div key={feat.key} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[14.5px] font-semibold text-[#0F172A]">
                    0{idx + 1}. {feat.label}
                  </h3>
                  <span className="font-mono text-[12px] tabular-nums text-[#0D9488] shrink-0">
                    /{feat.maxRaw}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.5] text-[#334155]">
                  {feat.description}
                </p>
                <p className="text-[11.5px] text-[#64748B]">
                  Source: {feat.publicBasis}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Full 25-University Searchable & Sortable Table */}
        <section aria-labelledby="table-heading" className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h2 id="table-heading" className="font-display text-[20px] font-semibold text-[#0F172A]">
              Complete scored list (25 universities)
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by university, city, or lab…"
                  className="h-9 w-64 pl-8 pr-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[13px] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0D9488] focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-1 p-1 rounded-md bg-[#E2E8F0]">
                {(['All', 'South', 'North', 'West', 'East'] as const).map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setRegionFilter(reg)}
                    className={`px-2.5 py-1 rounded text-[12px] font-medium transition-colors cursor-pointer ${
                      regionFilter === reg
                        ? 'bg-[#FFFFFF] text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#334155]">
                  <th className="py-3 px-3 font-semibold w-12">#</th>
                  <th className="py-3 px-3 font-semibold min-w-[230px]">
                    <button
                      type="button"
                      onClick={() => toggleSort('name')}
                      className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                    >
                      <span>University</span>
                      <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold whitespace-nowrap">NIRF Engg</th>
                  <th className="py-3 px-3 font-semibold whitespace-nowrap">NAAC</th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('total')}
                      className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                    >
                      <span>Score</span>
                      <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('nationalStanding')}
                      className="hover:text-[#0F172A] cursor-pointer"
                    >
                      Standing
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('aiResearchLabs')}
                      className="hover:text-[#0F172A] cursor-pointer"
                    >
                      AI Labs
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('aiCurriculum')}
                      className="hover:text-[#0F172A] cursor-pointer"
                    >
                      Curr.
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('industryEcosystem')}
                      className="hover:text-[#0F172A] cursor-pointer"
                    >
                      CoEs
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('techHubAccess')}
                      className="hover:text-[#0F172A] cursor-pointer"
                    >
                      Hub
                    </button>
                  </th>
                  <th className="py-3 px-3 font-semibold text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleSort('campusAutonomy')}
                      className="hover:text-[#0F172A] cursor-pointer"
                    >
                      Auton.
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredSorted.map(({ uni, total, rank }) => {
                  const isExp = expandedId === uni.id;
                  return (
                    <Fragment key={uni.id}>
                      <tr
                        onClick={() => setExpandedId(isExp ? null : uni.id)}
                        className="hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-[#64748B]">
                          {rank}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-[#0F172A]">{uni.name}</div>
                          <div className="text-[11.5px] text-[#64748B]">
                            {uni.city}, {uni.state} · {uni.type}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-[#334155] whitespace-nowrap">
                          {uni.nirfEngg2025}
                        </td>
                        <td className="py-3 px-3 text-[12.5px] text-[#334155] whitespace-nowrap">
                          {uni.naacGrade}
                        </td>
                        <td className="py-3 px-3 text-right whitespace-nowrap">
                          <span className="font-mono text-[13px] font-semibold tabular-nums text-[#0D9488]">
                            {total.toFixed(1)}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-right text-[#334155]">
                          {uni.scores.nationalStanding}
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-right text-[#334155]">
                          {uni.scores.aiResearchLabs}
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-right text-[#334155]">
                          {uni.scores.aiCurriculum}
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-right text-[#334155]">
                          {uni.scores.industryEcosystem}
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-right text-[#334155]">
                          {uni.scores.techHubAccess}
                        </td>
                        <td className="py-3 px-3 font-mono text-[12px] tabular-nums text-right text-[#334155]">
                          {uni.scores.campusAutonomy}
                        </td>
                      </tr>
                      {isExp && (
                        <tr className="bg-[#F8FAFC]">
                          <td colSpan={11} className="px-5 py-4 space-y-1.5 text-[13px] text-[#334155]">
                            <p>
                              <strong className="text-[#0F172A]">Profile: </strong>
                              {uni.highlights}
                            </p>
                            <p>
                              <strong className="text-[#0F172A]">Documented AI labs &amp; centers: </strong>
                              {uni.aiLabs}
                            </p>
                            <p className="text-[12px] text-[#64748B]">
                              Public data sources: {uni.publicSources} · Est. {uni.established}
                            </p>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
                {filteredSorted.length === 0 && (
                  <tr>
                    <td colSpan={11} className="py-8 text-center text-[13.5px] text-[#64748B]">
                      No universities match your current search or region filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-[12px] text-[#64748B]">
            Click any university row to inspect documented AI research labs and public data sources. Note: Private/deemed rankings reflect publicly released NIRF 2024–2025 reports, NAAC disclosures, and official institutional pages; no private placement or confidential data is used.
          </p>
        </section>
      </div>
    </main>
  );
}
