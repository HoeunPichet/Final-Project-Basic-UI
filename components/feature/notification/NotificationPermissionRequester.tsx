"use client";
import { useEffect } from "react";

export default function NotificationPermissionRequester() {
  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
    }
  }, []);
  return null;
} 