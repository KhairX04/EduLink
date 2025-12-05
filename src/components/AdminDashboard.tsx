import { Calendar, Plus, List, Clock, CheckCircle, TrendingUp, Users, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CreateInvitation } from './CreateInvitation';
import { RequestsTable } from './RequestsTable';

interface AdminDashboardProps {
  onNavigate: (view: string) => void;
  language: 'en' | 'ms';
  darkMode: boolean;
}

export function AdminDashboard({ onNavigate, language, darkMode }: AdminDashboardProps) {
  const [currentView, setCurrentView] = useState<'dashboard' | 'create' | 'requests'>('dashboard');

  const translations = {
    en: {
      welcomeBack: 'Welcome back',
      dashboardOverview: 'Dashboard Overview',
      dashboardDesc: 'Manage your education officer invitations and upcoming engagements.',
      pendingRequests: 'Pending Requests',
      thisWeek: 'this week',
      approvedEngagements: 'Approved Engagements',
      thisMonth: 'this month',
      eventsThisMonth: 'Events This Month',
      next: 'Next',
      activeOfficers: 'Active Officers',
      allAvailable: 'All available',
      createNewInvitation: 'Create New Invitation',
      createDesc: 'Request an education officer visit for your school with our streamlined process',
      trackRequestStatus: 'Track Request Status',
      trackDesc: 'View and manage all your invitation requests in one place',
      upcomingEngagements: 'Upcoming Engagements',
      viewAll: 'View All',
      dec: 'DEC',
      careerWorkshop: 'Career Development Workshop',
      students: 'students',
      year: 'Year',
      stemPresentation: 'STEM Presentation',
      individualSession: 'Individual session',
      recentActivity: 'Recent Activity',
      approved: 'approved',
      submitted: 'submitted',
      updated: 'updated',
      rejected: 'rejected',
      requestFor: 'request for',
      newRequest: 'New request',
      scheduleUpdated: 'Schedule updated',
      requestRejected: 'Request',
      ago: 'ago',
      min: 'min',
      hour: 'hour',
      hours: 'hours',
      day: 'day'
    },
    ms: {
      welcomeBack: 'Selamat kembali',
      dashboardOverview: 'Gambaran Papan Pemuka',
      dashboardDesc: 'Urus jemputan pegawai pendidikan dan penglibatan yang akan datang.',
      pendingRequests: 'Permohonan Tertunda',
      thisWeek: 'minggu ini',
      approvedEngagements: 'Penglibatan Diluluskan',
      thisMonth: 'bulan ini',
      eventsThisMonth: 'Acara Bulan Ini',
      next: 'Seterusnya',
      activeOfficers: 'Pegawai Aktif',
      allAvailable: 'Semua tersedia',
      createNewInvitation: 'Cipta Jemputan Baharu',
      createDesc: 'Minta lawatan pegawai pendidikan untuk sekolah anda dengan proses yang diperkemas',
      trackRequestStatus: 'Jejak Status Permohonan',
      trackDesc: 'Lihat dan urus semua permohonan jemputan anda di satu tempat',
      upcomingEngagements: 'Penglibatan Akan Datang',
      viewAll: 'Lihat Semua',
      dec: 'DIS',
      careerWorkshop: 'Bengkel Pembangunan Kerjaya',
      students: 'pelajar',
      year: 'Tahun',
      stemPresentation: 'Pembentangan STEM',
      individualSession: 'Sesi individu',
      recentActivity: 'Aktiviti Terkini',
      approved: 'diluluskan',
      submitted: 'diserahkan',
      updated: 'dikemaskini',
      rejected: 'ditolak',
      requestFor: 'permohonan untuk',
      newRequest: 'Permohonan baharu',
      scheduleUpdated: 'Jadual dikemaskini',
      requestRejected: 'Permohonan',
      ago: 'lalu',
      min: 'min',
      hour: 'jam',
      hours: 'jam',
      day: 'hari'
    }
  };

  const t = translations[language];

  if (currentView === 'create') {
    return <CreateInvitation onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
  }

  if (currentView === 'requests') {
    return <RequestsTable onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="text-sm text-muted-foreground">{t.welcomeBack}</span>
        </div>
        <h1 className="text-4xl text-foreground mb-2" style={{ fontWeight: 800 }}>
          {t.dashboardOverview}
        </h1>
        <p className="text-lg text-muted-foreground">
          {t.dashboardDesc}
        </p>
      </div>

      {/* Quick Stats - Gradient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>5</div>
            <div className="text-sm text-muted-foreground">{t.pendingRequests}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-yellow-600">
              <TrendingUp className="w-3 h-3" />
              <span>+2 {t.thisWeek}</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>12</div>
            <div className="text-sm text-muted-foreground">{t.approvedEngagements}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              <span>+5 {t.thisMonth}</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>3</div>
            <div className="text-sm text-muted-foreground">{t.eventsThisMonth}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-blue-600">
              <Calendar className="w-3 h-3" />
              <span>{t.next}: Dec 15</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>8</div>
            <div className="text-sm text-muted-foreground">{t.activeOfficers}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-purple-600">
              <Users className="w-3 h-3" />
              <span>{t.allAvailable}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-tour="quick-actions">
        <button
          onClick={() => setCurrentView('create')}
          className="group relative overflow-hidden glass-card rounded-2xl p-8 border border-border hover:shadow-2xl transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Plus className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl text-muted-foreground/20 group-hover:text-primary/40 transition-colors">→</div>
            </div>
            <h3 className="text-2xl text-foreground mb-3" style={{ fontWeight: 700 }}>
              {t.createNewInvitation}
            </h3>
            <p className="text-muted-foreground">
              {t.createDesc}
            </p>
          </div>
        </button>

        <button
          onClick={() => setCurrentView('requests')}
          className="group relative overflow-hidden glass-card rounded-2xl p-8 border border-border hover:shadow-2xl transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <List className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl text-muted-foreground/20 group-hover:text-primary/40 transition-colors">→</div>
            </div>
            <h3 className="text-2xl text-foreground mb-3" style={{ fontWeight: 700 }}>
              {t.trackRequestStatus}
            </h3>
            <p className="text-muted-foreground">
              {t.trackDesc}
            </p>
          </div>
        </button>
      </div>

      {/* Upcoming Engagements */}
      <div className="glass-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl text-foreground" style={{ fontWeight: 700 }}>{t.upcomingEngagements}</h2>
          </div>
          <button 
            onClick={() => onNavigate('requests')}
            className="text-sm text-primary hover:text-primary/80 transition-colors" 
            style={{ fontWeight: 600 }}
          >
            {t.viewAll}
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200/50 dark:border-green-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>15</div>
                <div className="text-xs">{t.dec}</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>STEM Workshop</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Dr. Sarah Ahmed • 2:00 PM - 4:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200/50 dark:border-purple-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>18</div>
                <div className="text-xs">{t.dec}</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Mathematics Excellence Program</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Mrs. Fatimah Zahra • 1:00 PM - 3:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>22</div>
                <div className="text-xs">{t.dec}</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Career Guidance Session</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Mr. James Tan • 10:00 AM - 12:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-xl border border-cyan-200/50 dark:border-cyan-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>28</div>
                <div className="text-xs">{t.dec}</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Technology Innovation Talk</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Dr. Kumar Rajan • 3:00 PM - 5:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl border border-yellow-200/50 dark:border-yellow-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>05</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Digital Literacy Training</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Ms. Lisa Wong • 9:00 AM - 11:00 AM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></div>
                  Pending
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl border border-emerald-200/50 dark:border-emerald-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>08</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Environmental Awareness Campaign</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Mrs. Nora Hassan • 8:30 AM - 12:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 rounded-xl border border-red-200/50 dark:border-red-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-rose-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>10</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Leadership Development Workshop</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Dr. Ahmad Ibrahim • 2:00 PM - 4:30 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></div>
                  Pending
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-900/20 dark:to-violet-900/20 rounded-xl border border-indigo-200/50 dark:border-indigo-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-violet-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>12</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Science Research Seminar</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Dr. Priya Sharma • 11:00 AM - 1:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-xl border border-orange-200/50 dark:border-orange-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>15</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Sports & Wellness Workshop</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Mr. Rashid Ali • 9:00 AM - 11:30 AM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20 rounded-xl border border-slate-200/50 dark:border-slate-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-slate-400 to-gray-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>20</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Leadership Skills Development</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Dr. Ahmad Ibrahim • 1:00 PM - 3:30 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-fuchsia-50 to-pink-50 dark:from-fuchsia-900/20 dark:to-pink-900/20 rounded-xl border border-fuchsia-200/50 dark:border-fuchsia-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-fuchsia-400 to-pink-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>25</div>
                <div className="text-xs">JAN</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Digital Literacy for Teachers</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Ms. Lisa Wong • 10:00 AM - 12:30 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-sky-50 to-blue-50 dark:from-sky-900/20 dark:to-blue-900/20 rounded-xl border border-sky-200/50 dark:border-sky-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>01</div>
                <div className="text-xs">FEB</div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>Career Pathways Exploration</h4>
              <p className="text-sm text-muted-foreground mb-2">Officer: Mr. James Tan • 2:00 PM - 4:00 PM</p>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs" style={{ fontWeight: 600 }}>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  Approved
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}