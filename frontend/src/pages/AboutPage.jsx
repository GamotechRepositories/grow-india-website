import { useState } from 'react';
import {
  Shield,
  Compass,
  Target,
  Heart,
  CheckCircle2,
  ArrowRight,
  ArrowRightCircle,
  Scale,
  Sparkles,
  Award,
  Handshake,
  Cpu,
  Leaf,
  FileWarning,
  Users
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import Button from '../components/ui/Button';
import {
  brandIdentity,
  aboutGrowIndia,
  visionMissionPurpose,
  fivePrincipleApproach,
  whoWeServeList,
  coreValuesData,
  clientCommitmentsData,
  institutionalPillarsData,
  corporateDisclaimer
} from '../data/brand';
import { ethicsData } from '../data/ethics';
import { csrData } from '../data/csr';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <PageLayout
      title={`About Us & Institutional Profile – ${brandIdentity.shortName} | ${brandIdentity.officialName}`}
      description="About GROW India: Vision, Mission, Philosophy, 5-Principle Approach, 10 Core Values, Ethics & Conduct, CSR Commitment, Governance, AI Innovation & Corporate Disclaimer."
    >
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800 py-16 lg:py-20">
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute -top-32 left-1/4 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Institutional Profile</span>
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight mb-4">
            ABOUT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              {brandIdentity.officialName}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {aboutGrowIndia.description}
          </p>
        </div>
      </section>

      {/* Main Multi-Tab Institutional Hub */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Navigation Pill Switcher (Balanced 2x2 Grid on Mobile) */}
          <div className="flex justify-center mb-8 sm:mb-10">
            <div className="grid grid-cols-2 lg:inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 shadow-inner w-full lg:w-auto gap-1.5 lg:gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  activeTab === 'profile'
                    ? 'bg-slate-950 text-amber-400 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Vision & Approach</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('values')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  activeTab === 'values'
                    ? 'bg-slate-950 text-amber-400 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Values & Promise</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ethics')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  activeTab === 'ethics'
                    ? 'bg-slate-950 text-amber-400 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Scale className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>10 Ethics Principles</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('csr')}
                className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-sm font-bold transition-all cursor-pointer text-center ${
                  activeTab === 'csr'
                    ? 'bg-slate-950 text-amber-400 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500 shrink-0" />
                <span>CSR & Governance</span>
              </button>
            </div>
          </div>

          {/* Tab 1: Profile, Approach, Vision & Mission */}
          {activeTab === 'profile' && (
            <div className="space-y-10 transition-all duration-300">
              {/* Integrated Advisory Narrative */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block">
                    1. Integrated Business Advisory
                  </span>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Bridging Strategy & Structured Execution
                  </h2>
                  {aboutGrowIndia.extendedParagraphs.map((para, idx) => (
                    <p key={idx} className="text-sm text-slate-700 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                    7. {whoWeServeList.title}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {whoWeServeList.subtitle}
                  </p>
                  <div className="space-y-2">
                    {whoWeServeList.segments.map((seg, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{seg}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5-Principle Approach */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl space-y-6">
                <div className="text-center max-w-3xl mx-auto space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                    5. Our Approach
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {fivePrincipleApproach.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {fivePrincipleApproach.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {fivePrincipleApproach.principles.map((p) => (
                    <div key={p.step} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-2">
                      <div>
                        <span className="font-mono text-xs font-bold text-amber-400 block mb-1">
                          PRINCIPLE {p.step}
                        </span>
                        <h3 className="font-display text-base font-extrabold text-white mb-1.5">
                          {p.title}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {p.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Transitions Ribbon */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-left pt-2">
                  {visionMissionPurpose.corePurpose.transitions.map((t, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-400">{t.from}</span>
                      <ArrowRightCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="text-xs font-bold text-amber-300">{t.to}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vision, Mission & Philosophy */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Vision */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                        <Target className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {visionMissionPurpose.vision.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed mb-3 font-medium">
                      {visionMissionPurpose.vision.statement}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mb-5">
                      {visionMissionPurpose.vision.ecosystemNote}
                    </p>
                    <div className="space-y-2 pt-4 border-t border-slate-200">
                      <span className="text-xs font-bold uppercase text-amber-800 block">Our Vision Means:</span>
                      {visionMissionPurpose.vision.visionMeans.map((vm, idx) => (
                        <div key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong className="text-slate-900">{vm.title}:</strong> {vm.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Philosophy */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                    <span className="text-xs font-bold uppercase text-amber-800 block">
                      4. {visionMissionPurpose.corePhilosophy.title}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {visionMissionPurpose.corePhilosophy.statement}
                    </p>
                  </div>
                </div>

                {/* Mission */}
                <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {visionMissionPurpose.mission.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed mb-5 font-medium">
                    {visionMissionPurpose.mission.statement}
                  </p>
                  <div className="space-y-2 pt-4 border-t border-slate-200">
                    <span className="text-xs font-bold uppercase text-amber-800 block">8 Mission Objectives:</span>
                    {visionMissionPurpose.mission.focusAreas.map((fa, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-700">
                        <strong className="text-slate-900 block font-bold mb-0.5">{fa.title}</strong>
                        <span>{fa.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: 10 Core Values, Commitments & Our Promise */}
          {activeTab === 'values' && (
            <div className="space-y-10 transition-all duration-300">
              <div>
                <div className="text-center max-w-3xl mx-auto mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700 block mb-1">
                    8. Cultural & Professional Anchors
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {coreValuesData.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {coreValuesData.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {coreValuesData.values.map((val, idx) => (
                    <div key={val.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                      <span className="font-mono text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-sm font-bold text-slate-900">
                        {val.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client Commitments + Our Promise */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                    10. Client Partnership Standard
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {clientCommitmentsData.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {clientCommitmentsData.subtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {clientCommitmentsData.commitments.map((c, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-amber-300 font-medium pt-2 border-t border-slate-800">
                    {clientCommitmentsData.objective}
                  </p>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-amber-50 border border-amber-200 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-800 block">
                      18 & 19. Aspirations & Our Promise
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {institutionalPillarsData.aspirationsAndPromise.title}
                    </h3>
                    {institutionalPillarsData.aspirationsAndPromise.promise.map((p, idx) => (
                      <p key={idx} className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 text-white text-center space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block">
                      {brandIdentity.shortName}
                    </span>
                    <p className="font-display text-xs sm:text-sm font-black tracking-wide">
                      {brandIdentity.brandPromise}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: 10 Ethics Principles */}
          {activeTab === 'ethics' && (
            <div className="space-y-8 transition-all duration-300">
              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-center max-w-3xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-800 block mb-1">
                  9. OUR ETHICS & PROFESSIONAL CONDUCT
                </span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                  "{ethicsData.ethicalPrinciple}"
                </h3>
                <p className="text-xs text-slate-600 mt-2">{ethicsData.introduction}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ethicsData.principles.map((p) => (
                  <div
                    key={p.number}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      {p.number}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-slate-900 mb-1">
                        {p.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {p.statement}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: CSR, Sustainability, Innovation/AI, Governance & Disclaimers */}
          {activeTab === 'csr' && (
            <div className="space-y-8 transition-all duration-300">
              {/* CSR Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-1">
                      11. Corporate Social Responsibility
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {csrData.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900 text-amber-300 border border-slate-800">
                    "{csrData.csrPhilosophy}"
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {csrData.introduction} {csrData.csrMission.statement}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {csrData.csrObjectives.map((obj, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{obj.title}</span>
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {obj.description}
                      </p>
                    </div>
                  ))}
                </div>

                {csrData.csrNotice && (
                  <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-amber-400 block mb-1">Statutory CSR Clarification:</strong>
                    {csrData.csrNotice}
                  </div>
                )}
              </div>

              {/* Sections 12, 13, 15, 16, 17 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                    <Leaf className="w-4 h-4" />
                    <span>12. {institutionalPillarsData.sustainability.title}</span>
                  </div>
                  <p className="text-xs text-slate-700">{institutionalPillarsData.sustainability.description}</p>
                  <div className="grid grid-cols-1 gap-1.5 pt-2">
                    {institutionalPillarsData.sustainability.points.map((pt, idx) => (
                      <div key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-amber-700 font-bold text-xs uppercase tracking-wider">
                    <Cpu className="w-4 h-4" />
                    <span>13. {institutionalPillarsData.innovationAI.title}</span>
                  </div>
                  <p className="text-xs text-slate-700">{institutionalPillarsData.innovationAI.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2">
                    {institutionalPillarsData.innovationAI.points.map((pt, idx) => (
                      <div key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
                    <Handshake className="w-4 h-4 text-amber-600" />
                    <span>15. {institutionalPillarsData.partnershipPhilosophy.title}</span>
                  </div>
                  <p className="text-xs text-slate-700">{institutionalPillarsData.partnershipPhilosophy.description}</p>
                  <div className="grid grid-cols-1 gap-1.5 pt-2">
                    {institutionalPillarsData.partnershipPhilosophy.partners.map((pt, idx) => (
                      <div key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                        <Users className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
                    <Shield className="w-4 h-4 text-amber-600" />
                    <span>16 & 17. Quality, Governance & Accountability</span>
                  </div>
                  <p className="text-xs text-slate-700">{institutionalPillarsData.governanceAccountability.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2">
                    {institutionalPillarsData.governanceAccountability.points.map((pt, idx) => (
                      <div key={idx} className="text-xs text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 20: Always-Visible Corporate & Professional Disclaimer */}
          <div className="mt-12 p-6 sm:p-7 rounded-3xl bg-amber-50/70 border border-amber-200 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
              <FileWarning className="w-4 h-4 text-amber-700" />
              <span>20. {corporateDisclaimer.title}</span>
            </div>
            <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
              {corporateDisclaimer.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="pt-2">
              <Button to="/services" variant="primary" size="sm" icon={ArrowRight}>
                Explore All 18 Service Divisions
              </Button>
            </div>
          </div>

        </div>
      </section>
    </PageLayout>
  );
}
