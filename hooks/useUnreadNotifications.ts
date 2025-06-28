import { Client } from "@stomp/stompjs";
import { useEffect, useState } from "react";
import SockJS from "sockjs-client";

export function useUnreadNotifications(jwtToken: string) {
    const [unreadCount, setUnreadCount] = useState<number>(0);

    useEffect(() => {
        if (!jwtToken) return;
        const wsBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080').replace(/\/api\/v1$/, '');
        const wsUrl = `${wsBase}/ws?token=${jwtToken}`;
        const socket = new SockJS(wsUrl);
        const stompClient = new Client({
            webSocketFactory: () => socket as any,
            onConnect: () => {
                stompClient.subscribe(
                    "/user/queue/notification/count",
                    (message) => {
                        const data = JSON.parse(message.body);
                        setUnreadCount(data.unreadCount);
                    }
                );
                stompClient.publish({
                    destination: "/app/notification/count",
                    body: "",
                });
            },
        });

        stompClient.activate();

        // CLEANUP: just return a function, not an async fun    ction or a Promise!
        return () => {
            stompClient.deactivate();
        };
    }, [jwtToken]);

    return { unreadCount };
}
