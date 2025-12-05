import { Bell, Moon, Sun, User, Globe, Search } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  userType: 'admin' | 'officer';
  userName: string;
  notificationCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  language: 'en' | 'ms';
  onLanguageChange: (lang: 'en' | 'ms') => void;
}

export function Header({ userType, userName, notificationCount, darkMode, onToggleDarkMode, language, onLanguageChange }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const t = {
    en: {
      search: 'Search invitations, officers, events...',
      notifications: 'Notifications',
      administrator: 'Administrator',
      officer: 'Officer',
      newNotifications: 'You have {count} new notifications',
      noNotifications: 'No new notifications'
    },
    ms: {
      search: 'Cari jemputan, pegawai, acara...',
      notifications: 'Pemberitahuan',
      administrator: 'Pentadbir',
      officer: 'Pegawai',
      newNotifications: 'Anda mempunyai {count} pemberitahuan baharu',
      noNotifications: 'Tiada pemberitahuan baharu'
    }
  };

  return (
    <header className="glass-card border-b border-border h-20 flex items-center justify-between px-6 sticky top-0 z-30 backdrop-blur-xl" data-tour="header">
      {/* Search Bar */}
      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder={t[language].search}
            className="w-full pl-12 pr-4 py-3 bg-muted/50 border border-transparent rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-background/50 transition-all"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 ml-6">
        {/* Language Selector */}
        <div className="relative">
          <button className="p-3 hover:bg-muted/50 rounded-xl transition-colors flex items-center gap-2">
            <Globe className="w-5 h-5 text-foreground" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as 'en' | 'ms')}
              className="bg-transparent border-0 outline-none cursor-pointer text-sm text-foreground"
              style={{ fontWeight: 600 }}
            >
              <option value="en">EN</option>
              <option value="ms">MS</option>
            </select>
          </button>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="p-3 hover:bg-muted/50 rounded-xl transition-colors"
          title="Toggle Dark Mode"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-foreground" />
          ) : (
            <Moon className="w-5 h-5 text-foreground" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-3 hover:bg-muted/50 rounded-xl transition-colors"
          >
            <Bell className="w-5 h-5 text-foreground" />
            {notificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-5 h-5 px-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center shadow-lg" style={{ fontWeight: 700 }}>
                {notificationCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-96 glass-card rounded-2xl shadow-2xl overflow-hidden border border-border">
              <div className="p-4 border-b border-border bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
                <h3 className="text-foreground" style={{ fontWeight: 700 }}>{t[language].notifications}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {t[language].newNotifications.replace('{count}', notificationCount.toString())}
                </p>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notificationCount > 0 ? (
                  <div className="divide-y divide-border">
                    <div className="p-4 hover:bg-muted/30 cursor-pointer transition-colors">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-foreground mb-1" style={{ fontWeight: 600 }}>New invitation request received</div>
                          <div className="text-xs text-muted-foreground">5 minutes ago</div>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 hover:bg-muted/30 cursor-pointer transition-colors">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-foreground mb-1" style={{ fontWeight: 600 }}>Request approved by officer</div>
                          <div className="text-xs text-muted-foreground">1 hour ago</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">{t[language].noNotifications}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 px-3 py-2 bg-muted/30 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-sm text-foreground" style={{ fontWeight: 600 }}>{userName}</div>
            <div className="text-xs text-muted-foreground">
              {userType === 'admin' ? t[language].administrator : t[language].officer}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}