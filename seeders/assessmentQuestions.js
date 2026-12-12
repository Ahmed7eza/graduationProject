const mongoose = require("mongoose");
const AssessmentQuestion = require("../models/assessmentQuestionSchema");
require("dotenv").config();

const questions = [
  {
    questionCode: "P01",
    questionText: "يخاف الطفل من النوم فى الظلام بسبب الاحلام المخيفه",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 1,
  },
  {
    questionCode: "P02",
    questionText: "يخاف الطفل من الذهاب إلى الاماكن المظلمه ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 2,
  },
  {
    questionCode: "P03",
    questionText: "يخاف الطفل من الجلوس فى الاماكن المظلمه بمفرده ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 3,
  },
  {
    questionCode: "P04",
    questionText: "يخاف الطفل من النوم فى مكان مظلم بشده ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 4,
  },
  {
    questionCode: "P05",
    questionText: "يخاف الطفل من الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 5,
  },
  {
    questionCode: "P06",
    questionText:
      "يجب ان يكون هناك نور شديد فى الغرفه حتى يتمكن الطفل من دخول الغرفه ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 6,
  },
  {
    questionCode: "P07",
    questionText: "نوم الطفل مضطرب بسبب الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 7,
  },
  {
    questionCode: "P08",
    questionText: "يصرخ الطفل عند انقطاع الكهرباء ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 8,
  },
  {
    questionCode: "P09",
    questionText:
      "يبكى الطفل عند انقطاع الكهرباء وقت النوم ولا ينام بل يتجادل مع احد ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 9,
  },
  {
    questionCode: "P10",
    questionText: "يخاف  من الظلال فى الغرفه أثناء الظلام  ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 10,
  },
  {
    questionCode: "P11",
    questionText: "يخاف عند سماع صوت خبط وطرق فى الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 11,
  },
  {
    questionCode: "P12",
    questionText: "يخاف لى الذهاب للنوم فى الظلام",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 12,
  },
  {
    questionCode: "P13",
    questionText: "يشعر بالقلق فى الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 13,
  },
  {
    questionCode: "P14",
    questionText:
      "يخاف الطفل من حدوث امر مؤذى له او خطر له  اثناء انقطاع الكهرباء ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 14,
  },
  {
    questionCode: "P15",
    questionText: "يخاف ويتخيل وجود اشباح فى الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 15,
  },
  {
    questionCode: "P16",
    questionText: "يشعر ان احد سوف يؤذيه فى الظلام",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 16,
  },
  {
    questionCode: "P17",
    questionText:
      "يخاف الطفل من حدوث امر مؤذى له او خطر له  اثناء انقطاع الكهرباء",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 17,
  },
  {
    questionCode: "P18",
    questionText: "يخاف من الحشرات او الحيوانات الى قد تظهر في الليل",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 18,
  },
  {
    questionCode: "P19",
    questionText:
      "يشعر الخوف من البقاء وحده فى المنزل بقى الليل او عند انقطاع الكهرباء ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 19,
  },
  {
    questionCode: "P20",
    questionText: "يخشى الطفل من دخول شخص غريب المنزل فى الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 20,
  },
  {
    questionCode: "P21",
    questionText: "يخاف من وجود شخص غريب داخل المنزل فى الليل او الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 21,
  },
  {
    questionCode: "P22",
    questionText: "يخاف الطفل من الصور او القصص الخياليه قبل النوم ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 22,
  },
  {
    questionCode: "P23",
    questionText: "يخاف الطفل من وجود أشباح او كائنات مخيفه أثناء الظلام",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 23,
  },
  {
    questionCode: "P24",
    questionText: "يعتقد ان هناك كائنات مخيفه داخل غرفته ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 24,
  },
  {
    questionCode: "P25",
    questionText:
      "يتخيل الطفل وجود شخصيات مخيفه أو خياليه أثناء الظلام او الليل ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 25,
  },
  {
    questionCode: "P26",
    questionText: "يخاف  من الاشباح او الكائنات الخياليه أثناء الظلام او الليل",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 26,
  },
  {
    questionCode: "P27",
    questionText: "يختيل ان فى الظلام قد يحدث شئ مؤذى لاحد الوالدين ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 27,
  },
  {
    questionCode: "P28",
    questionText: "يطلب الطفل وجود أحد الوالدين بجانبه حتى يستطيع النوم ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 28,
  },
  {
    questionCode: "P29",
    questionText:
      "يشعر الطفل بالخوف عند الذهاب إلى النوم بسبب الليل او الظلام ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 29,
  },
  {
    questionCode: "P30",
    questionText: "يخاف من الظل والاشكال التى يراها فى الليل ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 30,
  },
  {
    questionCode: "P31",
    questionText:
      "يتخيل الطفل حدوث اشياء مخيفه أثناء انقطاع الكهرباء او وجوده فى الظلام  ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 31,
  },
  {
    questionCode: "P32",
    questionText: "يشعر بالقلق عندما يستيقظ ليلا ويجد المكان مظلم ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 32,
  },
  {
    questionCode: "P33",
    questionText: "ينزعج عند سماع اصوات غير مألوفه الليل ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 33,
  },
  {
    questionCode: "P34",
    questionText: "يشعر الطفل بالخوف عندما تنطفى أنوار الغرفه ",
    options: [
      { text: "لايحدث مطلقا", score: 0 },
      { text: "يحدث احيانا", score: 1 },
      { text: "يحدث غالبا", score: 2 },
      { text: "يحدث دائما", score: 3 },
    ],
    order: 34,
  },
];

const seedQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    const operations = questions.map((question) => ({
      updateOne: {
        filter: { questionCode: question.questionCode },
        update: { $set: question },
        upsert: true,
      },
    }));

    await AssessmentQuestion.bulkWrite(operations);

    console.log("Assessment questions seeded successfully");

    await mongoose.disconnect();
  } catch (error) {
    console.error("Seeding error:", error);
    await mongoose.disconnect();
    process.exitCode = 1;
  }
};

seedQuestions();
