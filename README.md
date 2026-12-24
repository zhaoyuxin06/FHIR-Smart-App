# My Health Summary: a patient-facing SMART on FHIR app

## Launch instructions

**Start here:** https://zhaoyuxin06.github.io/FHIR-Smart-App/launch.html

- Sandbox: SMART Health IT R4 launcher (`launch.smarthealthit.org`)
- Launch mode: patient standalone. There is nothing to type in or configure.

1. Open the link above. It sends you to the sandbox sign-in.
2. Choose a sample patient and approve access.
3. You should see **My summary**, with the patient’s name, recent results and record lists.
4. Choose **Check my preventive care** to see four screening checks.
5. Go back and choose **Create health link**. A QR code appears; scan it to open the summary.
6. Use the menu at the top to switch between English, 中文, Español and Français.
7. Choose **Sign out** before trying another patient.

To search for a specific patient, start at https://zhaoyuxin06.github.io/FHIR-Smart-App/launch/launch.html instead (allow pop-ups).

## Requirement 1: Working app and purpose

The app is for patients who want to understand their health information, including people who find English medical terms difficult.

Built from the HL7 starter, which provided sign-in, a patient summary and a SMART Health Link. I added:

- A preventive care tracker
- Recent results (height, blood pressure, HDL, LDL)
- Four languages, with translations for some common condition names
- Clearer handling of missing and failed data, and a phone-friendly layout

## Requirement 2: FHIR data retrieval and use

All requests are FHIR R4 reads for the signed-in patient (`client.patient.id`).

| Resource | Used for |
| --- | --- |
| Patient | Name, gender, birth date, age |
| Condition | Problems list; diabetes, blood pressure and colon history checks |
| AllergyIntolerance, MedicationRequest | Summary lists |
| Immunization | Summary list; flu shot check |
| Observation | Results; recent results by LOINC code; blood pressure, HbA1c and stool test checks |
| Procedure | Colonoscopy and similar screening checks |

Each clinical resource refers to the patient, so requests use `?patient={id}`. The summary code is in `index.html` and the tracker in `caregaps.html`.

**Preventive care rules**

| Check | Who | Counts as up to date |
| --- | --- | --- |
| Flu shot | Adults | Since July 1 of this flu season |
| Blood pressure | Adults | Within 1 year (age 40+, high reading or hypertension), otherwise 3 years |
| Colorectal screening | Ages 45–75 | Colonoscopy 10 years; sigmoidoscopy or CT 5 years; stool DNA 3 years; FIT 1 year |
| HbA1c | Active diabetes | Within 1 year |

These are simplified from USPSTF, CDC and diabetes care guidance.

## Requirement 3: SMART workflow and settings

Library: `fhirclient` 3.0.1.

| Setting | Value |
| --- | --- |
| Launch type | Patient standalone |
| FHIR server (`iss`) | SMART sandbox R4 address built in `launch.html`; the library discovers the authorization endpoints from it |
| Client ID | `my_web_app` (public client, no secret) |
| Scopes | `launch/patient openid fhirUser patient/Patient.read patient/AllergyIntolerance.read patient/Condition.read patient/MedicationRequest.read patient/Immunization.read patient/Observation.read patient/Procedure.read` |
| Redirect URI | `index.html`, resolved to the full GitHub Pages address |

- `launch/patient` asks for a patient to be chosen. `openid fhirUser` requests the signed-in user’s identity, which the app does not currently use. Each `patient/….read` allows reading that record type for this patient. A server may grant fewer scopes.
- `FHIR.oauth2.authorize()` redirects to the authorization server.
- The sandbox returns to `index.html` with an authorization code.
- `FHIR.oauth2.ready()` exchanges the code for an access token and returns a client that sends the token with each FHIR request.

## Requirement 4: Accurate and understandable information

- An empty list says no records were returned, not that the patient has none.
- A failed request says the data could not be loaded, and sharing is blocked if part of the summary failed.
- The tracker separates “No record found” from “Overdue”.
- Statuses use words as well as icons.
- Condition translations keep the recorded English term. Unlisted terms stay in English.

## Requirement 5: Responsible development

**Synthetic data:** the app uses only sample patients from the SMART sandbox.

**Secrets:** there is no client secret or password in the repository. The access token is kept in the browser tab’s session storage and is cleared on sign-out.

**Limitations**

- Not medical advice and not a validated quality measure.
- Screening checks match only certain codes and names, and ignore family history and care recorded elsewhere.
- Summary lists show at most the first 20 records per type, without status, so past items may look current.
- Translations are AI-generated and not reviewed by a medical translator. Medication, vaccine and many condition names stay in English.
- The summary follows the International Patient Summary structure but has not been validated.
- Anyone with the health link can read the summary. It has no passcode or expiry and uses public demo servers.

## Requirement 6: “Kill the Clipboard”

Patients can share a summary (conditions, allergies, medications, immunizations and results) as a SMART Health Link or QR code, instead of rewriting it on intake forms.

The app builds the summary in the browser, encrypts it, and uploads the encrypted file to the `api.vaxx.link` demo server. The key is inside the link, after the `#`. The QR code opens `viewer.tcpdev.org`, which fetches and decrypts the summary.

**Planned improvements:** passcode, expiry, choosing what to share, and reviewed translations.

## Acknowledgments

Built from the HL7 starter app, with help from AI tools.
