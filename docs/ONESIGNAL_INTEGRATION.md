# OneSignal Integration Guide

This document explains how to properly integrate OneSignal push notifications in your application, specifically handling the scenario where users switch accounts on the same device.

## Problem Statement

When a device subscribes to OneSignal, it gets a `userId` (OneSignal's internal device identifier) that remains the same even when different users log in on the same device. This creates challenges for:

1. **User-specific notifications**: Ensuring notifications are sent to the correct user
2. **Account switching**: Properly handling when users switch accounts on the same device
3. **Backend association**: Maintaining the relationship between device subscriptions and user accounts

## Solution Overview

Our solution uses OneSignal's **External User ID** feature to properly associate device subscriptions with user accounts:

- **Device ID**: OneSignal's internal identifier (remains constant for the device)
- **External User ID**: Your application's user identifier (changes when users switch accounts)
- **Backend Storage**: Stores both device ID and external user ID for proper notification targeting

## Components

### 1. OneSignalUserManager
Manages user authentication state changes and automatically handles external user ID updates.

```tsx
<OneSignalUserManager 
    appId={process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!}
    userRole="ADMIN"
/>
```

### 2. OneSignalLogoutHandler
Handles logout events by removing external user IDs and unsubscribing from notifications.

```tsx
<OneSignalLogoutHandler />
```

### 3. DirectNotificationPermission
Enhanced permission component that works with external user IDs.

```tsx
<DirectNotificationPermission
    appId={process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!}
    userRole="ADMIN"
    showForRoles={["ADMIN"]}
    autoRequestDelay={3000}
/>
```

### 4. useOneSignalSubscription Hook
Custom hook for programmatic control of OneSignal subscriptions.

```tsx
const {
    isInitialized,
    isSubscribed,
    deviceId,
    externalUserId,
    error,
    isLoading,
    subscribe,
    unsubscribe,
    initialize
} = useOneSignalSubscription({
    appId: process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!,
    userRole: "ADMIN",
    autoSubscribe: true
});
```

## Implementation Steps

### 1. Update Your Layout Components

Add the OneSignal components to your layout files:

```tsx
// app/(admin)/admin/layout.tsx
import { OneSignalUserManager } from "@/components/feature/onesignal/onesignal-user-manager";
import { OneSignalLogoutHandler } from "@/components/feature/onesignal/onesignal-logout-handler";

export default function AdminLayout({ children }) {
    return (
        <div>
            {/* OneSignal Components */}
            <OneSignalUserManager 
                appId={process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!}
                userRole="ADMIN"
            />
            <OneSignalLogoutHandler />
            
            {/* Your existing components */}
            {children}
        </div>
    );
}
```

### 2. Update Backend API

Your backend should handle the new subscription structure:

```typescript
// Backend API endpoint: POST /notification/subscribe-notification
{
    "subscriptionCode": "onesignal-device-id",
    "externalUserId": "your-user-id",
    "userRole": "ADMIN"
}
```

### 3. Environment Variables

Ensure you have the OneSignal app ID configured:

```env
NEXT_PUBLIC_ONESIGNAL_APP_ID=your-onesignal-app-id
```

## How It Works

### User Login Flow
1. User logs in to your application
2. `OneSignalUserManager` detects the authentication change
3. Sets the external user ID in OneSignal using `setExternalUserId()`
4. Saves the subscription to your backend with both device ID and external user ID
5. User can now receive notifications targeted to their account

### User Logout Flow
1. User logs out from your application
2. `OneSignalLogoutHandler` detects the logout event
3. Removes the external user ID using `removeExternalUserId()`
4. Unsubscribes from notifications in your backend
5. Device remains subscribed to OneSignal but no longer associated with any user

### Account Switching Flow
1. User A logs out (external user ID removed)
2. User B logs in (new external user ID set)
3. Same device, different external user ID
4. Notifications are now targeted to User B

## Backend Database Schema

Your notification subscription table should include:

```sql
CREATE TABLE notification_subscriptions (
    id VARCHAR(255) PRIMARY KEY,
    subscription_code VARCHAR(255) NOT NULL, -- OneSignal device ID
    external_user_id VARCHAR(255) NOT NULL,  -- Your user ID
    user_role VARCHAR(50) NOT NULL,          -- User role
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_device_user (subscription_code, external_user_id)
);
```

## Sending Notifications

When sending notifications from your backend:

1. **To specific user**: Use the external user ID
2. **To specific device**: Use the subscription code (device ID)
3. **To role-based users**: Query by user role and send to all matching external user IDs

## Error Handling

The implementation includes comprehensive error handling:

- **Initialization failures**: Graceful fallback with user feedback
- **Permission denials**: Clear error messages
- **Network issues**: Continues working with OneSignal even if backend is unavailable
- **Account switching errors**: Automatic retry mechanisms

## Testing

### Test Scenarios

1. **Fresh Device**: New device, new user login
2. **Account Switch**: Same device, different user login
3. **Logout/Login**: User logs out and back in
4. **Permission Denial**: User denies notification permission
5. **Network Issues**: Backend unavailable during subscription

### Debug Information

Enable debug logging by checking browser console for messages prefixed with `🔔 OneSignal:`.

## Troubleshooting

### Common Issues

1. **"OneSignal not initialized"**
   - Check if `NEXT_PUBLIC_ONESIGNAL_APP_ID` is set correctly
   - Ensure OneSignal script is loaded before components

2. **"External user ID not set"**
   - Verify user session contains valid user ID
   - Check authentication flow

3. **"Backend subscription failed"**
   - Verify backend API endpoint is accessible
   - Check API response format

4. **"Permission denied"**
   - User must manually enable notifications in browser settings
   - Provide clear instructions to users

### Debug Commands

```javascript
// Check OneSignal status
window.OneSignal.isPushNotificationsEnabled()

// Get current device ID
window.OneSignal.getUserId()

// Get current external user ID
window.OneSignal.getExternalUserId()

// Check notification permission
Notification.permission
```

## Best Practices

1. **Always use external user IDs** for user-specific notifications
2. **Handle logout properly** to remove external user IDs
3. **Provide fallback mechanisms** when backend is unavailable
4. **Test account switching** thoroughly
5. **Monitor subscription status** and provide user feedback
6. **Respect user preferences** for notification settings

## Migration from Old Implementation

If you're migrating from the old implementation:

1. Update your backend API to accept `externalUserId` and `userRole`
2. Add the new components to your layouts
3. Test account switching scenarios
4. Monitor for any issues during the transition

## Support

For issues or questions about this implementation:

1. Check the browser console for debug messages
2. Verify environment variables are set correctly
3. Test with different user roles and account switching scenarios
4. Review the OneSignal documentation for additional features 