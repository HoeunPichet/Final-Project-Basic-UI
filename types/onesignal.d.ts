// types/onesignal.d.ts
declare global {
    interface Window {
        OneSignal: OneSignalInterface;
    }
}

// Event data interfaces
interface OneSignalNotificationEvent {
    id: string;
    heading: string;
    content: string;
    data?: Record<string, unknown>;
    url?: string;
    icon?: string;
    image?: string;
    badge?: string;
    tag?: string;
    requireInteraction?: boolean;
    silent?: boolean;
    timestamp?: number;
    ttl?: number;
    priority?: number;
    topic?: string;
}

interface OneSignalSubscriptionChangeEvent {
    previous: {
        id?: string;
        userId?: string;
        pushToken?: string;
        optedIn: boolean;
    };
    current: {
        id?: string;
        userId?: string;
        pushToken?: string;
        optedIn: boolean;
    };
}

interface OneSignalPermissionChangeEvent {
    previous: NotificationPermission;
    current: NotificationPermission;
}

interface OneSignalPromptActionEvent {
    result: 'granted' | 'denied' | 'dismissed';
    prompts: Array<{
        type: string;
        result: 'granted' | 'denied' | 'dismissed';
    }>;
}

// Event type mapping
type OneSignalEventMap = {
    'subscriptionChange': OneSignalSubscriptionChangeEvent;
    'permissionChange': OneSignalPermissionChangeEvent;
    'notificationDisplay': OneSignalNotificationEvent;
    'notificationClick': OneSignalNotificationEvent;
    'notificationDismiss': OneSignalNotificationEvent;
    'promptActionTaken': OneSignalPromptActionEvent;
    'ready': void;
    'initialized': void;
};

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
    
    // Event methods with proper typing
    on<K extends keyof OneSignalEventMap>(
        event: K, 
        callback: (data: OneSignalEventMap[K]) => void
    ): void;
    
    off<K extends keyof OneSignalEventMap>(
        event: K, 
        callback?: (data: OneSignalEventMap[K]) => void
    ): void;
    
    once<K extends keyof OneSignalEventMap>(
        event: K, 
        callback: (data: OneSignalEventMap[K]) => void
    ): void;
    
    // Tags and external user ID
    sendTag(key: string, value: string | number | boolean): Promise<void>;
    sendTags(tags: Record<string, string | number | boolean>): Promise<void>;
    getTags(): Promise<Record<string, string>>;
    deleteTag(key: string): Promise<void>;
    deleteTags(keys: string[]): Promise<void>;
    setExternalUserId(externalUserId: string): Promise<void>;
    getExternalUserId(): Promise<string | null>;
    removeExternalUserId(): Promise<void>;
    
    // Notification methods
    sendSelfNotification(
        title: string, 
        message: string, 
        url?: string,
        icon?: string,
        data?: Record<string, unknown>
    ): Promise<void>;
    
    // Legacy push method for initialization
    push(callback: () => void): void;
    
    // Configuration properties
    initialized?: boolean;
    config?: OneSignalConfig;
}

// Slidedown prompt configuration
interface OneSignalSlidedownPrompt {
    type: 'push' | 'category' | 'sms' | 'email';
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
    force?: boolean;
}

// Fullscreen prompt configuration
interface OneSignalFullscreenPrompt {
    enabled?: boolean;
    actionMessage?: string;
    acceptButton?: string;
    cancelButton?: string;
    title?: string;
    message?: string;
    caption?: string;
    autoAcceptTitle?: string;
}

// Notify button colors configuration
interface OneSignalNotifyButtonColors {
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
}

// Notify button text configuration
interface OneSignalNotifyButtonText {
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
}

// Notify button offset configuration
interface OneSignalNotifyButtonOffset {
    bottom?: string;
    left?: string;
    right?: string;
}

// HTTP permission request configuration
interface OneSignalHttpPermissionRequest {
    enable?: boolean;
    useCustomModal?: boolean;
}

// Notify button configuration
interface OneSignalNotifyButton {
    enable?: boolean;
    displayPredicate?: () => boolean;
    size?: 'small' | 'medium' | 'large';
    position?: 'bottom-left' | 'bottom-right';
    showCredit?: boolean;
    offset?: OneSignalNotifyButtonOffset;
    colors?: OneSignalNotifyButtonColors;
    text?: OneSignalNotifyButtonText;
}

// Prompt options configuration
interface OneSignalPromptOptions {
    slidedown?: {
        prompts?: OneSignalSlidedownPrompt[];
    };
    fullscreen?: OneSignalFullscreenPrompt;
}

// Welcome notification configuration
interface OneSignalWelcomeNotification {
    disable?: boolean;
    title?: string;
    message?: string;
    url?: string;
}

// Webhooks configuration
interface OneSignalWebhooks {
    cors?: boolean;
    'notification.displayed'?: string;
    'notification.clicked'?: string;
    'notification.dismissed'?: string;
}

// Safari configuration
interface OneSignalSafariConfig {
    'web-id'?: string;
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
    httpPermissionRequest?: OneSignalHttpPermissionRequest;
    notifyButton?: OneSignalNotifyButton;
    promptOptions?: OneSignalPromptOptions;
    welcomeNotification?: OneSignalWelcomeNotification;
    persistNotification?: boolean;
    webhooks?: OneSignalWebhooks;
    safari?: OneSignalSafariConfig;
}

interface OneSignalConfig {
    appId: string;
    [key: string]: unknown;
}

// Extend the global Notification interface if needed
declare global {
    type NotificationPermission = 'default' | 'denied' | 'granted';
}

export {};