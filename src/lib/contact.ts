/* This key is meant to be public. All it can do here is add a new contact, never read them. */
const URL = "https://hnnruyllrarhouxborty.supabase.co/rest/v1/rpc/submit_contact";
const KEY = "sb_publishable_7C1kWy3NxQs4oJbEQ6FARw_gZaSmQb8";

export async function sendContact(contact: { name: string; email: string; message: string; interests: string[] }) {
  const res = await fetch(URL, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ p: { site: "klvr", name: contact.name, email: contact.email, message: contact.message, details: { interests: contact.interests, page: location.pathname } } }),
  });
  if (!res.ok) throw new Error("Message not saved");
}
