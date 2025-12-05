import { GraduationCap, LayoutDashboard, Calendar, FileText, Settings, HelpCircle, LogOut } from 'lucide-react';

interface SidebarProps {
  userType: 'admin' | 'officer';
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  language: 'en' | 'ms';
  darkMode: boolean;
}

export function Sidebar({ userType, currentView, onNavigate, onLogout, language, darkMode }: SidebarProps) {
  const t = {
    en: {
      portal: 'Education Portal',
      dashboard: 'Dashboard',
      invitations: 'Invitations',
      myRequests: 'My Requests',
      schedule: 'Schedule',
      requests: 'Requests',
      settings: 'Settings',
      help: 'Help',
      logout: 'Logout'
    },
    ms: {
      portal: 'Portal Pendidikan',
      dashboard: 'Papan Pemuka',
      invitations: 'Jemputan',
      myRequests: 'Permohonan Saya',
      schedule: 'Jadual',
      requests: 'Permohonan',
      settings: 'Tetapan',
      help: 'Bantuan',
      logout: 'Log Keluar'
    }
  };

  const adminMenuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t[language].dashboard },
    { id: 'invitations', icon: Calendar, label: t[language].invitations },
    { id: 'requests', icon: FileText, label: t[language].myRequests },
    { id: 'settings', icon: Settings, label: t[language].settings },
    { id: 'help', icon: HelpCircle, label: t[language].help },
  ];

  const officerMenuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: t[language].dashboard },
    { id: 'schedule', icon: Calendar, label: t[language].schedule },
    { id: 'requests', icon: FileText, label: t[language].requests },
    { id: 'settings', icon: Settings, label: t[language].settings },
    { id: 'help', icon: HelpCircle, label: t[language].help },
  ];

  const menuItems = userType === 'admin' ? adminMenuItems : officerMenuItems;

  return (
    <div className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-sidebar border-r border-sidebar-border flex flex-col z-40" data-tour="sidebar">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-sidebar-foreground" style={{ fontWeight: 700 }}>EduLink</h1>
            <p className="text-xs text-sidebar-foreground/60">{t[language].portal}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-lg'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="hidden lg:block" style={{ fontWeight: isActive ? 600 : 500 }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-all"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span className="hidden lg:block" style={{ fontWeight: 500 }}>{t[language].logout}</span>
        </button>
      </div>
    </div>
  );
}