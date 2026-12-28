import { handleUpload } from '@vercel/blob/client';
import { checkToken } from './_auth.js';

// Client-upload token endpoint for Vercel Blob. The browser uploads the
// file (video/photo/document) directly to Blob storage with a short-lived
// token minted here, so large videos never pass through this function.
// A valid VIKKA AI session token (from /api/pin) is required in the
// client payload before any token is generated.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body) return res.status(400).json({ error: 'Invalid body' });

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        let payload = {};
        try { payload = JSON.parse(clientPayload || '{}'); } catch { payload = {}; }
        if (!checkToken(payload.token)) {
          throw new Error('Unauthorized: PIN required');
        }
        return {
          allowedContentTypes: [
            'video/mp4', 'video/quicktime', 'video/webm', 'video/x-matroska',
            'image/jpeg', 'image/png', 'image/webp', 'image/gif',
            'application/pdf', 'text/plain',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
          ],
          maximumSizeInBytes: 500 * 1024 * 1024,
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ pathname })
        };
      },
      onUploadCompleted: async () => {
        // Nothing to persist here: the browser receives the public URL and
        // includes it in the request it sends to Muse.
      }
    });
    return res.status(200).json(jsonResponse);
  } catch (error) {
    return res.status(400).json({ error: String(error && error.message ? error.message : error) });
  }
}
