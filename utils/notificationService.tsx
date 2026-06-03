import { useEffect } from 'react';
import { Platform, PermissionsAndroid, AppState } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, { AndroidImportance } from '@notifee/react-native';

/**
 * ✅ Request Permission (Android 13+ + iOS)
 */
export async function requestNotificationPermission() {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
  }

  const authStatus = await messaging().requestPermission();
  console.log('🔐 Permission status:', authStatus);
}

/**
 * ✅ Create Notification Channel (Run Once)
 */
async function createNotificationChannel() {
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
    sound: 'default',
  });
}

/**
 * ✅ Get FCM Token (with AsyncStorage)
 */
export async function getFcmToken(): Promise<string | null> {
  try {
    let token = await AsyncStorage.getItem('fcmToken');

    if (!token) {
      token = await messaging().getToken();
      
      if (token) {
        await AsyncStorage.setItem('fcmToken', token);
        console.log('📌 New FCM Token:', token);
      }
    } else {
      console.log('📌 Existing FCM Token:', token);
    }

    return token;
  } catch (error) {
    console.log('❌ FCM Token Error:', error);
    return null;
  }
}

/**
 * ✅ Main Hook (Call inside App.js)
 */
export function useNotificationSetup() {
  useEffect(() => {
    const init = async () => {
      await requestNotificationPermission();
      await createNotificationChannel();
      await getFcmToken();
    };

    init();

    // 🔔 Foreground listener
    const unsubscribeForeground = messaging().onMessage(
      async remoteMessage => {
        console.log('🔔 Foreground message:', remoteMessage);

        if (AppState.currentState === 'active') {
          await notifee.displayNotification({
            title: remoteMessage?.notification?.title,
            body: remoteMessage?.notification?.body,
            android: {
              channelId: 'default',
              sound: 'default',
            },
          });
        }
      },
    );

    // 🔄 Notification opened (background)
    const unsubscribeOpened = messaging().onNotificationOpenedApp(
      remoteMessage => {
        console.log('🔄 Notification opened:', remoteMessage);
      },
    );

    // 🚀 Opened from quit state
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('🚀 Opened from quit state:', remoteMessage);
        }
      });

    // 🔁 Token refresh
    const unsubscribeToken = messaging().onTokenRefresh(async newToken => {
      console.log('🔁 Token refreshed:', newToken);
      await AsyncStorage.setItem('fcmToken', newToken);
    });

    return () => {
      unsubscribeForeground();
      unsubscribeOpened();
      unsubscribeToken();
    };
  }, []);
}
