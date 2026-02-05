import React from 'react';
import { BRAND_COLORS } from '../../styles/brand-colors';
import { MailIcon, PhoneIcon, StarIcon } from './icons';

interface UserInfoCardProps {
    name: string;
    role: string;
    avatar?: string;
    email?: string;
    phone?: string;
    rating?: number;
    status?: 'online' | 'offline' | 'busy';
}

export function UserInfoCard({
    name,
    role,
    avatar,
    email,
    phone,
    rating,
    status = 'offline'
}: UserInfoCardProps) {
    const statusColor = status === 'online' ? '#10B981' :
        status === 'busy' ? '#F59E0B' :
            '#6B7280';

    return (
        <>
            <div className="user-info-card">
                <div className="user-header">
                    <div className="avatar-wrapper">
                        {avatar ? (
                            <img src={avatar} alt={name} className="avatar" />
                        ) : (
                            <div className="avatar-placeholder">
                                {name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </div>
                        )}
                        <div className="status-dot" style={{ background: statusColor }}></div>
                    </div>
                    <div className="user-details">
                        <div className="user-name">{name}</div>
                        <div className="user-role">{role}</div>
                    </div>
                </div>

                {(email || phone) && (
                    <div className="contact-info">
                        {email && (
                            <div className="contact-item">
                                <MailIcon size={16} className="contact-icon" />
                                <span className="contact-text">{email}</span>
                            </div>
                        )}
                        {phone && (
                            <div className="contact-item">
                                <PhoneIcon size={16} className="contact-icon" />
                                <span className="contact-text">{phone}</span>
                            </div>
                        )}
                    </div>
                )}

                {rating && (
                    <div className="rating-section">
                        <div className="stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <StarIcon
                                    key={star}
                                    size={16}
                                    className="star"
                                    filled={star <= rating}
                                    color={star <= rating ? '#F59E0B' : '#D1D5DB'}
                                />
                            ))}
                        </div>
                        <span className="rating-value">{rating.toFixed(1)}</span>
                    </div>
                )}
            </div>

            <style jsx>{`
        .user-info-card {
          background: ${BRAND_COLORS.white};
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .user-info-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .user-header {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .avatar-wrapper {
          position: relative;
        }

        .avatar,
        .avatar-placeholder {
          width: 48px;
          height: 48px;
          border-radius: 50%;
        }

        .avatar {
          object-fit: cover;
        }

        .avatar-placeholder {
          background: linear-gradient(135deg, ${BRAND_COLORS.deepBlue}, ${BRAND_COLORS.tealGreen});
          color: ${BRAND_COLORS.white};
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          font-weight: 700;
        }

        .status-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid ${BRAND_COLORS.white};
        }

        .user-details {
          flex: 1;
        }

        .user-name {
          font-size: 16px;
          font-weight: 600;
          color: ${BRAND_COLORS.black};
          margin-bottom: 2px;
        }

        .user-role {
          font-size: 13px;
          color: ${BRAND_COLORS.mediumGray};
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid ${BRAND_COLORS.lightGray};
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* contact-icon font-size removed */

        .contact-text {
          font-size: 13px;
          color: ${BRAND_COLORS.darkGray};
        }

        .rating-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid ${BRAND_COLORS.lightGray};
        }

        .stars {
          display: flex;
          gap: 4px;
        }

        /* star styles removed as they are now SVG props */

        .rating-value {
          font-size: 16px;
          font-weight: 700;
          color: ${BRAND_COLORS.black};
        }
      `}</style>
        </>
    );
}
