import { useEffect, useState, useRef } from "react";

export function useUnreadNotifications(jwtToken: string) {
    const [unreadCount, setUnreadCount] = useState<number>(0);
    const wsRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        if (!jwtToken) return;
        const wsUrl = process.env.NEXT_PUBLIC_WS_URL || ((process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080').replace(/\/api\/v1$/, '').replace(/^http/, 'ws') + '/ws-native');
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
            // Authenticate
            ws.send(JSON.stringify({ action: "authenticate", token: jwtToken }));
        };

        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                if (data.type === "authenticated") {
                    // After authentication, request unread count
                    ws.send(JSON.stringify({ action: "getUnreadCount" }));
                } else if (data.unreadCount !== undefined) {
                    setUnreadCount(data.unreadCount);
                }
            } catch (e) {
                // Ignore invalid JSON
            }
        };

        ws.onclose = () => {
            wsRef.current = null;
        };

        ws.onerror = () => {
            // Optionally handle error
        };

        return () => {
            ws.close();
        };
    }, [jwtToken]);

    return { unreadCount };
}
