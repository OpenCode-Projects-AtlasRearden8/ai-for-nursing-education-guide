# Reviewing Protocols with AI

Facility protocols can be 30-page PDFs with dense clinical language. AI can help you find the section you need, summarize steps, and generate a quick-reference checklist — so you spend less time searching and more time caring for patients.

## What AI can and cannot do with protocols

**AI can:**
- Summarize long sections in plain language
- Generate a step-by-step checklist from a protocol
- Find where a topic appears in a long document
- Translate complex wording into simpler sentences

**AI cannot:**
- Replace your facility's official protocol
- Tell you what to do for your specific patient
- Verify that its summary is complete or accurate
- Access your intranet or locked policy database

**You must read the original protocol** and confirm the AI summary matches before acting.

## The master prompt for protocol review

Copy this into a new AI chat. Paste the protocol text yourself (if your facility allows), then fill in your question. Use fake patient details.

```
You are helping a registered nurse review a facility protocol.
Rules:
- Education only, no medical advice.
- The user will paste protocol text. Do not invent any protocol content.
- Summarize only what is in the pasted text.
- Quote exact steps where possible; do not paraphrase medication doses unless they appear in the text.
- Flag anything that sounds like a medication dose, timing, or clinical decision with [VERIFY against original protocol].
- Output: (1) plain-language summary, (2) step-by-step checklist, (3) "things to double-check in original."
- Add disclaimer: "This summary is not the official protocol. Always refer to the current facility policy."

Protocol text: [paste protocol text here — redact any patient identifiers]

My question: [e.g., "What are the wound dressing change steps for this protocol?"]
```

## Step-by-step: reviewing a protocol

### 1. Get the protocol text

Open your facility's policy database. Copy the section you need into a document. Redact any patient identifiers if present (most protocols won't have them, but check).

### 2. Paste into AI with the master prompt

Start a new AI chat. Paste the master prompt, then paste the protocol text in place of `[paste protocol text here]`. Add your specific question at the bottom. Press Enter.

### 3. Read the summary

The AI returns three parts:
1. **Plain-language summary** — what the protocol says overall
2. **Step-by-step checklist** — actions to take
3. **Things to double-check** — flags for medication doses, timing, and clinical decisions

Read all three carefully.

### 4. Verify against the original

Open the original protocol side-by-side with the AI output. For every [VERIFY] flag:

- Read the exact sentence in the original protocol
- Confirm medication names, doses, routes, frequencies match exactly
- Confirm time intervals ("q4h," "every shift," "within 30 minutes") match
- Confirm the step order matches

If anything differs, **trust the original protocol**, not the AI.

### 5. Create your quick-reference

If the summary is accurate, copy the step-by-step checklist into your notes app or print it. Use it as a memory aid during your shift, not as a substitute for reading the full protocol when in doubt.

## Printable protocol review template

Print this and fill in when reviewing a protocol with AI help.

---

### Protocol Review Quick-Reference — [Date]

**Protocol name:** _______________________________________________  
**Protocol version / date:** _____________________________________  
**Source:** ___________________________________________________  
**Nurse reviewing:** __________________ **Time:** __________  

---

**Plain-language summary (what this protocol is about):**  
_______________________________________________________________  
_______________________________________________________________  
_______________________________________________________________

---

**Step-by-step checklist:**
1. ___________________________________________________________ [VERIFY? Y/N]
2. ___________________________________________________________ [VERIFY? Y/N]
3. ___________________________________________________________ [VERIFY? Y/N]
4. ___________________________________________________________ [VERIFY? Y/N]
5. ___________________________________________________________ [VERIFY? Y/N]

---

**Medication / dose / timing flags to re-check in original:**
_______________________________________________________________  
_______________________________________________________________

**Discrepancies found between AI summary and original protocol:**
_______________________________________________________________  
_______________________________________________________________

**Final sign-off:** I have read the original protocol and confirmed this summary matches.

**Signature:** ________________________ **Date:** __________

---

## Example: wound care protocol

Suppose your facility has a 12-page wound care protocol. You want the dressing change steps for a Stage 2 sacral pressure injury.

**Your AI prompt:**
```
Protocol text: [paste wound care protocol section here]
My question: "What are the exact dressing change steps for a Stage 2 sacral pressure injury?"
```

**AI output might give you:**
1. Perform hand hygiene and don gloves.
2. Remove old dressing; assess wound bed.
3. Measure wound (length, width, depth).
4. Cleanse with normal saline.
5. Apply hydrocolloid dressing.
6. Document in wound assessment flow sheet.

**You verify:**
- Step 4: Does your facility say normal saline or wound cleanser? Check original.
- Step 5: Is hydrocolloid correct for Stage 2, or does your facility prefer foam? Check original.

**Result:** You have a clean checklist you can follow, but every step came from your facility's actual protocol.

## Common protocol mistakes

| Mistake | Consequence | Fix |
|---------|-------------|-----|
| Trusting AI summary without reading original | Miss a contraindication or updated step | Always open the original |
| Letting AI invent a dose | Medication error risk | Flag [VERIFY], check MAR + protocol |
| Using an old protocol version | Practice based on outdated guidance | Check protocol version date before copying |
| Skipping the disclaimer | Acting on AI as if it's policy | Keep the education-only disclaimer visible |

## Where to find protocols

Most facilities store policies on an intranet, policy management system (e.g., PolicyTech, MCN), or shared drive. Ask your educator or unit secretary where the current protocol library lives. Bookmark it. Know how to search it before you need it urgently.
