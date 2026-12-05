const mongoose = require("mongoose");
const AssessmentQuestion = require("../models/assessmentQuestionSchema");
require("dotenv").config();

const questions = [
  {
    questionCode: "P01",
    questionText:
      "يظهر طفلي خوفا واضحا عندما يدخل مكانا منخفض الإضاءة أو مظلما",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 1,
  },
  {
    questionCode: "P02",
    questionText: "يطلب وجود شخص بالغ بالقرب منه عندما يكون المكان مظلما",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 2,
  },
  {
    questionCode: "P03",
    questionText:
      "يظهر عليه توتر جسدي أو انفعالي عند إطفاء النور أو انخفاض الإضاءة",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 3,
  },
  {
    questionCode: "P04",
    questionText: "يتحدث عن احتمالات مخيفة أو أشياء يتخيل وجودها في الظلام",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 4,
  },
  {
    questionCode: "P05",
    questionText: "يفسر الأصوات العادية في الظلام على أنها علامة على وجود خطر",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 5,
  },
  {
    questionCode: "P06",
    questionText:
      "يستمر في التفكير أو الحديث عم مخاوف مرتبطة بالظلام بد انتهاء الموقف",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 6,
  },
  {
    questionCode: "P07",
    questionText: "يرفض دخول مكان مظلم أو يطلب من شخص مرافقته",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 7,
  },
  {
    questionCode: "P08",
    questionText: "يتحنب أنشطة أو أماكن بسبب احتمال وجود الظلام",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 8,
  },
  {
    questionCode: "P09",
    questionText:
      "يطلب تشغيل الإضاءة أو إبقاء مصدر ضوء بصورة متكررة للشعور بالأمان",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 9,
  },
  {
    questionCode: "P10",
    questionText:
      "يتأخر في النوم أو يحتاج إلى ترتيبات إضافية بسبب خوفه من الظلام",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 10,
  },
  {
    questionCode: "P11",
    questionText: "يستيقظ أو ينادي أحد أفراد الأسره ليلا بسبب خوفه من الظلام",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 11,
  },
  {
    questionCode: "P12",
    questionText: "يؤثر خوفه من الظلام قي استقلاليته أو لعبه أو أنشطته اليومية",
    target: "Parent",
    options: [
      { text: "مطلقا", score: 0 },
      { text: "بعض الشيء", score: 1 },
      { text: "جدا", score: 2 },
    ],
    order: 12,
  },

  {
    questionCode: "C01",
    questionText: "ﻟما المكان يضلم، بتحس إن قلبك بيدق بسرعة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 1,
  },
  {
    questionCode: "C02",
    questionText: "لما بتكون في الضلمة، بتحس إن جسمك مشدود أو إيدك بتترعش؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 2,
  },
  {
    questionCode: "C03",
    questionText: "لما بتكون في الضلمة، بتحس إنك عايز تعيط أو تنادي حد؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 3,
  },
  {
    questionCode: "C04",
    questionText: "لما بتكون في الضلمة، بتحس بضيق في نفسك أو وجع في بطنك؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 4,
  },

  {
    questionCode: "C05",
    questionText: "مجرد ما تعرف إنك هتكون في مكان ضلمة، بتحس بالخوف؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 5,
  },

  {
    questionCode: "C06",
    questionText: "لما المكان يضلم، بتتخيل إن فيه حاجة مخيفة ممكن تظهر؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 6,
  },

  {
    questionCode: "C07",
    questionText: "بتفكر إن ممكن يكون فيه حد أو حاجة مستخبية في الضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 7,
  },

  {
    questionCode: "C08",
    questionText: "الأصوات اللي بتسمعها في الضلمة بتخليك تتخيل إن فيه خطر؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 8,
  },
  {
    questionCode: "C09",
    questionText: "بتفكر إن ممكن تحصل لك حاجة وحشة لمجرد إن المكان ضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 9,
  },
  {
    questionCode: "C10",
    questionText: "بتفضل تفكر في حاجات مخيفة عن الضلمة حتى بعد ما النور يرجع؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 10,
  },
  {
    questionCode: "C11",
    questionText: "بتطلب من حد يفضل معاك أو قريب منك حتى بعد ما النور يرجع؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 11,
  },
  {
    questionCode: "C12",
    questionText: "بتشغل النور أو تطلب من حد يشغله عشان تحس بالأمان؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 12,
  },

  {
    questionCode: "C13",
    questionText: "بترفض تدخل مكان ضلمة لوحدك؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 13,
  },
  {
    questionCode: "C14",
    questionText: "بتيعد عن اللعب أو الأنشطة لو المكان ممكن يكون ضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 14,
  },
  {
    questionCode: "C15",
    questionText: "بتسرع في الخروج من مكان ضلمة لو مفيش حاجة بتخوف فية؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 15,
  },
  {
    questionCode: "C16",
    questionText: "بتحتاج وقت كتير عشان تهدى بعد ما تخاف من الضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 16,
  },
  {
    questionCode: "C17",
    questionText: "بتتأخر في النوم بسبب خوفك من الضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 17,
  },
  {
    questionCode: "C18",
    questionText: "بتصحى من النوم أو تنادي حد بسبب خوف مرتبط بالضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 18,
  },
  {
    questionCode: "C19",
    questionText: "بتسيب حاجة نفسك تعملها أو محتاجها عشان مكانها ضلمة؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 19,
  },
  {
    questionCode: "C20",
    questionText: "خوفك من الضلمة بيمنعك أحيانا من تعمل حاجات بتحبها؟",
    target: "Child",
    options: [
      { text: "لا", score: 0 },
      { text: "اه", score: 1 },
    ],
    order: 20,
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
