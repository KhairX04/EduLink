import { useState, useEffect } from 'react';
import { X, ArrowRight, ArrowLeft, Check, Sparkles, Calendar, FileText, Settings, LayoutDashboard, Users } from 'lucide-react';

interface FirstTimeGuideProps {
  userType: 'admin' | 'officer';
  onClose: () => void;
  language: 'en' | 'ms';
  darkMode: boolean;
  onNavigate: (view: string) => void;
}

export function FirstTimeGuide({ userType, onClose, language, darkMode, onNavigate }: FirstTimeGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [tourMode, setTourMode] = useState<'welcome' | 'interactive'>('welcome');

  const translations = {
    en: {
      welcomeTitle: 'Welcome to EduLink!',
      welcomeSubtitle: 'Your Educational Collaboration Platform',
      adminWelcome: 'As a School Administrator, you can create invitation requests, track their status, and manage upcoming officer visits.',
      officerWelcome: 'As an Education Officer, you can manage your schedule, review pending requests, and approve school visit invitations.',
      startTour: 'Start Interactive Tour',
      skipTour: 'Skip Tour',
      quickStart: 'Quick Start Guide',
      next: 'Next',
      previous: 'Previous',
      finish: 'Finish Tour',
      step: 'Step',
      of: 'of',
      // Admin Tour Steps
      adminStep1Title: 'Welcome to Your Dashboard',
      adminStep1Desc: 'This is your command center. Here you can see all your statistics, pending requests, and upcoming events at a glance.',
      adminStep2Title: 'Sidebar Navigation',
      adminStep2Desc: 'Use this sidebar to navigate between different sections: Dashboard, Invitations, Requests, Settings, and Help.',
      adminStep3Title: 'Quick Actions',
      adminStep3Desc: 'Click on the action cards to quickly create invitations or view your requests. These shortcuts make your workflow faster.',
      adminStep4Title: 'Header Controls',
      adminStep4Desc: 'Toggle dark mode, change language, check notifications, and access your profile from the header bar.',
      adminStep5Title: 'Ready to Start!',
      adminStep5Desc: 'You\'re all set! Start by creating your first invitation request or explore the different sections.',
      // Officer Tour Steps
      officerStep1Title: 'Welcome to Your Dashboard',
      officerStep1Desc: 'View your pending requests, confirmed visits, and upcoming schedule all in one place.',
      officerStep2Title: 'Sidebar Navigation',
      officerStep2Desc: 'Navigate through Dashboard, Schedule, Requests, Settings, and Help using this sidebar menu.',
      officerStep3Title: 'Manage Your Work',
      officerStep3Desc: 'Use the action cards to quickly access your schedule, review pending requests, or check your visit history.',
      officerStep4Title: 'Header Tools',
      officerStep4Desc: 'Switch between dark/light mode, change language, view notifications, and manage your profile.',
      officerStep5Title: 'You\'re All Set!',
      officerStep5Desc: 'Ready to go! Start managing your schedule and reviewing school visit requests.',
    },
    ms: {
      welcomeTitle: 'Selamat Datang ke EduLink!',
      welcomeSubtitle: 'Platform Kerjasama Pendidikan Anda',
      adminWelcome: 'Sebagai Pentadbir Sekolah, anda boleh membuat permohonan jemputan, menjejak statusnya, dan mengurus lawatan pegawai yang akan datang.',
      officerWelcome: 'Sebagai Pegawai Pendidikan, anda boleh mengurus jadual anda, menyemak permohonan tertunda, dan meluluskan jemputan lawatan sekolah.',
      startTour: 'Mulakan Lawatan Interaktif',
      skipTour: 'Langkau Lawatan',
      quickStart: 'Panduan Permulaan Pantas',
      next: 'Seterusnya',
      previous: 'Sebelumnya',
      finish: 'Selesai Lawatan',
      step: 'Langkah',
      of: 'daripada',
      // Admin Tour Steps
      adminStep1Title: 'Selamat Datang ke Papan Pemuka Anda',
      adminStep1Desc: 'Ini adalah pusat kawalan anda. Di sini anda boleh melihat semua statistik, permohonan tertunda, dan acara yang akan datang.',
      adminStep2Title: 'Navigasi Bar Sisi',
      adminStep2Desc: 'Gunakan bar sisi ini untuk navigasi antara bahagian: Papan Pemuka, Jemputan, Permohonan, Tetapan, dan Bantuan.',
      adminStep3Title: 'Tindakan Pantas',
      adminStep3Desc: 'Klik pada kad tindakan untuk cepat membuat jemputan atau melihat permohonan anda. Pintasan ini mempercepatkan aliran kerja anda.',
      adminStep4Title: 'Kawalan Pengepala',
      adminStep4Desc: 'Tukar mod gelap, tukar bahasa, semak pemberitahuan, dan akses profil anda dari bar pengepala.',
      adminStep5Title: 'Bersedia untuk Bermula!',
      adminStep5Desc: 'Anda sudah bersedia! Mulakan dengan membuat permohonan jemputan pertama atau terokai bahagian yang berbeza.',
      // Officer Tour Steps
      officerStep1Title: 'Selamat Datang ke Papan Pemuka Anda',
      officerStep1Desc: 'Lihat permohonan tertunda, lawatan disahkan, dan jadual yang akan datang di satu tempat.',
      officerStep2Title: 'Navigasi Bar Sisi',
      officerStep2Desc: 'Navigasi melalui Papan Pemuka, Jadual, Permohonan, Tetapan, dan Bantuan menggunakan menu bar sisi ini.',
      officerStep3Title: 'Urus Kerja Anda',
      officerStep3Desc: 'Gunakan kad tindakan untuk akses pantas ke jadual, semak permohonan tertunda, atau periksa sejarah lawatan anda.',
      officerStep4Title: 'Alat Pengepala',
      officerStep4Desc: 'Tukar antara mod gelap/terang, tukar bahasa, lihat pemberitahuan, dan urus profil anda.',
      officerStep5Title: 'Anda Sudah Bersedia!',
      officerStep5Desc: 'Bersedia untuk pergi! Mula mengurus jadual dan menyemak permohonan lawatan sekolah.',
    }
  };

  const adminSteps = [
    {
      title: translations[language].adminStep1Title,
      description: translations[language].adminStep1Desc,
      icon: LayoutDashboard,
      view: 'dashboard',
      position: 'center',
      highlightSelector: null
    },
    {
      title: translations[language].adminStep2Title,
      description: translations[language].adminStep2Desc,
      icon: Users,
      view: 'dashboard',
      position: 'left',
      highlightSelector: '[data-tour="sidebar"]'
    },
    {
      title: translations[language].adminStep3Title,
      description: translations[language].adminStep3Desc,
      icon: Calendar,
      view: 'dashboard',
      position: 'bottom-center',
      highlightSelector: '[data-tour="quick-actions"]'
    },
    {
      title: translations[language].adminStep4Title,
      description: translations[language].adminStep4Desc,
      icon: Settings,
      view: 'dashboard',
      position: 'top-right',
      highlightSelector: '[data-tour="header"]'
    },
    {
      title: translations[language].adminStep5Title,
      description: translations[language].adminStep5Desc,
      icon: Sparkles,
      view: 'dashboard',
      position: 'center',
      highlightSelector: null
    },
  ];

  const officerSteps = [
    {
      title: translations[language].officerStep1Title,
      description: translations[language].officerStep1Desc,
      icon: LayoutDashboard,
      view: 'dashboard',
      position: 'center',
      highlightSelector: null
    },
    {
      title: translations[language].officerStep2Title,
      description: translations[language].officerStep2Desc,
      icon: Users,
      view: 'dashboard',
      position: 'left',
      highlightSelector: '[data-tour="sidebar"]'
    },
    {
      title: translations[language].officerStep3Title,
      description: translations[language].officerStep3Desc,
      icon: Calendar,
      view: 'dashboard',
      position: 'bottom-center',
      highlightSelector: '[data-tour="quick-actions"]'
    },
    {
      title: translations[language].officerStep4Title,
      description: translations[language].officerStep4Desc,
      icon: Settings,
      view: 'dashboard',
      position: 'top-right',
      highlightSelector: '[data-tour="header"]'
    },
    {
      title: translations[language].officerStep5Title,
      description: translations[language].officerStep5Desc,
      icon: Sparkles,
      view: 'dashboard',
      position: 'center',
      highlightSelector: null
    },
  ];

  const steps = userType === 'admin' ? adminSteps : officerSteps;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const startInteractiveTour = () => {
    setTourMode('interactive');
    setCurrentStep(0);
  };

  useEffect(() => {
    if (tourMode === 'interactive' && steps[currentStep]?.view) {
      onNavigate(steps[currentStep].view);
    }
  }, [currentStep, tourMode]);

  if (tourMode === 'welcome') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="glass-card rounded-3xl p-8 md:p-12 max-w-2xl mx-4 border border-border shadow-2xl relative overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
          
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-muted/50 rounded-xl transition-colors z-10"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="relative">
            {/* Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
              <Sparkles className="w-10 h-10 text-white" />
            </div>

            {/* Title */}
            <h2 className="text-4xl text-foreground mb-3" style={{ fontWeight: 800 }}>
              {translations[language].welcomeTitle}
            </h2>
            <p className="text-xl text-primary mb-6" style={{ fontWeight: 600 }}>
              {translations[language].welcomeSubtitle}
            </p>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {userType === 'admin' 
                ? translations[language].adminWelcome 
                : translations[language].officerWelcome}
            </p>

            {/* Quick Start Features */}
            <div className="bg-muted/30 rounded-2xl p-6 mb-8">
              <h3 className="text-foreground mb-4" style={{ fontWeight: 700 }}>
                {translations[language].quickStart}
              </h3>
              <div className="space-y-3">
                {userType === 'admin' ? (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{language === 'en' ? 'Create and track invitation requests' : 'Cipta dan jejak permohonan jemputan'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{language === 'en' ? 'View upcoming officer visits' : 'Lihat lawatan pegawai yang akan datang'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{language === 'en' ? 'Manage school events and programs' : 'Urus acara dan program sekolah'}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{language === 'en' ? 'Manage your availability calendar' : 'Urus kalendar ketersediaan anda'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{language === 'en' ? 'Review and approve visit requests' : 'Semak dan luluskan permohonan lawatan'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{language === 'en' ? 'Track your visit history' : 'Jejak sejarah lawatan anda'}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={startInteractiveTour}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-3"
                style={{ fontWeight: 600 }}
              >
                {translations[language].startTour}
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onClose}
                className="px-8 py-4 bg-muted/50 text-foreground rounded-xl hover:bg-muted transition-all"
                style={{ fontWeight: 600 }}
              >
                {translations[language].skipTour}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Interactive Tour Mode
  const currentStepData = steps[currentStep];
  const StepIcon = currentStepData.icon;

  // Get highlighted element position
  const getHighlightedElement = () => {
    if (!currentStepData.highlightSelector) return null;
    return document.querySelector(currentStepData.highlightSelector);
  };

  const highlightedElement = getHighlightedElement();
  const highlightRect = highlightedElement?.getBoundingClientRect();

  return (
    <div className="fixed inset-0 z-50">
      {/* Semi-transparent overlay with cutout for highlighted element */}
      <div className="absolute inset-0">
        {/* Less blurry background */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Spotlight effect - clear area for highlighted element */}
        {highlightRect && (
          <>
            {/* Create a cutout effect */}
            <div 
              className="absolute bg-transparent"
              style={{
                top: `${highlightRect.top - 8}px`,
                left: `${highlightRect.left - 8}px`,
                width: `${highlightRect.width + 16}px`,
                height: `${highlightRect.height + 16}px`,
                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.4)',
                borderRadius: '16px',
                pointerEvents: 'none'
              }}
            ></div>
            
            {/* Animated border around highlighted element */}
            <div 
              className="absolute border-4 border-primary rounded-2xl animate-pulse pointer-events-none"
              style={{
                top: `${highlightRect.top - 8}px`,
                left: `${highlightRect.left - 8}px`,
                width: `${highlightRect.width + 16}px`,
                height: `${highlightRect.height + 16}px`,
                boxShadow: '0 0 20px rgba(74, 144, 226, 0.5)',
              }}
            ></div>
          </>
        )}
      </div>
      
      {/* Tour Card */}
      <div 
        className={`absolute glass-card rounded-2xl p-6 md:p-8 max-w-md border border-border shadow-2xl pointer-events-auto ${
          currentStepData.position === 'center' ? 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' :
          currentStepData.position === 'left' ? 'top-1/2 left-80 lg:left-[340px] transform -translate-y-1/2' :
          currentStepData.position === 'bottom-center' ? 'bottom-8 left-1/2 transform -translate-x-1/2' :
          currentStepData.position === 'top-right' ? 'top-24 right-8' :
          'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
        }`}
        style={{ zIndex: 60 }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted/50 rounded-lg transition-colors"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Step Counter */}
        <div className="flex items-center gap-2 mb-4">
          <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm" style={{ fontWeight: 600 }}>
            {translations[language].step} {currentStep + 1} {translations[language].of} {steps.length}
          </div>
        </div>

        {/* Icon */}
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
          <StepIcon className="w-8 h-8 text-white" />
        </div>

        {/* Title */}
        <h3 className="text-2xl text-foreground mb-3" style={{ fontWeight: 700 }}>
          {currentStepData.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {currentStepData.description}
        </p>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-muted/30 rounded-full mb-6 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              onClick={handlePrevious}
              className="flex-1 px-6 py-3 bg-muted/50 text-foreground rounded-xl hover:bg-muted transition-all flex items-center justify-center gap-2"
              style={{ fontWeight: 600 }}
            >
              <ArrowLeft className="w-4 h-4" />
              {translations[language].previous}
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
            style={{ fontWeight: 600 }}
          >
            {currentStep === steps.length - 1 ? translations[language].finish : translations[language].next}
            {currentStep === steps.length - 1 ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Skip Tour Link */}
        <button
          onClick={onClose}
          className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors mt-4"
          style={{ fontWeight: 500 }}
        >
          {translations[language].skipTour}
        </button>
      </div>
    </div>
  );
}
