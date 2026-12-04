/**
 * Exact wording of the optional text-message consent on the cash offer form.
 * The lead email records whether it was ticked and this exact text, so there is a record of
 * what the seller agreed to. Change the wording here only, and keep a dated copy of the old one.
 *
 * Unticked by default and never required to submit: consent can't be a condition of a sale.
 */
export const SMS_CONSENT_TEXT =
  'Optional: Yes, Cash4HomeFL may call and text me at the number above about my property, including automated texts. Consent is not a condition of any sale. Msg & data rates may apply. Reply STOP to opt out, HELP for help.';

/** Bump when SMS_CONSENT_TEXT changes, so each lead shows which version the seller saw. */
export const SMS_CONSENT_VERSION = '2026-12-04';
