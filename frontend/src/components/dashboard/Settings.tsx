import React, { useState } from 'react';
import { 
  CheckCircle, AlertCircle, User, Camera, 
  ShieldCheck, UserCog, Mail, Loader2, Save, 
  KeyRound, Shield 
} from 'lucide-react';
import { ProfileData } from '../../types/exam';

interface SettingsProps {
  profile: ProfileData;
  userEmail: string;
  onProfileUpdate: (updatedProfile: Partial<ProfileData>) => void;
}

const Settings: React.FC<SettingsProps> = ({ profile, userEmail, onProfileUpdate }) => {
  // Local state for forms and UI feedback
  const [localFullName, setLocalFullName] = useState(profile.fullName);
  const [passwords, setPasswords] = useState({ newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ msg: string; type: 'success' | 'error' | '' }>({ msg: '', type: '' });

  const showStatus = (msg: string, type: 'success' | 'error') => {
    setStatus({ msg, type });
    setTimeout(() => setStatus({ msg: '', type: '' }), 4000);
  };

  // API: Update Profile Details
  const handleUpdateProfile = async () => {
    if (!userEmail) return showStatus("Email not available", "error");

    setLoading(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/profile/edit`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, fullName: localFullName })
      });

      const responseText = await res.text();
      if (res.ok) {
        onProfileUpdate({ fullName: localFullName });
        showStatus("Profile updated successfully!", "success");
      } else {
        showStatus(`Update failed: ${responseText}`, "error");
      }
    } catch (err) {
      showStatus(`Error: ${err instanceof Error ? err.message : 'Failed to update profile'}`, "error");
    }
    setLoading(false);
  };

  // API: Edit Password
  const handleUpdatePassword = async () => {
    if (!passwords.newPassword || passwords.newPassword !== passwords.confirmPassword) {
      return showStatus("Passwords must match and not be empty!", "error");
    }
    if (passwords.newPassword.length < 8) {
      return showStatus("Password must be at least 8 characters", "error");
    }
    if (!userEmail) return showStatus("Email not available", "error");

    setLoading(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/profile/password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, newPassword: passwords.newPassword })
      });

      const responseText = await res.text();
      if (res.ok) {
        showStatus("Password changed successfully!", "success");
        setPasswords({ newPassword: '', confirmPassword: '' });
      } else {
        showStatus(`Update failed: ${responseText}`, "error");
      }
    } catch (err) {
      showStatus(`Error: ${err instanceof Error ? err.message : 'Password update failed'}`, "error");
    }
    setLoading(false);
  };

  // API: Upload Photo
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!userEmail) return showStatus("Email not available", "error");

    const formData = new FormData();
    formData.append('email', userEmail);
    formData.append('file', file);

    setLoading(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/profile/photo`, {
        method: 'POST',
        body: formData
      });

      const responseText = await res.text();
      if (res.ok) {
        const data = JSON.parse(responseText);
        onProfileUpdate({ profilePhoto: data.imageRef });
        showStatus("Photo uploaded successfully!", "success");
      } else {
        showStatus(`Upload failed: ${responseText}`, "error");
      }
    } catch (err) {
      showStatus(`Error: ${err instanceof Error ? err.message : 'Upload failed'}`, "error");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      <header className="mb-12 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Account Settings</h2>
          <p className="text-gray-400 font-medium text-sm">Update your profile, photo, and security preferences.</p>
        </div>
        {status.msg && (
          <div className={`px-6 py-3 rounded-2xl flex items-center gap-3 animate-bounce shadow-lg ${status.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
            {status.type === 'success' ? <CheckCircle size={18}/> : <AlertCircle size={18}/>}
            <span className="text-xs font-black uppercase tracking-widest">{status.msg}</span>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT COLUMN: Profile Card */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-10 rounded-[48px] shadow-sm border border-gray-100 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-blue-600/5" />
            <div className="relative group mx-auto w-40 h-40 mb-8">
              <div className="w-full h-full rounded-full bg-gray-50 border-[6px] border-white shadow-2xl flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105 duration-500">
                {profile.profilePhoto ? (
                  <img src={profile.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={64} className="text-gray-200" />
                )}
              </div>
              <label className="absolute bottom-1 right-1 p-3.5 bg-blue-600 rounded-2xl text-white cursor-pointer hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-90 border-4 border-white">
                <Camera size={20} />
                <input type="file" className="hidden" accept=".png,.jpg,.jpeg" onChange={handlePhotoUpload} />
              </label>
            </div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-1">{profile.fullName || 'No Name'}</h2>
            <p className="text-gray-400 font-bold text-xs mb-6 italic">{profile.email || 'Loading...'}</p>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={14} /> Verified Student
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[40px] text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-blue-400"><UserCog size={20}/></div>
              <p className="text-sm font-black uppercase tracking-widest">Account Status</p>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed mb-8">Enjoy Studying!</p>
          </div>
        </div>

        {/* RIGHT COLUMN: Edit Forms */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Form 1: Personal Info */}
          <div className="bg-white p-10 rounded-[48px] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Mail size={20}/></div>
              <h3 className="text-xl font-black text-gray-900 tracking-tight">Personal Information</h3>
            </div>
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-1">Full Display Name</label>
                  <input 
                    type="text" 
                    value={localFullName || profile.fullName} 
                    onChange={(e) => setLocalFullName(e.target.value)}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-50 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-blue-50 transition-all outline-none text-gray-800" 
                  />
                </div>
                <div className="space-y-2 opacity-60">
                  <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-1">Email Address (Read Only)</label>
                  <input type="text" value={profile.email} disabled className="w-full px-6 py-4 bg-gray-100 border border-gray-100 rounded-2xl text-sm font-bold cursor-not-allowed text-gray-500" />
                </div>
              </div>
              <button 
                onClick={handleUpdateProfile} disabled={loading}
                className="flex items-center justify-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 shadow-xl shadow-blue-100"
              >
                {loading ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>} Sync with Database
              </button>
            </div>
          </div>

          {/* Form 2: Password */}
          <div className="bg-white p-10 rounded-[48px] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-600"><KeyRound size={20}/></div>
              <h3 className="text-xl font-black text-gray-900 tracking-tight">Security & Password</h3>
            </div>
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-1">New Password</label>
                  <input 
                    type="password" placeholder="••••••••" 
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-50 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-slate-100 outline-none transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-300 uppercase tracking-widest ml-1">Confirm New Password</label>
                  <input 
                    type="password" placeholder="••••••••" 
                    value={passwords.confirmPassword}
                    onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                    className="w-full px-6 py-4 bg-gray-50 border border-gray-50 rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-slate-100 outline-none transition-all" 
                  />
                </div>
              </div>
              <button 
                onClick={handleUpdatePassword} disabled={loading}
                className="bg-slate-900 text-white px-10 py-4 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all disabled:opacity-50 shadow-xl shadow-slate-100 flex items-center gap-3"
              >
                <Shield size={18} /> Update Security Key
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;