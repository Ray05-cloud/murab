import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";

config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL);

const lessons = [
  {
    chapterTitle: "الإعراب",
    content: [
      "الإعراب هو تغيير أواخر الكلم لاختلاف العوامل الداخلة عليها لفظًا أو تقديرًا.",
      "وأقسام الإعراب أربعة: رفع، ونصب، وخفض، وجزم.",
      "فللأسماء من ذلك: الرفع، والنصب، والخفض، ولا جزم فيها.",
      "وللأفعال من ذلك: الرفع، والنصب، والجزم، ولا خفض فيها.",
      "مثال الرفع في الاسم: جاءَ زيدٌ. ومثال النصب: رأيتُ زيدًا. ومثال الخفض: مررتُ بزيدٍ.",
      "مثال الرفع في الفعل: يذهبُ. ومثال النصب: لن يذهبَ. ومثال الجزم: لم يذهبْ.",
    ].join("\n"),
    questions: [
      {
        promptAr: "ما تعريف الإعراب عند النحويين؟",
        promptId: "Apa definisi i'rab menurut ahli nahwu?",
        hint: "Perhatikan akhir kata: apakah ia berubah?",
        explanationAr: "الإعراب هو تغيير أواخر الكلم لاختلاف العوامل الداخلة عليها لفظًا أو تقديرًا.",
        explanationId: "I'rab adalah perubahan akhir kata karena berbeda-beda amil yang masuk padanya, baik secara lafaz maupun perkiraan.",
        choices: [
          { label: "A", textAr: "تغيير أواخر الكلم لاختلاف العوامل", descriptionId: "Perubahan akhir kata karena amil berbeda", isCorrect: true },
          { label: "B", textAr: "تغيير أوائل الكلم لاختلاف المعاني", descriptionId: "Perubahan awal kata karena makna berbeda", isCorrect: false },
          { label: "C", textAr: "زيادة حروف في آخر الكلمة دائمًا", descriptionId: "Selalu menambah huruf di akhir kata", isCorrect: false },
          { label: "D", textAr: "تثبيت آخر الكلمة على حال واحدة", descriptionId: "Akhir kata tetap pada satu keadaan", isCorrect: false },
        ],
      },
      {
        promptAr: "كم أقسام الإعراب؟",
        promptId: "Ada berapa macam i'rab?",
        hint: "Ingat empat istilah utama: rafa', nasab, khafd, jazm.",
        explanationAr: "أقسام الإعراب أربعة: رفع، ونصب، وخفض، وجزم.",
        explanationId: "Macam i'rab ada empat: rafa', nasab, khafd, dan jazm.",
        choices: [
          { label: "A", textAr: "ثلاثة", descriptionId: "Tiga macam", isCorrect: false },
          { label: "B", textAr: "أربعة", descriptionId: "Empat macam", isCorrect: true },
          { label: "C", textAr: "خمسة", descriptionId: "Lima macam", isCorrect: false },
          { label: "D", textAr: "ستة", descriptionId: "Enam macam", isCorrect: false },
        ],
      },
      {
        promptAr: "أيّ الأقسام الآتية لا يدخل الأسماء؟",
        promptId: "Macam i'rab manakah yang tidak masuk ke isim?",
        hint: "Isim punya rafa', nasab, khafd—yang mana yang tidak?",
        explanationAr: "للأسماء الرفع والنصب والخفض ولا جزم فيها، والجزم خاص بالأفعال.",
        explanationId: "Isim menerima rafa', nasab, dan khafd; jazm tidak masuk ke isim karena jazm khusus untuk fi'l.",
        choices: [
          { label: "A", textAr: "الرفع", descriptionId: "Rafa' bisa masuk ke isim", isCorrect: false },
          { label: "B", textAr: "النصب", descriptionId: "Nasab bisa masuk ke isim", isCorrect: false },
          { label: "C", textAr: "الخفض", descriptionId: "Khafd bisa masuk ke isim", isCorrect: false },
          { label: "D", textAr: "الجزم", descriptionId: "Jazm tidak masuk ke isim", isCorrect: true },
        ],
      },
      {
        promptAr: "أيّ الأقسام الآتية لا يدخل الأفعال؟",
        promptId: "Macam i'rab manakah yang tidak masuk ke fi'l?",
        hint: "Fi'l punya rafa', nasab, jazm—mana yang khusus isim?",
        explanationAr: "للأفعال الرفع والنصب والجزم ولا خفض فيها، والخفض خاص بالأسماء.",
        explanationId: "Fi'l menerima rafa', nasab, dan jazm; khafd tidak masuk ke fi'l karena khafd khusus untuk isim.",
        choices: [
          { label: "A", textAr: "الخفض", descriptionId: "Khafd tidak masuk ke fi'l", isCorrect: true },
          { label: "B", textAr: "الجزم", descriptionId: "Jazm bisa masuk ke fi'l", isCorrect: false },
          { label: "C", textAr: "النصب", descriptionId: "Nasab bisa masuk ke fi'l", isCorrect: false },
          { label: "D", textAr: "الرفع", descriptionId: "Rafa' bisa masuk ke fi'l", isCorrect: false },
        ],
      },
      {
        promptAr: "في قولك: «مررتُ بزيدٍ»، ما نوع إعراب كلمة «زيدٍ»؟",
        promptId: "Pada kalimat «مررتُ بزيدٍ», apa jenis i'rab kata «زيدٍ»?",
        hint: "Huruf ba' adalah huruf jar; apa akibatnya pada isim setelahnya?",
        explanationAr: "زيدٍ مجرور بالباء وعلامة جرّه الكسرة الظاهرة على آخره.",
        explanationId: "Kata زيدٍ ber-i'rab khafd karena didahului huruf jar ب, tandanya kasrah yang tampak di akhir kata.",
        choices: [
          { label: "A", textAr: "رفع", descriptionId: "Rafa'—bukan karena ada huruf jar", isCorrect: false },
          { label: "B", textAr: "نصب", descriptionId: "Nasab—bukan karena ada huruf jar", isCorrect: false },
          { label: "C", textAr: "خفض", descriptionId: "Khafd karena didahului huruf jar", isCorrect: true },
          { label: "D", textAr: "جزم", descriptionId: "Jazm—tidak masuk ke isim", isCorrect: false },
        ],
      },
    ],
  },
  {
    chapterTitle: "معرفة علامات الإعراب",
    content: [
      "للرفع أربع علامات: الضمة، والواو، والألف، والنون.",
      "للنصب خمس علامات: الفتحة، والألف، والكسرة، والياء، وحذف النون.",
      "للخفض ثلاث علامات: الكسرة، والياء، والفتحة.",
      "وللجزم علامتان: السكون، والحذف.",
      "فالضمة علامة للرفع في مواضع، منها: الاسم المفرد، وجمع التكسير، وجمع المؤنث السالم، والفعل المضارع الذي لم يتصل بآخره شيء.",
      "والفتحة علامة للنصب في مواضع، منها: الاسم المفرد، وجمع التكسير، والفعل المضارع الذي دخل عليه ناصب ولم يتصل بآخره شيء.",
      "والكسرة علامة للخفض في مواضع، منها: الاسم المفرد المنصرف، وجمع التكسير المنصرف، وجمع المؤنث السالم.",
      "والسكون علامة للجزم في الفعل المضارع الصحيح الآخر الذي لم يتصل بآخره شيء.",
    ].join("\n"),
    questions: [
      {
        promptAr: "كم علامة للرفع؟",
        promptId: "Ada berapa tanda rafa'?",
        hint: "Tanda asli rafa' adalah dhammah; ada tiga tanda cabang lainnya.",
        explanationAr: "للرفع أربع علامات: الضمة، والواو، والألف، والنون.",
        explanationId: "Tanda rafa' ada empat: dhammah, waw, alif, dan nun.",
        choices: [
          { label: "A", textAr: "علامتان", descriptionId: "Dua—ini jumlah tanda jazm", isCorrect: false },
          { label: "B", textAr: "ثلاث علامات", descriptionId: "Tiga—ini jumlah tanda khafd", isCorrect: false },
          { label: "C", textAr: "أربع علامات", descriptionId: "Empat tanda rafa'", isCorrect: true },
          { label: "D", textAr: "خمس علامات", descriptionId: "Lima—ini jumlah tanda nasab", isCorrect: false },
        ],
      },
      {
        promptAr: "ما العلامة الأصلية للرفع في الاسم المفرد؟",
        promptId: "Apa tanda asal rafa' pada isim mufrad?",
        hint: "Lihat contoh: جاءَ زيدٌ.",
        explanationAr: "الضمة علامة للرفع في الاسم المفرد وجمع التكسير وجمع المؤنث السالم والفعل المضارع.",
        explanationId: "Dhammah adalah tanda asal rafa' pada isim mufrad, jamak taksir, jamak muannats salim, dan fi'l mudhari' yang tidak bersambung dengan sesuatu di akhirnya.",
        choices: [
          { label: "A", textAr: "الضمة", descriptionId: "Dhammah—tanda asal rafa'", isCorrect: true },
          { label: "B", textAr: "الفتحة", descriptionId: "Fathah—tanda asal nasab", isCorrect: false },
          { label: "C", textAr: "الكسرة", descriptionId: "Kasrah—tanda asal khafd", isCorrect: false },
          { label: "D", textAr: "السكون", descriptionId: "Sukun—tanda jazm", isCorrect: false },
        ],
      },
      {
        promptAr: "ما العلامة الأصلية للجزم في الفعل المضارع الصحيح الآخر؟",
        promptId: "Apa tanda asal jazm pada fi'l mudhari' shahih akhir?",
        hint: "Bandingkan: يذهبُ (rafa') dengan لم يذهبْ (jazm).",
        explanationAr: "السكون علامة للجزم في الفعل المضارع الصحيح الآخر الذي لم يتصل بآخره شيء.",
        explanationId: "Sukun adalah tanda jazm pada fi'l mudhari' yang shahih akhir dan tidak bersambung dengan sesuatu di akhirnya, seperti لم يذهبْ.",
        choices: [
          { label: "A", textAr: "حذف النون", descriptionId: "Membuang nun—tanda jazm pada af'alul khamsah", isCorrect: false },
          { label: "B", textAr: "السكون", descriptionId: "Sukun—tanda jazm fi'l shahih akhir", isCorrect: true },
          { label: "C", textAr: "الكسرة", descriptionId: "Kasrah—bukan tanda jazm", isCorrect: false },
          { label: "D", textAr: "حذف حرف العلة", descriptionId: "Membuang huruf 'illat—untuk mu'tal akhir", isCorrect: false },
        ],
      },
      {
        promptAr: "كم علامة للنصب؟",
        promptId: "Ada berapa tanda nasab?",
        hint: "Nasab punya tanda paling banyak di antara i'rab lainnya.",
        explanationAr: "للنصب خمس علامات: الفتحة، والألف، والكسرة، والياء، وحذف النون.",
        explanationId: "Tanda nasab ada lima: fathah, alif, kasrah, ya, dan membuang nun.",
        choices: [
          { label: "A", textAr: "ثلاث علامات", descriptionId: "Tiga—ini tanda khafd", isCorrect: false },
          { label: "B", textAr: "أربع علامات", descriptionId: "Empat—ini tanda rafa'", isCorrect: false },
          { label: "C", textAr: "خمس علامات", descriptionId: "Lima tanda nasab", isCorrect: true },
          { label: "D", textAr: "علامتان", descriptionId: "Dua—ini tanda jazm", isCorrect: false },
        ],
      },
      {
        promptAr: "الكسرة علامة للخفض في أيّ المواضع الآتية؟",
        promptId: "Kasrah menjadi tanda khafd pada posisi manakah di bawah ini?",
        hint: "Pikirkan isim mufrad yang munsharif dan jamak taksir munsharif.",
        explanationAr: "الكسرة علامة للخفض في ثلاثة مواضع: الاسم المفرد المنصرف، وجمع التكسير المنصرف، وجمع المؤنث السالم.",
        explanationId: "Kasrah menjadi tanda khafd pada tiga tempat: isim mufrad munsharif, jamak taksir munsharif, dan jamak muannats salim.",
        choices: [
          { label: "A", textAr: "جمع المؤنث السالم", descriptionId: "Benar—salah satu tempat kasrah sebagai tanda khafd", isCorrect: true },
          { label: "B", textAr: "الأفعال الخمسة", descriptionId: "Af'alul khamsah tidak ber-i'rab khafd", isCorrect: false },
          { label: "C", textAr: "الفعل المضارع الصحيح الآخر", descriptionId: "Fi'l tidak ber-i'rab khafd", isCorrect: false },
          { label: "D", textAr: "الأسماء الخمسة", descriptionId: "Asmaul khamsah khafd-nya dengan ya", isCorrect: false },
        ],
      },
    ],
  },
  {
    chapterTitle: "الأفعال",
    content: [
      "الأفعال ثلاثة: ماضٍ، ومضارع، وأمر.",
      "فالماضي مفتوح الآخر أبدًا، نحو: ذهبَ، جلسَ، كتبَ.",
      "والأمر مجزوم أبدًا، نحو: اذهبْ، اجلسْ، اكتبْ.",
      "والمضارع ما كان في أوله إحدى الزوائد الأربع التي يجمعها قولك: «أنيتُ» وهي الهمزة والنون والياء والتاء.",
      "والمضارع مرفوع أبدًا حتى يدخل عليه ناصب أو جازم.",
      "من النواصب: أنْ، ولنْ، وإذنْ، وكيْ. ومن الجوازم: لمْ، ولما، ولام الأمر، ولا الناهية.",
    ].join("\n"),
    questions: [
      {
        promptAr: "إلى كم قسم ينقسم الفعل؟",
        promptId: "Fi'l terbagi menjadi berapa bagian?",
        hint: "Ada fi'l untuk masa lalu, sekarang/akan datang, dan perintah.",
        explanationAr: "الأفعال ثلاثة: ماضٍ، ومضارع، وأمر، نحو: ذهبَ، يذهبُ، اذهبْ.",
        explanationId: "Fi'l terbagi tiga: madhi (lampau), mudhari' (sekarang/akan datang), dan amr (perintah).",
        choices: [
          { label: "A", textAr: "قسمان", descriptionId: "Dua—kurang lengkap", isCorrect: false },
          { label: "B", textAr: "ثلاثة أقسام", descriptionId: "Tiga: madhi, mudhari', amr", isCorrect: true },
          { label: "C", textAr: "أربعة أقسام", descriptionId: "Empat—terlalu banyak", isCorrect: false },
          { label: "D", textAr: "خمسة أقسام", descriptionId: "Lima—tidak tepat", isCorrect: false },
        ],
      },
      {
        promptAr: "ما حكم آخر الفعل الماضي؟",
        promptId: "Bagaimana hukum akhir fi'l madhi?",
        hint: "Lihat contoh: ذهبَ، كتبَ، جلسَ.",
        explanationAr: "الفعل الماضي مفتوح الآخر أبدًا، مثل: ذهبَ وكتبَ.",
        explanationId: "Fi'l madhi selalu fathah akhirnya, seperti ذهبَ dan كتبَ.",
        choices: [
          { label: "A", textAr: "مجزوم أبدًا", descriptionId: "Ini hukum fi'l amr", isCorrect: false },
          { label: "B", textAr: "مرفوع أبدًا", descriptionId: "Tidak selalu; ada juga yang mabni lain", isCorrect: false },
          { label: "C", textAr: "مفتوح الآخر أبدًا", descriptionId: "Selalu fathah akhirnya", isCorrect: true },
          { label: "D", textAr: "منصوب أبدًا", descriptionId: "Tidak tepat untuk fi'l madhi", isCorrect: false },
        ],
      },
      {
        promptAr: "ما الحروف التي تكون في أول الفعل المضارع؟",
        promptId: "Huruf apa saja yang ada di awal fi'l mudhari'?",
        hint: "Dikumpulkan dalam kata «أنيتُ».",
        explanationAr: "الفعل المضارع ما كان في أوله إحدى الزوائد الأربع: الهمزة والنون والياء والتاء، ويجمعها «أنيتُ».",
        explanationId: "Fi'l mudhari' diawali salah satu dari empat huruf tambahan: hamzah, nun, ya, ta (terkumpul dalam أنيتُ).",
        choices: [
          { label: "A", textAr: "الهمزة والنون والياء والتاء", descriptionId: "Empat huruf mudhara'ah (أنيتُ)", isCorrect: true },
          { label: "B", textAr: "الألف والواو والياء", descriptionId: "Ini huruf 'illat/mad", isCorrect: false },
          { label: "C", textAr: "الباء والتاء والثاء", descriptionId: "Bukan huruf mudhara'ah", isCorrect: false },
          { label: "D", textAr: "السين وسوف وقد", descriptionId: "Ini sebagian tanda/huruf, bukan huruf awal mudhari'", isCorrect: false },
        ],
      },
      {
        promptAr: "أيّ كلمة من الآتية فعل أمر؟",
        promptId: "Kata manakah di bawah ini yang merupakan fi'l amr?",
        hint: "Fi'l amr adalah perintah; lihat bentuk akhirnya.",
        explanationAr: "فعل الأمر مجزوم أبدًا، مثل: اذهبْ، اجلسْ، اكتبْ.",
        explanationId: "Fi'l amr selalu majzum; contohnya اذهبْ (pergilah).",
        choices: [
          { label: "A", textAr: "ذهبَ", descriptionId: "Fi'l madhi", isCorrect: false },
          { label: "B", textAr: "يذهبُ", descriptionId: "Fi'l mudhari'", isCorrect: false },
          { label: "C", textAr: "اذهبْ", descriptionId: "Fi'l amr", isCorrect: true },
          { label: "D", textAr: "ذاهبٌ", descriptionId: "Isim fa'il, bukan fi'l", isCorrect: false },
        ],
      },
      {
        promptAr: "أيّ الآتي من نواصب الفعل المضارع؟",
        promptId: "Manakah di bawah ini yang termasuk amil nasab untuk fi'l mudhari'?",
        hint: "Ingat: أنْ، لنْ، إذنْ، كيْ.",
        explanationAr: "من نواصب الفعل المضارع: أنْ، ولنْ، وإذنْ، وكيْ، نحو: أريدُ أنْ أذهبَ.",
        explanationId: "Di antara amil nasab fi'l mudhari' adalah أنْ, لنْ, إذنْ, كيْ. Contoh: لن يذهبَ.",
        choices: [
          { label: "A", textAr: "لمْ", descriptionId: "لمْ adalah amil jazm", isCorrect: false },
          { label: "B", textAr: "لنْ", descriptionId: "لنْ adalah amil nasab", isCorrect: true },
          { label: "C", textAr: "قدْ", descriptionId: "قد bukan amil nasab/jazm", isCorrect: false },
          { label: "D", textAr: "لا الناهية", descriptionId: "لا الناهية adalah amil jazm", isCorrect: false },
        ],
      },
    ],
  },
  {
    chapterTitle: "مرفوعات الأسماء",
    content: [
      "المرفوعات سبعة، وهي: الفاعل، والمفعول الذي لم يُسمَّ فاعله، والمبتدأ، وخبره، واسم كان وأخواتها، وخبر إنّ وأخواتها، والتابع للمرفوع وهو أربعة أشياء: النعت، والعطف، والتوكيد، والبدل.",
      "فالأصل في الاسم المرفوع أن يكون مرفوعًا بالضمة.",
      "نحو: قامَ زيدٌ، فالفاعل مرفوع. ونحو: زيدٌ قائمٌ، فالمبتدأ والخبر مرفوعان.",
      "وسيتكلم المصنف على كل واحد من هذه المرفوعات في أبواب مستقلة.",
    ].join("\n"),
    questions: [
      {
        promptAr: "كم عدد المرفوعات من الأسماء؟",
        promptId: "Berapa jumlah isim yang di-rafa'-kan?",
        hint: "Al-Ajurrumiyyah menyebut tujuh.",
        explanationAr: "المرفوعات سبعة: الفاعل، ونائب الفاعل، والمبتدأ، والخبر، واسم كان وأخواتها، وخبر إن وأخواتها، والتابع للمرفوع.",
        explanationId: "Isim marfu' ada tujuh: fa'il, naibul fa'il, mubtada, khabar, isim kana dan saudaranya, khabar inna dan saudaranya, serta tabi' lil-marfu'.",
        choices: [
          { label: "A", textAr: "خمسة", descriptionId: "Lima—kurang", isCorrect: false },
          { label: "B", textAr: "ستة", descriptionId: "Enam—kurang", isCorrect: false },
          { label: "C", textAr: "سبعة", descriptionId: "Tujuh macam", isCorrect: true },
          { label: "D", textAr: "ثمانية", descriptionId: "Delapan—terlalu banyak", isCorrect: false },
        ],
      },
      {
        promptAr: "أيّ الآتي من المرفوعات؟",
        promptId: "Manakah di bawah ini yang termasuk isim marfu'?",
        hint: "Coba ingat tujuh marfu'at.",
        explanationAr: "من المرفوعات: الفاعل، والمبتدأ، والخبر، ونائب الفاعل، وغيرها. أما المفعول به فهو من المنصوبات.",
        explanationId: "Fa'il termasuk marfu'at. Mafdul bih termasuk mansubat, bukan marfu'at.",
        choices: [
          { label: "A", textAr: "المفعول به", descriptionId: "Maf'ul bih—mansub", isCorrect: false },
          { label: "B", textAr: "الفاعل", descriptionId: "Fa'il—marfu'", isCorrect: true },
          { label: "C", textAr: "المجرور بحرف الجر", descriptionId: "Majrur—bukan marfu'", isCorrect: false },
          { label: "D", textAr: "الحال", descriptionId: "Hal—mansub", isCorrect: false },
        ],
      },
      {
        promptAr: "ما التابع للمرفوع الذي يُذكر في المرفوعات؟",
        promptId: "Tabi' lil-marfu' apa saja yang disebut dalam marfu'at?",
        hint: "Ada empat: na'at, 'athaf, taukid, badal.",
        explanationAr: "التابع للمرفوع أربعة أشياء: النعت، والعطف، والتوكيد، والبدل.",
        explanationId: "Tabi' yang ikut marfu' ada empat: na'at, 'athaf, taukid, dan badal—mereka ikut i'rab kata yang diikutinya.",
        choices: [
          { label: "A", textAr: "النعت والعطف والتوكيد والبدل", descriptionId: "Empat tawabi' yang ikut marfu'", isCorrect: true },
          { label: "B", textAr: "الفاعل والمفعول به", descriptionId: "Bukan tawabi'", isCorrect: false },
          { label: "C", textAr: "المبتدأ والخبر فقط", descriptionId: "Ini marfu'at tapi bukan tawabi' empat itu", isCorrect: false },
          { label: "D", textAr: "الحال والتمييز", descriptionId: "Ini mansubat", isCorrect: false },
        ],
      },
      {
        promptAr: "في جملة «زيدٌ قائمٌ»، ما إعراب «زيدٌ» و«قائمٌ»؟",
        promptId: "Pada kalimat «زيدٌ قائمٌ», apa i'rab «زيدٌ» dan «قائمٌ»?",
        hint: "Kalimat nominal dimulai dengan mubtada dan khabar.",
        explanationAr: "زيدٌ مبتدأ مرفوع، وقائمٌ خبر مرفوع، وكلاهما من المرفوعات.",
        explanationId: "زيدٌ adalah mubtada marfu' dan قائمٌ adalah khabar marfu'; keduanya termasuk marfu'at.",
        choices: [
          { label: "A", textAr: "مرفوعان", descriptionId: "Keduanya marfu'", isCorrect: true },
          { label: "B", textAr: "منصوبان", descriptionId: "Bukan mansub", isCorrect: false },
          { label: "C", textAr: "مجروران", descriptionId: "Bukan majrur", isCorrect: false },
          { label: "D", textAr: "الأول مرفوع والثاني منصوب", descriptionId: "Khabar mubtada juga marfu'", isCorrect: false },
        ],
      },
      {
        promptAr: "ما العلامة الأصلية لرفع الأسماء؟",
        promptId: "Apa tanda asal rafa' pada isim?",
        hint: "Lihat contoh زيدٌ—harakat akhirnya apa?",
        explanationAr: "الأصل في الاسم المرفوع أن يكون مرفوعًا بالضمة، نحو: جاءَ زيدٌ.",
        explanationId: "Tanda asal isim marfu' adalah dhammah, seperti pada زيدٌ dalam جاءَ زيدٌ.",
        choices: [
          { label: "A", textAr: "الفتحة", descriptionId: "Fathah tanda nasab", isCorrect: false },
          { label: "B", textAr: "الكسرة", descriptionId: "Kasrah tanda khafd", isCorrect: false },
          { label: "C", textAr: "الضمة", descriptionId: "Dhammah tanda asal rafa'", isCorrect: true },
          { label: "D", textAr: "السكون", descriptionId: "Sukun tanda jazm/bina", isCorrect: false },
        ],
      },
    ],
  },
  {
    chapterTitle: "الفاعل",
    content: [
      "الفاعل هو الاسم المرفوع المذكور قبله فعله.",
      "وهو على قسمين: ظاهر، ومضمر.",
      "فالظاهر نحو قولك: قامَ زيدٌ، ويقومُ زيدٌ، وقامَ الزيدانِ، ويقومُ الزيدونَ، وقامَ الرجالُ، وقامتْ هندٌ، وتقومُ هندٌ، وقامتِ الهندانِ، وتقومُ الهندانِ، وقامتِ الهنداتُ، وتقومُ الهنداتُ، وقامَ أخوكَ، ويقومُ أخوكَ، وما أشبه ذلك.",
      "والمضمر نحو قولك: ضربتُ، وضربنا، وضربتَ، وضربتِ، وضربتما، وضربتم، وضربتنَّ، وضربَ، وضربتْ، وضربا، وضربوا، وضربنَ.",
      "فالفاعل لا يكون إلا مرفوعًا، وعلامة رفعه الضمة أو ما ناب عنها.",
    ].join("\n"),
    questions: [
      {
        promptAr: "ما تعريف الفاعل؟",
        promptId: "Apa definisi fa'il?",
        hint: "Fa'il disebut setelah fi'l dan ber-i'rab marfu'.",
        explanationAr: "الفاعل هو الاسم المرفوع المذكور قبله فعله، نحو: قامَ زيدٌ.",
        explanationId: "Fa'il adalah isim marfu' yang disebutkan sebelumnya fi'il-nya, seperti زيدٌ dalam قامَ زيدٌ.",
        choices: [
          { label: "A", textAr: "الاسم المرفوع المذكور قبله فعله", descriptionId: "Isim marfu' setelah fi'il-nya disebut", isCorrect: true },
          { label: "B", textAr: "الاسم المنصوب المذكور قبله فعله", descriptionId: "Mansub—itu bukan fa'il", isCorrect: false },
          { label: "C", textAr: "الاسم المجرور بحرف الجر", descriptionId: "Majrur dengan huruf jar", isCorrect: false },
          { label: "D", textAr: "الفعل الذي يدل على الأمر", descriptionId: "Itu definisi fi'l amr", isCorrect: false },
        ],
      },
      {
        promptAr: "إلى كم قسم ينقسم الفاعل؟",
        promptId: "Fa'il terbagi menjadi berapa bagian?",
        hint: "Bisa terlihat jelas (zahir) atau tersimpan (mudmar).",
        explanationAr: "الفاعل قسمان: ظاهر ومضمر. فالظاهر نحو: قامَ زيدٌ، والمضمر نحو: ضربتُ.",
        explanationId: "Fa'il terbagi dua: zahir (tampak) seperti زيدٌ dalam قامَ زيدٌ, dan mudmar (dhamir) seperti ta dalam ضربتُ.",
        choices: [
          { label: "A", textAr: "قسم واحد", descriptionId: "Satu saja—kurang", isCorrect: false },
          { label: "B", textAr: "قسمان: ظاهر ومضمر", descriptionId: "Dua: zahir dan mudmar", isCorrect: true },
          { label: "C", textAr: "ثلاثة أقسام", descriptionId: "Tiga—tidak tepat", isCorrect: false },
          { label: "D", textAr: "أربعة أقسام", descriptionId: "Empat—terlalu banyak", isCorrect: false },
        ],
      },
      {
        promptAr: "في جملة «قامَ زيدٌ»، ما نوع الفاعل؟",
        promptId: "Pada kalimat «قامَ زيدٌ», apa jenis fa'il-nya?",
        hint: "Kata زيدٌ terlihat jelas, bukan dhamir.",
        explanationAr: "زيدٌ فاعل ظاهر لأنه اسم ظاهر مرفوع تقدمه فعله.",
        explanationId: "زيدٌ adalah fa'il zahir karena berupa isim yang tampak jelas, marfu', dan didahului fi'il-nya.",
        choices: [
          { label: "A", textAr: "فاعل مضمر", descriptionId: "Bukan dhamir", isCorrect: false },
          { label: "B", textAr: "فاعل ظاهر", descriptionId: "Tampak jelas: زيدٌ", isCorrect: true },
          { label: "C", textAr: "مفعول به", descriptionId: "Bukan maf'ul bih", isCorrect: false },
          { label: "D", textAr: "مبتدأ", descriptionId: "Bukan mubtada", isCorrect: false },
        ],
      },
      {
        promptAr: "في قولك «ضربتُ»، أين الفاعل؟",
        promptId: "Pada kata «ضربتُ», di mana fa'il-nya?",
        hint: "Ta dengan dhammah di akhir fi'il madhi bisa jadi dhamir.",
        explanationAr: "الفاعل في «ضربتُ» هو التاء، وهو ضمير متصل مبني في محل رفع فاعل.",
        explanationId: "Fa'il dalam ضربتُ adalah dhamir muttashil تاء (aku), ia mabni pada posisi rafa' sebagai fa'il.",
        choices: [
          { label: "A", textAr: "التاء ضمير متصل في محل رفع فاعل", descriptionId: "Dhamir ت adalah fa'il", isCorrect: true },
          { label: "B", textAr: "لا يوجد فاعل في الجملة", descriptionId: "Ada fa'il-nya, berupa dhamir", isCorrect: false },
          { label: "C", textAr: "الفاعل مستتر تقديره هو", descriptionId: "Bukan mustatir; ini dhamir bariz muttashil", isCorrect: false },
          { label: "D", textAr: "ضربَ هو الفاعل", descriptionId: "ضربَ fi'il, bukan fa'il", isCorrect: false },
        ],
      },
      {
        promptAr: "ما الحكم الإعرابي للفاعل؟",
        promptId: "Bagaimana hukum i'rab fa'il?",
        hint: "Fa'il termasuk marfu'at.",
        explanationAr: "الفاعل لا يكون إلا مرفوعًا، وعلامة رفعه الضمة أو ما ناب عنها.",
        explanationId: "Fa'il selalu marfu'; tanda rafa'-nya dhammah atau penggantinya.",
        choices: [
          { label: "A", textAr: "منصوب دائمًا", descriptionId: "Nasab—salah", isCorrect: false },
          { label: "B", textAr: "مجرور دائمًا", descriptionId: "Majrur—salah", isCorrect: false },
          { label: "C", textAr: "مرفوع دائمًا", descriptionId: "Selalu marfu'", isCorrect: true },
          { label: "D", textAr: "مجزوم دائمًا", descriptionId: "Jazm untuk fi'l, bukan isim fa'il", isCorrect: false },
        ],
      },
    ],
  },
];

async function main() {
  for (const lesson of lessons) {
    const chapters = await sql`
      SELECT c.id AS chapter_id, l.id AS lesson_id, b.slug
      FROM chapters c
      JOIN lessons l ON l.chapter_id = c.id
      JOIN books b ON b.id = c.book_id
      WHERE b.slug = 'syarah-al-jurumiyyah' AND c.title = ${lesson.chapterTitle}
      LIMIT 1
    `;
    if (chapters.length === 0) {
      console.log("SKIP: chapter not found", lesson.chapterTitle);
      continue;
    }
    const { chapter_id, lesson_id } = chapters[0];

    await sql`
      UPDATE lessons
      SET content = ${lesson.content}, status = CASE WHEN status = 'selesai' THEN status ELSE 'tersedia' END
      WHERE id = ${lesson_id}
    `;

    const existingQ = await sql`SELECT id FROM questions WHERE lesson_id = ${lesson_id}`;
    if (existingQ.length > 0) {
      console.log("SKIP: questions already exist for", lesson.chapterTitle);
      continue;
    }

    for (let i = 0; i < lesson.questions.length; i++) {
      const q = lesson.questions[i];
      const [insertedQ] = await sql`
        INSERT INTO questions (lesson_id, book_id, prompt_ar, prompt_id, hint, explanation_ar, explanation_id, position)
        SELECT ${lesson_id}, c.book_id, ${q.promptAr}, ${q.promptId}, ${q.hint}, ${q.explanationAr}, ${q.explanationId}, ${i + 1}
        FROM chapters c WHERE c.id = ${chapter_id}
        RETURNING id
      `;
      for (let j = 0; j < q.choices.length; j++) {
        const c = q.choices[j];
        await sql`
          INSERT INTO choices (question_id, label, text_ar, description_id, is_correct, position)
          VALUES (${insertedQ.id}, ${c.label}, ${c.textAr}, ${c.descriptionId}, ${c.isCorrect}, ${j + 1})
        `;
      }
    }
    console.log("SEEDED", lesson.chapterTitle, "lesson_id", lesson_id);
  }

  const summary = await sql`
    SELECT c.position, c.title, l.content IS NOT NULL AS has_content, length(l.content) AS len,
           (SELECT count(*)::int FROM questions q WHERE q.lesson_id = l.id) AS qcount
    FROM chapters c
    JOIN lessons l ON l.chapter_id = c.id
    JOIN books b ON b.id = c.book_id
    WHERE b.slug = 'syarah-al-jurumiyyah'
    ORDER BY c.position
    LIMIT 10
  `;
  console.log("SUMMARY", JSON.stringify(summary));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
