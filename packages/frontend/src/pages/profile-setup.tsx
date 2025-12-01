"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import FileUpload from '../components/ui/FileUpload';

export default function ProfileSetupPage() {
    const router = useRouter();

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [gender, setGender] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [profilePicture, setProfilePicture] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState('');
    const [isUploaded, setIsUploaded] = useState(false);

    useEffect(() => {
        if (router.query.name) setName(router.query.name as string);
        if (router.query.phone) setPhone(router.query.phone as string);
    }, [router.query]);

    const handleFileSelect = (file: File | null) => {
        setProfilePicture(file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
                setIsUploaded(true);
                setTimeout(() => setIsUploaded(false), 2000); // Reset animation after 2s
            };
            reader.readAsDataURL(file);
        } else {
            setPreviewUrl('');
            setIsUploaded(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log({
            name,
            phone,
            gender,
            dateOfBirth,
            profilePicture
        });
        router.push('/rider/book');
    };

    return (
        <div className="profile-setup-container">
            <div className="content-wrapper">
                <div className="header-section">
                    <h1 className="title">Complete Profile</h1>
                    <p className="subtitle">Update your details to continue</p>
                </div>

                <div className="profile-picture-section">
                    <div className="avatar-wrapper">
                        <div className={`avatar-container ${isUploaded ? 'success-pulse' : ''}`}>
                            {previewUrl ? (
                                <>
                                    <img src={previewUrl} alt="Profile" className="avatar-image" />
                                    {isUploaded && (
                                        <div className="success-overlay">
                                            <svg className="checkmark" width="40" height="40" viewBox="0 0 40 40" fill="none">
                                                <circle cx="20" cy="20" r="20" fill="#20B59A" />
                                                <path d="M12 20L17 25L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="avatar-placeholder">
                                    <span className="placeholder-initials">{name ? name.charAt(0).toUpperCase() : 'U'}</span>
                                </div>
                            )}
                            <button
                                type="button"
                                className="edit-button"
                                onClick={() => document.getElementById('hidden-file-input')?.click()}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                </svg>
                            </button>
                        </div>
                        <input
                            id="hidden-file-input"
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleFileSelect(file);
                            }}
                            style={{ display: 'none' }}
                        />
                        <p className="user-name-display">{name || 'User Name'}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="form-section">
                    <div className="input-group">
                        <div className="input-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                        </div>
                        <div className="input-wrapper">
                            <label htmlFor="name" className="floating-label">Full Name</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="input-field"
                                placeholder="Enter full name"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <div className="input-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                        </div>
                        <div className="input-wrapper">
                            <label htmlFor="phone" className="floating-label">Phone Number</label>
                            <input
                                id="phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="input-field"
                                placeholder="+91 XXXXX XXXXX"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <div className="input-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                        </div>
                        <div className="input-wrapper">
                            <label htmlFor="gender" className="floating-label">Gender</label>
                            <select
                                id="gender"
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                className="input-field select-field"
                            >
                                <option value="">Select gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                                <option value="prefer-not-to-say">Prefer not to say</option>
                            </select>
                        </div>
                    </div>

                    <div className="input-group">
                        <div className="input-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                        </div>
                        <div className="input-wrapper">
                            <label htmlFor="dob" className="floating-label">Date of Birth</label>
                            <input
                                id="dob"
                                type="date"
                                value={dateOfBirth}
                                onChange={(e) => setDateOfBirth(e.target.value)}
                                className="input-field"
                                max={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                    </div>

                    <button type="submit" className="submit-btn">
                        Save & Continue
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </form>
            </div>

            <style jsx>{`
                .profile-setup-container {
                  min-height: 100vh;
                  background-color: #F4F4F4;
                  background-image: 
                    radial-gradient(at 0% 0%, rgba(26, 58, 134, 0.05) 0px, transparent 50%),
                    radial-gradient(at 100% 100%, rgba(32, 181, 154, 0.05) 0px, transparent 50%);
                  padding: 20px;
                  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }

                .content-wrapper {
                  width: 100%;
                  max-width: 420px;
                  background: #FFFFFF;
                  border-radius: 32px;
                  padding: 40px 32px;
                  box-shadow: 0 24px 48px -12px rgba(26, 58, 134, 0.1);
                  animation: slideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
                }

                @keyframes slideUp {
                  from { opacity: 0; transform: translateY(20px); }
                  to { opacity: 1; transform: translateY(0); }
                }

                .header-section {
                  text-align: center;
                  margin-bottom: 32px;
                }

                .title {
                  font-size: 24px;
                  font-weight: 700;
                  color: #1A3A86;
                  margin: 0 0 4px 0;
                }

                .subtitle {
                  font-size: 14px;
                  color: #999999;
                }

                /* Avatar Section */
                .profile-picture-section {
                  margin-bottom: 40px;
                  display: flex;
                  justify-content: center;
                }

                .avatar-wrapper {
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: 12px;
                }

                .avatar-container {
                  position: relative;
                  width: 100px;
                  height: 100px;
                }

                .avatar-image {
                  width: 100px;
                  height: 100px;
                  border-radius: 50%;
                  object-fit: cover;
                  border: 4px solid #FFFFFF;
                  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
                }

                .avatar-placeholder {
                  width: 100px;
                  height: 100px;
                  border-radius: 50%;
                  background: #F4F4F4;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  border: 4px solid #FFFFFF;
                  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
                }

                .placeholder-initials {
                  font-size: 36px;
                  font-weight: 600;
                  color: #1A3A86;
                }

                .edit-button {
                  position: absolute;
                  bottom: 0;
                  right: 0;
                  width: 32px;
                  height: 32px;
                  border-radius: 50%;
                  background: #1A3A86;
                  border: 2px solid #FFFFFF;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: #FFFFFF;
                  cursor: pointer;
                  box-shadow: 0 4px 12px rgba(26, 58, 134, 0.2);
                  transition: transform 0.2s;
                }

                .edit-button:hover {
                  transform: scale(1.1);
                  background: #20B59A;
                }

                .user-name-display {
                  font-size: 18px;
                  font-weight: 600;
                  color: #333333;
                  margin: 0;
                }

                /* Form Section */
                .form-section {
                  display: flex;
                  flex-direction: column;
                  gap: 16px;
                }

                .input-group {
                  display: flex;
                  align-items: center;
                  gap: 16px;
                  padding: 12px 0;
                  border-bottom: 1px solid #F4F4F4;
                  transition: border-color 0.2s;
                }

                .input-group:focus-within {
                  border-bottom-color: #1A3A86;
                }

                .input-icon {
                  color: #1A3A86;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  width: 24px;
                }

                .input-wrapper {
                  flex: 1;
                  display: flex;
                  flex-direction: column;
                }

                .floating-label {
                  font-size: 12px;
                  color: #999999;
                  margin-bottom: 2px;
                }

                .input-field {
                  border: none;
                  background: none;
                  padding: 4px 0;
                  font-size: 15px;
                  color: #333333;
                  font-weight: 500;
                  width: 100%;
                  font-family: 'Inter', sans-serif;
                }

                .input-field:focus {
                  outline: none;
                }

                .input-field::placeholder {
                  color: #CCCCCC;
                  font-weight: 400;
                }

                .select-field {
                  cursor: pointer;
                  appearance: none;
                  background-image: url("data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
                  background-repeat: no-repeat;
                  background-position: right center;
                }

                /* Submit Button */
                .submit-btn {
                  margin-top: 24px;
                  width: 100%;
                  padding: 16px;
                  background: #1A3A86;
                  color: #FFFFFF;
                  border: none;
                  border-radius: 16px;
                  font-size: 16px;
                  font-weight: 600;
                  cursor: pointer;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  transition: all 0.2s;
                  box-shadow: 0 8px 20px rgba(26, 58, 134, 0.15);
                }

                .submit-btn:hover {
                  background: #153070;
                  transform: translateY(-2px);
                  box-shadow: 0 12px 24px rgba(26, 58, 134, 0.25);
                }

                .submit-btn:active {
                  transform: translateY(0);
                }

                /* Success Animation */
                .success-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s ease;
                }

                .checkmark {
                    animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }

                @keyframes scaleUp {
                    from { transform: scale(0); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @media (max-width: 480px) {
                  .content-wrapper {
                    padding: 32px 24px;
                    border-radius: 24px;
                  }
                }
            `}</style>
        </div>
    );
}
