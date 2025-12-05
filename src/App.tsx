import { useState } from 'react';
import { Login } from './components/Login';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { FirstTimeGuide } from './components/FirstTimeGuide';
import { AdminDashboard } from './components/AdminDashboard';
import { OfficerDashboard } from './components/OfficerDashboard';
import { CreateInvitation } from './components/CreateInvitation';
import { RequestsTable } from './components/RequestsTable';
import { OfficerSchedule } from './components/OfficerSchedule';
import { PendingRequests } from './components/PendingRequests';
import { Settings, HelpCircle, User, Bell, Mail, Lock, Globe, Shield } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<'admin' | 'officer'>('admin');
  const [darkMode, setDarkMode] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [language, setLanguage] = useState<'en' | 'ms'>('en');

  const handleLogin = (type: 'admin' | 'officer') => {
    setUserType(type);
    setIsLoggedIn(true);
    setShowGuide(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowGuide(false);
    setCurrentView('dashboard');
  };

  const handleToggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLanguageChange = (lang: 'en' | 'ms') => {
    setLanguage(lang);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} language={language} onLanguageChange={handleLanguageChange} />;
  }

  // Render different views based on currentView
  const renderMainContent = () => {
    if (userType === 'admin') {
      switch (currentView) {
        case 'dashboard':
          return <AdminDashboard onNavigate={setCurrentView} language={language} darkMode={darkMode} />;
        case 'invitations':
          return <CreateInvitation onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
        case 'requests':
          return <RequestsTable onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
        case 'settings':
          return <SettingsView language={language} darkMode={darkMode} />;
        case 'help':
          return <HelpView language={language} darkMode={darkMode} />;
        default:
          return <AdminDashboard onNavigate={setCurrentView} language={language} darkMode={darkMode} />;
      }
    } else {
      switch (currentView) {
        case 'dashboard':
          return <OfficerDashboard onNavigate={setCurrentView} language={language} darkMode={darkMode} />;
        case 'schedule':
          return <OfficerSchedule onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
        case 'requests':
          return <PendingRequests onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
        case 'settings':
          return <SettingsView language={language} darkMode={darkMode} />;
        case 'help':
          return <HelpView language={language} darkMode={darkMode} />;
        default:
          return <OfficerDashboard onNavigate={setCurrentView} language={language} darkMode={darkMode} />;
      }
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen" style={{ background: darkMode ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' : 'linear-gradient(135deg, #f8f9ff 0%, #e9ecff 100%)' }}>
        {/* Sidebar */}
        <Sidebar
          userType={userType}
          currentView={currentView}
          onNavigate={setCurrentView}
          onLogout={handleLogout}
          language={language}
          darkMode={darkMode}
        />

        {/* Main Content Area */}
        <div className="ml-20 lg:ml-64">
          {/* Header */}
          <Header
            userType={userType}
            userName={userType === 'admin' ? 'Admin User' : 'Dr. Sarah Ahmed'}
            notificationCount={userType === 'admin' ? 2 : 4}
            darkMode={darkMode}
            onToggleDarkMode={handleToggleDarkMode}
            language={language}
            onLanguageChange={handleLanguageChange}
          />

          {/* Main Content */}
          <main className="p-6 md:p-8 max-w-[1600px]">
            {renderMainContent()}
          </main>
        </div>

        {/* Interactive User Tour */}
        {showGuide && (
          <FirstTimeGuide
            userType={userType}
            onClose={() => setShowGuide(false)}
            language={language}
            darkMode={darkMode}
            onNavigate={setCurrentView}
          />
        )}
      </div>
    </div>
  );
}

// Settings View Component
function SettingsView({ language, darkMode }: { language: 'en' | 'ms'; darkMode: boolean }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [requestUpdates, setRequestUpdates] = useState(true);
  const [scheduleReminders, setScheduleReminders] = useState(true);

  const t = {
    en: {
      title: 'Settings',
      subtitle: 'Manage your account preferences and system settings',
      profile: 'Profile Settings',
      notifications: 'Notification Preferences',
      security: 'Security & Privacy',
      general: 'General Settings',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      department: 'Department',
      save: 'Save Changes',
      emailNotif: 'Email Notifications',
      requestUpd: 'Request Updates',
      scheduleRem: 'Schedule Reminders',
      changePassword: 'Change Password',
      twoFactor: 'Two-Factor Authentication',
      enable: 'Enable',
      disabled: 'Disabled'
    },
    ms: {
      title: 'Tetapan',
      subtitle: 'Urus keutamaan akaun dan tetapan sistem anda',
      profile: 'Tetapan Profil',
      notifications: 'Keutamaan Pemberitahuan',
      security: 'Keselamatan & Privasi',
      general: 'Tetapan Umum',
      fullName: 'Nama Penuh',
      email: 'Alamat E-mel',
      phone: 'Nombor Telefon',
      department: 'Jabatan',
      save: 'Simpan Perubahan',
      emailNotif: 'Pemberitahuan E-mel',
      requestUpd: 'Kemas Kini Permohonan',
      scheduleRem: 'Peringatan Jadual',
      changePassword: 'Tukar Kata Laluan',
      twoFactor: 'Pengesahan Dua Faktor',
      enable: 'Aktifkan',
      disabled: 'Dilumpuhkan'
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl text-foreground mb-2" style={{ fontWeight: 800 }}>
          {t[language].title}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t[language].subtitle}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-border">
        {['profile', 'notifications', 'security', 'general'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 transition-all ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            style={{ fontWeight: 600 }}
          >
            {t[language][tab as keyof typeof t.en]}
          </button>
        ))}
      </div>

      {/* Profile Settings */}
      {activeTab === 'profile' && (
        <div className="glass-card rounded-2xl p-6 border border-border">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl" style={{ fontWeight: 700 }}>
              A
            </div>
            <div>
              <button className="px-6 py-2 bg-primary text-white rounded-xl hover:opacity-90 transition-opacity" style={{ fontWeight: 600 }}>
                {language === 'en' ? 'Change Photo' : 'Tukar Foto'}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 600 }}>
                {t[language].fullName}
              </label>
              <input
                type="text"
                defaultValue="Admin User"
                className="w-full px-4 py-3 bg-muted/50 border border-transparent rounded-xl text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 600 }}>
                {t[language].email}
              </label>
              <input
                type="email"
                defaultValue="admin@edulink.gov.my"
                className="w-full px-4 py-3 bg-muted/50 border border-transparent rounded-xl text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 600 }}>
                {t[language].phone}
              </label>
              <input
                type="tel"
                defaultValue="+60 12-345 6789"
                className="w-full px-4 py-3 bg-muted/50 border border-transparent rounded-xl text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>
            <div>
              <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 600 }}>
                {t[language].department}
              </label>
              <input
                type="text"
                defaultValue="Education Department"
                className="w-full px-4 py-3 bg-muted/50 border border-transparent rounded-xl text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all" style={{ fontWeight: 600 }}>
              {t[language].save}
            </button>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="glass-card rounded-2xl p-6 border border-border">
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-foreground" style={{ fontWeight: 600 }}>{t[language].emailNotif}</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Receive email notifications for important updates' : 'Terima pemberitahuan e-mel untuk kemas kini penting'}
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-muted peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
              <div className="flex items-center gap-4">
                <Bell className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-foreground" style={{ fontWeight: 600 }}>{t[language].requestUpd}</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Get notified when request status changes' : 'Dapatkan pemberitahuan apabila status permohonan berubah'}
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestUpdates}
                  onChange={(e) => setRequestUpdates(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-muted peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
              <div className="flex items-center gap-4">
                <Settings className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-foreground" style={{ fontWeight: 600 }}>{t[language].scheduleRem}</div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Receive reminders for upcoming events' : 'Terima peringatan untuk acara yang akan datang'}
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={scheduleReminders}
                  onChange={(e) => setScheduleReminders(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-muted peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <div className="glass-card rounded-2xl p-6 border border-border">
          <div className="space-y-6">
            <div className="p-6 bg-muted/30 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Lock className="w-6 h-6 text-primary" />
                  <div>
                    <div className="text-lg text-foreground" style={{ fontWeight: 700 }}>{t[language].changePassword}</div>
                    <div className="text-sm text-muted-foreground">
                      {language === 'en' ? 'Update your password regularly' : 'Kemas kini kata laluan anda secara berkala'}
                    </div>
                  </div>
                </div>
              </div>
              <button className="px-6 py-2 bg-primary text-white rounded-xl hover:opacity-90 transition-opacity" style={{ fontWeight: 600 }}>
                {language === 'en' ? 'Update Password' : 'Kemas Kini Kata Laluan'}
              </button>
            </div>

            <div className="p-6 bg-muted/30 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Shield className="w-6 h-6 text-primary" />
                  <div>
                    <div className="text-lg text-foreground" style={{ fontWeight: 700 }}>{t[language].twoFactor}</div>
                    <div className="text-sm text-muted-foreground">
                      {language === 'en' ? 'Add an extra layer of security to your account' : 'Tambah lapisan keselamatan tambahan ke akaun anda'}
                    </div>
                  </div>
                </div>
                <button className="px-6 py-2 bg-green-500 text-white rounded-xl hover:opacity-90 transition-opacity" style={{ fontWeight: 600 }}>
                  {t[language].enable}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="glass-card rounded-2xl p-6 border border-border">
          <div className="space-y-6">
            <div className="p-6 bg-muted/30 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <Globe className="w-6 h-6 text-primary" />
                <div>
                  <div className="text-lg text-foreground" style={{ fontWeight: 700 }}>
                    {language === 'en' ? 'Language Preference' : 'Keutamaan Bahasa'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Choose your preferred language' : 'Pilih bahasa pilihan anda'}
                  </div>
                </div>
              </div>
              <select className="w-full max-w-xs px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:border-primary transition-all">
                <option>English</option>
                <option>Bahasa Melayu</option>
              </select>
            </div>

            <div className="p-6 bg-muted/30 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <Settings className="w-6 h-6 text-primary" />
                <div>
                  <div className="text-lg text-foreground" style={{ fontWeight: 700 }}>
                    {language === 'en' ? 'Time Zone' : 'Zon Masa'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Set your local time zone' : 'Tetapkan zon masa tempatan anda'}
                  </div>
                </div>
              </div>
              <select className="w-full max-w-xs px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:border-primary transition-all">
                <option>GMT+8 (Kuala Lumpur)</option>
                <option>GMT+7 (Bangkok)</option>
                <option>GMT+9 (Tokyo)</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Help View Component
function HelpView({ language, darkMode }: { language: 'en' | 'ms'; darkMode: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState('getting-started');

  const t = {
    en: {
      title: 'Help & Support',
      subtitle: 'Find answers to common questions and get assistance',
      gettingStarted: 'Getting Started',
      invitations: 'Invitations',
      scheduling: 'Scheduling',
      troubleshooting: 'Troubleshooting',
      contact: 'Contact Support',
      guides: 'User Guides',
      contactDesc: 'Need more help? Contact our support team.',
      guidesDesc: 'Download our comprehensive user guides.',
      downloadBtn: 'Download Guides',
      q1: 'How do I create a new invitation?',
      a1: 'Navigate to the Dashboard and click on "Create New Invitation". Follow the step-by-step process to complete your request.',
      q2: 'How long does approval take?',
      a2: 'Most requests are reviewed within 24-48 hours. You will receive an email notification once your request is processed.',
      q3: 'Can I modify a pending request?',
      a3: 'Yes, you can edit pending requests from the "My Requests" section before they are approved.',
      q4: 'How do I set my availability?',
      a4: 'Go to the Schedule section and use the calendar to block out times when you are unavailable.',
      q5: 'What if I need to cancel a visit?',
      a5: 'Contact the school administrator directly and update your schedule to reflect the cancellation.'
    },
    ms: {
      title: 'Bantuan & Sokongan',
      subtitle: 'Cari jawapan kepada soalan lazim dan dapatkan bantuan',
      gettingStarted: 'Bermula',
      invitations: 'Jemputan',
      scheduling: 'Penjadualan',
      troubleshooting: 'Penyelesaian Masalah',
      contact: 'Hubungi Sokongan',
      guides: 'Panduan Pengguna',
      contactDesc: 'Perlukan bantuan lanjut? Hubungi pasukan sokongan kami.',
      guidesDesc: 'Muat turun panduan pengguna lengkap kami.',
      downloadBtn: 'Muat Turun Panduan',
      q1: 'Bagaimana untuk membuat jemputan baharu?',
      a1: 'Pergi ke Papan Pemuka dan klik "Cipta Jemputan Baharu". Ikuti proses langkah demi langkah untuk melengkapkan permohonan anda.',
      q2: 'Berapa lama masa yang diambil untuk kelulusan?',
      a2: 'Kebanyakan permohonan disemak dalam masa 24-48 jam. Anda akan menerima pemberitahuan e-mel sebaik sahaja permohonan anda diproses.',
      q3: 'Bolehkah saya mengubah permohonan yang belum selesai?',
      a3: 'Ya, anda boleh mengedit permohonan yang belum selesai dari bahagian "Permohonan Saya" sebelum ia diluluskan.',
      q4: 'Bagaimana untuk menetapkan ketersediaan saya?',
      a4: 'Pergi ke bahagian Jadual dan gunakan kalendar untuk menyekat masa apabila anda tidak tersedia.',
      q5: 'Bagaimana jika saya perlu membatalkan lawatan?',
      a5: 'Hubungi pentadbir sekolah secara langsung dan kemas kini jadual anda untuk mencerminkan pembatalan.'
    }
  };

  const categories = [
    { id: 'getting-started', label: t[language].gettingStarted },
    { id: 'invitations', label: t[language].invitations },
    { id: 'scheduling', label: t[language].scheduling },
    { id: 'troubleshooting', label: t[language].troubleshooting },
  ];

  const faqs = {
    'getting-started': [
      { q: t[language].q1, a: t[language].a1 },
      { q: t[language].q2, a: t[language].a2 },
    ],
    'invitations': [
      { q: t[language].q3, a: t[language].a3 },
    ],
    'scheduling': [
      { q: t[language].q4, a: t[language].a4 },
      { q: t[language].q5, a: t[language].a5 },
    ],
    'troubleshooting': [
      { q: t[language].q2, a: t[language].a2 },
    ],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl text-foreground mb-2" style={{ fontWeight: 800 }}>
          {t[language].title}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t[language].subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category Sidebar */}
        <div className="glass-card rounded-2xl p-4 border border-border h-fit">
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'text-foreground hover:bg-muted/50'
                }`}
                style={{ fontWeight: 600 }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Content */}
        <div className="lg:col-span-3 space-y-4">
          {faqs[selectedCategory as keyof typeof faqs].map((faq, index) => (
            <div key={index} className="glass-card rounded-2xl p-6 border border-border">
              <h3 className="text-foreground mb-3" style={{ fontWeight: 700 }}>{faq.q}</h3>
              <p className="text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Support Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="glass-card rounded-2xl p-6 border border-border text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl text-foreground mb-4" style={{ fontWeight: 700 }}>
            {t[language].contact}
          </h3>
          <p className="text-muted-foreground mb-4">
            {t[language].contactDesc}
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all" style={{ fontWeight: 600 }}>
            {t[language].contact}
          </button>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-border text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl text-foreground mb-4" style={{ fontWeight: 700 }}>
            {t[language].guides}
          </h3>
          <p className="text-muted-foreground mb-4">
            {t[language].guidesDesc}
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl hover:shadow-lg transition-all" style={{ fontWeight: 600 }}>
            {t[language].downloadBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
