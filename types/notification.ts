export interface SubscribeNotificationProps {
    subscriptionCode: string;
    externalUserId?: string;
    userRole?: string;
    deviceId: string;
}

export interface NotificationSubscription {
    id: string;
    subscriptionCode: string;
    externalUserId: string;
    userRole: string;
    deviceId: string;
    createdAt: string;
    updatedAt: string;
}

export interface UnsubscribeNotificationProps {
    deviceId: string;
} 