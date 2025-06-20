// types/onesignal.d.ts
declare global {
    interface Window {
        OneSignal: OneSignalInterface;
    }
}

interface OneSignalInterface {
    // Core initialization
    init(config: OneSignalInitConfig): Promise<void>;
    
    // Permission and subscription methods
    isPushNotificationsEnabled(): Promise<boolean>;
    registerForPushNotifications(): Promise<void>;
    setSubscription(subscribe: boolean): Promise<void>;
    
    // User and ID methods
    getUserId(): Promise<string>;
    getPlayerId(): Promise<string>; // Alias for getUserId
    
    // Permission methods
    getNotificationPermission(): Promise<NotificationPermission>;
    showSlidedownPrompt(): Promise<void>;
    showNativePrompt(): Promise<void>;
    
    // Event methods
    on(event: string, callback: (data: any) => void): void;
    off(event: string, callback?: (data: any) => void): void;
    once(event: string, callback: (data: any) => void): void;
    
    // Tags and external user ID
    sendTag(key: string, value: string): Promise<void>;
    sendTags(tags: Record<string, string>): Promise<void>;
    getTags(): Promise<Record<string, string>>;
    deleteTag(key: string): Promise<void>;
    deleteTags(keys: string[]): Promise<void>;
    setExternalUserId(externalUserId: string): Promise<void>;
    getExternalUserId(): Promise<string>;
    removeExternalUserId(): Promise<void>;
    
    // Notification methods
    sendSelfNotification(title: string, message: string, url?: string): Promise<void>;
    
    // Legacy push method for initialization
    push(callback: () => void): void;
    
    // Configuration properties
    initialized?: boolean;
    config?: OneSignalConfig;
}

interface OneSignalInitConfig {
    appId: string;
    allowLocalhostAsSecureOrigin?: boolean;
    autoRegister?: boolean;
    autoResubscribe?: boolean;
    path?: string;
    serviceWorkerPath?: string;
    serviceWorkerUpdaterPath?: string;
    serviceWorkerParam?: Record<string, string>;
    subdomainName?: string;
    httpPermissionRequest?: {
        enable?: boolean;
        useCustomModal?: boolean;
    };
    notifyButton?: {
        enable?: boolean;
        displayPredicate?: () => boolean;
        size?: 'small' | 'medium' | 'large';
        position?: 'bottom-left' | 'bottom-right';
        showCredit?: boolean;
        offset?: {
            bottom?: string;
            left?: string;
            right?: string;
        };
        colors?: {
            'circle.background'?: string;
            'circle.foreground'?: string;
            'badge.background'?: string;
            'badge.foreground'?: string;
            'badge.bordercolor'?: string;
            'pulse.color'?: string;
            'dialog.button.background.hovering'?: string;
            'dialog.button.background.active'?: string;
            'dialog.button.background'?: string;
            'dialog.button.foreground'?: string;
        };
        text?: {
            'tip.state.unsubscribed'?: string;
            'tip.state.subscribed'?: string;
            'tip.state.blocked'?: string;
            'message.prenotify'?: string;
            'message.action.subscribing'?: string;
            'message.action.subscribed'?: string;
            'message.action.resubscribed'?: string;
            'message.action.unsubscribed'?: string;
            'dialog.main.title'?: string;
            'dialog.main.button.subscribe'?: string;
            'dialog.main.button.unsubscribe'?: string;
            'dialog.blocked.title'?: string;
            'dialog.blocked.message'?: string;
        };
    };
    promptOptions?: {
        slidedown?: {
            prompts?: Array<{
                type: 'push';
                autoPrompt?: boolean;
                text?: {
                    actionMessage?: string;
                    acceptButton?: string;
                    cancelButton?: string;
                };
                delay?: {
                    pageViews?: number;
                    timeDelay?: number;
                };
            }>;
        };
        fullscreen?: {
            enabled?: boolean;
            actionMessage?: string;
            acceptButton?: string;
            cancelButton?: string;
            title?: string;
            message?: string;
            caption?: string;
            autoAcceptTitle?: string;
        };
    };
    welcomeNotification?: {
        disable?: boolean;
        title?: string;
        message?: string;
        url?: string;
    };
    persistNotification?: boolean;
    webhooks?: {
        cors?: boolean;
        'notification.displayed'?: string;
        'notification.clicked'?: string;
        'notification.dismissed'?: string;
    };
    safari?: {
        'web-id'?: string;
    };
}

interface OneSignalConfig {
    appId: string;
    [key: string]: any;
}

// Extend the global Notification interface if needed
declare global {
    type NotificationPermission = 'default' | 'denied' | 'granted';
}

export {};