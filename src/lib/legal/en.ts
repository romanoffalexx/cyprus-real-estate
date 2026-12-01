import { OPERATOR_ADDRESS, PRIVACY_EMAIL, PRIVACY_POLICY_VERSION } from './types';
import type { LegalDocument } from './types';

export const privacy: LegalDocument = {
  title: 'Privacy Policy',
  updated: '24 November 2026',
  intro:
    'This policy explains what data Express Travel processes when you use the website, why it is needed, the legal bases used, and how to exercise your rights. For visitors in the European Economic Area, the General Data Protection Regulation (GDPR) and national law apply.',
  sections: [
    {
      title: '1. Controller and contact details',
      paragraphs: [
        `The website operator is Express Travel. Postal address: ${OPERATOR_ADDRESS}.`,
        `For data-processing questions and rights requests: ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: '2. Data we process and its source',
      bullets: [
        'Name, phone number, email address, message and selected property — from enquiry forms that you complete voluntarily.',
        'Policy version and the date and time of consent — recorded when a form is submitted to evidence your decision.',
        'Your choice for optional external content — stored in browser localStorage with the cookie-policy version and change date.',
        'IP address and service request information — processed transiently by the server to limit request frequency and prevent automated spam. They are not written to the enquiries file.',
        'An administrative session token — stored in sessionStorage only after an administrator signs in.',
        'If you enable the OpenStreetMap embed, your browser contacts this independent provider. The provider may process the IP address, request information and its own cookies under its own rules.',
      ],
    },
    {
      title: '3. Purposes and legal bases',
      bullets: [
        'Responding to your enquiry and communicating about the selected service — your consent, Article 6(1)(a) GDPR.',
        'Protecting forms and the administrative area against abuse — the operator’s legitimate interests, Article 6(1)(f) GDPR.',
        'Keeping evidence of cookie and external-content choices — compliance with GDPR and electronic-privacy requirements.',
        'We do not use this data for marketing mailings, profiling or disclosure to developers without a separate lawful basis.',
      ],
    },
    {
      title: '4. Whether providing data is required',
      paragraphs: [
        'Name, phone number and consent are required to submit an enquiry. Email, message and property selection are optional. Without the required data, we cannot process your request.',
        'You can browse the catalogue without submitting a form. Refusing the optional map does not prevent you from viewing descriptions, photos, plans and contact details.',
      ],
    },
    {
      title: '5. Recipients',
      bullets: [
        'Authorised Express Travel administrators who review and delete enquiries through the protected website area.',
        'Infrastructure providers processing requests solely to operate and protect the website. The operator must record specific providers and contractual terms internally.',
        'OpenStreetMap — only if you enable the interactive map.',
        'Public authorities — where disclosure is required by law.',
      ],
    },
    {
      title: '6. Transfers outside the European Economic Area',
      paragraphs: [
        'The website code does not configure a direct export of your data outside the EEA. Requests to infrastructure providers and loading the OpenStreetMap embed may involve processing in other countries; the relevant provider determines the processing location and applicable safeguards.',
        'The operator must verify and document such transfers before using them where they take place outside the EEA.',
      ],
    },
    {
      title: '7. Retention periods and criteria',
      bullets: [
        'Enquiries are kept while needed to respond and communicate about the request. They are deleted once that purpose is achieved unless law or another legal duty requires continued storage. A record-count limit is not a retention period.',
        'The cookie-choice record remains in the browser until settings change or browser storage is cleared.',
        'The administrative token remains valid until sign-out, tab closure or server session expiry; the default server session is 12 hours.',
        'Request-rate counters are held in server memory and removed no later than one hour after the last activity for the relevant key.',
      ],
    },
    {
      title: '8. Data security',
      paragraphs: [
        'Access to enquiries is protected by an administrator password and a verified session token. Enquiries are kept in server file storage, not in a visitor’s localStorage. Forms include server-side required-field checks and submission-rate limits.',
        'The website must be used over HTTPS to protect data in transit. Do not submit information through the forms that is not needed to answer your request.',
      ],
    },
    {
      title: '9. Your rights',
      bullets: [
        'Access your personal data and information about its processing.',
        'Correct inaccurate or incomplete data.',
        'Request erasure where there is no lawful basis for continued storage.',
        'Request restriction of processing in the cases provided by the GDPR.',
        'Receive data you provided in a portable, machine-readable format where applicable.',
        'Object to processing based on legitimate interests.',
        'Withdraw consent at any time; withdrawal does not affect the lawfulness of processing before it was received.',
        'Lodge a complaint with a supervisory authority in your country of residence, work or the place of the alleged infringement.',
      ],
    },
    {
      title: '10. Submitting a request',
      paragraphs: [
        'Use the data-rights form on the website or email the operator. To prevent disclosure to another person, we may ask you to verify your identity and provide information needed to locate your data.',
        'A response is normally provided within one month of receipt. Where permitted by the GDPR, this may be extended by a further two months and you will be notified.',
      ],
    },
    {
      title: '11. Automated decision-making',
      paragraphs: [
        'The website does not make automated decisions with legal or similarly significant effects and does not profile visitors.',
      ],
    },
    {
      title: '12. Policy changes',
      paragraphs: [
        `Current policy version: ${PRIVACY_POLICY_VERSION}. If new processing purposes or optional technology categories are introduced, we will update the documents and obtain new consent first where required.`,
      ],
    },
  ],
};

export const cookie: LegalDocument = {
  title: 'Cookie and Local Storage Policy',
  updated: '24 November 2026',
  intro:
    'The website uses browser local storage to remember your choice and to maintain a protected administrative session. The website has no advertising pixels, web analytics or marketing cookies.',
  sections: [
    {
      title: '1. What this policy covers',
      paragraphs: [
        'Cookies are small files that a website or external provider may store in a browser. localStorage and sessionStorage are other browser storage mechanisms. The external map is a separate technology: it loads content from OpenStreetMap servers and may use their own cookies or storage.',
        'Necessary technologies support a selected feature. Optional technologies are not loaded or stored before you give separate permission.',
      ],
    },
    {
      title: '2. Categories',
      bullets: [
        'Necessary: your choice record, interface language, request-rate limiting and the administrative session. These cannot be disabled while retaining those features.',
        'Functional external resources: the OpenStreetMap interactive map. You may enable or reject this category.',
        'Analytics and marketing: not currently used. If introduced, this policy and table will be updated before activation and consent will be requested for optional technologies.',
      ],
    },
    {
      title: '3. How consent works',
      paragraphs: [
        'The optional map is not loaded before your first decision. “Accept all” enables the functional category; “Reject all” leaves it disabled. Settings let you choose categories separately and save your decision.',
        'We store the policy version, decision date and time, selected categories and change method in the cookie-consent localStorage key. An old accepted value without a version and categories is not treated as consent to new technologies.',
      ],
    },
    {
      title: '4. Changing or withdrawing consent',
      paragraphs: [
        'Use the permanent “Cookie settings” link in the website footer. Disabling the functional category and saving stops new map loads. Content already downloaded by the browser cannot be recalled, but further requests to the provider stop.',
        'You can also clear site data in browser settings. The banner will then reappear and optional technologies will remain disabled until a new decision is made.',
      ],
    },
    {
      title: '5. External map',
      paragraphs: [
        'The map is embedded from openstreetmap.org. Express Travel does not control that provider’s cookies or data processing. Consider the OpenStreetMap rules before enabling the map; refusing it does not restrict access to other property information.',
      ],
    },
    {
      title: '6. Updates',
      paragraphs: [
        'If the technology set changes, we will update the table and policy version. Consent for new optional categories will be requested before activation.',
      ],
    },
  ],
};
