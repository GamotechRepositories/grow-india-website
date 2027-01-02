import { useState } from 'react';
import {
  ShieldCheck,
  Shield,
  ClipboardCheck,
  Cpu,
  Briefcase,
  Layers,
  Workflow,
  TrendingUp,
  BarChart3,
  Scale,
  Leaf,
  Users,
  Brain,
  Landmark,
  Wallet,
  Globe,
  FolderKanban,
  GitMerge,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Info,
  ChevronRight,
  FileCheck,
  Target
} from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import SectionTitle from '../components/ui/SectionTitle';
import Button from '../components/ui/Button';
import {
  services,
  serviceClusters,
  integratedServicePhilosophy,
  legalLimitationNote
} from '../data/services';
import { engagementModels } from '../data/engagementModels';
import { brandIdentity } from '../data/brand';

const iconMap = {
  ShieldCheck,
  Shield,
  ClipboardCheck,
  Cpu,
  Briefcase,
  Layers,
  Workflow,
  TrendingUp,
  BarChart3,
  Scale,
  Leaf,
  Users,
  Brain,
  Landmark,
  Wallet,
  Globe,
  FolderKanban,
  GitMerge
};

export default function ServicesPage() {
  const [activeCluster, setActiveCluster] = useState('all');
  const [activeDivisionId, setActiveDivisionId] = useState(services[0].id);
  const [showAllMobileCapabilities, setShowAllMobileCapabilities] = useState(false);

  const filteredServices =
    activeCluster === 'all'
      ? services
      : services.filter((s) => s.cluster === activeCluster);

  const selectedService =
    services.find((s) => s.id === activeDivisionId) || filteredServices[0] || services[0];
  const SelectedIcon = iconMap[selectedService.icon] || ShieldCheck;

  const handleClusterChange = (clusterId) => {
    setActiveCluster(clusterId);
    setShowAllMobileCapabilities(false);
    const list =
      clusterId === 'all'
        ? services
        : services.filter((s) => s.cluster === clusterId);
    if (list.length > 0 && !list.some((s) => s.id === activeDivisionId)) {
      setActiveDivisionId(list[0].id);
    }
  };

  const handleSelectDivision = (id) => {
    setActiveDivisionId(id);
    setShowAllMobileCapabilities(false);
  };

  return (
    <PageLayout
      title={`Complete Portfolio of 18 Service Divisions – ${brandIdentity.shortName} | ${brandIdentity.officialName}`}
      description="Explore GROW India's complete portfolio of 18 specialised service divisions spanning Governance, GRC, Assurance, SOPs, Strategy, Systems, Digital, AI, Capital, Finance, Global Trade, Projects and M&A."
    >
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800 py-16 lg:py-20">
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        <div className="absolute -top-32 left-1/3 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Complete Advisory Portfolio</span>
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight mb-4">
            PORTFOLIO OF{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
              18 SERVICE DIVISIONS
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            GROW India organises its business advisory, management, operational, financial, technology, global trade and strategic transaction capabilities into 18 specialised service divisions.
          </p>

          {/* Cluster Filter Tags */}
          <div className="flex items-center gap-2 mt-6 sm:mt-8 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
            {serviceClusters.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleClusterChange(cat.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border whitespace-nowrap shrink-0 ${
                  activeCluster === cat.id
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Division Explorer */}
      <section className="py-10 sm:py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile Quick Selector (Replaces tall nested scroll box on mobile) */}
          <div className="lg:hidden mb-5 space-y-2.5">
            <div>
              <label
                htmlFor="services-mobile-division-select"
                className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1"
              >
                Select Division ({filteredServices.length} Available):
              </label>
              <select
                id="services-mobile-division-select"
                value={selectedService.id}
                onChange={(e) => handleSelectDivision(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white border border-amber-400/60 text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                {filteredServices.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.number}. {srv.code} — {srv.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {filteredServices.map((service) => {
                const isActive = service.id === selectedService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectDivision(service.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {service.number}. {service.code.replace('GROW ', '')}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Desktop Divisions List */}
            <div className="hidden lg:block lg:col-span-4 bg-slate-50 border border-slate-200/90 rounded-3xl p-3 sm:p-4 shadow-sm">
              <div className="flex items-center justify-between px-3 py-1 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Select Division ({filteredServices.length}):
                </span>
                <span className="text-[10px] font-mono font-bold text-amber-700">
                  1–18
                </span>
              </div>

              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                {filteredServices.map((service) => {
                  const Icon = iconMap[service.icon] || ShieldCheck;
                  const isActive = service.id === selectedService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleSelectDivision(service.id)}
                      className={`w-full p-3 rounded-2xl text-left transition-all duration-200 cursor-pointer flex items-center justify-between group border ${
                        isActive
                          ? 'bg-slate-950 text-white border-slate-950 shadow-md ring-1 ring-amber-400/40'
                          : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-600 group-hover:text-slate-950'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className={`font-mono text-[10px] font-bold ${isActive ? 'text-amber-400' : 'text-slate-400'}`}>
                              {service.number}
                            </span>
                            <h4 className="font-display text-xs font-bold leading-tight truncate">
                              {service.code}
                            </h4>
                          </div>
                          <span className={`text-[11px] block leading-tight truncate max-w-[210px] ${
                            isActive ? 'text-amber-200/80' : 'text-slate-500'
                          }`}>
                            {service.title}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-amber-400 translate-x-1' : 'text-slate-400 group-hover:text-slate-600'
                      }`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Detailed Division Dossier Canvas */}
            <div className="lg:col-span-8 bg-slate-950 text-white rounded-3xl border border-slate-800 p-4 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[90px] pointer-events-none" />

              <div className="space-y-5 sm:space-y-6 relative">
                {/* Header & Division Graphic (Banner first on mobile) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                  {selectedService.image && (
                    <div className="order-first sm:order-last sm:w-56 shrink-0 rounded-2xl overflow-hidden border border-amber-400/35 bg-[#050817] shadow-lg">
                      <img
                        src={selectedService.image}
                        alt={`${selectedService.code} official emblem`}
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}

                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                        <SelectedIcon className="w-4 h-4" />
                        <span>{selectedService.number}. {selectedService.code}</span>
                      </div>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                        {selectedService.clusterLabel}
                      </span>
                    </div>
                    <h2 className="font-display text-xl sm:text-3xl font-extrabold text-white leading-tight">
                      {selectedService.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {selectedService.overview}
                    </p>
                  </div>
                </div>

                {/* Key Services */}
                <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                    Key Services & Practice Scope:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(showAllMobileCapabilities
                      ? selectedService.capabilities
                      : selectedService.capabilities.slice(0, 6)
                    ).map((cap, idx) => (
                      <div key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                  {selectedService.capabilities.length > 6 && (
                    <button
                      type="button"
                      onClick={() => setShowAllMobileCapabilities((prev) => !prev)}
                      className="mt-2.5 text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
                    >
                      {showAllMobileCapabilities
                        ? 'Show fewer services ↑'
                        : `View all ${selectedService.capabilities.length} key services ↓`}
                    </button>
                  )}
                </div>

                {/* Key Deliverables & Business Objective */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-7 bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5 flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-amber-400" />
                      <span>Key Deliverables</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedService.deliverables.map((deliv, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-medium text-slate-200"
                        >
                          {deliv}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-amber-500/10 rounded-2xl border border-amber-500/30 p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5 flex items-center gap-1.5">
                      <Target className="w-4 h-4" />
                      <span>Business Objective</span>
                    </h4>
                    <p className="text-xs text-amber-100/95 leading-relaxed">
                      {selectedService.businessObjective}
                    </p>
                  </div>
                </div>

                {selectedService.legalDisclaimer && (
                  <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200/90 leading-relaxed">
                    <strong className="text-amber-400 block mb-1">Regulatory & Advisory Notice:</strong>
                    {selectedService.legalDisclaimer}
                  </div>
                )}

                {/* Actions */}
                <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <Button to={`/services/${selectedService.slug}`} variant="gold" size="md" icon={ArrowRight} className="w-full sm:w-auto">
                    Full {selectedService.code} Details
                  </Button>
                  <Button to="/contact" variant="outline" size="md" className="border-slate-700 text-white hover:bg-slate-900 w-full sm:w-auto">
                    Inquire for {selectedService.code}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of All 18 Divisions Cards */}
      <section className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Full 18-Division Directory"
            title="Complete Portfolio Overview"
            subtitle="Inspect all 18 GROW India service divisions across Governance, Operations, Finance, Technology, Global Trade and M&A."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {filteredServices.map((srv) => {
              const Icon = iconMap[srv.icon] || ShieldCheck;
              return (
                <div
                  key={srv.id}
                  className="rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-400/70 transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Official Division Artwork Header */}
                    {srv.image && (
                      <div className="bg-[#050817] border-b border-slate-200 overflow-hidden">
                        <img
                          src={srv.image}
                          alt={`${srv.code} banner`}
                          className="w-full h-auto block"
                          loading="lazy"
                        />
                      </div>
                    )}

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-9 h-9 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="font-mono text-[10px] font-black text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                            {srv.number}. {srv.code}
                          </span>
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500">
                          {srv.clusterLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 mb-1.5 leading-snug">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-slate-600 mb-4 leading-relaxed line-clamp-3">
                        {srv.overview}
                      </p>

                      <div className="space-y-1.5 pt-3 border-t border-slate-100">
                        {srv.capabilities.slice(0, 4).map((cap, idx) => (
                          <div key={idx} className="text-xs text-slate-600 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                            <span className="truncate">{cap}</span>
                          </div>
                        ))}
                        {srv.capabilities.length > 4 && (
                          <span className="text-[11px] text-amber-700 font-bold block pt-1">
                            +{srv.capabilities.length - 4} more key services & {srv.deliverables.length} deliverables
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-slate-100">
                    <Button to={`/services/${srv.slug}`} variant="outline" size="sm" className="w-full justify-between" icon={ArrowRight}>
                      Explore {srv.code}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrated Service Philosophy & Engagement Model */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Integrated Philosophy */}
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-6">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                Coordinated Multi-Division Delivery
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                {integratedServicePhilosophy.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {integratedServicePhilosophy.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {integratedServicePhilosophy.scenarios.map((sc, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-amber-300">
                    {sc.scenario}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {sc.divisions.map((code) => (
                      <span
                        key={code}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-semibold text-slate-200"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Engagement Model (12 points) */}
          <div>
            <SectionTitle
              badge="How We Engage"
              title="OUR ENGAGEMENT MODEL"
              subtitle="Scope, deliverables, timelines, responsibilities and commercial terms are mutually determined for each engagement."
              align="center"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {engagementModels.map((model) => (
                <div
                  key={model.number}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                >
                  <span className="w-8 h-8 rounded-xl bg-slate-950 text-amber-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {model.number}
                  </span>
                  <div>
                    <h4 className="font-display text-xs sm:text-sm font-bold text-slate-900 mb-1">
                      {model.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {model.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional and Service Delivery Disclaimer */}
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-2 leading-relaxed">
              <strong className="text-slate-900 uppercase tracking-wider block">
                {legalLimitationNote.title}
              </strong>
              <p>{legalLimitationNote.statement}</p>
              <p>{legalLimitationNote.extendedStatement}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Diagnostic Call to Action */}
      <section className="py-12 bg-slate-950 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Unsure Which Divisions Match Your Operational Need?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mb-6">
            Take our 2-minute diagnostic audit or speak directly with our advisory team for a coordinated multi-division roadmap.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button to="/audit" variant="gold" size="md" icon={ArrowRight}>
              Run 360° Systems Audit
            </Button>
            <Button to="/contact" variant="outline" size="md" className="border-slate-700 text-white hover:bg-slate-900">
              Speak with a Consultant
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
