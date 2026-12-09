// ZeptoMail (Zoho's transactional email service) for notice emails.
// Unlike the notice mailbox's Zoho Mail API, ZeptoMail has no small hourly sending cap,
// so bulk notice batches go through here whenever ZEPTO_API_KEY is set.

const ZEPTO_RETRY_DELAYS_MS = [2000, 5000];

export function isZeptoMailConfigured(): boolean {
  return Boolean((process.env.ZEPTO_API_KEY || "").trim());
}

function zeptoAuthHeader(): string {
  const key = (process.env.ZEPTO_API_KEY || "").trim().replace(/^Zoho-enczapikey\s*/i, "");
  return `Zoho-enczapikey ${key}`;
}

/** Splits a comma/semicolon separated list into unique addresses, keeping the first spelling of each. */
function splitAddresses(list: string | undefined, exclude: Set<string> = new Set()): string[] {
  const out: string[] = [];
  for (const raw of (list || "").split(/[,;]/)) {
    const address = raw.trim();
    const key = address.toLowerCase();
    if (!address || !address.includes("@") || exclude.has(key)) continue;
    exclude.add(key);
    out.push(address);
  }
  return out;
}

const asRecipients = (addresses: string[]) => addresses.map(address => ({ email_address: { address } }));

export interface ZeptoMailInput {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  body: string;
  fromAddress: string;
  fromName: string;
  attachment?: { content: Buffer; filename: string; mimeType?: string };
}

export interface ZeptoMailResult {
  ok: boolean;
  requestId?: string;
  error?: string;
}

/** Sends one email through the ZeptoMail API, retrying throttling, server errors and network failures. */
export async function sendViaZeptoMail(input: ZeptoMailInput): Promise<ZeptoMailResult> {
  const seen = new Set<string>();
  const to = splitAddresses(input.to, seen);
  const cc = splitAddresses(input.cc, seen);
  const bcc = splitAddresses(input.bcc, seen);
  if (to.length === 0) return { ok: false, error: "No valid recipient address" };

  const trimmedBody = input.body.trim();
  const isHtml = trimmedBody.startsWith("<") && trimmedBody.includes(">");

  const payload: Record<string, any> = {
    from: { address: input.fromAddress, name: input.fromName },
    to: asRecipients(to),
    subject: input.subject,
    [isHtml ? "htmlbody" : "textbody"]: input.body,
  };
  if (cc.length > 0) payload.cc = asRecipients(cc);
  if (bcc.length > 0) payload.bcc = asRecipients(bcc);
  if (input.attachment) {
    payload.attachments = [{
      name: input.attachment.filename,
      mime_type: input.attachment.mimeType || "application/pdf",
      content: input.attachment.content.toString("base64"),
    }];
  }

  const host = (process.env.ZEPTO_HOST || "api.zeptomail.in").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const body = JSON.stringify(payload);
  let lastError = "";

  for (let attempt = 0; attempt <= ZEPTO_RETRY_DELAYS_MS.length; attempt++) {
    if (attempt > 0) await new Promise(resolve => setTimeout(resolve, ZEPTO_RETRY_DELAYS_MS[attempt - 1]));
    try {
      const res = await fetch(`https://${host}/v1.1/email`, {
        method: "POST",
        headers: {
          Authorization: zeptoAuthHeader(),
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body,
      });
      const text = await res.text();
      if (res.ok) {
        let requestId: string | undefined;
        try { requestId = JSON.parse(text)?.request_id; } catch {}
        console.log(`[ZeptoMail] Sent "${input.subject}" to ${to.join(", ")} (request ${requestId || "unknown"})`);
        return { ok: true, requestId };
      }
      lastError = `HTTP ${res.status}: ${text.slice(0, 500)}`;
      // Bad requests (invalid address, auth, payload) will fail again, so only throttling and server errors are retried
      if (res.status !== 429 && res.status < 500) break;
    } catch (err: any) {
      lastError = err?.message || String(err);
    }
    console.warn(`[ZeptoMail] Attempt ${attempt + 1} failed for ${to.join(", ")}: ${lastError}`);
  }

  console.error(`[ZeptoMail] Could not send "${input.subject}" to ${to.join(", ")}: ${lastError}`);
  return { ok: false, error: lastError };
}
