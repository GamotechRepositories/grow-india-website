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
  Info,
  ChevronRight,
  Target,
  FileCheck
} from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import {
  services,
  serviceClusters,
  integratedServicePhilosophy,
  legalLimitationNote
} from '../../data/services';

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

export default function CoreDivisionsSection() {
  const [activeCluster, setActiveCluster] = useState('all');
  const [activeDivision, setActiveDivision] = useState(services[0].id);
  const [showAllServicesMobile, setShowAllServicesMobile] = useState(false);

  const visibleServices =
    activeCluster === 'all'
      ? services
      : services.filter((s) => s.cluster === activeCluster);

  const selectedService =
    services.find((s) => s.id === activeDivision) || visibleServices[0] || services[0];
  const SelectedIcon = iconMap[selectedService.icon] || ShieldCheck;

  const handleClusterSelect = (clusterId) => {
    setActiveCluster(clusterId);
    setShowAllServicesMobile(false);
    const list =
      clusterId === 'all'
        ? services
        : services.filter((s) => s.cluster === clusterId);
    if (list.length > 0 && !list.some((item) => item.id === activeDivision)) {
      setActiveDivision(list[0].id);
    }
  };

  const handleSelectDivision = (id) => {
    setActiveDivision(id);
    setShowAllServicesMobile(false);
  };

  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-white border-b border-slate-200" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="18 Specialised Service Divisions"
          title="COMPLETE PORTFOLIO OF 18 GROW DIVISIONS"
          subtitle="GROW India organises its business advisory, governance, operations, finance, technology, global trade and M&A capabilities into 18 specialised service divisions."
          align="center"
        />

        {/* Cluster Filter Tabs (Horizontal Scroll on Mobile, Centered Wrap on Desktop) */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
          {serviceClusters.map((cluster) => {
            const isSelected = activeCluster === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => handleClusterSelect(cluster.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-slate-950 text-amber-400 border-slate-950 shadow-md ring-1 ring-amber-400/40'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {cluster.label}
              </button>
            );
          })}
        </div>

        {/* MOBILE QUICK SELECTOR (Replaces tall nested scroll box on mobile) */}
        <div className="lg:hidden mt-4 space-y-2.5">
          <div>
            <label
              htmlFor="mobile-division-select"
              className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1"
            >
              Choose Service Division ({visibleServices.length} Available):
            </label>
            <select
              id="mobile-division-select"
              value={selectedService.id}
              onChange={(e) => handleSelectDivision(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 text-white border border-amber-400/60 text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {visibleServices.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {srv.number}. {srv.code} — {srv.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {visibleServices.map((service) => {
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

        {/* Executive Practice Hub Layout: Desktop Sidebar + Responsive Blueprint Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4 lg:mt-8 items-start">
          
          {/* Left Desktop Division Selector */}
          <div className="hidden lg:block lg:col-span-4 bg-slate-50 border border-slate-200/90 rounded-3xl p-3 shadow-sm">
            <div className="flex items-center justify-between px-3 py-1.5 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Select Division ({visibleServices.length}):
              </span>
              <span className="text-[10px] font-mono font-bold text-amber-700">
                01–18
              </span>
            </div>

            <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
              {visibleServices.map((service) => {
                const Icon = iconMap[service.icon] || ShieldCheck;
                const isActive = service.id === selectedService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectDivision(service.id)}
                    className={`w-full p-2.5 rounded-2xl text-left transition-all duration-200 cursor-pointer flex items-center justify-between group border ${
                      isActive
                        ? 'bg-slate-950 text-white border-slate-950 shadow-md ring-1 ring-amber-400/40'
                        : 'bg-white text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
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
                        <span className={`text-[11px] block leading-tight truncate max-w-[200px] ${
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

          {/* Right Detailed Blueprint Canvas */}
          <div className="lg:col-span-8 bg-slate-950 text-white rounded-3xl border border-slate-800 p-4 sm:p-7 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-[90px] pointer-events-none" />

            <div className="space-y-4 relative">
              {/* Header + Official Division Artwork (Banner first on Mobile) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                {selectedService.image && (
                  <div className="order-first sm:order-last sm:w-52 shrink-0 rounded-2xl overflow-hidden border border-amber-400/35 bg-[#050817] shadow-lg">
                    <img
                      src={selectedService.image}
                      alt={`${selectedService.code} official division emblem`}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
                      <SelectedIcon className="w-3.5 h-3.5" />
                      <span>{selectedService.number}. {selectedService.code}</span>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                      {selectedService.clusterLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white leading-tight">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {selectedService.overview}
                  </p>
                </div>
              </div>

              {/* Key Services */}
              <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                  Key Services & Advisory Scope:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(showAllServicesMobile
                    ? selectedService.capabilities
                    : selectedService.capabilities.slice(0, 6)
                  ).map((cap, idx) => (
                    <div key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
                {selectedService.capabilities.length > 6 && (
                  <button
                    type="button"
                    onClick={() => setShowAllServicesMobile((prev) => !prev)}
                    className="mt-2.5 text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
                  >
                    {showAllServicesMobile
                      ? 'Show fewer services ↑'
                      : `View all ${selectedService.capabilities.length} key services ↓`}
                  </button>
                )}
              </div>

              {/* Key Deliverables & Business Objective */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-7 bg-slate-900/70 rounded-2xl border border-slate-800 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2 flex items-center gap-1.5">
                    <FileCheck className="w-3.5 h-3.5 text-amber-400" />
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

                <div className="md:col-span-5 bg-amber-500/10 rounded-2xl border border-amber-500/30 p-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      <span>Business Objective</span>
                    </h4>
                    <p className="text-xs text-amber-100/90 leading-relaxed">
                      {selectedService.businessObjective}
                    </p>
                  </div>
                </div>
              </div>

              {selectedService.legalDisclaimer && (
                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200/90 leading-relaxed">
                  <strong className="text-amber-400 block mb-0.5">Professional & Regulatory Notice:</strong>
                  {selectedService.legalDisclaimer}
                </div>
              )}

              {/* Actions */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <Button to={`/services/${selectedService.slug}`} variant="gold" size="sm" icon={ArrowRight} className="w-full sm:w-auto">
                  Explore {selectedService.code}
                </Button>
                <Button to="/services" variant="outline" size="sm" className="border-slate-700 text-white hover:bg-slate-900 w-full sm:w-auto">
                  View All 18 Divisions
                </Button>
                <Button to="/contact" variant="outline" size="sm" className="border-slate-700 text-white hover:bg-slate-900 w-full sm:w-auto">
                  Inquire for {selectedService.code}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Service Philosophy Compact Strip */}
        <div className="mt-8 p-4 sm:p-6 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block">
                Integrated Advisory Model
              </span>
              <h4 className="font-display text-base sm:text-lg font-bold text-white">
                {integratedServicePhilosophy.title}
              </h4>
            </div>
            <p className="text-xs text-slate-300 max-w-xl">
              {integratedServicePhilosophy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {integratedServicePhilosophy.scenarios.map((item, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-amber-300 block">{item.scenario}</span>
                <div className="flex flex-wrap gap-1">
                  {item.divisions.map((divCode) => (
                    <span
                      key={divCode}
                      className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[10px] font-semibold text-slate-200"
                    >
                      {divCode}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Service Delivery Disclaimer */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 leading-relaxed">
            <strong className="text-slate-800 block">{legalLimitationNote.title}</strong>
            <p>{legalLimitationNote.statement}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
