# Detailed Content Enrichment & Variation Specification

## Executive Summary
This document specifies the content enhancement plan for the **New Dad Daily Guide App**. The goal of this specification is to eliminate content repetition across the 280-day timeline and enrich the daily dad guidance ("What Should You Do" and "Nice Thing to Do") so that every action item directly responds to mom's specific weekly physiological, anatomical, and emotional needs.

---

## 1. Problem Statement & Root Cause Analysis

### Current Limitations:
1. **Fallback Template Repetition**: While major weeks contain handcrafted advice, intermediate days currently pull from a rotating array of 7 generic topics per trimester. Across a 280-day timeline, this results in recurring phrasing regarding nausea, water bottles, and nursery setup.
2. **Generically Timed Dad Advice**: Some action items are generic (e.g., "help with grocery lifting") rather than tied to what mom's body is experiencing during that specific gestational week (e.g., round ligament pain in Week 16 vs. sciatic nerve pressure in Week 30).
3. **Pillar Alignment Gap**: The 3 pillars (*What's going on*, *What should you do*, *Nice thing to do*) need tighter synchronization so that Pillar 2 and Pillar 3 directly solve or cushion the maternal symptoms described in Pillar 1.

---

## 2. Weekly Maternal Symptom & Dad Action Mapping Matrix

Below is the weekly mapping specification linking mom's physiological stage to dad's weekly priority:

| Gestational Stage | Mom's Primary Physical & Emotional Needs | Pillar 2 Focus (What Dad Should Do) | Pillar 3 Focus (Nice Gesture) |
| :--- | :--- | :--- | :--- |
| **Weeks 1–4** | Implantation, sudden progesterone rise, fatigue, early anxiety | Research prenatal vitamins & OB-GYNs, set up joint calendar, maintain low-stress environment | Quiet evening in, private toast to the journey, handling dinner |
| **Weeks 5–8** | Morning sickness, olfactory sensitivity, breast tenderness, extreme exhaustion | Stock ginger/electrolyte items, remove strong kitchen smells, take over pet/heavy chores | Unscented lotion massager, bedside morning cracker box, soft ice packs |
| **Weeks 9–12** | Blood volume expansion (+45%), mood fluctuations, constipation, anxiety before 12w scan | Track hydration, high-fiber snacks, attend 12-week ultrasound checkup | Small celebration after 12w milestone, heart-felt letter of encouragement |
| **Weeks 13–16** | Energy returning, round ligament stretching, increased appetite, bump showing | Research car seats/strollers, help with wardrobe extensions, track budget | Surprise date night, lower-back massage with warm oil, taking bump photos |
| **Weeks 17–20** | First kicks ("quickening"), pelvic shift, nasal congestion, anatomy scan (20w) | Attend 20-week scan, start room measurements, check paternity leave policy | Frame 20-week scan photo, belly bump butter rub, playlist for baby |
| **Weeks 21–24** | Gestational diabetes test prep, leg cramps, heartburn/acid reflux, skin itching | Stock Tums/antacids, research birth classes, set up night leg cramp relief | Epsom salt foot soak, elevated leg pillows setup, ice cream craving run |
| **Weeks 25–28** | Braxton Hicks, lower back strain, glucose screening, sleep disruption | Set up pregnancy body pillow, test contraction timer apps, review birth preferences | Warm bath preparation, taking over all laundry/vacuuming, morning tea in bed |
| **Weeks 29–32** | Rib crowding, shortness of breath, frequent urination, baby rapid weight gain | Assemble nursery crib & wall anchors, prep small frequent meal plans | Foot and ankle swelling massage, gentle sunset walks, lumbar cushion placement |
| **Weeks 33–36** | Pelvic lightening/pressure, nesting instinct surge, fatigue returning | Install infant car seat & check safety, pack hospital go-bag, save emergency numbers | Car detailing & full gas tank, freezeable meal prep batch, hospital snack box |
| **Weeks 37–40** | Cervical softening, pre-labor contractions, intense physical heaviness | Charge devices, map drive route to hospital, keep gas tank full, monitor 5-1-1 rule | Undivided reassuring presence, gentle hip squeezes during practice surges |

---

## 3. Daily Content Engine Architecture & Specification

To ensure **zero repetition** across all 280 days, the dataset will transition from a hybrid fallback system to a **280-Day Unique Key JSON Database Schema**.

### Proposed Data Schema (`src/data/dailyDatabase280.json`):

```json
{
  "day_142": {
    "day": 142,
    "week": 21,
    "dayOfWeek": 2,
    "trimester": 2,
    "fetalMetric": {
      "size": "Carrot",
      "lengthCm": 26.7,
      "weightGrams": 360,
      "emoji": "🥕"
    },
    "pillar1_goingOn": "Baby's taste buds are now fully active, allowing them to taste subtle flavors from mom's diet in the amniotic fluid. Mom's uterus is pushing higher above her navel, which may start compressing her stomach and causing mild heartburn after meals.",
    "pillar2_shouldDo": "Help mom transition to 5 or 6 smaller, nutrient-dense mini-meals throughout the day rather than 3 large dinners. Keep sugar-free antacids (like Tums) stocked in both the kitchen and her purse.",
    "pillar3_niceThing": "Offer to make her a cool, refreshing cucumber-mint smoothie after work to soothe her digestion and keep her hydrated.",
    "tags": ["nutrition", "heartburn", "taste-buds", "trimester-2"]
  }
}
```

---

## 4. Pillar Synchronization Rules

To maintain high quality and coherence, every single day's 3 paragraphs must follow strict contextual alignment rules:

1. **Rule of Direct Problem-Solution**:
   - If *Pillar 1* mentions **leg cramps due to calcium/magnesium demands in Week 22**, *Pillar 2* must instruct dad to **keep magnesium-rich foods or electrolyte drinks stocked**, and *Pillar 3* must offer **a gentle calf stretch and massage before sleep**.
2. **Rule of Tone Balance**:
   - *Pillar 1* = Informative & Medical (calm, clear tone).
   - *Pillar 2* = Action-Oriented & Tactical (clear, proactive dad steps).
   - *Pillar 3* = Empathetic & Romantic (caring, thoughtful gesture).
3. **No Duplicate Phrasing Constraint**:
   - No generic filler phrases (e.g., "fill her water bottle" or "give her a hug") will be reused across consecutive days. Each gesture must specify a distinct variation (e.g., "add lemon slices to her ice water", "prepare a warm lavender neck wrap", "leave a written note inside her book").

---

## 5. Implementation Roadmap for Content Upgrade

- [x] **Phase 1**: Content Architecture & Matrix Specification (`docs/content_enrichment_spec.md`).
- [ ] **Phase 2**: Creation of complete 280-day unique advice repository (`src/data/dailyDatabase280.json`).
- [ ] **Phase 3**: Refactoring `src/data/pregnancyData.js` to consume the 280-day dataset.
- [ ] **Phase 4**: Verification & Git Commit/Push to Vercel production.
