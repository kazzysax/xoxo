// Only for the local copy of Walrus: its four storage nodes make their own certificates, so this reads each node's certificate once and trusts exactly that one.
import https from 'node:https';
import tls from 'node:tls';
import crypto from 'node:crypto';
const known = new Map();
const cert = (host, port) =>
  known.get(host + port) ??
  known
    .set(
      host + port,
      new Promise((ok, no) => {
        const s = tls.connect({ host, port, rejectUnauthorized: false }, () => {
          const c = s.getPeerCertificate(true);
          s.end();
          ok(c.raw ? new crypto.X509Certificate(c.raw) : null);
        });
        s.on('error', no);
      }),
    )
    .get(host + port);
export async function fetchLocal(input, init = {}) {
  const u = new URL(typeof input === 'string' ? input : (input.url ?? input));
  if (u.hostname !== '127.0.0.1' || u.protocol !== 'https:') return fetch(input, init);
  const c = await cert(u.hostname, u.port),
    body = init.body == null ? null : Buffer.from(await new Response(init.body).arrayBuffer());
  return new Promise((ok, no) => {
    const r = https.request(
      u,
      {
        method: init.method ?? 'GET',
        headers: { ...Object.fromEntries(new Headers(init.headers)), ...(body ? { 'content-length': body.length } : {}) },
        ca: c.toString(),
        checkServerIdentity: (_, p) => (p.raw.equals(c.raw) ? undefined : new Error('another certificate')),
        signal: init.signal,
      },
      a => {
        const b = [];
        a.on('data', x => b.push(x));
        a.on('end', () =>
          ok(
            new Response([204, 304].includes(a.statusCode) ? null : Buffer.concat(b), {
              status: a.statusCode,
              headers: Object.fromEntries(Object.entries(a.headers).map(([k, v]) => [k, String(v)])),
            }),
          ),
        );
      },
    );
    r.on('error', no);
    r.end(body);
  });
}
