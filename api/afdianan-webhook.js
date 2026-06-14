/**
 * Aifadian Webhook Receiver
 *
 * Aifadian will POST order events to this URL whenever a user pays you.
 * We record every paid order (out_trade_no + user info) in a Vercel KV
 * store so the /api/verify-order endpoint can confirm an order is real.
 *
 * Configure the webhook URL in your Aifadian creator dashboard:
 *   https://afdian.com/dash/webhook
 *   → Set URL to:  https://<your-domain>/api/afdianan-webhook
 *
 * Required env vars:
 *   - AFDIANAN_TOKEN: same token you use for API calls
 *   - KV_REST_API_URL: Vercel KV REST endpoint (set automatically when you add KV)
 *   - KV_REST_API_TOKEN: Vercel KV REST token
 *
 * If Vercel KV is not configured, this endpoint simply logs to console
 * (useful for local dev). For production, set up Vercel KV.
 */

import crypto from 'crypto';

/**
 * Verify the request actually came from Aifadian.
 * Aifadian signs the request body as MD5(JSON body + token).
 */
function verifySignature(rawBody, token, providedSign) {
  if (!token || !providedSign) return false;
  const expected = crypto
    .createHash('md5')
    .update(rawBody + token, 'utf8')
    .digest('hex');
  return expected === providedSign;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ec: 405, em: 'Method not allowed' });
  }

  // Aifadian sends JSON; raw body is needed for signature verification
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  const sign = req.headers['sign'] || req.body?.sign;
  const token = process.env.AFDIANAN_TOKEN;

  if (!verifySignature(rawBody, token, sign)) {
    console.warn('[webhook] signature verification failed');
    return res.status(401).json({ ec: 401, em: 'Invalid signature' });
  }

  const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

  // payload.data is an array of orders in most cases
  if (!payload || payload.ec !== 200 || !payload.data) {
    return res.status(400).json({ ec: 400, em: 'Invalid payload' });
  }

  const orders = Array.isArray(payload.data) ? payload.data : [payload.data];
  const paidOrders = [];

  for (const order of orders) {
    // status: 2 = paid (per Aifadian webhook docs)
    if (order.status === 2 && order.out_trade_no) {
      paidOrders.push({
        out_trade_no: order.out_trade_no,
        user_id: order.user_id,
        plan_id: order.plan_id,
        month: order.month,
        total_amount: order.total_amount,
        show_amount: order.show_amount,
        remark: order.remark,
        redeem_id: order.redeem_id,
        product_type: order.product_type,
        discount: order.discount,
        sku_detail: order.sku_detail,
        address: order.address_person
          ? {
              person: order.address_person,
              phone: order.address_phone,
              address: order.address_address,
            }
          : null,
        paid_at: new Date().toISOString(),
      });
    }
  }

  if (paidOrders.length === 0) {
    // Aifadian requires ec:200 to mark webhook delivered
    return res.status(200).json({ ec: 200, em: 'ok (no paid orders)' });
  }

  // Persist to Vercel KV (if configured) — otherwise just log
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;

  if (kvUrl && kvToken) {
    for (const order of paidOrders) {
      try {
        await fetch(`${kvUrl}/set/order:${order.out_trade_no}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${kvToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(order),
        });
      } catch (err) {
        console.error('[webhook] KV write failed:', err);
      }
    }
  } else {
    console.log('[webhook] received paid orders (KV not configured, logging only):', paidOrders);
  }

  // Aifadian requires ec:200 response
  return res.status(200).json({ ec: 200, em: '' });
}
