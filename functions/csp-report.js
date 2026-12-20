// Receives CSP violation reports (report-uri / report-to). No data is stored.
export async function onRequestPost() {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}
export async function onRequestGet() {
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
}
