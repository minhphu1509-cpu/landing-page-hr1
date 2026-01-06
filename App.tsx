
import React, { useState } from 'react';
import { Language } from './types';
import { CONTENT, WEBSITE_URL, HOTLINE } from './constants';
import Navbar from './components/Navbar';
import Button from './components/Button';
import AIChatDemo from './components/AIChatDemo';
import LeadModal from './components/LeadModal';
import AdminDashboard from './components/AdminDashboard';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('vi');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'trial' | 'demo'>('trial');
  const [adminOpen, setAdminOpen] = useState(false);
  
  const content = CONTENT[language];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openModal = (type: 'trial' | 'demo') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleTrialRedirect = () => {
    window.open(WEBSITE_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <Navbar 
        language={language} 
        setLanguage={setLanguage} 
        onCtaClick={handleTrialRedirect}
      />

      <LeadModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={modalType} 
        language={language} 
      />

      <AdminDashboard 
        isOpen={adminOpen} 
        onClose={() => setAdminOpen(false)} 
        language={language} 
      />

      {/* Floating Hotline for Mobile/Desktop */}
      <a 
        href={`tel:${HOTLINE}`} 
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-400 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transform hover:scale-110 transition-all md:hidden"
        title="Hotline"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 overflow-hidden">
        <div className="hero-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-400 uppercase bg-blue-900/30 rounded-full border border-blue-800/50">
            {content.hero.highlight}
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight text-white leading-tight">
            {content.hero.headline}
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            {content.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              size="xl"
              onClick={handleTrialRedirect}
            >
              {content.hero.cta_primary}
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              onClick={() => openModal('demo')}
            >
              {content.hero.cta_secondary}
            </Button>
          </div>
          
          <AIChatDemo language={language} />
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{content.pain_points.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.pain_points.items.map((item, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-red-500/30 transition-all hover:-translate-y-1">
                <div className="w-10 h-10 mb-4 bg-red-900/20 text-red-500 rounded-full flex items-center justify-center font-bold">!</div>
                <p className="text-slate-300 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution & Features Section */}
      <section id="features" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{content.solution.title}</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">{content.solution.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.features.items.map((feature, idx) => (
              <div key={idx} className="group p-8 rounded-2xl glass-effect hover:bg-blue-900/20 transition-all duration-300 border border-white/5">
                <div className="w-14 h-14 mb-6 bg-blue-600/10 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white text-blue-500 transition-colors">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.name}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Metrics */}
      <section id="benefits" className="py-24 bg-blue-700/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">{content.benefits.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.benefits.metrics.map((metric, idx) => (
              <div key={idx} className="text-center p-8 rounded-2xl bg-slate-900/80 border border-blue-500/20">
                <div className="text-4xl font-extrabold text-blue-500 mb-2">
                  {metric.match(/(\d+)/)?.[0]}%
                </div>
                <p className="text-slate-300 font-medium">{metric}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Use Cases */}
      <section id="trust" className="py-24 border-t border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">{content.trust.title}</h2>
              <div className="space-y-4">
                {content.trust.reasons.map((reason, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-900/30 text-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-300 font-medium">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-10 rounded-3xl bg-slate-900 border border-slate-700">
              <h2 className="text-3xl font-bold text-white mb-8">{content.use_cases.title}</h2>
              <ul className="space-y-6">
                {content.use_cases.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="text-lg font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section id="register" className="py-24 relative overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 bg-blue-900/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-3xl bg-blue-700 text-white shadow-2xl shadow-blue-900/40 transform hover:scale-[1.02] transition-transform">
              <h3 className="text-3xl font-bold mb-4">{content.cta_primary.title}</h3>
              <p className="text-blue-100 mb-8 text-lg">{content.cta_primary.description}</p>
              <Button 
                variant="outline" 
                className="bg-white !text-blue-700 !border-white hover:!bg-blue-50" 
                size="lg"
                onClick={handleTrialRedirect}
              >
                {content.cta_primary.button}
              </Button>
            </div>
            <div className="p-10 rounded-3xl glass-effect transform hover:scale-[1.02] transition-transform">
              <h3 className="text-3xl font-bold text-white mb-4">{content.cta_secondary.title}</h3>
              <p className="text-slate-400 mb-8 text-lg">{content.cta_secondary.description}</p>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => openModal('demo')}
              >
                {content.cta_secondary.button}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-slate-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-700 rounded flex items-center justify-center font-bold text-white">D</div>
                <span className="text-xl font-bold text-white">DMP AI Studio</span>
              </div>
              <p className="text-slate-400 leading-relaxed italic">
                {content.footer.note}
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">{content.footer.hotline_label}</h4>
              <a href={`tel:${HOTLINE}`} className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition-colors">
                {HOTLINE}
              </a>
              <p className="text-slate-500 mt-2 text-sm">
                {language === 'vi' ? 'Hỗ trợ 24/7 cho doanh nghiệp' : '24/7 Business Support'}
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">{content.footer.website_label}</h4>
              <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-blue-400 transition-colors flex items-center gap-2">
                <span>{WEBSITE_URL}</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
               <p>{content.footer.copyright}</p>
               <button 
                  onClick={() => setAdminOpen(true)}
                  className="w-1.5 h-1.5 bg-slate-800 rounded-full hover:bg-blue-500 transition-colors ml-2"
                  title="Admin Access"
               />
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">{language === 'vi' ? 'Chính sách bảo mật' : 'Privacy Policy'}</a>
              <a href="#" className="hover:text-white transition-colors">{language === 'vi' ? 'Điều khoản dịch vụ' : 'Terms of Service'}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
