// Outreach SMS copy: a short, fixed version of the email flyer, personalized
// with the lead's first name. Kept as a set template (not AI-varied) so every
// text is consistent and controlled. The opt-out line is appended by the sender.
import config from '../config/index.js';

export function buildSmsText(lead) {
  const first = (lead && lead.first_name) ? lead.first_name : 'there';
  const site = (config.outreach.website || 'cowboy-systems.com').replace(/^www\./, '');
  return `Hi ${first}, it's Brian at Cowboy Systems. All-in-one EHR, billing and AI built for PT clinics: faster notes, cleaner claims. Worth a quick 15-min demo? ${site}`;
}

// Same signature as before so the pipeline/aiSend keep working; no AI call.
export async function generateSms(args) {
  return { text: buildSmsText(args.lead) };
}

export default generateSms;
