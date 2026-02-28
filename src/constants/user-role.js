const USER_ROLE = {
  NIGRAN: "1",
  TEACHER: "2",
  MARKIZ_NIGRAN: "3",
  SUPER_ADMIN: "4",
};

export const NOTIFICATION_TOPIC_BY_ROLE = {
  NIGRAN: "nigran",
  TEACHER: "teacher",
  MARKIZ_NIGRAN: "markaz-nigran",
};

export const topicMap = (userTypeId) => {
  const { NIGRAN, MARKIZ_NIGRAN, TEACHER } = NOTIFICATION_TOPIC_BY_ROLE;
  const topic = {
    [USER_ROLE.NIGRAN]: NIGRAN,
    [USER_ROLE.TEACHER]: TEACHER,
    [USER_ROLE.MARKIZ_NIGRAN]: MARKIZ_NIGRAN,
  };

  return topic[userTypeId];
};

export const USER_FORM_ID = {
  NIGRAN: "2",
  MARKIZ_NIGRAN: "3",
};

export default USER_ROLE;
