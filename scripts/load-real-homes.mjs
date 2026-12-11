// Replace all test data in Firebase with the real homes in data/real-homes.json.
// Run in Google Cloud Shell (signed in as the project owner):
//   npm i firebase-admin@13.10.0 && TOKEN=$(gcloud auth print-access-token) node scripts/load-real-homes.mjs        (dry run)
//   TOKEN=$(gcloud auth print-access-token) node scripts/load-real-homes.mjs --run
// Keeps every account whose role is platformAdmin (and xixianteoh@gmail.com). Deletes everything else.
import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const PROJECT = 'carebridge-51218';
const KEEP_EMAILS = ['xixianteoh@gmail.com'];
const RUN = process.argv.includes('--run');
const TOKEN = process.env.TOKEN;
initializeApp({ projectId: PROJECT });
const db = getFirestore();
const data = JSON.parse(readFileSync(new URL('../data/real-homes.json', import.meta.url), 'utf8'));

const idt = async (path, body) => {
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/projects/${PROJECT}/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${TOKEN}`, 'x-goog-user-project': PROJECT, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${path}: ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return j;
};

async function deleteAll(col) {
  const snap = await db.collection(col).get();
  if (RUN) for (let i = 0; i < snap.docs.length; i += 400) {
    const b = db.batch(); snap.docs.slice(i, i + 400).forEach((d) => b.delete(d.ref)); await b.commit();
  }
  return snap.size;
}

// 1. Accounts to keep
const users = await db.collection('users').get();
const keep = users.docs.filter((d) => d.data().role === 'platformAdmin' || KEEP_EMAILS.includes((d.data().email || '').toLowerCase()));
const owner = keep.find((d) => KEEP_EMAILS.includes((d.data().email || '').toLowerCase())) || keep[0];
console.log('Keeping accounts:', keep.map((d) => `${d.data().email} (${d.data().role})`).join(', ') || 'NONE');
if (!owner) throw new Error('No platform admin found; stopping so nothing is lost.');

// 2. Test data
for (const col of ['homes', 'items', 'pledges', 'notifications', 'invites']) console.log(`${RUN ? 'Deleted' : 'Would delete'} ${await deleteAll(col)} docs in ${col}`);
const dropUsers = users.docs.filter((d) => !keep.includes(d));
if (RUN) for (const d of dropUsers) await d.ref.delete();
console.log(`${RUN ? 'Deleted' : 'Would delete'} ${dropUsers.length} user profiles: ${dropUsers.map((d) => d.data().email).join(', ')}`);
if (RUN) for (const d of keep) if (d.data().homeId) await d.ref.update({ homeId: null });

// 3. Sign-in accounts (Firebase Authentication)
if (TOKEN) {
  const keepIds = new Set(keep.map((d) => d.id));
  const all = (await idt('accounts:batchGet?maxResults=1000')).users || [];
  const drop = all.filter((u) => !keepIds.has(u.localId) && !KEEP_EMAILS.includes((u.email || '').toLowerCase()));
  for (const u of RUN ? drop : []) await idt('accounts:delete', { localId: u.localId });
  console.log(`${RUN ? 'Deleted' : 'Would delete'} ${drop.length} sign-in accounts: ${drop.map((u) => u.email || u.localId).join(', ')}`);
} else console.log('No TOKEN: sign-in accounts not touched.');

// 4. Real homes and their wishlists
const now = Date.now();
let n = 0;
for (const h of data.homes) {
  const ref = db.collection('homes').doc();
  const home = { name: h.name, type: h.type, area: h.area, address: h.address, dropoffHours: h.dropoffHours, about: h.about, notifyEmail: h.notifyEmail,
    photo: null, status: 'Approved', adminId: owner.id, createdAt: now, reviewedAt: now, reviewNote: null, resubmittedAt: null };
  const b = db.batch();
  b.set(ref, home);
  h.items.forEach((it, i) => b.set(db.collection('items').doc(), {
    homeId: ref.id, homeName: h.name, homeArea: h.area, homeApproved: true, homeAdminId: owner.id,
    name: it.name, category: it.category, image: null, priority: it.priority, neededBy: null,
    qtyNeeded: it.qtyNeeded, qtyPledged: 0, qtyReceived: 0, status: 'Open', createdAt: now + i,
  }));
  if (RUN) await b.commit();
  n += h.items.length;
  console.log(`${RUN ? 'Added' : 'Would add'} ${h.name} with ${h.items.length} items`);
}
console.log(RUN ? `Done: ${data.homes.length} homes, ${n} items.` : 'Dry run only. Add --run to apply.');
