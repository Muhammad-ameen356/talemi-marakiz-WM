import messaging from "@react-native-firebase/messaging";
import PushNotification from "react-native-push-notification";

export const notificationListener = () => {
  // Background state notification listener
  messaging().setBackgroundMessageHandler(async (remoteMessage) => remoteMessage);

  // Kill / Quit state notification listener
  messaging().getInitialNotification(async (remoteMessage) => remoteMessage);
};

export const foregroundNotificationListener = () =>
  messaging().onMessage(async (remoteMessage) => {
    const {
      notification: { body, title },
      messageId,
    } = remoteMessage;

    PushNotification.localNotification({
      channelId: "taleemi-marakiz",
      id: messageId,
      message: body,
      title,
      soundName: "default",
      vibrate: true,
      importance: "high",
    });
  });
