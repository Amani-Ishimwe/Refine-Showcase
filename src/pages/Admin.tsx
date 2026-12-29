import { useEffect, useState } from 'react';
import { client, local, localAuth, publish, readSite, schema, upload, type Content, type Snapshot } from '../content';

const tabs = ['profile', 'studios', 'socials', 'feed', 'seo'] as const;
const labels = { profile: 'Profile', studios: 'Studios', socials: 'Social links', feed: 'Work', seo: 'SEO' };
const names: Record<string, string> = {
  shortName: 'Display name', fullName: 'Full name', brandTitle: 'Headline', portraitUrl: 'Portrait',
  websiteUrl: 'Website URL (optional)', alt: 'Image description', cta: 'Button label (optional)',
  homeTitle: 'Home title', homeDescription: 'Home description', workTitle: 'Work title',
  workDescription: 'Work description', concept: 'Show concept label', facts: 'Profile details',
};
const templates = {
  Studio: { name: '', category: '', role: '', tagline: '', websiteUrl: '' },
  Social: { name: '', url: '' },
  Screen: { type: 'Screens', title: '', body: '', image: '', alt: '' },
  Note: { type: 'Notes', title: '', preview: '', body: '' },
  Product: { type: 'Products', title: '', body: '', image: '', alt: '', concept: false, url: '', cta: '' },
} as const;
const additions = { studios: ['Studio'], socials: ['Social'], feed: ['Screen', 'Note', 'Product'] } as const;

type Props = { onPublish: (data: Content) => void };
const message = (error: unknown) => error instanceof Error ? error.message : String(error);

export default function Admin(props: Props) {
  const [status, setStatus] = useState(local ? 'login' : client ? 'checking' : 'offline');
  const [error, setError] = useState('');
  useEffect(() => {
    if (!client) return;
    let active = true;
    const sub = client.then(db => db.auth.onAuthStateChange((_, session) => {
      if (!session) { if (active) setStatus('login'); return; }
      void db.from('portfolio_owners').select('id').eq('id', session.user.id).maybeSingle()
        .then(result => {
          if (active) setStatus(result.data ? 'ready' : 'denied');
        });
    }).data.subscription);
    return () => { active = false; void sub.then(s => s.unsubscribe()); };
  }, []);

  return (
    <div className="cms editorial-container py-10">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-4xl">Portfolio editor</h1>
          {(status === 'ready' || status === 'denied') && <button onClick={async () => {
            if (!confirm('Sign out and discard unpublished edits?')) return;
            if (local) {
              setStatus('login');
              await localAuth('logout');
            } else await (await client)?.auth.signOut();
          }}>Sign out</button>}
        </header>
        {status === 'offline' && <p>Connect Supabase to enable publishing. See README.md.</p>}
        {status === 'checking' && <p>Checking access...</p>}
        {status === 'denied' && <p>This account has no editing access.</p>}
        {status === 'login' && <form className="max-w-sm space-y-4" onSubmit={async e => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          if (local) {
            try {
              await localAuth('login', String(form.get('password')));
              setError('');
              setStatus('ready');
            } catch (e) { setError(message(e)); }
            return;
          }
          const result = await (await client)?.auth.signInWithPassword({
            email: String(form.get('email')), password: String(form.get('password')),
          });
          setError(result?.error?.message || '');
        }}>
          {!local && <label>Email<input name="email" type="email" autoComplete="username" required /></label>}
          <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
          <button className="primary">Sign in</button>
          <p role="alert">{error}</p>
        </form>}
        {status === 'ready' && <Editor {...props} />}
      </div>
    </div>
  );
}

function Editor({ onPublish }: Props) {
  const [row, setRow] = useState<Snapshot>();
  const [tab, setTab] = useState<typeof tabs[number]>('profile');
  const [notice, notify] = useState('Loading...');
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    readSite().then(data => { setRow(data); notify(''); }).catch(e => notify(message(e)));
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = true; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  if (!row) return <p>{notice}</p>;
  const { content, revision } = row;
  const section = content[tab];
  const list = Array.isArray(section) ? section : null;

  function change(next: unknown) {
    setRow({ revision, content: { ...content, [tab]: next } });
    setDirty(true);
    notify('Unsaved changes');
  }

  async function run(action: () => Promise<void>) {
    setBusy(true);
    try { await action(); } catch (e) { notify(message(e)); }
    finally { setBusy(false); }
  }

  function fields(item: Record<string, string | boolean>, index = 0) {
    return <div className="grid gap-4 sm:grid-cols-2 py-5">
      {Object.entries(item).map(([key, value]) => {
        if (key === 'type') return null;
        const update = (v: string | boolean) => {
          const next = { ...item, [key]: v };
          change(list ? list.map((old, i) => i === index ? next : old) : next);
        };
        const label = names[key] || (key === 'url' && tab === 'feed' ? 'App URL (optional)' : key[0].toUpperCase() + key.slice(1));
        if (typeof value === 'boolean') return <label key={key}><input type="checkbox" checked={value} onChange={e => update(e.target.checked)} /> {label}</label>;
        if (key === 'portraitUrl' || key === 'image') return (
          <div key={key} className="sm:col-span-2 space-y-3">
            <label>{label}<input value={value.startsWith('data:') ? '' : value} placeholder="Image path or HTTPS URL" onChange={e => update(e.target.value)} /></label>
            {value && /^(https:\/\/|\/[^/]|data:image\/)/.test(value) && <img src={value} alt="Preview" className="max-h-44" />}
            <input aria-label={'Upload ' + label} type="file" accept="image/png,image/jpeg,image/webp" onChange={e => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) void run(async () => { notify('Uploading...'); update(await upload(file)); });
            }} />
          </div>
        );
        const long = ['body','bio','tagline','preview','homeDescription','workDescription'].includes(key);
        return <label className={long ? 'sm:col-span-2' : ''} key={key}>{label}
          {long ? <textarea rows={4} value={value} onChange={e => update(e.target.value)} />
            : <input value={value} onChange={e => update(e.target.value)} />}
        </label>;
      })}
    </div>;
  }

  return (
    <fieldset disabled={busy} className="min-w-0">
      {local && <p className="text-muted">Local preview only. Changes stay in this browser. Export them before switching to Supabase.</p>}
      <div className="sticky top-0 z-10 bg-bg py-4 space-y-3 border-b border-border">
        <div className="flex flex-wrap gap-2">
          {tabs.map(t => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{labels[t]}</button>)}
        </div>
        <div className="flex items-center gap-3">
          <button className="primary shrink-0" disabled={!dirty} onClick={() => run(async () => {
            const result = schema.safeParse(content);
            if (!result.success) {
              const issue = result.error.issues[0];
              notify(issue.path.map(p => typeof p === 'number' ? p + 1 : p).join(' / ') + ' — ' + issue.message);
              return;
            }
            notify('Saving...');
            const saved = await publish(result.data, revision);
            setRow(saved);
            onPublish(saved.content);
            setDirty(false);
            notify(local ? 'Saved locally' : 'Published');
          })}>{local ? 'Save locally' : 'Publish'}</button>
          <p role="status" className="text-sm break-words">{notice}</p>
        </div>
      </div>
      {tab === 'socials' && <p className="pt-4 text-sm">Use X, GitHub, LinkedIn or Peerlist for brand icons. Other links show initials.</p>}
      {tab !== 'profile' && tab !== 'seo' && list && (
        <div className="flex gap-2 flex-wrap my-5">
          {additions[tab].map(kind => <button key={kind} onClick={() => change([templates[kind], ...list])}>+ {kind}</button>)}
        </div>
      )}
      {list ? list.map((item, i) => {
        const name = 'title' in item ? item.title : item.name;
        function move(delta: number) {
          const next = [...list!];
          next.splice(i + delta, 0, ...next.splice(i, 1));
          change(next);
        }
        return <details key={i} className="border-b border-border">
          <summary className="cursor-pointer py-4">{'type' in item && <span className="text-muted mr-3">{item.type}</span>}{name || 'New entry'}</summary>
          {fields(item, i)}
          <div className="flex gap-2 mb-5">
            <button disabled={!i} onClick={() => move(-1)}>Move up</button>
            <button disabled={i === list.length - 1} onClick={() => move(1)}>Move down</button>
            <button className="ml-auto" onClick={() => confirm('Remove ' + (name || 'this entry') + '?') && change(list.filter((_, j) => j !== i))}>Remove</button>
          </div>
        </details>;
      }) : fields(content[tab as 'profile' | 'seo'])}
      <div className="mt-10 flex gap-4 flex-wrap items-center">
        <button onClick={() => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' }));
          a.download = 'portfolio.json';
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }}>Export JSON</button>
        <label>Import JSON<input type="file" accept=".json" onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file && confirm('Replace the current draft with this backup?')) void run(async () => {
            setRow({ revision, content: schema.parse(JSON.parse(await file.text())) });
            setDirty(true);
            notify('Imported draft');
          });
        }} /></label>
      </div>
    </fieldset>
  );
}
