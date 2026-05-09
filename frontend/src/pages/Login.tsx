import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle2, 
  BookOpen,
  Smartphone,
  Check,
  Layout,
  FileText,
  BarChart2
} from 'lucide-react';

// --- SHARED COMPONENTS ---
const SocialAuth = () => (
  <div className="grid grid-cols-2 gap-4 mb-6">
    <button type="button" className="flex items-center justify-center py-3 border border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all font-bold text-sm text-gray-700 shadow-sm">
      <svg className="w-5 h-5 mr-2.5" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      Google
    </button>
    <button type="button" className="flex items-center justify-center py-3 border border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all font-bold text-sm text-gray-700 shadow-sm">
      <svg className="w-5 h-5 mr-2.5" fill="#1877F2" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
      Facebook
    </button>
  </div>
);

const Divider = () => (
  <div className="flex items-center mb-8 mt-2">
    <div className="flex-1 h-px bg-gray-200"></div>
    <span className="px-4 text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white">or continue with email</span>
    <div className="flex-1 h-px bg-gray-200"></div>
  </div>
);

// --- LOGIN COMPONENT ---
const LoginForm = ({ onToggleMode, successMsg }: { onToggleMode: () => void, successMsg: string }) => {
  const [formData, setFormData] = useState({ emailOrPhone: '', password: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [globalError, setGlobalError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setGlobalError('');
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;
    if (!formData.emailOrPhone.trim()) { newErrors.emailOrPhone = 'Email is required.'; isValid = false; }
    if (!formData.password) { newErrors.password = 'Password is required.'; isValid = false; }
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setGlobalError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.emailOrPhone, password: formData.password })
      });
      const data = await response.text();

      if (response.ok && data === "Login successful") {
        login({ id: "1", email: formData.emailOrPhone, fullName: "Cognita User" });
        navigate('/dashboard');
      } else {
        setGlobalError(data || 'Incorrect credentials.');
      }
    } catch (error) {
      setGlobalError('Backend unreachable.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col justify-center animate-in fade-in slide-in-from-left-8 duration-700">
      <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Log in</h1>
      <p className="text-gray-500 font-medium text-sm mb-10">Welcome back! Please enter your details.</p>

      {successMsg && !globalError && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center animate-in slide-in-from-top-4 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />
          <p className="text-sm font-bold text-green-800 tracking-tight">{successMsg}</p>
        </div>
      )}

      {globalError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center animate-in slide-in-from-top-4 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0" />
          <p className="text-sm font-bold text-red-800 tracking-tight">{globalError}</p>
        </div>
      )}

      <SocialAuth />
      <Divider />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            {formData.emailOrPhone.match(/^[0-9+]/) ? (
              <Smartphone className={`w-5 h-5 transition-colors ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
            ) : (
              <Mail className={`w-5 h-5 transition-colors ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
            )}
          </div>
          <input
            type="text" name="emailOrPhone" placeholder="Email Address"
            value={formData.emailOrPhone} onChange={handleInputChange}
            className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 outline-none transition-all placeholder-gray-400 ${errors.emailOrPhone ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 hover:border-gray-300'}`}
          />
        </div>

        <div className="relative mt-2 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className={`w-5 h-5 transition-colors ${errors.password ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
          </div>
          <input
            type={showPassword ? "text" : "password"} name="password" placeholder="Password"
            value={formData.password} onChange={handleInputChange}
            className={`w-full pl-12 pr-12 py-4 bg-gray-50/50 border rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 outline-none transition-all placeholder-gray-400 ${errors.password ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 hover:border-gray-300'}`}
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none transition-colors">
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center cursor-pointer group">
            <div className="relative flex items-center justify-center w-5 h-5">
              <input 
                type="checkbox" 
                className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded focus:ring-4 focus:ring-blue-500/20 checked:bg-blue-600 checked:border-blue-600 transition-all cursor-pointer"
                checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}
              />
              <Check className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" strokeWidth={3.5} />
            </div>
            <span className="text-sm text-gray-600 font-bold ml-3 group-hover:text-gray-900 transition-colors">Remember me</span>
          </label>
          <button type="button" className="text-sm font-black text-blue-600 hover:text-blue-800 transition-colors">Forgot Password?</button>
        </div>

        <button type="submit" disabled={isLoading} className="w-full mt-6 bg-blue-600 text-white font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-70 shadow-xl shadow-blue-600/20">
          {isLoading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Log in'}
        </button>
      </form>

      <div className="mt-10 text-center">
        <p className="text-sm text-gray-500 font-medium">
          Don't have an account?
          <button onClick={onToggleMode} className="ml-2 font-black text-blue-600 hover:text-blue-800 transition-colors">Create an account</button>
        </p>
      </div>
    </div>
  );
};

// --- REGISTER COMPONENT ---
const RegisterForm = ({ onToggleMode, onRegisterSuccess }: { onToggleMode: () => void, onRegisterSuccess: () => void }) => {
  const [formData, setFormData] = useState({ fullName: '', emailOrPhone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [globalError, setGlobalError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setGlobalError('');
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;
    if (!formData.fullName.trim()) { newErrors.fullName = 'Name is required.'; isValid = false; }
    if (!formData.emailOrPhone.trim()) { newErrors.emailOrPhone = 'Email is required.'; isValid = false; }
    if (formData.password.length < 8) { newErrors.password = 'Min 8 characters.'; isValid = false; }
    if (formData.password !== formData.confirmPassword) { newErrors.confirmPassword = 'Mismatch.'; isValid = false; }
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setGlobalError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/register`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: formData.fullName, email: formData.emailOrPhone, password: formData.password })
      });

      if (response.ok) {
        onRegisterSuccess();
      } else {
        const data = await response.text();
        setGlobalError(data || 'Registration failed.');
      }
    } catch (error) {
      setGlobalError('Backend unreachable.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col justify-center animate-in fade-in slide-in-from-right-8 duration-700">
      <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Create Account</h1>
      <p className="text-gray-500 font-medium text-sm mb-10">Start your preparation journey today.</p>

      {globalError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-800 text-sm font-bold shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-500 mr-3 shrink-0" /> {globalError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <User className={`w-5 h-5 transition-colors ${errors.fullName ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
          </div>
          <input 
            type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleInputChange} 
            className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 outline-none transition-all placeholder-gray-400 ${errors.fullName ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 hover:border-gray-300'}`}
          />
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
             <Mail className={`w-5 h-5 transition-colors ${errors.emailOrPhone ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
          </div>
          <input 
            type="text" name="emailOrPhone" placeholder="Email Address" value={formData.emailOrPhone} onChange={handleInputChange} 
            className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 outline-none transition-all placeholder-gray-400 ${errors.emailOrPhone ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 hover:border-gray-300'}`}
          />
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className={`w-5 h-5 transition-colors ${errors.password ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
          </div>
          <input 
            type={showPassword ? "text" : "password"} name="password" placeholder="Password (Min 8 chars)" value={formData.password} onChange={handleInputChange} 
            className={`w-full pl-12 pr-12 py-4 bg-gray-50/50 border rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 outline-none transition-all placeholder-gray-400 ${errors.password ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 hover:border-gray-300'}`}
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none transition-colors">
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className={`w-5 h-5 transition-colors ${errors.confirmPassword ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-600'}`} />
          </div>
          <input 
            type={showPassword ? "text" : "password"} name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleInputChange} 
            className={`w-full pl-12 pr-4 py-4 bg-gray-50/50 border rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 outline-none transition-all placeholder-gray-400 ${errors.confirmPassword ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-200 focus:ring-blue-500/20 focus:border-blue-500 hover:border-gray-300'}`}
          />
        </div>
        
        <button type="submit" disabled={isLoading} className="w-full mt-8 bg-blue-600 text-white font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-70 shadow-xl shadow-blue-600/20">
          {isLoading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Create Account'}
        </button>
      </form>

      <div className="mt-10 text-center">
        <p className="text-sm text-gray-500 font-medium">
          Already have an account?
          <button onClick={onToggleMode} className="ml-2 font-black text-blue-600 hover:text-blue-800 transition-colors">Log in</button>
        </p>
      </div>
    </div>
  );
};

// --- MAIN LAYOUT COMPONENT ---
const AuthScreen = () => {
  const [view, setView] = useState<'login' | 'register'>('login');
  const [regMessage, setRegMessage] = useState('');
  
  // New splash screen state
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  // Splash Screen Logic (Simulates connection/loading)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 1200); // 1.2 seconds for a premium feel
    
    return () => clearTimeout(timer);
  }, []);

  // --- SPLASH SCREEN UI ---
  if (isSplashVisible) {
    return (
      <div className="min-h-screen bg-blue-600 flex flex-col items-center justify-center font-sans">
        <div className="animate-bounce">
          <div className="w-24 h-24 bg-white rounded-[32px] shadow-2xl flex items-center justify-center mb-8">
            <BookOpen className="w-12 h-12 text-blue-600" />
          </div>
        </div>
        <h1 className="text-white text-5xl font-black tracking-[0.3em] animate-pulse">COGNITA</h1>
        
        <div className="mt-12 flex gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    );
  }

  // --- MAIN APP UI ---
  return (
    <div className="min-h-screen bg-[#F4F7FE] flex items-center justify-center p-4 sm:p-8 font-sans text-gray-900 animate-in fade-in duration-1000">
      <div className="w-full max-w-[1200px] bg-white rounded-[40px] shadow-2xl shadow-blue-900/5 overflow-hidden flex flex-col lg:flex-row min-h-[700px]">
        
        {/* LEFT PANEL */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 xl:p-20 flex flex-col justify-center overflow-y-auto">
          <div className="flex items-center text-blue-600 font-black text-2xl mb-12 shrink-0 tracking-tighter uppercase">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-blue-200">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            Cognita
          </div>

          {view === 'login' ? (
            <LoginForm 
              onToggleMode={() => { setView('register'); setRegMessage(''); }} 
              successMsg={regMessage}
            />
          ) : (
            <RegisterForm 
              onToggleMode={() => setView('login')} 
              onRegisterSuccess={() => {
                setRegMessage('Registration successful! Please log in.');
                setView('login');
              }} 
            />
          )}
        </div>

        {/* RIGHT PANEL: Enhanced Illustration Area */}
        <div className="hidden lg:flex lg:w-1/2 bg-blue-600 relative flex-col items-center justify-center p-12 overflow-hidden bg-gradient-to-br from-blue-500 to-blue-700">
          {/* Animated Background Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/10 rounded-full animate-[spin_60s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/20 rounded-full bg-white/5 animate-[spin_40s_linear_infinite_reverse]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/10 rounded-full blur-xl" />

          {/* Central Mock Illustration with Glassmorphism */}
          <div className="relative z-10 w-full max-w-[360px] flex items-center justify-center mb-16">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl w-full p-6 flex flex-col translate-x-8 relative z-20 hover:translate-x-6 hover:-translate-y-2 transition-transform duration-500">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="w-1/2 h-3 bg-white/20 rounded-full mb-8" />
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow-sm"><User className="w-5 h-5 text-white"/></div>
                  <div className="flex-1 border-b border-white/10 pb-3"><div className="w-3/4 h-2.5 bg-white/20 rounded-full" /></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow-sm"><FileText className="w-5 h-5 text-white"/></div>
                  <div className="flex-1 border-b border-white/10 pb-3"><div className="w-2/3 h-2.5 bg-white/20 rounded-full" /></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow-sm"><BarChart2 className="w-5 h-5 text-white"/></div>
                  <div className="flex-1"><div className="w-1/2 h-2.5 bg-white/20 rounded-full" /></div>
                </div>
              </div>
            </div>

            {/* Floating Side Elements */}
            <div className="absolute -left-16 top-1/2 -translate-y-1/2 flex flex-col gap-8 z-30">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center translate-x-6 relative animate-[bounce_4s_ease-in-out_infinite]">
                <div className="absolute w-10 h-1 bg-white/30 right-[-40px] top-1/2 -translate-y-1/2" />
                <Layout className="w-6 h-6 text-blue-600" />
              </div>
              <div className="w-20 h-20 bg-white rounded-[24px] shadow-2xl flex items-center justify-center relative z-40">
                <div className="absolute w-16 h-1 bg-white/30 right-[-64px] top-1/2 -translate-y-1/2" />
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <div className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center translate-x-6 relative animate-[bounce_5s_ease-in-out_infinite]">
                <div className="absolute w-10 h-1 bg-white/30 right-[-40px] top-1/2 -translate-y-1/2" />
                <BarChart2 className="w-6 h-6 text-green-500" />
              </div>
            </div>
          </div>

          <div className="relative z-10 text-center mt-auto">
            <h2 className="text-white text-3xl font-black mb-4 tracking-tight">Connect with your future.</h2>
            <p className="text-blue-100 text-sm max-w-sm mx-auto font-medium leading-relaxed">
              Everything you need in an easily customizable preparation dashboard.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuthScreen;