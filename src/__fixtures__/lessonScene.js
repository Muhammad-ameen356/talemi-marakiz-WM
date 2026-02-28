const islamicPractices = [];
for (let i = 1; i <= 40; ) {
  islamicPractices.push({ id: i, name: `${i} دعا نمبر` });
  i += 1;
}
export const LIST_ISLAMIC_PRACTICES_ARR = [
  { id: 41, name: "پہلا کلمہ" },
  { id: 42, name: "دوسرا کلمہ" },
  { id: 43, name: "تیسرا کلمہ" },
  { id: 44, name: "چوتھا کلمہ" },
  { id: 45, name: "پانچواں کلمہ" },
  { id: 46, name: "چھٹہ کلمہ" },
  { id: 47, name: " نماز شروع" },
  { id: 48, name: "نماز درمیان" },
  { id: 49, name: "نماز مکمل" },
  ...islamicPractices,
];

export const LIST_ISLAMIC_KNOWLEDGE_ARR = [
  { id: 1, name: "حصہ اول" },
  { id: 2, name: "حصہ دوم" },
  { id: 3, name: "حصہ سوم" },
  { id: 4, name: "حصہ چہارم" },
];
export const LIST_LEVEL_ARR = [
  { id: 1, name: "شروع" },
  { id: 2, name: "درمیان" },
  { id: 3, name: "آخر" },
];

export const LIST_QUESTION_ARR_ONE = [];
export const LIST_QUESTION_ARR_TWO = [];
export const LIST_QUESTION_ARR_THREE = [];
export const LIST_QUESTION_ARR_FOUR = [];

for (let i = 1; i <= 295; ) {
  if (i <= 55) {
    LIST_QUESTION_ARR_ONE.push({ id: i, name: `سوال نمبر ${i}` });
  }
  if (i <= 101) {
    LIST_QUESTION_ARR_TWO.push({ id: i, name: `سوال نمبر ${i}` });
  }
  if (i <= 233) {
    LIST_QUESTION_ARR_THREE.push({ id: i, name: `سوال نمبر ${i}` });
  }
  if (i <= 295) {
    LIST_QUESTION_ARR_FOUR.push({ id: i, name: `سوال نمبر ${i}` });
  }
  i += 1;
}

export const LIST_QURAN_O_QAIDA_ARR = [];
for (let i = 1; i <= 16; ) {
  LIST_QURAN_O_QAIDA_ARR.push({ id: i, name: ` تختی نمبر ${i}` });
  i += 1;
}

export const LIST_QURAN = [
  { id: 1, nameOfChapter: "آلم", rukus: 16, name: "۱ آلم" },
  { id: 2, nameOfChapter: "سَيَقُولُ", rukus: 16, name: "۲ سَيَقُولُ" },
  { id: 3, nameOfChapter: "تِلْكَ ٱلْرُّسُلُ", rukus: 17, name: "۳ تِلْكَ ٱلْرُّسُلُ" },
  { id: 4, nameOfChapter: "لَن تَنالوا الْبِرَّ", rukus: 14, name: "۴ لَن تَنالوا الْبِرَّ" },
  { id: 5, nameOfChapter: "وَٱلْمُحْصَنَاتُ", rukus: 17, name: "۵ وَٱلْمُحْصَنَاتُ" },
  { id: 6, nameOfChapter: "لَا يُحِبُّ ٱلله", rukus: 14, name: "۶ لَا يُحِبُّ ٱلله" },
  { id: 7, nameOfChapter: "وَإِذَا سَمِعُوا", rukus: 19, name: "۷ وَإِذَا سَمِعُوا" },
  { id: 8, nameOfChapter: "وَلوْ أَنَّنَا", rukus: 17, name: "۸ وَلوْ أَنَّنَا" },
  { id: 9, nameOfChapter: "قَالَ ٱلْمَلَأُ", rukus: 18, name: "۹ قَالَ ٱلْملَأُ" },
  { id: 10, nameOfChapter: "واعلموا", rukus: 17, name: "۱۰ واعلموا" },
  { id: 11, nameOfChapter: "يَعتذرون", rukus: 16, name: "۱۱ يَعتذرون" },
  { id: 12, nameOfChapter: "وَما مِنْ دَآبَّةٍ", rukus: 16, name: "۱۲ وَما مِنْ دَآبَّةٍ" },
  { id: 13, nameOfChapter: "وَما أُبَرِّئُ", rukus: 19, name: "۱۳ وَما أُبَرِّئُ" },
  { id: 14, nameOfChapter: "رُبما", rukus: 22, name: "۱۴ رُبما" },
  { id: 15, nameOfChapter: "سُبحان ٱلَّذِى", rukus: 21, name: "۱۵ سُبحان ٱلَّذِى" },
  { id: 16, nameOfChapter: "قال أَلم", rukus: 17, name: "۱۶ قال أَلم" },
  { id: 17, nameOfChapter: "ٱقترب لِلنَّاسِ", rukus: 17, name: "۱۷ ٱقترب لِلنَّاسِ" },
  { id: 18, nameOfChapter: "قَد أَفلح", rukus: 17, name: "۱۸ قَد أَفلح" },
  { id: 19, nameOfChapter: "وَقال ٱلَّذِين", rukus: 19, name: "۱۹ وَقال ٱلَّذِين" },
  { id: 20, nameOfChapter: "أَمَّن خَلقَ", rukus: 16, name: "۲۰ أَمَّن خَلقَ" },
  { id: 21, nameOfChapter: "أُتل مَاأُوحِى", rukus: 19, name: "۲۱ أُتل مَاأُوحِى" },
  { id: 22, nameOfChapter: "وَمن يَّقنت", rukus: 18, name: "۲۲ وَمن يَّقنت" },
  { id: 23, nameOfChapter: "وَمآ لي", rukus: 17, name: "۲۳ وَمآ لي" },
  { id: 24, nameOfChapter: "فَمن أَظلم", rukus: 19, name: "۲۴ فَمن أَظلم" },
  { id: 25, nameOfChapter: "إِليه يُرَدُّ", rukus: 20, name: "۲۵ إِليه يُرَدُّ" },
  { id: 26, nameOfChapter: "حم", rukus: 18, name: "۲۶ حم" },
  { id: 27, nameOfChapter: "قال فَما خَطبكم", rukus: 20, name: "۲۷ قال فَما خَطبكم" },
  { id: 28, nameOfChapter: "قَد سَمِع ٱلله", rukus: 20, name: "۲۸ قَد سَمِع ٱلله" },
  { id: 29, nameOfChapter: "تَبارك ٱلَّذِى", rukus: 22, name: "۲۹ تَبارك ٱلَّذِى" },
  { id: 30, nameOfChapter: "عَمّ", rukus: 39, name: "۳۰ عَمّ" },
];

export const TAB_HEADINGS_ARR = [
  { id: 1, tabTextColor: "black", name: "all", classId: "all" },
  { id: 2, tabTextColor: "black", name: "hafiz", classId: "1" },
  { id: 3, tabTextColor: "black", name: "nazra", classId: "2" },
  { id: 4, tabTextColor: "black", name: "qaida", classId: "3" },
  { id: 5, tabTextColor: "black", name: "girdan", classId: "4" },
];

export const RUKU_LIST = [
  { id: 1, value: 1, name: "رکوع ۱" },
  { id: 2, value: 2, name: "رکوع ۲" },
  { id: 3, value: 3, name: "رکوع ۳" },
  { id: 4, value: 4, name: "رکوع ۴" },
  { id: 5, value: 5, name: "رکوع ۵" },
  { id: 6, value: 6, name: "رکوع ۶" },
  { id: 7, value: 7, name: "رکوع ۷" },
  { id: 8, value: 8, name: "رکوع ۸" },
  { id: 9, value: 9, name: "رکوع ۹" },
  { id: 10, value: 10, name: "رکوع ۱۰" },
  { id: 11, value: 11, name: "رکوع ۱۱" },
  { id: 12, value: 12, name: "رکوع ۱۲" },
  { id: 13, value: 13, name: "رکوع ۱۳" },
  { id: 14, value: 14, name: "رکوع ۱۴" },
  { id: 15, value: 15, name: "رکوع ۱۵" },
  { id: 16, value: 16, name: "رکوع ۱۶" },
  { id: 17, value: 17, name: "رکوع ۱۷" },
  { id: 18, value: 18, name: "رکوع ۱۸" },
  { id: 19, value: 19, name: "رکوع ۱۹" },
  { id: 20, value: 20, name: "رکوع ۲۰" },
  { id: 21, value: 21, name: "رکوع ۲۱" },
  { id: 22, value: 22, name: "رکوع ۲۲" },
  { id: 23, value: 23, name: "رکوع ۲۳" },
  { id: 24, value: 24, name: "رکوع ۲۴" },
  { id: 25, value: 25, name: "رکوع ۲۵" },
  { id: 26, value: 26, name: "رکوع ۲۶" },
  { id: 27, value: 27, name: "رکوع ۲۷" },
  { id: 28, value: 28, name: "رکوع ۲۸" },
  { id: 29, value: 29, name: "رکوع ۲۹" },
  { id: 30, value: 30, name: "رکوع ۳۰" },
  { id: 31, value: 31, name: "رکوع ۳۱" },
  { id: 32, value: 32, name: "رکوع ۳۲" },
  { id: 33, value: 33, name: "رکوع ۳۳" },
  { id: 34, value: 34, name: "رکوع ۳۴" },
  { id: 35, value: 35, name: "رکوع ۳۵" },
  { id: 36, value: 36, name: "رکوع ۳۶" },
  { id: 37, value: 37, name: "رکوع ۳۷" },
  { id: 38, value: 38, name: "رکوع ۳۸" },
  { id: 39, value: 39, name: "رکوع ۳۹" },
];

export const LESSON_FORM_FIELDS = ({
  control,
  errors,
  t,
  classId,
  filterData,
  rukuList,
  questionNumberList,
  handleQaidaChange,
  handleIslamicKnowledgeChange,
}) => {
  const isClass1Or2Or4 = classId === "1" || classId === "2" || classId === "4";
  const commonProps = {
    control,
    errors,
    component: "DropDown",
    labelKey: "name",
    valueKey: "name",
    placeholder: t("ok"),
    rules: {
      required: { value: true, message: "Require" },
    },
  };
  return [
    {
      id: 1,
      name: "qaida",
      data: isClass1Or2Or4 ? LIST_QURAN : LIST_QURAN_O_QAIDA_ARR,
      label: isClass1Or2Or4 ? t("quran") : t("qaida"),
      defaultValue: filterData?.qaida || null,
      onChangeFunction: handleQaidaChange,
      ...commonProps,
    },
    {
      id: 2,
      name: "level",
      data: isClass1Or2Or4 ? rukuList : LIST_LEVEL_ARR,
      label: t("level"),
      defaultValue: filterData?.level || null,
      ...commonProps,
    },
    {
      id: 3,
      name: "islamic_practices",
      data: LIST_ISLAMIC_PRACTICES_ARR,
      label: t("islamic_practices"),
      defaultValue: filterData?.islamic_practices || null,
      ...commonProps,
    },
    {
      id: 4,
      name: "islamic_knowledge",
      data: LIST_ISLAMIC_KNOWLEDGE_ARR,
      label: t("islamic_knowledge"),
      defaultValue: filterData?.islamic_knowledge || null,
      onChangeFunction: handleIslamicKnowledgeChange,
      ...commonProps,
    },
    {
      id: 5,
      name: "question_number",
      data: questionNumberList,
      label: t("question_number"),
      defaultValue: filterData?.question_number || null,
      ...commonProps,
    },
  ];
};

export const TABLE_HEADINGS = ["number", "name", "lesson_status"];
export const LESSON_TABLE_HEADER = ["number", "lesson_status_date", ""];
export const SUBJECT = ["Qurano Qaida", "Islamic Practices", "Islamic Knowledge"];
