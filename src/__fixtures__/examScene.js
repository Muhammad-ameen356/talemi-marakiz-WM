export const EXAM_TEHSIL_HEADING_ARR = ["number", "tehsil", "madaris_count", "download_data"];
export const EXAM_TEHSIL_KEYS = ["serverId", "value", "madaris_count", "ICON"];

export const SCHOOL_HEADING_ARR = ["number", "date", "teacher"];

export const EXAM_ACTIVITY_DATA = [
  {
    id: 1,
    title: "پہلا امتحان",
  },
  {
    id: 2,
    title: "دوسرا امتحان",
  },
  {
    id: 3,
    title: "تیسرا امتحان",
  },
  {
    id: 4,
    title: "چوتھا امتحان",
  },
  {
    id: 5,
    title: "پانچواں امتحان",
  },
  {
    id: 6,
    title: "چھٹا امتحان",
  },
];

export const EXAM_STATUS = {
  ABSENT: "ABSENT",
  PASS: "PASS",
  FAIL: "FAIL",
};

export const EXAM_STATUS_T = {
  [EXAM_STATUS.ABSENT]: "exam_status_absent",
  [EXAM_STATUS.PASS]: "pass",
  [EXAM_STATUS.FAIL]: "fail",
};

export const EXAM_QUESTION_KEYS = {
  islamicKnowledge: "duaNumbers",
  quranQaida: "theoryNumbers",
  islamicTeachings: "namazNumbers",
};

export const EXAM_QUESTION_ALT = {
  quranQaida: "lessonstatusquranoqaida",
  islamicKnowledge: "lessonstatusdeniyaat",
  islamicTeachings: "lessonstatustaleemulislam",
};

export const EXAM_TOTAL_MARKS = {
  quranQaida: 60,
  islamicKnowledge: 20,
  islamicTeachings: 20,
};

export const EXAM_PASSING_MARKS = 70;
