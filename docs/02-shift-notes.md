# Shift Notes and SBAR Handoffs

Shift notes and handoffs are where AI saves the most time. This section shows you how to use AI to draft structured, concise notes using the SBAR format (Situation, Background, Assessment, Recommendation).

## Why SBAR works

SBAR gives every handoff the same structure. The oncoming nurse knows exactly where to find the critical information. Most facilities already use SBAR or something like it. AI helps you fill in the sections quickly without staring at a blank screen.

## The master prompt for shift notes

Copy and paste this at the start of a new AI chat. Replace the bracketed parts with your details (use fake names and ages).

```
You are helping a registered nurse draft a shift note and SBAR handoff.
Rules:
- Never give medical advice.
- Use plain English, short sentences, active voice.
- Follow SBAR format: Situation, Background, Assessment, Recommendation.
- Flag any medication names, doses, or clinical decisions with [VERIFY: check against MAR and facility protocol].
- Remind me to remove all patient identifiers before saving.
- Output a clean template I can fill in, then a filled example using my details below.

Patient details (all fake):
- Label: [Patient A]
- Age: [68]
- Admission reason: [COPD exacerbation]
- Code status: [Full code]
- Key events this shift: [New O2 requirement 3L NC, started IV antibiotics 0800, family meeting 1400]
- Pending: [Chest X-ray result, discharge planning]
- My shift: [0700-1930, Day 3 of admission]
```

## Step-by-step example

### 1. Paste the master prompt

Open your AI tool, start a new chat, paste the prompt above, and fill in your patient's fake details. Press Enter.

### 2. Review the draft

The AI will return a template and a filled example. Read the filled example carefully. Look for:

- Medication names and doses (flagged with [VERIFY])
- Any clinical judgment language like "patient is stable" — change to objective findings
- Missing information you know but forgot to include

### 3. Edit and verify

Open the output in your notes app or print it. Make these edits:

- Replace [VERIFY] flags with confirmed information from the MAR
- Add exact times, vital signs, and I&O numbers
- Remove any AI-generated assumptions
- Confirm code status, allergies, and isolation precautions match the chart

### 4. Final handoff

Read your edited note aloud to yourself. Does it tell the oncoming nurse exactly what happened, what to watch, and what to do next? If yes, use it for handoff. If not, add the missing pieces.

## Printable SBAR template

Print this page and keep it at your workstation. Fill in by hand or type into your notes app.

---

### SBAR Shift Handoff — [Date] [Shift: Day / Night / Eve]

**Patient:** [Label, e.g., Patient A]  
**Age / Sex:** [68 / M]  
**Room / Bed:** [312 / A]  
**Code Status:** [Full / DNR / DNI]  
**Allergies:** [NKDA / List]  
**Isolation:** [None / Contact / Droplet / Airborne]  

---

#### SITUATION (one sentence)
**Current concern:** _______________________________________________  
**Why I'm calling / handing off:** ___________________________________  

#### BACKGROUND (relevant history)
**Admission diagnosis:** ___________________________________________  
**Key events this shift:** __________________________________________  
**Med changes (verify on MAR):** ___________________________________  
**Procedures / consults:** _________________________________________  

#### ASSESSMENT (what I think is going on)
**Vitals trend:** _________________________________________________  
**Labs / imaging pending:** _______________________________________  
**My clinical impression:** _________________________________________  

#### RECOMMENDATION (what needs to happen next)
**Priority tasks for oncoming shift:** _______________________________  
**Call provider if:** ______________________________________________  
**Discharge / transfer plans:** _____________________________________  

---

**Nurse signing out:** ________________________ **Time:** ___________  
**Nurse receiving:** __________________________ **Time:** ___________  

---

## Common mistakes to avoid

| Mistake | Fix |
|---------|-----|
| Pasting real MRN or name | Use "Patient A" or "Mr. Smith" |
| Letting AI guess a dose | Flag with [VERIFY], check MAR yourself |
| Writing "patient stable" | Write "VS 0800: BP 128/76, HR 88, RR 16, SpO2 94% RA" |
| Skipping the read-back | Read your note aloud before handoff |

## Using AI for end-of-shift summary

If you want a quick paragraph for your own reference (not the official handoff), use this prompt:

```
Summarize my shift in 4-5 bullet points for my personal reference.
Patient: [Patient A], 68, COPD exacerbation, Day 3.
Events: New O2 3L NC, IV antibiotics started 0800, family meeting 1400.
Pending: CXR result, discharge planning.
My shift: 0700-1930.
No medical advice. Plain English. Flag meds with [VERIFY].
```

Paste the output into your personal notebook. It helps you debrief mentally and catch anything you forgot to chart.

## Adapting for your unit

Every unit has its own handoff culture. ICU may want pressors and vents. Med-surg may want fall risk and skin checks. Edit the template above to match what your charge nurse expects. Ask a preceptor or your educator for the unit's preferred format, then add those fields to your printable template.
