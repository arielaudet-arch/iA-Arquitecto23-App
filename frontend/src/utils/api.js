const API_BASE = window.__IA_API_URL__ || "http://localhost:3000";

export async function generatePlanText(brief){
  const res = await fetch(API_BASE + "/generate-plan-text", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ brief })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function generatePlanImage(file, brief){
  const form = new FormData();
  form.append('image', file);
  form.append('brief', brief || '');
  const res = await fetch(API_BASE + "/generate-plan-image", {
    method: "POST",
    body: form
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
