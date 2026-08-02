// Server-side proxy to the Express backend. Running this on the server
// (not the browser) sidesteps CORS entirely — the browser only ever talks
// to this same-origin route.

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8001';
// Base used to build the clickable short link shown to the user.
const PUBLIC_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || BACKEND_URL;

export async function POST(request) {
  let url;
  try {
    ({ url } = await request.json());
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  if (!url || !url.trim()) {
    return Response.json({ error: 'Please enter a URL.' }, { status: 400 });
  }

  url = url.trim();
  // Be forgiving: "example.com" → "https://example.com" so the redirect is absolute.
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;

  try {
    const res = await fetch(`${BACKEND_URL}/url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ URL: url }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return Response.json(
        { error: err.error || 'The URL service returned an error.' },
        { status: res.status },
      );
    }

    const data = await res.json();
    return Response.json({
      id: data.id,
      shortUrl: `${PUBLIC_BASE}/url/${data.id}`,
      original: url,
    });
  } catch {
    return Response.json(
      { error: 'Could not reach the URL service. Is the backend running on port 8001?' },
      { status: 502 },
    );
  }
}
