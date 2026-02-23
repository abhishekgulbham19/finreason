import sharp from 'sharp';

export async function POST(req) {
  try {
    const { image } = await req.json();
    if (!image) {
      return new Response(JSON.stringify({ error: 'No image provided' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const matches = image.match(/^data:(.+);base64,(.+)$/);
    const base64 = matches ? matches[2] : image;
    const buffer = Buffer.from(base64, 'base64');

    // Preprocess image to improve OCR accuracy
    const processed = await sharp(buffer)
      .grayscale()
      .resize({ width: 1600 })
      .sharpen()
      .normalize()
      .toBuffer();

    // Use tesseract.js recognize API (v7.x) which exposes recognize
    const mod = await import('tesseract.js');
    const Tesseract = mod?.default ?? mod;
    const { data } = await Tesseract.recognize(processed, 'eng');

    const text = data?.text || '';
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

    // Extract amounts and pick the largest as total (heuristic)
    const rawAmounts = text.match(/\$?\d{1,3}(?:[,\d{3}]*)(?:\.\d{2})?/g) || [];
    const amounts = rawAmounts.map((a) => parseFloat(a.replace(/[^0-9.]/g, ''))).filter((n) => !isNaN(n));
    const total = amounts.length ? Math.max(...amounts) : null;

    // Extract date (simple patterns)
    const dateMatch = text.match(/\d{4}-\d{2}-\d{2}|\d{2}\/\d{2}\/\d{4}|\d{1,2}\/\d{1,2}\/\d{2}/);
    const date = dateMatch ? dateMatch[0] : null;

    // Merchant heuristic: first non-empty line with letters
    const merchant = lines.find((l) => /[A-Za-z]/.test(l)) || null;

    const result = { text, lines, total, date, merchant, amounts };

    return new Response(JSON.stringify(result), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
