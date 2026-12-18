# Preparing for Rounds

Rounds are fast. Physicians move quickly from patient to patient. Being prepared means you can advocate for your patient, anticipate questions, and avoid the "I'll have to look that up" scramble. AI helps you build a concise prep sheet in minutes.

## What a good rounds prep sheet includes

- Patient label, age, admission reason, day of stay
- Code status and isolation
- Current vitals trend (last 24 hours)
- Key labs and imaging (pending and recent)
- Active medications (especially changes)
- Lines, drains, devices
- Your top 2-3 concerns or questions for the team

## The master prompt for rounds prep

Copy this into a new AI chat. Replace bracketed details with your patient's fake label and clinical picture.

```
You are helping a registered nurse prepare for interdisciplinary rounds.
Rules:
- Education only, no medical advice.
- Output a concise, scannable prep sheet (max 1 page).
- Use tables or bullet points, not paragraphs.
- Flag any medication doses, lab values, or clinical recommendations with [VERIFY against chart].
- Include a "Questions for the team" section.
- Remind me to remove all patient identifiers before printing.
- Plain English, no jargon unless it's standard unit terminology.

Patient details (all fake):
- Label: [Patient A]
- Age: [68]
- Admission: [COPD exacerbation, Day 4]
- Code status: [Full code]
- Isolation: [Contact]
- Vitals trend 24h: [T 37.2-37.8, HR 88-102, RR 18-24, SpO2 92-95% on 3L NC, BP 130s/70s]
- Key labs: [WBC 11.2 (down from 14.5), BNP 450, BMP pending 0600]
- Imaging: [CXR 0600: improved infiltrates]
- Med changes: [Started ceftriaxone + azithromycin Day 1, switched to PO Day 3, scheduled Lasix 20mg IV daily]
- Lines/devices: [PIV left AC, O2 3L NC, sequential compression devices]
- My concerns: [Persistent SpO2 dips to 88% with ambulation, family anxious about discharge]
```

## Step-by-step: building your prep sheet

### 1. Paste the master prompt

Start a new chat, paste the prompt, fill in your patient's fake details. Press Enter.

### 2. Review the output

The AI returns a formatted prep sheet. Check for:

- All your entered data appears correctly
- [VERIFY] flags on every med, lab, and value
- No invented clinical recommendations
- Your "Questions for the team" section is populated

### 3. Verify against the chart

Open the chart side-by-side with the AI output. For every [VERIFY] flag:

- Confirm medication names, doses, routes, and times match the MAR
- Confirm lab values match the most recent results
- Confirm vitals match the flowsheet
- Confirm code status and isolation match the order set

Cross out or update any discrepancies. Do not trust the AI's numbers.

### 4. Add your nursing perspective

The AI doesn't know what you observed at the bedside. Add:

- "Patient refused ambulation x2 this shift — states SOB"
- "Family present, requesting discharge teaching today"
- "Skin check: Stage 1 sacral pressure injury, turning q2h documented"

These are your observations. The AI cannot generate them.

### 5. Print or save

Print the final sheet (one page, landscape works well) or save to your phone/tablet. Keep it with you during rounds.

## Printable rounds prep template

Print this and fill in by hand or type into your notes app.

---

### Rounds Prep Sheet — [Date] [Unit]

**Patient:** [Label] | **Age:** [__] | **Day of stay:** [__]  
**Admission:** _________________________________________________  
**Code:** [Full / DNR / DNI] | **Isolation:** [None / Contact / Droplet / Airborne]  

---

#### Vitals (24h trend)
| Time | Temp | HR | RR | SpO2 / O2 | BP |
|------|------|----|----|-----------|----|
| 0600 |      |    |    |           |    |
| 1200 |      |    |    |           |    |
| 1800 |      |    |    |           |    |
| 0000 |      |    |    |           |    |

#### Key Labs (most recent)
| Lab | Value | Trend | Reference |
|-----|-------|-------|-----------|
| WBC |       |       |           |
| BMP |       |       |           |
| BNP |       |       |           |
| Other |      |       |           |

#### Imaging (pending / recent)
_______________________________________________________________

#### Active Medications (changes bolded)
_______________________________________________________________
_______________________________________________________________

#### Lines / Devices / Tubes
_______________________________________________________________

---

#### MY TOP 3 CONCERNS / QUESTIONS FOR THE TEAM
1. ___________________________________________________________
2. ___________________________________________________________
3. ___________________________________________________________

---

**Prepared by:** ________________________ **Time:** ___________  
**Reviewed with team:** __________________ **Time:** ___________

---

## Using AI during rounds (live)

Some nurses keep AI open on a phone during rounds for quick lookups. If you do this:

- Never speak patient identifiers aloud near the device
- Use generic labels: "my COPD patient on 3L NC"
- Ask AI: "Summarize GOLD 2023 COPD exacerbation discharge criteria in 3 bullets"
- **Always verify** the summary against your facility's protocol or a trusted reference (UpToDate, Lexicomp, facility order sets)
- Close the app when rounds end

## Adapting for your unit

ICU rounds may need pressor doses, vent settings, CRRT parameters. Med-surg may need fall risk, skin, discharge barriers. NICU may need weights, feeds, respiratory support. Take the template above and add the fields your unit uses. Ask your charge nurse or educator what the rounding physicians expect from nursing.
