"use client";

import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Camera, Bell, Shield, Wallet, ArrowRight } from 'lucide-react';
import { getProfile, updateProfile, deleteAccount } from '../../../services/api';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

const ProfilePage = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<number | null>(null);

    // ... state variables ...

    // ... useEffect ...

    // ... handleSave ...

    const handleDeleteAccount = async () => {
        if (!userId) return;

        if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
            try {
                await deleteAccount(userId);
                toast.success('Account deleted successfully');
                localStorage.removeItem('user');
                router.push('/auth/signup');
            } catch (error) {
                toast.error('Failed to delete account');
            }
        }
    };

    // Form State
    const [name, setName] = useState('');
    const [email, setEmail] = useState(''); // Read-only from User table
    const [phone, setPhone] = useState('');
    const [location, setLocation] = useState('');
    const [profilePic, setProfilePic] = useState('');

    const [notifications, setNotifications] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const storedUser = localStorage.getItem('user');
                if (!storedUser) {
                    router.push('/auth/login');
                    return;
                }
                const user = JSON.parse(storedUser);
                setUserId(user.id);
                setEmail(user.email); // Set email from user object
                setName(user.name || '');

                const profileData = await getProfile(user.id);
                if (profileData) {
                    // Pre-fill if profile exists
                    if (profileData.fullName) setName(profileData.fullName);
                    if (profileData.phone) setPhone(profileData.phone);
                    if (profileData.location) setLocation(profileData.location);
                    if (profileData.profilePic) setProfilePic(profileData.profilePic);
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [router]);

    const handleSave = async () => {
        if (!userId) return;
        setMessage('');
        try {
            await updateProfile(userId, {
                fullName: name,
                phone,
                location,
                profilePic
            });
            toast.success('Profile updated successfully!');
            setMessage('Profile updated successfully!');

            // Update local storage name if changed
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                user.name = name;
                localStorage.setItem('user', JSON.stringify(user));
            }
        } catch (error) {
            toast.error('Failed to update profile.');
            setMessage('Failed to update profile.');
        }
    };

    if (loading) return <div className="p-8">Loading profile...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>

            {message && (
                <div className={`p-4 rounded-lg ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message}
                </div>
            )}

            {/* Profile Header */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-indigo-100 border-4 border-white shadow-md flex items-center justify-center text-3xl font-bold text-indigo-600 overflow-hidden">
                        {profilePic ? <img src={profilePic} alt="Profile" className="w-full h-full object-cover" /> : name.charAt(0)}
                    </div>
                    <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 shadow-lg border-2 border-white transition-colors">
                        <Camera className="w-4 h-4" />
                    </button>
                </div>
                <div className="text-center sm:text-left flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{name}</h2>
                    <p className="text-gray-500">Standard Plan Member</p>
                </div>
                <button
                    onClick={handleSave}
                    className="px-6 py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Personal Information */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <User className="w-5 h-5 text-gray-400" />
                            Personal Information
                        </h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+91 98765 43210"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        readOnly
                                        className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-xl cursor-not-allowed text-gray-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="Mumbai, India"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Profile Picture URL</label>
                                <div className="relative">
                                    <Camera className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={profilePic}
                                        onChange={(e) => setProfilePic(e.target.value)}
                                        placeholder="https://example.com/pic.jpg"
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleSave}
                                className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>

                {/* Settings Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Preferences</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                        <Bell className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">Notifications</p>
                                        <p className="text-xs text-gray-500">Email & Push</p>
                                    </div>
                                </div>
                                <div
                                    className={`w-10 h-6 rounded-full p-1 cursor-pointer transition-colors ${notifications ? 'bg-indigo-600' : 'bg-gray-200'}`}
                                    onClick={() => setNotifications(!notifications)}
                                >
                                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${notifications ? 'translate-x-4' : 'translate-x-0'}`}></div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                        <Shield className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">Security</p>
                                        <p className="text-xs text-gray-500">2FA & Password</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-gray-400" />
                            </div>

                            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                        <Wallet className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 text-sm">Billing Method</p>
                                        <p className="text-xs text-gray-500">Manage Cards</p>
                                    </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-gray-400" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                        <h3 className="text-red-800 font-bold mb-2">Danger Zone</h3>
                        <p className="text-red-600 text-sm mb-4">Permanently delete your account and all data.</p>
                        <button
                            onClick={handleDeleteAccount}
                            className="w-full py-2 bg-white border border-red-200 text-red-600 font-bold rounded-lg hover:bg-red-600 hover:text-white transition-colors">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
