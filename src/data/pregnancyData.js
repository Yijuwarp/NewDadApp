// Expecting Dads Daily Advice Database
// Refactored to draw from the 280-Day Unique Dataset (DAILY_DATABASE_280)

import { DAILY_DATABASE_280 } from './dailyDatabase280';

export const WEEK_INFO = {
  1: { title: "The Starting Line", size: "Poppy Seed", sizeCategory: "Teeny Tiny", sizeEmoji: "🌱", sizeComparisonText: "Size of a tiny poppy seed (~1mm)", trimester: 1, summary: "Welcome to the adventure! Fertilized cell division is happening rapidly." },
  2: { title: "Implantation Phase", size: "Sesame Seed", sizeCategory: "Teeny Tiny", sizeEmoji: "✨", sizeComparisonText: "Size of a sesame seed (~2mm)", trimester: 1, summary: "The blastocyst nestles into the uterine lining. Hormones are starting to shift." },
  3: { title: "Microscopic Wonder", size: "Strawberry Seed", sizeCategory: "Teeny Tiny", sizeEmoji: "🍓", sizeComparisonText: "Size of a strawberry seed", trimester: 1, summary: "Fetal cells begin forming the neural tube, circulatory system, and heart structure." },
  4: { title: "Positive Test Window", size: "Poppy Seed", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🫐", sizeComparisonText: "Size of a poppy seed / micro SD chip", trimester: 1, summary: "Two lines on the pregnancy test! Placenta and umbilical cord are taking shape." },
  5: { title: "Heartbeat Begins", size: "Apple Seed", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍎", sizeComparisonText: "Size of an apple seed (~2mm)", trimester: 1, summary: "Cardiac progenitor cells begin beating regularly. Fatigue and nausea often hit now." },
  6: { title: "Sweet Pea", size: "Sweet Pea", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🫛", sizeComparisonText: "Size of a sweet pea (~5mm)", trimester: 1, summary: "Facial features start forming. Mom might experience morning sickness and smell sensitivities." },
  7: { title: "Blueberry Stage", size: "Blueberry", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🫐", sizeComparisonText: "Size of a blueberry (~1cm)", trimester: 1, summary: "Hands and feet are budding out. Mom's blood volume is increasing rapidly, causing exhaustion." },
  8: { title: "Raspberry & Reflexes", size: "Raspberry", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍇", sizeComparisonText: "Size of a raspberry (~1.6cm)", trimester: 1, summary: "Tiny fingers and toes are unwebbing. Neural connections fire rapidly." },
  9: { title: "Cherry & Official Fetus", size: "Cherry", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍒", sizeComparisonText: "Size of a cherry (~2.3cm)", trimester: 1, summary: "The embryo officially becomes a fetus! All major organs are developing rapidly." },
  10: { title: "Strawberry Growth", size: "Strawberry", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍓", sizeComparisonText: "Size of a strawberry (~3.1cm)", trimester: 1, summary: "Vital organs like kidneys and brain are fully functioning. Mom may feel emotional rollercoasters." },
  11: { title: "Lime Time", size: "Lime", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍋", sizeComparisonText: "Size of a lime (~4.1cm)", trimester: 1, summary: "Baby is kicking and stretching. Nail beds and hair follicles are forming." },
  12: { title: "Plum & End of T1 Near", size: "Plum", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍑", sizeComparisonText: "Size of a plum (~5.4cm)", trimester: 1, summary: "Reflexes are active: baby opens and closes fingers. Miscarriage risk drops significantly." },
  13: { title: "Welcome to Trimester 2!", size: "Lemon", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍋", sizeComparisonText: "Size of a lemon (~7.4cm)", trimester: 2, summary: "Vocal cords form and fingerprints are set! Mom's energy usually returns now." },
  14: { title: "Nectarine & Golden Phase", size: "Nectarine", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍊", sizeComparisonText: "Size of a nectarine (~8.7cm)", trimester: 2, summary: "Baby makes facial expressions. Morning sickness fades and appetite picks up." },
  15: { title: "Apple & Hearing Growth", size: "Apple", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍎", sizeComparisonText: "Size of an extra red apple (~10.1cm)", trimester: 2, summary: "Ear bones harden! Baby starts sensing ambient sound and dad's voice." },
  16: { title: "Avocado & Game Controller", size: "Avocado", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🥑", sizeComparisonText: "Size of an avocado (~11.6cm)", trimester: 2, summary: "Heart pumps 25 quarts of blood daily. Round ligament pulls may occur." },
  17: { title: "Pear Power", size: "Pear", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍐", sizeComparisonText: "Size of a pear (~13cm)", trimester: 2, summary: "Skeleton transforms from soft cartilage to hard bone. Bump is distinctly visible." },
  18: { title: "Orange & First Kicks", size: "Orange", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍊", sizeComparisonText: "About the weight of an orange (~14.2cm, ~190g)", trimester: 2, summary: "First quickening movements! Mom feels butterflies or subtle pops in her belly." },
  19: { title: "Mango & Vernix Layer", size: "Mango", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🥭", sizeComparisonText: "Size of a mango (~15.3cm)", trimester: 2, summary: "A protective coating called vernix caseosa covers baby's skin." },
  20: { title: "Banana & Halfway Point!", size: "Banana", sizeCategory: "Milestones", sizeEmoji: "🍌", sizeComparisonText: "Size of a banana (~25.6cm)", trimester: 2, summary: "Halfway there! 20-week anatomy scan milestone occurs now." },
  21: { title: "Grapefruit & Taste Buds", size: "Grapefruit", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍊", sizeComparisonText: "About the weight of a grapefruit (~26.7cm, ~360g)", trimester: 2, summary: "Taste buds are active! Baby tastes flavors in swallowed amniotic fluid." },
  22: { title: "Papaya & Touch Sensitivity", size: "Papaya", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍈", sizeComparisonText: "Size of a papaya (~27.8cm)", trimester: 2, summary: "Sense of touch is active. Night calf cramps may affect mom's sleep." },
  23: { title: "Grapes & Sound Recognition", size: "Bunch of Grapes", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍇", sizeComparisonText: "About the weight of a bunch of grapes (~28.9cm, ~500g)", trimester: 2, summary: "Baby recognizes deep dad voices! Itching skin may occur on mom's bump." },
  24: { title: "Small Coconut & Viability Milestone", size: "Small Coconut", sizeCategory: "Milestones", sizeEmoji: "🥥", sizeComparisonText: "About the weight of a small coconut (~30cm, ~600g)", trimester: 2, summary: "Viability milestone! Real lung air sacs (alveoli) are developing." },
  25: { title: "Bananas & Hair Sprouts", size: "Bunch of Bananas", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍌", sizeComparisonText: "About the weight of a bunch of bananas (~34.6cm, ~660g)", trimester: 2, summary: "Capillaries form under skin. Hair is growing and fingernails are visible." },
  26: { title: "Small Melon & Eye Opening", size: "Small Melon", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍈", sizeComparisonText: "About the weight of a small melon (~35.6cm, ~760g)", trimester: 2, summary: "Eyes open for the first time! Baby blinks and reacts to light on mom's belly." },
  27: { title: "Small Pineapple & End of T2", size: "Small Pineapple", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍍", sizeComparisonText: "About the weight of a small pineapple (~36.6cm, ~875g)", trimester: 2, summary: "Brain tissue booms with neural activity. Sleep cycles are established." },
  28: { title: "Welcome to Trimester 3!", size: "Large Papaya", sizeCategory: "Milestones", sizeEmoji: "🍈", sizeComparisonText: "About the weight of a large papaya (~37.6cm, ~1kg)", trimester: 3, summary: "Home stretch! Baby dreams during REM sleep. Rib pressure increases." },
  29: { title: "Melon & Muscles", size: "Medium Melon", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍈", sizeComparisonText: "About the weight of a medium melon (~38.6cm, ~1.15kg)", trimester: 3, summary: "Bones are fully formed. High calcium demands require supportive diet." },
  30: { title: "Pineapple & Red Blood Cells", size: "Medium Pineapple", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍍", sizeComparisonText: "About the weight of a medium pineapple (~39.9cm, ~1.3kg)", trimester: 3, summary: "Bone marrow takes over red blood cell production. Amniotic fluid peaks." },
  31: { title: "Coconut & Rapid Weight Gain", size: "Coconut", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🥥", sizeComparisonText: "Size of a coconut (~41.1cm, ~1.5kg)", trimester: 3, summary: "Baby gains 0.5 lbs weekly. All 5 senses are fully functioning." },
  32: { title: "Large Melon & Practice Breathing", size: "Large Melon", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍈", sizeComparisonText: "About the weight of a large melon (~42.4cm, ~1.7kg)", trimester: 3, summary: "Baby practices breathing motions. Nesting instinct surges for mom." },
  33: { title: "Large Pineapple & Immunity Pass", size: "Large Pineapple", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍍", sizeComparisonText: "About the weight of a large pineapple (~43.7cm, ~1.9kg)", trimester: 3, summary: "Antibodies transfer from mom to baby for early immune protection." },
  34: { title: "Cantaloupe & Nesting Instinct", size: "Cantaloupe", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍈", sizeComparisonText: "Size of a cantaloupe (~45cm, ~2.1kg)", trimester: 3, summary: "Central nervous system matures rapidly. Mom's fatigue may return." },
  35: { title: "Honeydew & Kidney Function", size: "Honeydew Melon", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍈", sizeComparisonText: "Size of a honeydew melon (~46.2cm, ~2.4kg)", trimester: 3, summary: "Kidneys and liver are functional. 99% of babies born now thrive!" },
  36: { title: "Large Cantaloupe & Head Down Shift", size: "Large Cantaloupe", sizeCategory: "Milestones", sizeEmoji: "🍈", sizeComparisonText: "About the weight of a large cantaloupe (~47.4cm, ~2.6kg)", trimester: 3, summary: "Baby drops head-down into pelvis (lightening). Car seat installation time!" },
  37: { title: "Large Honeydew & Early Term!", size: "Large Honeydew", sizeCategory: "Milestones", sizeEmoji: "🍈", sizeComparisonText: "About the weight of a large honeydew (~48.6cm, ~2.9kg)", trimester: 3, summary: "Early Term! Baby is fully formed and ready for life outside the womb." },
  38: { title: "Small Watermelon & Firm Grip", size: "Small Watermelon", sizeCategory: "Fruit & Gadgets", sizeEmoji: "🍉", sizeComparisonText: "About the weight of a small watermelon (~49.8cm, ~3.1kg)", trimester: 3, summary: "Baby's hand grip is remarkably strong. Organ development is complete." },
  39: { title: "Medium Watermelon & Full Term", size: "Medium Watermelon", sizeCategory: "Milestones", sizeEmoji: "🍉", sizeComparisonText: "About the weight of a medium watermelon (~50.7cm, ~3.3kg)", trimester: 3, summary: "Full Term! Keep phone charged and hospital bags by the front door." },
  40: { title: "Watermelon & Birth Day Arrives!", size: "Watermelon", sizeCategory: "Milestones", sizeEmoji: "🍉", sizeComparisonText: "Size of a full watermelon (~51.2cm, ~3.5kg)", trimester: 3, summary: "Due Date Week! Stand steady by mom's side as labor surges begin." }
};

// Returns exact daily advice from the 280-day unique database
export function getDailyAdvice(dayNumber) {
  const clampedDay = Math.max(1, Math.min(280, Number(dayNumber) || 1));
  const record = DAILY_DATABASE_280[clampedDay] || DAILY_DATABASE_280[1];
  const weekMeta = WEEK_INFO[record.week] || WEEK_INFO[40];

  return {
    day: record.day,
    week: record.week,
    dayInWeek: record.dayOfWeek,
    weekInfo: {
      ...weekMeta,
      week: record.week
    },
    whatIsGoingOn: record.whatIsGoingOn,
    whatShouldYouDo: record.whatShouldYouDo,
    niceThingToDo: record.niceThingToDo
  };
}

// Preset Toolkit Checklist Data for Dads
export const DAD_TOOLKIT = {
  hospitalBag: [
    { id: "hb-1", title: "Extra long phone charger cables (10ft)", category: "Essentials" },
    { id: "hb-2", title: "Snacks & energy bars for dad and mom", category: "Essentials" },
    { id: "hb-3", title: "Button-up shirt or zip hoodie (for skin-to-skin contact)", category: "Dad Apparel" },
    { id: "hb-4", title: "Comfortable shoes / slip-on sandals", category: "Dad Apparel" },
    { id: "hb-5", title: "Toiletry bag (toothbrush, deodorant, face wipes)", category: "Essentials" },
    { id: "hb-6", title: "Mom's cozy robe & non-skid socks", category: "Mom Comfort" },
    { id: "hb-7", title: "Going-home outfit for baby (0-3M size & newborn size)", category: "Baby Essentials" },
    { id: "hb-8", title: "ID, Insurance card & hospital paperwork", category: "Documents" },
    { id: "hb-9", title: "Bluetooth speaker or headphones for soothing music", category: "Comfort" },
    { id: "hb-10", title: "Infant Car Seat installed in car base", category: "Safety" }
  ],
  emergencyContacts: [
    { id: "ob", title: "OB-GYN / Midwife Clinic", note: "Call when contractions are 5 mins apart lasting 1 min for 1 hour" },
    { id: "hospital", title: "Hospital Labor & Delivery Line", note: "Notify them when on the way to triage" },
    { id: "pediatrician", title: "Pediatrician Office", note: "Required for hospital discharge check" },
    { id: "doula", title: "Doula / Birth Partner", note: "Notify at early labor phase" },
    { id: "family", title: "Family / Pet Care Backup", note: "On call for house/pet duty during hospital stay" }
  ],
  lingoCheatSheet: [
    { term: "Braxton Hicks", def: "Practice contractions that tighten the belly intermittently without cervical dilation." },
    { term: "Mucus Plug / Bloody Show", def: "A sign that the cervix is softening and preparing for labor." },
    { term: "Dilation", def: "Opening of the cervix measured in centimeters (0cm to 10cm full)." },
    { term: "Effacement", def: "Thinning out of the cervix measured in percentage (0% to 100%)." },
    { term: "Epidural", def: "Local anesthesia injected near the spine to numb labor pain." },
    { term: "APGAR Score", def: "Quick test of newborn health given at 1 min and 5 mins after birth (0-10 score)." },
    { term: "Skin-to-Skin", def: "Placing naked baby directly on dad's or mom's bare chest to stabilize heart rate & bond." }
  ]
};
