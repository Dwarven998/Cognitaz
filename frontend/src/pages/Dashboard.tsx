import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Target, LayoutDashboard, BarChart2, Settings, LogOut } from 'lucide-react';

import Overview from '../components/dashboard/Overview';
import ActiveExam from '../components/dashboard/ActiveExam';
import ReviewSession from '../components/dashboard/ReviewSession';
import Analytics from '../components/dashboard/Analytics';
import SettingsTab from '../components/dashboard/Settings'; // Imported as SettingsTab to avoid icon collision
import { ActiveSession, ReviewData, ProfileData, Question } from '../types/exam';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Navigation State
  const [activeTab, setActiveTab] = useState('overview');
  
  // Shared Data State
  const [profile, setProfile] = useState<ProfileData>({ fullName: '', email: '', profilePhoto: '' });
  const [analytics, setAnalytics] = useState<any[]>([]);
  
  // Exam State
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [reviewData, setReviewData] = useState<ReviewData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resolvedEmail = user?.email || localStorage.getItem('cognita_user_email') || '';

  // 1. Initial Data Load
  useEffect(() => {
    if (!resolvedEmail) return;
    localStorage.setItem('cognita_user_email', resolvedEmail);

    fetch(`${process.env.REACT_APP_API_URL}/api/profile/${resolvedEmail}`)
      .then(res => res.json())
      .then(data => setProfile(prev => ({ ...prev, fullName: data.fullName, email: data.email })));

    fetch(`${process.env.REACT_APP_API_URL}/api/profile/${resolvedEmail}/photo`)
      .then(res => res.json())
      .then(data => setProfile(prev => ({ ...prev, profilePhoto: data.profilePhoto ? `data:image/png;base64,${data.profilePhoto}` : '' })));

    fetchAnalytics();
  }, [resolvedEmail]);

  const fetchAnalytics = async () => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/exam/history/${resolvedEmail}`);
    setAnalytics(await res.json());
  };

  // 2. Start Exam Logic
  const handleStartSession = async (mode: 'BLITZ' | 'DOMAIN' | 'MOCK', domain?: string) => {
    try {
      const url = `${process.env.REACT_APP_API_URL}/api/exam/generate?mode=${mode}${domain ? `&domain=${domain}` : ''}`;
      const res = await fetch(url);
      const questions: Question[] = await res.json();

      if (questions.length === 0) return alert("No questions available for this domain.");

      setSession({ mode, domain, questions, currentIdx: 0, answers: {}, startTime: new Date(), strikes: 0 });
      setActiveTab('active-session');
    } catch (err) {
      console.error("Failed to start session:", err);
      alert("Failed to connect to exam server.");
    }
  };

  // 3. Submit Exam Logic
  const handleSubmitSession = async (currentSession: ActiveSession, isAutoSubmit = false) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    let score = 0;
    const reviewItems = currentSession.questions.map((q, idx) => {
      const userAnswer = currentSession.answers[idx];
      const isCorrect = userAnswer === q.correctOptionIndex;
      if (isCorrect) score++;
      
      return {
        stem: q.stem,
        options: [q.optionA, q.optionB, q.optionC, q.optionD],
        userAnswerIndex: userAnswer !== undefined ? userAnswer : -1,
        correctAnswerIndex: q.correctOptionIndex,
        explanation: q.explanation,
        isCorrect
      };
    });

    const spEarned = score * 10;
    const payload = {
      userEmail: resolvedEmail,
      examMode: currentSession.mode,
      domain: currentSession.domain,
      score,
      totalItems: currentSession.questions.length,
      spEarned,
      sessionDetailsJson: JSON.stringify(reviewItems)
    };

    try {
      await fetch(`${process.env.REACT_APP_API_URL}/api/exam/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      setReviewData({ score, totalItems: payload.totalItems, spEarned, items: reviewItems, isAutoSubmit });
      setSession(null);
      setActiveTab('review');
      await fetchAnalytics(); // Refresh
    } catch (err) {
      console.error("Failed to save session", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cognita_user_email');
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#F4F7FE] font-sans">
      {/* SIDEBAR */}
      <aside className={`w-72 bg-white border-r border-gray-100 flex flex-col transition-all duration-300 ${activeTab === 'active-session' ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Target size={24}/>
          </div>
          <span className="text-xl font-black text-gray-900 tracking-tighter uppercase">Cognita</span>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 mt-2">
          <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all font-bold text-sm ${activeTab === 'overview' ? 'bg-blue-600 text-white shadow-xl' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('analytics')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-bold text-sm transition-all ${activeTab === 'analytics' ? 'bg-blue-600 text-white shadow-xl' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'}`}>
            <BarChart2 size={20} /> Analytics
          </button>
          <div className="pt-4 pb-2 px-5 text-[10px] font-black text-gray-300 uppercase tracking-widest">Account</div>
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all font-bold text-sm ${activeTab === 'settings' ? 'bg-blue-600 text-white shadow-xl' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'}`}>
            <Settings size={20} /> Settings
          </button>
        </nav>

        <div className="p-6 border-t border-gray-50">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-5 py-4 text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold text-sm">
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-10 overflow-y-auto">
        {activeTab === 'overview' && (
          <Overview profile={profile} analytics={analytics} onStartSession={handleStartSession} />
        )}

        {activeTab === 'active-session' && session && (
          <ActiveExam 
            session={session} 
            setSession={setSession} 
            onSubmit={handleSubmitSession} 
            isSubmitting={isSubmitting} 
          />
        )}

        {activeTab === 'review' && reviewData && (
          <ReviewSession 
            reviewData={reviewData} 
            onReturn={() => { setActiveTab('overview'); setReviewData(null); }} 
          />
        )}

        {activeTab === 'analytics' && (
          <Analytics analytics={analytics} />
        )}
        
        {activeTab === 'settings' && (
          <SettingsTab 
            profile={profile} 
            userEmail={resolvedEmail} 
            onProfileUpdate={(updates) => setProfile(prev => ({ ...prev, ...updates }))} 
          />
        )}
      </main>
    </div>
  );
};

export default Dashboard;