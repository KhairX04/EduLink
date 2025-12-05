import { Calendar, Clock, List, CheckCircle, CalendarClock, TrendingUp, Users, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { OfficerSchedule } from './OfficerSchedule';
import { PendingRequests } from './PendingRequests';

interface OfficerDashboardProps {
  onNavigate: (view: string) => void;
  language: 'en' | 'ms';
  darkMode: boolean;
}

export function OfficerDashboard({ onNavigate, language, darkMode }: OfficerDashboardProps) {
  const [currentView, setCurrentView] = useState<'dashboard' | 'schedule' | 'requests'>('dashboard');

  const translations = {
    en: {
      officerPortal: 'Officer Portal',
      dashboardOverview: 'Dashboard Overview',
      dashboardDesc: 'Manage your schedule and respond to school visit requests.',
      newPendingRequests: 'New Pending Requests',
      requiresAction: 'Requires action',
      confirmedVisits: 'Confirmed Visits',
      allScheduled: 'All scheduled',
      visitsThisWeek: 'Visits This Week',
      next: 'Next',
      schoolsPartnered: 'Schools Partnered',
      thisMonth: 'this month',
      updateMySchedule: 'Update My Schedule',
      scheduleDesc: 'Manage your availability and block out busy times',
      viewPendingRequests: 'View Pending Requests',
      pendingDesc: 'Review and respond to school visit invitations',
      currentSchedule: 'Current Schedule',
      viewFullCalendar: 'View Full Calendar',
      mon: 'Mon',
      tue: 'Tue',
      wed: 'Wed',
      thu: 'Thu',
      fri: 'Fri',
      sat: 'Sat',
      sun: 'Sun',
      today: 'Today',
      scheduledVisit: 'Scheduled Visit',
      unavailable: 'Unavailable',
      upcomingVisits: 'Upcoming Visits',
      dec: 'DEC',
      careerWorkshop: 'Career Development Workshop',
      stemPresentation: 'STEM Presentation',
      individualSession: 'Individual session'
    },
    ms: {
      officerPortal: 'Portal Pegawai',
      dashboardOverview: 'Gambaran Papan Pemuka',
      dashboardDesc: 'Urus jadual anda dan balas permohonan lawatan sekolah.',
      newPendingRequests: 'Permohonan Tertunda Baharu',
      requiresAction: 'Memerlukan tindakan',
      confirmedVisits: 'Lawatan Disahkan',
      allScheduled: 'Semua dijadualkan',
      visitsThisWeek: 'Lawatan Minggu Ini',
      next: 'Seterusnya',
      schoolsPartnered: 'Sekolah Berkongsi',
      thisMonth: 'bulan ini',
      updateMySchedule: 'Kemaskini Jadual Saya',
      scheduleDesc: 'Urus ketersediaan anda dan sekat masa sibuk',
      viewPendingRequests: 'Lihat Permohonan Tertunda',
      pendingDesc: 'Semak dan balas jemputan lawatan sekolah',
      currentSchedule: 'Jadual Semasa',
      viewFullCalendar: 'Lihat Kalendar Penuh',
      mon: 'Isn',
      tue: 'Sel',
      wed: 'Rab',
      thu: 'Kha',
      fri: 'Jum',
      sat: 'Sab',
      sun: 'Ahd',
      today: 'Hari Ini',
      scheduledVisit: 'Lawatan Berjadual',
      unavailable: 'Tidak Tersedia',
      upcomingVisits: 'Lawatan Akan Datang',
      dec: 'DIS',
      careerWorkshop: 'Bengkel Pembangunan Kerjaya',
      stemPresentation: 'Pembentangan STEM',
      individualSession: 'Sesi individu'
    }
  };

  const t = translations[language];

  if (currentView === 'schedule') {
    return <OfficerSchedule onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
  }

  if (currentView === 'requests') {
    return <PendingRequests onBack={() => setCurrentView('dashboard')} language={language} darkMode={darkMode} />;
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-primary" />
          <span className="text-sm text-muted-foreground">{t.officerPortal}</span>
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
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>4</div>
            <div className="text-sm text-muted-foreground">{t.newPendingRequests}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-yellow-600">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <span>{t.requiresAction}</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>8</div>
            <div className="text-sm text-muted-foreground">{t.confirmedVisits}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <TrendingUp className="w-3 h-3" />
              <span>{t.allScheduled}</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>2</div>
            <div className="text-sm text-muted-foreground">{t.visitsThisWeek}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-blue-600">
              <Calendar className="w-3 h-3" />
              <span>{t.next}: Dec 18</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden glass-card rounded-2xl p-6 border border-border">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-foreground mb-1" style={{ fontWeight: 800 }}>12</div>
            <div className="text-sm text-muted-foreground">{t.schoolsPartnered}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-purple-600">
              <TrendingUp className="w-3 h-3" />
              <span>+3 {t.thisMonth}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-tour="quick-actions">
        <button
          onClick={() => setCurrentView('schedule')}
          className="group relative overflow-hidden glass-card rounded-2xl p-8 border border-border hover:shadow-2xl transition-all duration-300 text-left"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <CalendarClock className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl text-muted-foreground/20 group-hover:text-primary/40 transition-colors">→</div>
            </div>
            <h3 className="text-2xl text-foreground mb-3" style={{ fontWeight: 700 }}>
              {t.updateMySchedule}
            </h3>
            <p className="text-muted-foreground">
              {t.scheduleDesc}
            </p>
          </div>
        </button>

        <button
          onClick={() => setCurrentView('requests')}
          className="group relative overflow-hidden glass-card rounded-2xl p-8 border border-border hover:shadow-2xl transition-all duration-300 text-left"
        >
          {/* Badge */}
          <div className="absolute top-6 right-6 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg z-10">
            <span className="text-sm text-white" style={{ fontWeight: 800 }}>4</span>
          </div>

          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <List className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl text-muted-foreground/20 group-hover:text-primary/40 transition-colors mr-12">→</div>
            </div>
            <h3 className="text-2xl text-foreground mb-3" style={{ fontWeight: 700 }}>
              {t.viewPendingRequests}
            </h3>
            <p className="text-muted-foreground">
              {t.pendingDesc}
            </p>
          </div>
        </button>
      </div>

      {/* Current Schedule Calendar */}
      <div className="glass-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl text-foreground" style={{ fontWeight: 700 }}>{t.currentSchedule}</h2>
          </div>
          <button
            onClick={() => setCurrentView('schedule')}
            className="text-sm text-primary hover:text-primary/80 transition-colors" style={{ fontWeight: 600 }}
          >
            {t.viewFullCalendar}
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Day Headers */}
          {[t.mon, t.tue, t.wed, t.thu, t.fri, t.sat, t.sun].map((day) => (
            <div key={day} className="text-center text-xs text-muted-foreground py-2" style={{ fontWeight: 600 }}>
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {Array.from({ length: 35 }, (_, i) => {
            const dayNum = i - 2;
            const isToday = dayNum === 15;
            const hasEvent = [18, 22, 25].includes(dayNum);
            const isUnavailable = [5, 12, 19].includes(dayNum);

            return (
              <div
                key={i}
                className={`aspect-square flex items-center justify-center rounded-xl text-sm transition-all ${
                  dayNum < 1 || dayNum > 30
                    ? 'text-muted-foreground/30'
                    : isToday
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-110'
                    : hasEvent
                    ? 'bg-gradient-to-br from-green-400/20 to-emerald-400/20 text-green-700 dark:text-green-400 border border-green-500/30 font-semibold'
                    : isUnavailable
                    ? 'bg-muted/50 text-muted-foreground opacity-50'
                    : 'text-foreground hover:bg-muted/50 cursor-pointer'
                }`}
                style={{ fontWeight: isToday || hasEvent ? 700 : 500 }}
              >
                {dayNum > 0 && dayNum <= 30 ? dayNum : ''}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-6 text-xs flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg"></div>
            <span className="text-muted-foreground">{t.today}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-green-400/20 to-emerald-400/20 border border-green-500/30 rounded-lg"></div>
            <span className="text-muted-foreground">{t.scheduledVisit}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-muted/50 rounded-lg opacity-50"></div>
            <span className="text-muted-foreground">{t.unavailable}</span>
          </div>
        </div>
      </div>

      {/* Upcoming Visits */}
      <div className="glass-card rounded-2xl p-6 border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl text-foreground" style={{ fontWeight: 700 }}>{t.upcomingVisits}</h2>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>18</div>
                <div className="text-xs">{t.dec}</div>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>{t.careerWorkshop}</h4>
              <p className="text-sm text-muted-foreground mb-2">SMK Taman Desa • 9:00 AM - 11:00 AM</p>
              <p className="text-xs text-muted-foreground">30 students (Year 5)</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-5 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200/50 dark:border-purple-800/30">
            <div className="flex-shrink-0 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex flex-col items-center justify-center text-white shadow-lg">
                <div className="text-xl" style={{ fontWeight: 800 }}>22</div>
                <div className="text-xs">{t.dec}</div>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-foreground mb-1" style={{ fontWeight: 700 }}>{t.stemPresentation}</h4>
              <p className="text-sm text-muted-foreground mb-2">SMK Bukit Bintang • 2:00 PM - 4:00 PM</p>
              <p className="text-xs text-muted-foreground">{t.individualSession}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}