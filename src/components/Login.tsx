import { useState } from 'react';
import { GraduationCap, Lock, Mail, ArrowRight, Sparkles, HelpCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (userType: 'admin' | 'officer') => void;
  language: 'en' | 'ms';
  onLanguageChange: (lang: 'en' | 'ms') => void;
}

export function Login({ onLogin, language, onLanguageChange }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'admin' | 'officer'>('admin');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showForgotEmail, setShowForgotEmail] = useState(false);

  const t = {
    en: {
      excellence: 'Educational Excellence Platform',
      connect: 'Connect.',
      collaborate: 'Collaborate.',
      educate: 'Educate.',
      tagline: 'Streamline educational collaboration between schools and education officers with our intelligent management system.',
      schools: 'Schools Connected',
      events: 'Events Organized',
      welcome: 'Welcome to EduLink',
      signin: 'Sign in to continue',
      selectRole: 'Select Your Role',
      admin: 'School Admin',
      officer: 'Education Officer',
      email: 'Email Address',
      password: 'Password',
      signin: 'Sign In',
      orgAccount: 'Use your authorized organization account',
      forgotPassword: 'Forgot Password?',
      forgotEmail: 'Forgot Email?',
      resetPassword: 'Reset Password',
      resetEmail: 'Recover Email',
      resetDesc: 'Enter your registered email address and we\'ll send you a reset link.',
      recoverDesc: 'Contact your organization administrator to recover your email address.',
      sendLink: 'Send Reset Link',
      contactAdmin: 'Contact Administrator',
      backToLogin: 'Back to Login',
      resetSent: 'Password reset link sent! Check your email.'
    },
    ms: {
      excellence: 'Platform Kecemerlangan Pendidikan',
      connect: 'Sambung.',
      collaborate: 'Kerjasama.',
      educate: 'Didik.',
      tagline: 'Permudahkan kerjasama pendidikan antara sekolah dan pegawai pendidikan dengan sistem pengurusan pintar kami.',
      schools: 'Sekolah Bersambung',
      events: 'Acara Dianjurkan',
      welcome: 'Selamat Datang ke EduLink',
      signin: 'Log masuk untuk meneruskan',
      selectRole: 'Pilih Peranan Anda',
      admin: 'Pentadbir Sekolah',
      officer: 'Pegawai Pendidikan',
      email: 'Alamat E-mel',
      password: 'Kata Laluan',
      signin: 'Log Masuk',
      orgAccount: 'Gunakan akaun organisasi yang dibenarkan',
      forgotPassword: 'Terlupa Kata Laluan?',
      forgotEmail: 'Terlupa E-mel?',
      resetPassword: 'Tetap Semula Kata Laluan',
      resetEmail: 'Pulihkan E-mel',
      resetDesc: 'Masukkan alamat e-mel berdaftar anda dan kami akan menghantar pautan tetapan semula.',
      recoverDesc: 'Hubungi pentadbir organisasi anda untuk memulihkan alamat e-mel anda.',
      sendLink: 'Hantar Pautan Tetapan Semula',
      contactAdmin: 'Hubungi Pentadbir',
      backToLogin: 'Kembali ke Log Masuk',
      resetSent: 'Pautan tetapan semula kata laluan dihantar! Semak e-mel anda.'
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t[language].resetSent);
    setShowForgotPassword(false);
  };

  const handleForgotEmail = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t[language].recoverDesc);
    setShowForgotEmail(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Language Selector - Top Right */}
      <div className="absolute top-6 right-6 z-10">
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as 'en' | 'ms')}
          className="px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-xl text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50"
          style={{ fontWeight: 600 }}
        >
          <option value="en" className="bg-indigo-600">English</option>
          <option value="ms" className="bg-indigo-600">Bahasa Melayu</option>
        </select>
      </div>

      {/* Content */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hero */}
          <div className="text-white space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">{t[language].excellence}</span>
            </div>

            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6" style={{ fontWeight: 800 }}>
                {t[language].connect}<br />
                {t[language].collaborate}<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-pink-200">
                  {t[language].educate}
                </span>
              </h1>
              <p className="text-xl text-white/90 max-w-lg">
                {t[language].tagline}
              </p>
            </div>

            {/* Floating Stats */}
            <div className="flex gap-4">
              <div className="glass px-6 py-4 rounded-2xl">
                <div className="text-3xl mb-1" style={{ fontWeight: 700 }}>500+</div>
                <div className="text-sm text-white/80">{t[language].schools}</div>
              </div>
              <div className="glass px-6 py-4 rounded-2xl">
                <div className="text-3xl mb-1" style={{ fontWeight: 700 }}>1000+</div>
                <div className="text-sm text-white/80">{t[language].events}</div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl">
            {!showForgotPassword && !showForgotEmail && (
              <>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                    <GraduationCap className="w-9 h-9 text-white" />
                  </div>
                  <h2 className="text-3xl text-foreground mb-2" style={{ fontWeight: 700 }}>{t[language].welcome}</h2>
                  <p className="text-muted-foreground">{t[language].signin}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Role Selection */}
                  <div>
                    <label className="block text-sm text-foreground mb-3" style={{ fontWeight: 600 }}>{t[language].selectRole}</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedRole('admin')}
                        className={`relative p-4 rounded-xl transition-all ${
                          selectedRole === 'admin'
                            ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-105'
                            : 'bg-muted text-foreground hover:bg-accent'
                        }`}
                      >
                        <div className="text-sm" style={{ fontWeight: 600 }}>{t[language].admin}</div>
                        {selectedRole === 'admin' && (
                          <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedRole('officer')}
                        className={`relative p-4 rounded-xl transition-all ${
                          selectedRole === 'officer'
                            ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-105'
                            : 'bg-muted text-foreground hover:bg-accent'
                        }`}
                      >
                        <div className="text-sm" style={{ fontWeight: 600 }}>{t[language].officer}</div>
                        {selectedRole === 'officer' && (
                          <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm text-foreground" style={{ fontWeight: 600 }}>{t[language].email}</label>
                      <button
                        type="button"
                        onClick={() => setShowForgotEmail(true)}
                        className="text-xs text-primary hover:underline"
                      >
                        {t[language].forgotEmail}
                      </button>
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full pl-12 pr-4 py-3.5 bg-muted/50 border-2 border-transparent rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-background transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm text-foreground" style={{ fontWeight: 600 }}>{t[language].password}</label>
                      <button
                        type="button"
                        onClick={() => setShowForgotPassword(true)}
                        className="text-xs text-primary hover:underline"
                      >
                        {t[language].forgotPassword}
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full pl-12 pr-4 py-3.5 bg-muted/50 border-2 border-transparent rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-background transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="group w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                    style={{ fontWeight: 600 }}
                  >
                    {t[language].signin}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>

                {/* Footer */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    {t[language].orgAccount}
                  </p>
                </div>
              </>
            )}

            {/* Forgot Password Form */}
            {showForgotPassword && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                    <Lock className="w-9 h-9 text-white" />
                  </div>
                  <h2 className="text-2xl text-foreground mb-2" style={{ fontWeight: 700 }}>{t[language].resetPassword}</h2>
                  <p className="text-sm text-muted-foreground">{t[language].resetDesc}</p>
                </div>

                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div>
                    <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 600 }}>{t[language].email}</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full pl-12 pr-4 py-3.5 bg-muted/50 border-2 border-transparent rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-background transition-all"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
                    style={{ fontWeight: 600 }}
                  >
                    {t[language].sendLink}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(false)}
                    className="w-full py-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t[language].backToLogin}
                  </button>
                </form>
              </div>
            )}

            {/* Forgot Email Form */}
            {showForgotEmail && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                    <HelpCircle className="w-9 h-9 text-white" />
                  </div>
                  <h2 className="text-2xl text-foreground mb-2" style={{ fontWeight: 700 }}>{t[language].resetEmail}</h2>
                  <p className="text-sm text-muted-foreground mb-6">{t[language].recoverDesc}</p>
                </div>

                <div className="bg-muted/50 border-2 border-primary/20 rounded-xl p-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground mb-1" style={{ fontWeight: 600 }}>Contact Support</p>
                      <p className="text-xs text-muted-foreground">support@edulink.gov.my</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground mb-1" style={{ fontWeight: 600 }}>Help Desk</p>
                      <p className="text-xs text-muted-foreground">+603-1234-5678</p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowForgotEmail(false)}
                  className="w-full py-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t[language].backToLogin}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}