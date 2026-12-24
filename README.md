# CareBridge: Understanding your health

I built this for people who find medical English hard to follow, so they can understand their own health record. It is a patient-facing SMART on FHIR app that uses only made-up (synthetic) patients.

With it, a patient can read their record in English, 中文, Español or Français, see which preventive care may be due, and share a summary by QR code.

**Try it:** https://zhaoyuxin06.github.io/FHIR-Smart-App/launch.html  
**Code:** https://github.com/zhaoyuxin06/FHIR-Smart-App

## Launch instructions

You don’t need to set anything up. The app runs a **patient standalone launch** against the SMART Health IT R4 sandbox (`launch.smarthealthit.org`).

1. **Open the “Try it” link.** “Starting patient sign-in…” appears, then the sandbox takes over.
2. **Pick a sample patient and approve.** You land on **My summary**.
3. **Look around.** Your name, recent results and record lists should be there.
4. **Open “Check my preventive care”.** Four checks appear, each with an icon and a written status.
5. **Go back and select “Create health link”.** Scan the QR code to open the shared summary.
6. **Change the language** using the menu at the top.
7. **Sign out** before trying someone else.

To search for a particular patient, start [here](https://zhaoyuxin06.github.io/FHIR-Smart-App/launch/launch.html) and allow pop-ups.

## Requirement 1: Working app and clear purpose

I started with the HL7 starter app, which already had sign-in, a patient summary and a SMART Health Link. My additions:

- **Preventive care tracker:** flu shot, blood pressure, colorectal screening and HbA1c.
- **Recent results:** height, blood pressure, HDL and LDL with dates.
- **Language support:** four languages, including translations of some condition names.
- **Easier reading:** a phone-friendly layout and clear messages when data is missing.

## Requirement 2: FHIR data retrieval and use

Everything is read-only FHIR R4, limited to the signed-in patient. The patient’s ID links each record to them.

**The summary page (`index.html`)**

- `loadSummary` reads the Patient for name, gender, birth date and age.
- `search` asks for `Condition`, `AllergyIntolerance`, `MedicationRequest`, `Immunization` and `Observation`, using `?patient={id}&_count=20`.
- `loadRecent` asks for observations by LOINC code: height (8302-2), blood pressure (85354-9, 55284-4, 8480-6, 8462-4), HDL (2085-9) and LDL (13457-7). `showRecent` keeps the newest of each.

**The preventive care page (`caregaps.html`)**

It fetches all pages of the patient’s `Immunization`, `Procedure` and `Condition` records, plus observations for blood pressure, HbA1c (4548-4) and stool tests (57905-2, 29771-3, 77353-1, 77354-9). Then it applies these rules:

- **Flu shot (adults):** current if given since July 1 of this flu season.
- **Blood pressure (adults):** checked within 1 year if 40 or older, or with a high reading or hypertension. Otherwise within 3 years.
- **Colorectal screening (45–75):** colonoscopy lasts 10 years, sigmoidoscopy or CT 5, stool DNA 3, FIT 1.
- **HbA1c (active diabetes):** checked within the past year.

The rules are simplified from USPSTF, CDC and diabetes care guidance.

## Requirement 3: SMART workflow and settings

I use the `fhirclient` library (version 3.0.1).

**How sign-in works**

1. `launch.html` calls `FHIR.oauth2.authorize()`.
2. The library finds the sign-in addresses at `{iss}/.well-known/smart-configuration`.
3. The browser goes to the sandbox, where the patient is chosen and access approved.
4. The sandbox returns to `index.html` with a one-time authorization code.
5. `FHIR.oauth2.ready()` exchanges the code for an access token.
6. The app sends that token with each FHIR request.

The library also saves a `state` value to match the reply to the request, and uses PKCE when the server supports it, so a stolen code cannot be used by itself.

**My settings**

- **Launch type:** patient standalone, started from my app.
- **FHIR server (`iss`):** the sandbox’s R4 address, built in `launch.html`.
- **Client ID:** `my_web_app`. It names the app and is not a secret. There is no client secret.
- **Redirect URI:** `index.html`, turned into the full GitHub Pages address. A registered server requires an exact match.
- **Scopes:**
  - `launch/patient`: choose a patient at sign-in.
  - `openid fhirUser`: identify the user (not currently used by the app).
  - `patient/Patient.read`, `patient/AllergyIntolerance.read`, `patient/Condition.read`, `patient/MedicationRequest.read`, `patient/Immunization.read`, `patient/Observation.read`, `patient/Procedure.read`: read only those record types for that patient.

A server may grant fewer scopes than requested.

## Requirement 4: Accurate and understandable information

I try not to say more than the data shows.

- “No records returned” does not mean the patient has none.
- A failed request says it could not load, and a partly loaded summary cannot be shared.
- “No record found” is kept separate from “Overdue”.
- Icons always come with words.
- Translated conditions keep the English term beside them. Unlisted terms stay in English.

## Requirement 5: Responsible development

**Privacy and secrets:** all patients are synthetic. The repository holds no passwords or client secrets. The access token stays in the browser tab’s session storage and is cleared on sign-out.

**What the app can’t do yet**

- It is not medical advice or a validated quality measure.
- The tracker recognises only certain codes and names, and ignores family history and care recorded elsewhere.
- Summary lists show up to 20 records per type without status, so past items may look current.
- Translations are AI-generated and not medically reviewed. Many medical names stay in English.
- The shared summary has not been formally validated.
- Anyone with the health link can read it. There is no passcode or expiry, and it uses public demo servers.

## Requirement 6: “Kill the Clipboard”

Instead of rewriting their history on intake forms, a patient can share conditions, allergies, medications, immunizations and results as a SMART Health Link or QR code.

The summary is built and encrypted in the browser, then uploaded to the `api.vaxx.link` demo server. The key is in the link after the `#`. The QR code opens `viewer.tcpdev.org`, which fetches and decrypts it.

**Next steps:** a passcode, an expiry date, choosing what to share and reviewed translations.

*Built from the HL7 starter app with help from AI tools.*
