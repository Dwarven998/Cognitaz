import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Camera, Save, Lock, User as UserIcon, Loader2 } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth(); // Getting the logged-in email
  const [profileData, setProfileData] = useState({ fullName: '', email: '' });
  const [newPassword, setNewPassword] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // 3. FETCH PROFILE API
  useEffect(() => {
    if (user?.email) {
      fetch(`${process.env.REACT_APP_API_URL}/api/profile/${user.email}`)
        .then(res => res.json())
        .then(data => {
          setProfileData({ fullName: data.fullName || '', email: data.email || user.email });
          if (data.profilePhoto) {
            setPhotoPreview(`data:image/jpeg;base64,${data.profilePhoto}`);
          }
        })
        .catch(err => {
          console.error('Failed to load profile:', err);
          setMessage({ text: 'Failed to load profile', type: 'error' });
          // Set email from logged-in user as fallback
          setProfileData(prev => ({ ...prev, email: user.email }));
        });
    }
  }, [user]);

  // 4. EDIT PROFILE API
  const handleSaveProfile = async () => {
    if (!profileData.email) {
      setMessage({ text: 'Email not available', type: 'error' });
      return;
    }

    setIsLoading(true);
    try {
      const requestBody = { email: profileData.email, fullName: profileData.fullName };
      console.log('Sending profile update:', requestBody);

      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/profile/edit`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });
      
      const responseText = await res.text();
      console.log('Profile edit response:', res.status, responseText);

      if (res.ok) {
        setMessage({ text: 'Profile updated successfully!', type: 'success' });
      } else {
        setMessage({ text: `Update failed: ${responseText}`, type: 'error' });
      }
    } catch (err) {
      console.error('Profile update error:', err);
      setMessage({ text: `Error: ${err instanceof Error ? err.message : 'Failed to update profile'}`, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  // 5. EDIT PASSWORD API
  const handleUpdatePassword = async () => {
    if (!newPassword || newPassword.length < 8) {
      setMessage({ text: 'Password must be 8+ characters', type: 'error' });
      return;
    }
    
    if (!profileData.email) {
      setMessage({ text: 'Email not available. Please refresh the page.', type: 'error' });
      return;
    }

    setIsLoading(true);
    try {
      const requestBody = { email: profileData.email, newPassword };
      console.log('Sending password update:', { email: profileData.email, newPassword: '***' });

      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/profile/password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });
      
      const responseText = await res.text();
      console.log('Password update response:', res.status, responseText);

      if (res.ok) {
        setMessage({ text: 'Password updated successfully!', type: 'success' });
        setNewPassword('');
      } else {
        setMessage({ text: `Update failed: ${responseText}`, type: 'error' });
      }
    } catch (err) {
      console.error('Password update error:', err);
      setMessage({ text: `Error: ${err instanceof Error ? err.message : 'Failed to update password'}`, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  // 6. UPLOAD PHOTO API
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!profileData.email) {
      setMessage({ text: 'Email not available', type: 'error' });
      return;
    }

    const formData = new FormData();
    formData.append('email', profileData.email);
    formData.append('file', file);

    setIsLoading(true);
    try {
      console.log('Uploading photo for:', profileData.email);
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/profile/photo`, {
        method: 'POST',
        body: formData // Note: no 'Content-Type' header needed for FormData
      });
      
      const responseText = await res.text();
      console.log('Photo upload response:', res.status, responseText);

      if (res.ok) {
        const data = JSON.parse(responseText);
        setPhotoPreview(data.imageRef);
        setMessage({ text: 'Photo uploaded successfully!', type: 'success' });
      } else {
        setMessage({ text: `Upload failed: ${responseText}`, type: 'error' });
      }
    } catch (err) {
      console.error('Upload error:', err);
      setMessage({ text: `Error: ${err instanceof Error ? err.message : 'Upload failed'}`, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 mt-10 bg-white rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Your Profile</h2>

      {message.text && (
        <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      {/* Photo Upload Section */}
      <div className="flex flex-col items-center mb-10">
        <div className="relative w-32 h-32 rounded-full bg-gray-100 border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
          {photoPreview ? (
            <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <UserIcon className="w-12 h-12 text-gray-400" />
          )}
          <label className="absolute bottom-0 w-full h-1/3 bg-black/50 hover:bg-black/70 cursor-pointer flex items-center justify-center transition-colors">
            <Camera className="w-5 h-5 text-white" />
            <input type="file" accept=".jpg,.jpeg,.png" className="hidden" onChange={handlePhotoUpload} />
          </label>
        </div>
        <p className="text-xs text-gray-500 mt-3">Click the camera to upload a .jpg or .png</p>
      </div>

      {/* Profile Edit Section */}
      <div className="space-y-6">
        <div>
          <label className="text-sm font-semibold text-gray-600 block mb-2">Full Name</label>
          <input 
            type="text" 
            value={profileData.fullName} 
            onChange={e => setProfileData({...profileData, fullName: e.target.value})}
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-600 block mb-2">Email (Read Only)</label>
          <input type="text" value={profileData.email} disabled className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-500" />
        </div>
        <button onClick={handleSaveProfile} disabled={isLoading} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2">
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />} Save Changes
        </button>

        <hr className="my-8" />

        {/* Password Edit Section */}
        <div>
          <label className="text-sm font-semibold text-gray-600 block mb-2">Update Password</label>
          <input 
            type="password" 
            placeholder="New password (min 8 chars)" 
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none mb-4"
          />
          <button onClick={handleUpdatePassword} className="bg-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-900 flex items-center gap-2">
            <Lock className="w-5 h-5" /> Update Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;