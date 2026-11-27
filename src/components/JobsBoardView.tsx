import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Search,
  ExternalLink,
  CheckCircle2,
  Rocket,
  GraduationCap,
  Globe,
  Filter,
  Sparkles,
  Building2
} from 'lucide-react';
import { REMOTE_JOBS, RemoteJobRole } from '../data/remoteJobs.ts';

interface JobsBoardViewProps {
  appliedJobIds: Set<string>;
  onToggleApplied: (jobId: string) => void;
  onMarkApplied: (jobId: string) => void;
}

export const JobsBoardView: React.FC<JobsBoardViewProps> = ({
  appliedJobIds,
  onToggleApplied,
  onMarkApplied
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleTypeFilter, setRoleTypeFilter] = useState<'ALL' | 'Internship' | 'Full-Time'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<
    'ALL' | 'Junior Accountant' | 'GST & Tax' | 'Bookkeeping' | 'AP / AR'
  >('ALL');
  const [regionFilter, setRegionFilter] = useState<'ALL' | 'India Remote' | 'Worldwide Remote' | 'US Remote'>('ALL');
  const [startupsOnly, setStartupsOnly] = useState(false);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REMOTE_JOBS.filter((job) => {
      if (roleTypeFilter !== 'ALL' && job.roleType !== roleTypeFilter) return false;
      if (categoryFilter !== 'ALL' && job.category !== categoryFilter) return false;
      if (regionFilter !== 'ALL' && job.region !== regionFilter) return false;
      if (startupsOnly && job.companyType !== 'Startup') return false;
      if (q) {
        const hay = `${job.title} ${job.company} ${job.category} ${job.description} ${job.focusSkills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, roleTypeFilter, categoryFilter, regionFilter, startupsOnly]);

  const startupCount = REMOTE_JOBS.filter((j) => j.companyType === 'Startup').length;
  const internCount = REMOTE_JOBS.filter((j) => j.roleType === 'Internship').length;
  const taxGstInternCount = REMOTE_JOBS.filter((j) => j.roleType === 'Internship' && j.category === 'GST & Tax').length;
  const indiaCount = REMOTE_JOBS.filter((j) => j.region === 'India Remote').length;

  const handleApplyClick = (job: RemoteJobRole) => {
    onMarkApplied(job.id);
  };

  const handleSelectPreset = (preset: 'ALL' | 'TAX_GST_INTERNS' | 'STARTUPS' | 'ALL_INTERNS' | 'INDIA') => {
    setSearchQuery('');
    if (preset === 'ALL') {
      setRoleTypeFilter('ALL');
      setCategoryFilter('ALL');
      setRegionFilter('ALL');
      setStartupsOnly(false);
    } else if (preset === 'TAX_GST_INTERNS') {
      setRoleTypeFilter('Internship');
      setCategoryFilter('GST & Tax');
      setRegionFilter('ALL');
      setStartupsOnly(false);
    } else if (preset === 'STARTUPS') {
      setRoleTypeFilter('ALL');
      setCategoryFilter('ALL');
      setRegionFilter('ALL');
      setStartupsOnly(true);
    } else if (preset === 'ALL_INTERNS') {
      setRoleTypeFilter('Internship');
      setCategoryFilter('ALL');
      setRegionFilter('ALL');
      setStartupsOnly(false);
    } else if (preset === 'INDIA') {
      setRoleTypeFilter('ALL');
      setCategoryFilter('ALL');
      setRegionFilter('India Remote');
      setStartupsOnly(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Career Launchpad • Live Remote Openings</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Apply for Remote Accounting, GST &amp; Tax Roles
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Ready to put your LedgerCraft US skills to work? Browse verified remote <strong>Junior Accountant</strong>,{' '}
              <strong>GST &amp; Tax Consultant</strong>, <strong>Bookkeeper</strong>, and{' '}
              <strong>Remote Internship</strong> openings across startups and global companies. Click{' '}
              <strong>Apply Now</strong> to open the direct application link and track your progress.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full lg:w-auto">
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center">
              <div className="text-lg font-black font-mono text-indigo-400">{REMOTE_JOBS.length}</div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Live Roles</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center">
              <div className="text-lg font-black font-mono text-emerald-400">{startupCount}</div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Startups</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center">
              <div className="text-lg font-black font-mono text-amber-400">{internCount}</div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Internships</div>
            </div>
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-center">
              <div className="text-lg font-black font-mono text-cyan-400">{appliedJobIds.size}</div>
              <div className="text-[10px] uppercase text-slate-400 font-semibold">Applied</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Workbench */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, GST, Tally, QuickBooks, Tax..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="button"
            onClick={() => setStartupsOnly((s) => !s)}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              startupsOnly
                ? 'bg-indigo-600 text-white border-indigo-500 shadow'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>Startups Only</span>
          </button>
        </div>

        {/* Quick Discovery Presets */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Quick Presets:</span>
          <button
            type="button"
            onClick={() => handleSelectPreset('ALL')}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white transition cursor-pointer"
          >
            All Roles ({REMOTE_JOBS.length})
          </button>
          <button
            type="button"
            onClick={() => handleSelectPreset('TAX_GST_INTERNS')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer flex items-center space-x-1 ${
              roleTypeFilter === 'Internship' && categoryFilter === 'GST & Tax'
                ? 'bg-amber-500/25 text-amber-300 border-amber-500/50 shadow'
                : 'bg-amber-950/30 text-amber-400/90 border-amber-800/40 hover:bg-amber-900/40'
            }`}
          >
            <span>🔥 Tax &amp; GST Internships</span>
            <span className="ml-1 px-1.5 py-0.2 bg-amber-500/20 rounded-full text-[10px]">{taxGstInternCount}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelectPreset('ALL_INTERNS')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              roleTypeFilter === 'Internship' && categoryFilter === 'ALL'
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            All Internships ({internCount})
          </button>
          <button
            type="button"
            onClick={() => handleSelectPreset('STARTUPS')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              startupsOnly
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            Startup Openings ({startupCount})
          </button>
          <button
            type="button"
            onClick={() => handleSelectPreset('INDIA')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              regionFilter === 'India Remote'
                ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            India Remote ({indiaCount})
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-4 text-xs pt-1 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 font-semibold flex items-center space-x-1 mr-1">
              <Filter className="w-3 h-3" />
              <span>Type:</span>
            </span>
            {(['ALL', 'Internship', 'Full-Time'] as const).map((rt) => (
              <button
                key={rt}
                type="button"
                onClick={() => setRoleTypeFilter(rt)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  roleTypeFilter === rt
                    ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {rt === 'ALL' ? 'All Types' : rt === 'Internship' ? 'Remote Internships' : 'Full-Time'}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 font-semibold mr-1">Track:</span>
            {(['ALL', 'Junior Accountant', 'GST & Tax', 'Bookkeeping', 'AP / AR'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-emerald-600/25 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {cat === 'ALL' ? 'All Tracks' : cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 font-semibold mr-1">Region:</span>
            {(['ALL', 'India Remote', 'Worldwide Remote', 'US Remote'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer ${
                  regionFilter === reg
                    ? 'bg-cyan-600/25 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {reg === 'ALL' ? `All (${indiaCount} India)` : reg}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>
          Showing <strong className="text-slate-200">{filteredJobs.length}</strong> of {REMOTE_JOBS.length} verified remote roles
        </span>
        {appliedJobIds.size > 0 && (
          <span className="text-emerald-400 font-semibold">
            You have marked {appliedJobIds.size} role{appliedJobIds.size === 1 ? '' : 's'} as Applied
          </span>
        )}
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredJobs.length === 0 ? (
          <div className="col-span-full p-10 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 text-sm">
            No roles match your current filter. Try clearing your search or selecting "All Tracks".
          </div>
        ) : (
          filteredJobs.map((job) => {
            const isApplied = appliedJobIds.has(job.id);
            return (
              <div
                key={job.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all ${
                  isApplied
                    ? 'bg-emerald-950/15 border-emerald-700/50'
                    : 'bg-slate-900 border-slate-800 hover:border-indigo-500/40'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {job.companyType === 'Startup' && (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold uppercase">
                          <Rocket className="w-3 h-3" />
                          <span>Startup</span>
                        </span>
                      )}
                      {job.roleType === 'Internship' ? (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-bold uppercase">
                          <GraduationCap className="w-3 h-3" />
                          <span>Remote Internship</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[10px] font-bold uppercase">
                          <Briefcase className="w-3 h-3" />
                          <span>{job.roleType}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-cyan-950/60 text-cyan-300 border border-cyan-800/50 text-[10px] font-semibold">
                        <Globe className="w-3 h-3" />
                        <span>{job.region}</span>
                      </span>
                    </div>

                    <span className="text-[10px] font-mono text-slate-500">{job.sourcePlatform}</span>
                  </div>

                  {/* Title & Company */}
                  <div>
                    <h3 className="text-base font-bold text-slate-100 leading-snug">{job.title}</h3>
                    <div className="flex items-center space-x-1.5 text-xs text-indigo-300 font-semibold mt-1">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{job.company}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 font-normal">{job.category}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">{job.description}</p>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {job.focusSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleApplied(job.id)}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      isApplied
                        ? 'bg-emerald-950/60 border-emerald-700 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isApplied ? 'text-emerald-400' : 'text-slate-600'}`} />
                    <span>{isApplied ? 'Applied' : 'Mark Applied'}</span>
                  </button>

                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleApplyClick(job)}
                    className="flex items-center space-x-1.5 px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/20 transition"
                  >
                    <span>Apply for this Role</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Live Daily Aggregator Portals */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
          More Live Daily Remote Accounting, GST &amp; Internship Feeds
        </div>
        <div className="flex flex-wrap gap-2.5 text-xs">
          {[
            { label: 'AccountingTalent (Remote India)', url: 'https://www.accountingtalent.in/remote-accounting-jobs-india' },
            { label: 'Internshala WFH Taxation & GST', url: 'https://internshala.com/internships/work-from-home-taxation-internships/' },
            { label: 'Naukri Remote Accounts & GST', url: 'https://www.naukri.com/accounts-executive-accountant-jobs-in-remote' },
            { label: 'Indeed India Remote GST', url: 'https://in.indeed.com/q-gst-l-remote-jobs.html' }
          ].map((feed) => (
            <a
              key={feed.url}
              href={feed.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-indigo-300 border border-slate-800 transition"
            >
              <span>{feed.label}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
