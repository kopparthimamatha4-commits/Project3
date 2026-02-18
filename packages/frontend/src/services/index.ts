// Export all services from a single entry point
export * from './api';
export * from './auth.service';
export * from './profile.service';
export * from './vehicle.service';
export * from './document.service';
export * from './booking.service';
export * from './earnings.service';
export * from './location.service';
export * from './notification.service';
export * from './admin.service';

// Re-export commonly used services
export { authService } from './auth.service';
export { profileService } from './profile.service';
export { vehicleService } from './vehicle.service';
export { documentService } from './document.service';
export { bookingService } from './booking.service';
export { earningsService } from './earnings.service';
export { locationService } from './location.service';
export { notificationService } from './notification.service';
export { adminService } from './admin.service';
