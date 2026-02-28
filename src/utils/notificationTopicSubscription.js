import { topicMap } from "constants";
import messaging from "@react-native-firebase/messaging";

const handleTopicAction = (userTypeId, action) => {
  const topic = topicMap(userTypeId);

  if (topic) {
    const actionFunction =
      action === "subscribe"
        ? messaging().subscribeToTopic(topic)
        : messaging().unsubscribeFromTopic(topic);
    return actionFunction;
  }

  return Promise.resolve(); // Return a resolved promise if userTypeId doesn't match any case.
};

export const subscribeTopicForNotification = (resultData) => {
  const userTypeId = resultData?.data?.userTypeId?.toString();
  return handleTopicAction(userTypeId, "subscribe");
};

export const unSubscribeTopicForNotification = (userTypeId) =>
  handleTopicAction(userTypeId, "unsubscribe");
