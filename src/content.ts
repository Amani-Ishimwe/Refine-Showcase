/// <reference types="vite/client" />
import { createContext, useContext } from 'react';
import { z } from 'zod';
import defaults from './defaults.json';

const text = z.string().trim().min(1).max(5000);
const link = z.url({ protocol: /^https$/ }).refine(value => value.startsWith("https://"), "Use an HTTPS URL");
const image = z.union([link, z.string().regex(/^\/(?!\/)[\w./%-]+$/), z.string().regex(/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/=]+$/)]);
const common = { title: text, body: text };
const entry = z.discriminatedUnion('type', [
  z.object({ type: z.literal('Screens'), ...common, image, alt: text }),
  z.object({ type: z.literal('Notes'), ...common, preview: text }),
  z.object({ type: z.literal('Products'), ...common, image, alt: text, concept: z.boolean(), url: link.or(z.literal('')), cta: z.string() }),
]);
export const schema = z.object({
  profile: z.object({ shortName: text, fullName: text, brandTitle: text, city: text, country: text, timezone: text,
    portraitUrl: image, email: z.email(), bio: text, facts: text }),
  studios: z.array(z.object({ name: text, role: text, category: text, tagline: text, websiteUrl: link.or(z.literal('')) })),
  socials: z.array(z.object({ name: text, url: link })),
  feed: z.array(entry),
  seo: z.object({ homeTitle: text, homeDescription: text, workTitle: text, workDescription: text, image }),
}).superRefine((value, ctx) => {
  for (const key of ['studios', 'socials', 'feed'] as const) {
    const seen = new Set<string>();
    value[key].forEach((item, i) => {
      const name = ('name' in item ? item.name : item.title).toLowerCase();
      if (seen.has(name)) ctx.addIssue({ code: 'custom', path: [key, i], message: 'Duplicate name or title' });
      seen.add(name);
    });
  }
});

export type Content = z.infer<typeof schema>;
export type Entry = z.infer<typeof entry>;
export const initial = schema.parse(defaults);
export const ContentContext = createContext(initial);
export const useContent = () => useContext(ContentContext);
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export const local = !url && !key && import.meta.env.DEV && ['localhost','127.0.0.1'].includes(location.hostname);
export const configured = Boolean(url && key);
export const client = configured
  ? import('@supabase/supabase-js').then(({ createClient }) => createClient(url, key))
  : null;

export type Snapshot = { content: Content; revision: number };
const storageKey = 'portfolio:local';

export async function readSite(): Promise<Snapshot> {
  let row;
  if (local) row = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (client) {
    const { data, error } = await (await client).from('portfolio').select('content,revision').eq('id', 1).single();
    if (error) throw new Error(error.message);
    row = data;
  }
  return { content: row?.content ? schema.parse(row.content) : initial, revision: row?.revision ?? 0 };
}

let localToken = '';
export async function localAuth(action: 'login' | 'logout' | 'check', password?: string) {
  const token = localToken;
  if (action === 'logout') localToken = '';
  const response = await fetch('/admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, password, token }),
  });
  if (response.status === 429) throw new Error('Too many attempts. Try again in one minute.');
  if (response.status === 403) throw new Error('Configure ADMIN_PASSWORD in .env.local and restart Vite.');
  if (!response.ok) throw new Error(action === 'login' ? 'Incorrect password.' : 'Session expired. Export your draft and sign in again.');
  if (action === 'login') localToken = await response.text();
}

export async function publish(content: Content, revision: number) {
  const next = { content, revision: revision + 1 };
  const conflict = 'Content changed elsewhere. Export your edits before reloading.';
  if (local) {
    await localAuth('check');
    if ((await readSite()).revision !== revision) throw new Error(conflict);
    localStorage.setItem(storageKey, JSON.stringify(next));
  } else {
    if (!client) throw new Error('Connect Supabase first.');
    const { data, error } = await (await client).from('portfolio').update(next)
      .eq('id', 1).eq('revision', revision).select('revision').maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) throw new Error(conflict);
  }
  return next;
}

export async function upload(file: File) {
  if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024)
    throw new Error('Choose a PNG, JPEG or WebP up to 5 MB.');
  if (local) return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
  if (!client) throw new Error('Connect Supabase first.');
  const bucket = (await client).storage.from('portfolio-images');
  const path = crypto.randomUUID() + '.' + file.type.split('/')[1];
  const { error } = await bucket.upload(path, file);
  if (error) throw new Error(error.message);
  return bucket.getPublicUrl(path).data.publicUrl;
}
