// 1.1 IMPORT SECTION
import * as Notifications from "expo-notifications";
import { Stack, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Platform } from "react-native";

// 1.2 CONFIGURE FOREGROUND BEHAVIOR (MANDATORY)
if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

export default function RootLayout() {
  const router = useRouter();
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  // CODELAB 3: TACTICAL DISPATCHER (IN-APP PAYLOAD ROUTING)
  const routeToMissionScreen = (
    response: Notifications.NotificationResponse | null,
  ) => {
    if (!response) return;

    const data = response.notification.request.content.data;
    console.log("Dispatching mission payload:", data);

    if (data?.screen && typeof data.screen === "string") {
      router.push(data.screen as any);
    } else {
      // Kembali ke layar beranda jika tujuan (screen) tidak ditentukan
      router.replace("/");
    }
  };

  useEffect(() => {
    if (Platform.OS === "web") return;

    // 2.1 COLD START HANDLER (App opened from killed state by tapping notification)
    Notifications.getLastNotificationResponseAsync().then((response) => {
      routeToMissionScreen(response);
    });

    // 2.2 FOREGROUND LISTENER (Alert arrived while user is active in app)
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Foreground notification:", notification.request.content);
      });

    // 2.3 RESPONSE LISTENER (User tapped banner in system tray from foreground/background)
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        routeToMissionScreen(response);
      });

    // 2.4 CLEANUP SUBSCRIPTIONS (Prevent memory leaks)
    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#09090b" },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="local" />
      <Stack.Screen name="push" />
    </Stack>
  );
}
