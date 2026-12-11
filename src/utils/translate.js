const GOOGLE_GTX_URL =
  import.meta.env.VITE_GOOGLE_GTX_URL || 'https://translate.googleapis.com/translate_a/single';
const MYMEMORY_URL =
  import.meta.env.VITE_MYMEMORY_URL || 'https://api.mymemory.translated.net/get';

function isValidTranslation(original, translated) {
  if (!translated || typeof translated !== 'string') return false;
  const orig = original.trim();
  const clean = translated.trim();
  if (!clean) return false;

  // Don't accept unchanged French text as a "completed" translation
  if (clean.toLowerCase() === orig.toLowerCase()) return false;

  // Reject MyMemory warning strings
  if (/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE PAIR/i.test(clean)) {
    return false;
  }

  // Reject fuzzy memory hits that inject leading numbering (e.g. "6. ...") when original had none
  if (!/^\d+[\.\)]\s/.test(orig) && /^\d+[\.\)]\s/.test(clean)) {
    return false;
  }

  // Reject wildly disproportionate length (hallucinated/mismatched memory hit)
  if (orig.length > 10 && clean.length > orig.length * 2.4 + 30) {
    return false;
  }

  return true;
}

async function translateViaGoogleGtx(text) {
  const params = new URLSearchParams({
    client: 'gtx',
    sl: 'fr',
    tl: 'en',
    dt: 't',
    q: text,
  });

  const response = await fetch(`${GOOGLE_GTX_URL}?${params.toString()}`);
  if (!response.ok) throw new Error(`GTX ${response.status}`);

  const data = await response.json();
  if (!Array.isArray(data?.[0])) throw new Error('Invalid GTX response');

  const translated = data[0].map((chunk) => chunk?.[0] || '').join('').trim();
  if (!isValidTranslation(text, translated)) {
    throw new Error('Invalid GTX translation');
  }

  return translated;
}

async function translateViaMyMemory(text) {
  const params = new URLSearchParams({
    q: text,
    langpair: 'fr|en',
    de: 'contact@aria-mg.com',
  });

  const response = await fetch(`${MYMEMORY_URL}?${params.toString()}`);
  if (!response.ok) throw new Error(`MyMemory ${response.status}`);

  const data = await response.json();
  const translated = data?.responseData?.translatedText?.trim();

  if (data?.responseStatus !== 200 || !isValidTranslation(text, translated)) {
    throw new Error('Invalid MyMemory translation');
  }

  return translated;
}

/**
 * Returns { text, ok } so the store only caches verified translations
 * and retries failed ones next time instead of locking French into localStorage.
 */
export async function translateFrToEn(text) {
  if (!text || typeof text !== 'string' || !text.trim()) {
    return { text, ok: true };
  }

  try {
    const translated = await translateViaGoogleGtx(text);
    return { text: translated, ok: true };
  } catch {
    try {
      const translated = await translateViaMyMemory(text);
      return { text: translated, ok: true };
    } catch {
      return { text, ok: false };
    }
  }
}
