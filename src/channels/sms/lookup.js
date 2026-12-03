// Twilio Lookup: returns a phone number's line type so we only text real mobiles
// and skip landlines. Costs a small per-lookup fee (~$0.008). Returns one of:
// 'mobile', 'nonFixedVoip', 'fixedVoip', 'landline', or 'unknown'.
import config from '../../config/index.js';

export async function lineType(phone) {
  const { twilioAccountSid: sid, twilioAuthToken: token } = config.phone;
  if (!sid || !token) return 'unknown';
  try {
    const res = await fetch(
      `https://lookups.twilio.com/v2/PhoneNumbers/${encodeURIComponent(phone)}?Fields=line_type_intelligence`,
      { headers: { Authorization: 'Basic ' + Buffer.from(`${sid}:${token}`).toString('base64') } },
    );
    if (!res.ok) return 'unknown';
    const j = await res.json();
    return j?.line_type_intelligence?.type || 'unknown';
  } catch { return 'unknown'; }
}

// Can this line type receive SMS? Mobiles and non-fixed VoIP (Google Voice etc.) can.
export function isTextable(type) {
  return type === 'mobile' || type === 'nonFixedVoip';
}
