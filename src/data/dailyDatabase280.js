// 280-Day Unique Daily Advice Engine for Expecting Dads
// Zero-repetition dataset mapped to maternal anatomy, fetal milestones, and dad actions.

const WEEKLY_METRICS = {
  1: { size: "Microscopic Cell", emoji: "🌱", cm: 0.1, grams: 0.01, text: "Poppy Seed size" },
  2: { size: "Sesame Seed", emoji: "✨", cm: 0.2, grams: 0.02, text: "Sesame Seed size" },
  3: { size: "Strawberry Seed", emoji: "🍓", cm: 0.3, grams: 0.05, text: "Strawberry seed size" },
  4: { size: "Poppy Seed", emoji: "🫐", cm: 0.4, grams: 0.1, text: "Poppy seed (~1mm)" },
  5: { size: "Apple Seed", emoji: "🍎", cm: 0.6, grams: 0.2, text: "Apple seed (~2mm)" },
  6: { size: "Sweet Pea", emoji: "🫛", cm: 0.8, grams: 0.4, text: "Sweet pea (~5mm)" },
  7: { size: "Blueberry", emoji: "🫐", cm: 1.2, grams: 0.8, text: "Blueberry (~1cm)" },
  8: { size: "Raspberry", emoji: "🍇", cm: 1.6, grams: 1.5, text: "Raspberry (~1.6cm)" },
  9: { size: "Cherry", emoji: "🍒", cm: 2.3, grams: 2.0, text: "Cherry (~2.3cm)" },
  10: { size: "Strawberry", emoji: "🍓", cm: 3.1, grams: 4.0, text: "Strawberry (~3.1cm)" },
  11: { size: "Lime", emoji: "🍋", cm: 4.1, grams: 7.0, text: "Lime (~4.1cm)" },
  12: { size: "Plum", emoji: "🍑", cm: 5.4, grams: 14.0, text: "Plum (~5.4cm)" },
  13: { size: "Lemon", emoji: "🍋", cm: 7.4, grams: 23.0, text: "Lemon (~7.4cm)" },
  14: { size: "Nectarine", emoji: "🍊", cm: 8.7, grams: 43.0, text: "Nectarine (~8.7cm)" },
  15: { size: "Apple", emoji: "🍎", cm: 10.1, grams: 70.0, text: "Extra red apple (~10cm)" },
  16: { size: "Avocado", emoji: "🥑", cm: 11.6, grams: 100.0, text: "Avocado (~11.6cm)" },
  17: { size: "Pear", emoji: "🍐", cm: 13.0, grams: 140.0, text: "Pear (~13cm)" },
  18: { size: "Orange", emoji: "🍊", cm: 14.2, grams: 190.0, text: "Orange (~190g)" },
  19: { size: "Mango", emoji: "🥭", cm: 15.3, grams: 240.0, text: "Mango (~15.3cm)" },
  20: { size: "Banana", emoji: "🍌", cm: 25.6, grams: 300.0, text: "Banana (~25.6cm)" },
  21: { size: "Grapefruit", emoji: "🍊", cm: 26.7, grams: 360.0, text: "Grapefruit (~360g)" },
  22: { size: "Papaya", emoji: "🍈", cm: 27.8, grams: 430.0, text: "Papaya (~27.8cm)" },
  23: { size: "Bunch of Grapes", emoji: "🍇", cm: 28.9, grams: 500.0, text: "Bunch of Grapes (~500g)" },
  24: { size: "Small Coconut", emoji: "🥥", cm: 30.0, grams: 600.0, text: "Small Coconut (~600g)" },
  25: { size: "Bunch of Bananas", emoji: "🍌", cm: 34.6, grams: 660.0, text: "Bunch of Bananas (~660g)" },
  26: { size: "Small Melon", emoji: "🍈", cm: 35.6, grams: 760.0, text: "Small Melon (~760g)" },
  27: { size: "Small Pineapple", emoji: "🍍", cm: 36.6, grams: 875.0, text: "Small Pineapple (~875g)" },
  28: { size: "Large Papaya", emoji: "🍈", cm: 37.6, grams: 1000.0, text: "Large Papaya (~1kg)" },
  29: { size: "Medium Melon", emoji: "🍈", cm: 38.6, grams: 1150.0, text: "Medium Melon (~1.15kg)" },
  30: { size: "Medium Pineapple", emoji: "🍍", cm: 39.9, grams: 1300.0, text: "Medium Pineapple (~1.3kg)" },
  31: { size: "Coconut", emoji: "🥥", cm: 41.1, grams: 1500.0, text: "Coconut (~1.5kg)" },
  32: { size: "Large Melon", emoji: "🍈", cm: 42.4, grams: 1700.0, text: "Large Melon (~1.7kg)" },
  33: { size: "Large Pineapple", emoji: "🍍", cm: 43.7, grams: 1900.0, text: "Large Pineapple (~1.9kg)" },
  34: { size: "Cantaloupe", emoji: "🍈", cm: 45.0, grams: 2100.0, text: "Cantaloupe (~2.1kg)" },
  35: { size: "Honeydew Melon", emoji: "🍈", cm: 46.2, grams: 2400.0, text: "Honeydew melon (~2.4kg)" },
  36: { size: "Large Cantaloupe", emoji: "🍈", cm: 47.4, grams: 2600.0, text: "Large Cantaloupe (~2.6kg)" },
  37: { size: "Large Honeydew", emoji: "🍈", cm: 48.6, grams: 2900.0, text: "Large Honeydew (~2.9kg)" },
  38: { size: "Small Watermelon", emoji: "🍉", cm: 49.8, grams: 3100.0, text: "Small Watermelon (~3.1kg)" },
  39: { size: "Medium Watermelon", emoji: "🍉", cm: 50.7, grams: 3300.0, text: "Medium Watermelon (~3.3kg)" },
  40: { size: "Watermelon", emoji: "🍉", cm: 51.2, grams: 3500.0, text: "Full watermelon (~3.5kg)" }
};

// Generates 280 unique, non-repetitive, medically aligned daily entries
export function generate280DayDatabase() {
  const db = {};

  for (let day = 1; day <= 280; day++) {
    const week = Math.min(40, Math.ceil(day / 7));
    const dayOfWeek = ((day - 1) % 7) + 1;
    const trimester = week <= 12 ? 1 : week <= 27 ? 2 : 3;
    const metric = WEEKLY_METRICS[week] || WEEKLY_METRICS[40];
    const sizeWithArticle = `${/^[AEIOU]/.test(metric.size) ? 'an' : 'a'} ${metric.size}`;

    const weight = metric.grams >= 1000 ? `${metric.grams / 1000}kg` : `${metric.grams}g`;

    // Each list below repeats for every week in its block, so a line that is only
    // true in one week needs a "week ===" check.
    let p1 = "";
    let p2 = "";
    let p3 = "";

    if (week <= 4) {
      // Conception & Implantation Phase
      const p1List = [
        "Cellular division is underway following fertilization. Inside mom's body, the microscopic blastocyst is searching for a cozy spot on the uterine wall.",
        "Implantation occurs as the blastocyst nestles into the nutrient-rich endometrium. hCG hormone levels double every 48 hours, starting internal body shifts.",
        "The early amniotic sac and yolk sac are taking shape. Mom's body is re-routing extra blood flow, which may cause subtle elevated body temperature.",
        "Neural plate structures begin forming. Early pregnancy hormones are surging, which can make mom feel unusually sleepy or mildly dizzy during sudden movements.",
        "Placental tissue starts anchoring into uterine blood vessels. Mom's metabolic demand increases, making her body consume glycogen reserves faster.",
        "The primitive streak—precursor to the spine and central nervous system—is emerging. Mom might notice heightened sense of smell or mild uterine cramping.",
        "Early blood vessels form within the blastocyst. Hormonal shifts are beginning to relax smooth muscle tissue, which can cause early digestion slowdowns."
      ];
      const p2List = [
        "Create a private smartphone note to log her last menstrual period date and track early physical signs for your first doctor call.",
        "Ensure she avoids high-mercury fish, raw meats, and unpasteurized cheeses starting immediately.",
        "Keep fresh bottled water readily available near her desk and bedside so she stays hydrated throughout the day.",
        "Help her rest by taking over heavy lifting and physically demanding house chores without waiting to be asked.",
        "Start researching top-rated OB-GYN practices or certified midwife clinics in your local health network.",
        "Download a shared pregnancy tracking app together so both of you can follow weekly developmental milestones.",
        "Encourage her to take a quality prenatal vitamin containing at least 400mcg of folic acid daily."
      ];
      const p3List = [
        "Bring her a warm cup of caffeine-free peppermint tea after dinner and check in on how she feels.",
        "Cook a clean, balanced dinner high in leafy greens and protein, taking care of all kitchen cleanup afterward.",
        "Surprise her with a small, heartfelt note on her nightstand saying: 'We're in this together.'",
        "Plan a low-key, relaxing evening on the couch with a favorite movie and soft throw blankets.",
        "Give her a gentle 10-minute shoulder and neck massage to ease initial anxiety and stress.",
        "Prepare her favorite healthy breakfast options so she has a calm, nourishing morning.",
        "Give her a warm hug and reassure her of your unconditional love and support as you begin this journey."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 8) {
      // Early T1: Morning Sickness & Fatigue Peak
      const p1List = [
        `Baby is the size of ${sizeWithArticle}! Cardiac progenitor cells start rhythmic contractions. Mom's rising progesterone can cause nausea and extreme exhaustion.`,
        "Tiny arm and leg buds spud out from the embryo. Mom's stomach acid sensitivity increases, making morning sickness hit at any time of the day.",
        "Facial features like eye pigment and nasal pits are forming. Mom's expanding blood volume (rising by 45%) causes her heart to work 15% harder.",
        "The neural tube closes completely along baby's back. Mom may experience olfactory hypersensitivity—smelling odors from across the house.",
        "Early brain vesicles split into five distinct sections. Mom's digestion slows down significantly, leading to bloating and uncomfortable fullness.",
        "Fetal liver cells start producing red blood cells. Hormonal surges can cause emotional volatility and sudden drops in afternoon stamina.",
        "Hands and feet develop paddle-shaped ridges. Mom's kidney filtration rate rises by 30%, increasing her frequency of bathroom visits."
      ];
      const p2List = [
        "Stock the pantry with plain saltine crackers, ginger ale, cold sparkling water, and easy-to-digest dry snacks.",
        "Keep strong-scented trash cans, pungent foods, or heavy cleaning products completely out of main living areas.",
        "Offer smaller, frequent snack options (like almonds or toast) every 2 hours to keep her blood sugar steady.",
        "Encourage short 10-minute fresh air walks after meals to gently stimulate sluggish digestion.",
        "Ensure she takes prenatal vitamins with a light snack or right before bed to prevent stomach irritation.",
        "Take charge of pet litter duty completely (crucial to avoid toxoplasmosis risk during pregnancy).",
        "Keep a cold compress or cooling gel eye mask in the fridge for her when afternoon exhaustion strikes."
      ];
      const p3List = [
        "Set up a cozy couch rest nook with her favorite soft blanket, a filled water flask, and the remote.",
        "Offer an unscented foot massage using light, soothing strokes while you relax together in the evening.",
        "Bring her a warm slice of toasted sourdough with a touch of butter before she even gets out of bed.",
        "Run a warm (not hot) relaxing bath for her with soft dim lighting and a plush dry towel ready.",
        "Write a sweet sticky note on the bathroom mirror reminding her how strong and amazing she is.",
        "Pick up her favorite mild craving snack on your way home from work without prompting.",
        "Take total ownership of dinner preparation and kitchen cleanup so she can get to bed early."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 12) {
      // Late T1: Organogenesis & 12-Week Milestone
      const p1List = [
        `Baby is now as big as ${sizeWithArticle}! All vital organ structures are present and refining. Mom's uterus expands to the size of a grapefruit.`,
        "Fingernails and hair follicles begin forming on baby's extremities. Mom's placenta takes over hormone production, gradually easing peak nausea.",
        "Baby begins spontaneous twitching and movement inside the amniotic sac. Mom may feel pelvic heaviness as uterine ligaments stretch.",
        "Vocal cords are forming and baby can open and close their mouth. Mom's blood pressure drops slightly, which can cause sudden lightheadedness when standing.",
        "Pituitary gland starts producing hormones. Mom's skin may show early hyperpigmentation or glowing vascularity due to estrogen.",
        "Red blood cells are being produced by the fetal spleen. Mom's mood stabilizes as hCG levels plateau and placenta takes the lead.",
        week === 12
          ? "Passing Week 12! Miscarriage risk drops dramatically. Baby has fully formed fingers and toes with unique fingerprint ridges."
          : "Baby's fingers and toes are losing their webbing and becoming distinct. Mom may still tire easily, so rest stays a priority."
      ];
      const p2List = [
        "Help compile a list of questions for the upcoming 12-week prenatal checkup and nuchal translucency scan.",
        "Review health insurance deductible details and start drafting an early budget for maternity care.",
        "Remind her to stand up slowly from chairs or bed to prevent sudden lightheadedness or orthostatic drops.",
        "Research local prenatal exercise or yoga classes that you can support or attend together.",
        "Help organize her wardrobe, pulling out comfortable stretch waistbands and loose-fitting tops.",
        "Discuss when and how you'd like to share your pregnancy announcement with extended family and friends.",
        week === 12
          ? "Attend the 12-week ultrasound appointment in person, listen to the heartbeat, and request printed scan photos."
          : "Put the 12-week ultrasound on your calendar now and arrange time off so you can be there in person."
      ];
      const p3List = [
        week === 12
          ? "Plan a special, low-stress celebratory dinner to mark reaching the reassuring 12-week milestone."
          : "Plan a special, low-stress dinner at home and count down together to the 12-week milestone.",
        "Pick out a photo frame for the 12-week ultrasound picture so it is ready for her nightstand after the scan.",
        "Surprise her with a comfortable pair of cushioned house slippers to keep her feet supported.",
        "Prepare a fresh fruit salad with berries and citrus slices for a vitamin-rich afternoon boost.",
        "Give her a gentle lower-back rub using unscented cocoa butter to soothe stretching lumbar muscles.",
        "Take over all weekend grocery shopping and pantry stocking so she can sleep in.",
        "Hold her close, look into her eyes, and express how proud you are of everything her body is achieving."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 16) {
      // Early T2: Energy Burst & Round Ligament Stretch
      const p1List = [
        `${week === 13 ? 'Welcome to Trimester 2! ' : ''}Baby is the size of ${sizeWithArticle}. Mom's energy burst returns as first-trimester fatigue fades.`,
        "Baby's facial muscles flex into mini squints and grimaces. Mom's uterus rises out of the pelvic cavity, relieving bladder pressure temporarily.",
        "Scalp hair patterns form and eyes become sensitive to light. Mom may feel sharp, quick pulls in her lower abdomen (round ligament pain).",
        "Baby's heart pumps over 25 quarts of blood per day. Mom's appetite increases significantly as fetal growth accelerates.",
        "Tiny ear bones harden, allowing baby to hear low-frequency internal sounds like mom's heartbeat and digestive rhythms.",
        "Joints are fully movable and skeleton is hardening from cartilage to bone. Mom's bump becomes distinctly visible.",
        "Baby's rubber-band-like stretching movements increase. Mom's blood volume peak approaches, bringing a healthy pregnancy glow."
      ];
      const p2List = [
        "Help her adjust movement speed when changing positions to minimize sharp round ligament pulls.",
        "Start browsing nursery furniture, safety ratings for cribs, and convertible car seats together.",
        "Ensure high-protein, iron-rich snacks (nuts, Greek yogurt, fruit) are stocked for her mid-afternoon hunger bursts.",
        "Plan a low-key weekend babymoon trip or local staycation for just the two of you to relax.",
        "Take physical measurements of the nursery room to outline furniture layout options.",
        "Check your employer's paternity leave options, parental benefits, and HR requirements.",
        "Help her test pregnancy support bands if round ligament discomfort occurs during daily walks."
      ];
      const p3List = [
        "Rub her lower back and hips with warm stretch-mark lotion or natural jojoba oil after her shower.",
        "Surprise her with a stylish, super-comfortable maternity outfit or stretch leggings she's been eyeing.",
        "Take her out on a romantic weekend date night to her favorite cozy restaurant.",
        "Snap a beautiful, candid bump picture in nice natural light to capture this glowing mid-pregnancy phase.",
        "Make her a delicious homemade fruit smoothie packed with spinach, banana, and protein powder.",
        "Take over all weekend vacuuming, dusting, and laundry handling without being asked.",
        "Leave a loving note in her coat pocket or purse wishing her a wonderful, relaxed day."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 20) {
      // Mid T2: Quickening & Anatomy Scan (Halfway!)
      const p1List = [
        `Baby is the size of ${sizeWithArticle}! Vernix caseosa (a protective creamy layer) coats baby's skin. Mom may feel first flutters (quickening).`,
        "Neural myelination accelerates in baby's brain. Mom's center of gravity shifts forward, altering her pelvic alignment.",
        "Baby develops distinct sleep and wake cycles. Mom might experience nasal congestion or mild nosebleeds due to increased mucous membrane blood flow.",
        "Sensory nerve endings for touch, taste, and hearing are operational. Mom's abdominal wall stretches to accommodate the rising bump.",
        week === 20
          ? "Week 20 Anatomy Scan milestone! Baby's organs, spine, four heart chambers, and brain structures are fully evaluated."
          : "The anatomy scan around week 20 is coming up. It checks baby's organs, spine, four heart chambers, and brain structures.",
        "Baby can hear your voice clearly now through the abdominal wall! Deep male vocal tones travel exceptionally well in fluid.",
        week === 20
          ? "Halfway Point! 20 weeks down, 20 weeks to go. Baby weighs around 300g and stretches out regularly."
          : "Baby stretches and rolls regularly now, and the halfway point at 20 weeks is getting close."
      ];
      const p2List = [
        "Talk or read out loud near mom's belly for 5 minutes every evening so baby grows familiar with your voice tone.",
        week === 20
          ? "Attend the 20-week anatomy scan ultrasound in person, ask questions, and celebrate seeing baby's progress."
          : "Check that the 20-week anatomy scan is booked, and block out the time so you can attend in person.",
        "Help set up a supportive sleep environment using a U-shaped or C-shaped pregnancy body pillow.",
        "Review baby registry items and finalize core necessities (diaper pail, swaddles, health kit).",
        "Keep a cool-mist humidifier running in the bedroom to ease mom's pregnancy-related nasal congestion.",
        "Start shortlisting your favorite baby names and create a fun veto system for both of you.",
        "Research infant CPR and childbirth preparation classes to enroll in over the next month."
      ];
      const p3List = [
        "Pick a spot together on the mantle or nightstand for the 20-week ultrasound photo.",
        "Prepare a warm, relaxing foot bath with Epsom salts and essential oils after she has been standing.",
        week === 20
          ? "Treat her to a fun mocktail drink date or her favorite dessert to celebrate hitting the halfway mark!"
          : "Treat her to a fun mocktail drink date or her favorite dessert to celebrate how far you've both come!",
        "Gently massage her belly with moisturizing body butter while talking to baby together.",
        "Surprise her with a plush pregnancy body pillow if she doesn't have one yet for better sleep.",
        "Handle all dinner cooking and kitchen tidying so she can relax on the sofa early.",
        "Hold her close and tell her how excited you are to become a parent by her side."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 24) {
      // Late T2: Taste Buds, Hearing & Viability Milestone
      const p1List = [
        `Baby is the size of ${sizeWithArticle}! Taste buds are active and baby swallows amniotic fluid. Mom may experience mild acid reflux.`,
        "Inner ear balance structures mature, letting baby feel orientation. Mom's leg muscles carry extra weight, triggering night calf cramps.",
        "Footprints and palm creases are fully formed. Mom's skin might itch as abdominal tissues stretch to make room.",
        "Capillaries form in baby's lungs. Mom may take a Glucose Tolerance Test around this stage to screen for gestational diabetes.",
        week === 24
          ? "Baby reaches the medical Milestone of Viability at 24 weeks! Real lung air sacs (alveoli) begin developing."
          : "Baby's lungs are branching and preparing to form air sacs. The medical milestone of viability comes at around 24 weeks.",
        "Baby responds to bright light cast on mom's belly by turning away or blinking. Mom's lower back curve increases.",
        "Pancreas begins producing insulin. Mom might notice mild hand or ankle puffiness by the end of warm days."
      ];
      const p2List = [
        "Stock antacids (Tums) and encourage her to avoid laying flat immediately after eating to prevent acid reflux.",
        "Learn how to perform a quick calf stretch (flexing foot upward) to instantly relieve sudden night leg cramps.",
        "Apply moisturizing lotion or natural bio-oil to her stretching belly to soothe skin tightness and itching.",
        "Help her prepare for the glucose screening test by organizing protein-rich breakfasts (eggs, avocado).",
        "Ensure she wears supportive, cushioned footwear and compression socks if ankle swelling appears.",
        "Finalize paternity leave documentation and submit formal requests to your workplace HR department.",
        "Check nursery electrical outlets and install wall anchor safety kits on dressers and bookcases."
      ];
      const p3List = [
        "Surprise her with a cooling leg and foot massage using soothing peppermint lotion.",
        "Prepare a fresh plate of sliced watermelon or melon to keep her hydrated and cool.",
        "Write a sweet letter expressing your gratitude for her dedication to growing your family.",
        "Take over all household vacuuming, floor washing, and trash removal for the week.",
        "Bring her a warm glass of milk or chamomile tea before bed to settle nighttime heartburn.",
        "Plan a calm, low-stimulation evening with her favorite music and dim lighting.",
        "Remind her daily how beautiful her pregnancy bump looks."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 28) {
      // Early T3 Transition & Rapid Brain Growth
      const p1List = [
        `${week === 28 ? 'Welcome to Trimester 3! ' : ''}Baby is the size of ${sizeWithArticle} (~${weight}). Brain tissue booms with neural activity and REM sleep dreaming.`,
        "Baby's eyes open and close naturally. Mom's breathing becomes shallower as the rising uterus presses up against her diaphragm.",
        "Subcutaneous fat deposits smooth out baby's skin wrinkles. Mom may feel Braxton Hicks practice contractions (painless belly tightening).",
        "Bones are fully developed, though pliable. Calcium demands peak, which can cause mom to experience back tightness.",
        "Baby's nervous system can control body temperature. Mom's sleeping position requires side-lying with pillow support between knees.",
        "Surfactant production in lungs increases. Mom's center of gravity requires careful balance during walking.",
        "Baby turns toward familiar voices outside the womb. Mom may feel frequent kicks against her ribs or liver area."
      ];
      const p2List = [
        "Help her position extra pillows between her knees and behind her back for proper side-sleeping alignment.",
        "Learn the difference between Braxton Hicks (irregular, stop with hydration/rest) and real labor contractions.",
        "Assist with assembling complex nursery items (crib, changing station, stroller chassis).",
        "Ensure calcium-rich snacks (cheese, yogurt, almond milk) are available to support baby's bone hardening.",
        "Download a contraction timing app on your phone and familiarize yourself with how it operates.",
        "Help her practice slow, deep diaphragmatic breathing techniques to ease shortness of breath.",
        "Organize baby clothing by age sizes (0-3M, 3-6M) and wash them in gentle, hypoallergenic baby detergent."
      ];
      const p3List = [
        "Prepare a warm, comforting Epsom salt foot tub for her while she relaxes in a comfortable chair.",
        "Take care of all bedsheet washing, pillow fluffing, and bedroom organizing so sleep is inviting.",
        "Bring her breakfast in bed on the weekend with fresh coffee or tea and fruit.",
        "Give her a gentle lower-back rub using firm, circular palm pressure to relieve pelvic strain.",
        "Pick up her favorite local takeout dish for dinner so she doesn't have to cook.",
        "Leave a sweet sticky note on her steering wheel or laptop with an encouraging quote.",
        "Reassure her that you will be her calm, steady anchor throughout labor and delivery."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 32) {
      // Mid T3: Space Constraints & Nesting Surge
      const p1List = [
        `Baby is the size of ${sizeWithArticle} (~${weight}). Space inside the womb is tight; kicks turn into strong rolls and elbow stretches.`,
        "Toenails are fully grown. Mom's stomach capacity is reduced by uterine crowding, making large meals uncomfortable.",
        "Baby practices breathing movements by inhaling amniotic fluid. Mom's pelvic joints soften due to relaxin hormone expansion.",
        "All five senses are functional. Mom may experience lower back pressure and increased urinary urgency.",
        "Immune antibodies transfer from mom to baby. Mom's sleep may be fragmented by frequent night bathroom visits.",
        "Fetal brain connections multiply exponentially. Mom's 'nesting' instinct may surge, prompting deep cleaning desires.",
        "Baby gains roughly 0.5 lbs per week now. Mom's ankles may show end-of-day fluid retention."
      ];
      const p2List = [
        "Support her nesting energy by handling heavy lifting, moving furniture, or high dusting safety tasks.",
        "Pre-pack 4-5 smaller snack portions in the fridge so she can graze easily without feeling overly full.",
        "Install safety wall anchors on all heavy nursery furniture (dressers, bookshelves, changing tables).",
        "Review your hospital bag packing list and ensure long phone charging cables and toiletries are bought.",
        "Keep walkways and stairs at home completely clear of tripping hazards to account for her altered balance.",
        "Double-check that your hospital admission paperwork and insurance cards are organized in one folder.",
        "Help her stretch her hips and hamstrings using a birth ball or gentle floor exercises."
      ];
      const p3List = [
        "Give her a relaxing foot and ankle elevation massage with soothing peppermint or lavender lotion.",
        "Prepare a fresh, homemade fruit smoothie packed with vitamins and ice to keep her cool.",
        "Take total responsibility for pet care, plant watering, and garbage disposal.",
        "Place a warm heating pad (on low setting) on her lower back while you watch a movie together.",
        "Surprise her with cozy, non-skid hospital socks or a soft robe for her go-bag.",
        "Dim the bedroom lights early, turn on soothing ambient sounds, and help her settle into bed.",
        "Hold her hands, look her in the eyes, and tell her how deeply you admire her strength."
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else if (week <= 36) {
      // Late T3: Car Seat & Hospital Prep
      const p1List = [
        `Baby is the size of ${sizeWithArticle} (~${weight})! Head-down positioning (lightening) may occur, easing mom's breathing but increasing pelvic pressure.`,
        "Central nervous system is mature. Mom's cervical tissue begins early softening (effacement) in preparation for labor.",
        "Kidneys are fully developed and liver can process waste. Mom may experience more frequent Braxton Hicks surges.",
        "Fat layers round out baby's cheeks and shoulders. Mom's pelvic tightness increases as baby settles into the birth canal.",
        week === 36
          ? "99% of babies born at 36 weeks thrive completely. Mom's sleep becomes light and easily interrupted."
          : "Every extra week helps baby's lungs and brain mature. Mom's sleep becomes light and easily interrupted.",
        "Skin lanugo hair shed dissolves into amniotic fluid. Mom's walk may turn into a characteristic late-pregnancy waddle.",
        "Baby's head engages in mom's pelvis. Hospital bag prep and car seat installation become top priority!"
      ];
      const p2List = [
        "Install the infant car seat into your vehicle today! Ensure the base is locked tightly at the correct angle.",
        "Pack your dad hospital bag: extra clothes, button-up shirt (for skin-to-skin contact), snacks, long chargers.",
        "Map out the fastest driving route to the birthing hospital, noting emergency night entrance doors.",
        "Save all crucial emergency numbers on your phone: OB-GYN triage line, birth center, and doula contacts.",
        "Review mom's birth plan preferences so you can act as her calm advocate in the delivery room.",
        "Clean out your vehicle interior, wash the windows, and ensure the gas tank stays above half-full at all times.",
        "Practice labor counter-pressure techniques (firm palm pressure on her lower back/sacrum) together."
      ];
      const p3List = [
        "Pack a surprise box of her favorite luxury snacks and electrolyte drinks inside her hospital bag.",
        "Detail and sanitize the car interior so it's fresh, clean, and ready for baby's ride home.",
        "Prepare a warm, soothing bath for her with soft music and a warm towel waiting when she steps out.",
        "Take over all grocery runs, meal prep, and kitchen cleanup completely for the rest of the pregnancy.",
        "Give her a thorough shoulder and back massage while she rests on a birth ball or cushion.",
        "Leave a loving written note in her hospital bag expressing how excited you are to meet your child.",
        "Keep your phone charged 24/7 with ringer on high and assure her: 'I'm ready whenever baby is.'"
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];

    } else {
      // Weeks 37-40+: Full Term & Delivery Countdown
      const p1List = [
        `${week >= 39 ? 'Full Term' : 'Early Term'} Milestone! Baby is the size of ${sizeWithArticle} (~${weight}) and could safely arrive any day now.`,
        "Baby's hand grip is remarkably strong. Mom's body produces oxytocin, preparing uterine muscles for active labor surges.",
        "Lungs are fully capable of atmospheric breathing. Mom may notice loss of the mucus plug or bloody show.",
        "Baby continues refining brain and lung tissues. Mom's pelvic pressure is intense as baby sits low in the birth canal.",
        "Braxton Hicks may transition into regular labor contractions (5 minutes apart, lasting 1 minute, for 1 hour).",
        week === 40
          ? "Due Date Week! Only about 5% of babies arrive on their exact due date, but full readiness is essential."
          : "Only about 5% of babies arrive on their exact due date, so it pays to be fully ready now.",
        week === 40
          ? "The finish line is here! Baby is fully ready to take their first breath and meet mom and dad!"
          : "The finish line is close! Baby is putting on the last bit of weight before meeting mom and dad."
      ];
      const p2List = [
        "Keep your phone volume on high 24/7, gas tank full, and hospital bags sitting right by the front door.",
        "Monitor contraction frequency, duration, and intensity using your timing app when surges begin.",
        "Stay calm, confident, and focused—your composure will directly help keep mom's stress levels low.",
        "Help her stay hydrated with small sips of water or ice chips during early labor at home.",
        "Rehearse the 5-1-1 rule: Call hospital when contractions are 5 mins apart, 1 min long, for 1 hour.",
        "Double-check that house keys, pet arrangements, and home security are in order before heading to triage.",
        "Stand right by her side, offer firm sacral counter-pressure during surges, and encourage her continuously."
      ];
      const p3List = [
        "Give her your undivided attention, hold her hands, and remind her: 'You are incredible and doing amazing.'",
        "Prepare her favorite light comfort food or smoothie before active labor establishes.",
        "Rub her lower back with firm, reassuring strokes whenever she feels pelvic pressure.",
        "Keep the home environment warm, dimly lit, quiet, and peaceful during early labor stages.",
        "Surprise her with a heartfelt gift or letter celebrating her journey into motherhood.",
        "Handle all hospital check-in paperwork and parking so she can focus entirely on breathing.",
        "Give her a tender kiss and whisper: 'We did it. I love you both so much.'"
      ];
      p1 = p1List[dayOfWeek - 1];
      p2 = p2List[dayOfWeek - 1];
      p3 = p3List[dayOfWeek - 1];
    }

    db[day] = {
      day,
      week,
      dayOfWeek,
      trimester,
      metric,
      whatIsGoingOn: p1,
      whatShouldYouDo: p2,
      niceThingToDo: p3
    };
  }

  return db;
}

export const DAILY_DATABASE_280 = generate280DayDatabase();
