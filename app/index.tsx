import * as Notifications from "expo-notifications";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { usePushNotifications } from "../usePushNotifications";

export default function Index() {
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);

  const url = "https://admin.closefriendmyanmar.com";
  // const url = 'https://tbalmm-001-site1.jtempurl.com';

  const { expoPushToken } = usePushNotifications();
  const lastNotificationResponse = Notifications.useLastNotificationResponse();

  useEffect(() => {
    if (
      lastNotificationResponse &&
      lastNotificationResponse.notification.request.content.data?.url &&
      lastNotificationResponse.actionIdentifier ===
        Notifications.DEFAULT_ACTION_IDENTIFIER
    ) {
      const targetUrl =
        lastNotificationResponse.notification.request.content.data.url;

      webViewRef.current?.injectJavaScript(
        `window.location.href = '${targetUrl}';`,
      );
    }
  }, [lastNotificationResponse]);

  useEffect(() => {
    const onBackPress = () => {
      if (webViewRef.current && canGoBack) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    };
    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress,
    );
    return () => subscription.remove();
  }, [canGoBack]);

  return (
    <>
      {/* ✅ PROFESSIONAL STATUS BAR */}
      <StatusBar style="light" backgroundColor="#0f172a" />

      <SafeAreaView style={styles.container}>
        <WebView
          ref={webViewRef}
          source={{ uri: url }}
          userAgent={
            Platform.OS === "android"
              ? "CFMCustomApp-Android"
              : "CFMCustomApp-iOS"
          }
          startInLoadingState
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" />
            </View>
          )}
          javaScriptEnabled
          domStorageEnabled
          originWhitelist={["*"]}
          mixedContentMode="always"
          onNavigationStateChange={(navState) =>
            setCanGoBack(navState.canGoBack)
          }
          style={styles.webview}
        />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a", // ✅ matches status bar
  },
  webview: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
