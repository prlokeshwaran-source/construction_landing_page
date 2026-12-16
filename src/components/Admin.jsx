

import { useState } from 'react';
import { ADMIN_SESSION_KEY, readSiteContent, saveSiteContent } from '../data/siteContent.js';

const ADMIN_EMAIL_KEY = 'apexstruct_admin_email';
const ACTIVITY_KEY = 'apexstruct_admin_activity';

const menus = [
  { id: 'dashboard', label: 'Dashboard', Icon: DashboardIcon },
  { id: 'add', label: 'Add', Icon: AddIcon },
  { id: 'edit', label: 'Edit', Icon: EditIcon },
  { id: 'remove', label: 'Remove', Icon: RemoveIcon },
  { id: 'signout', label: 'Sign Out', Icon: SignOutIcon },
];

const collections = {
  products: {
    label: 'Products', singular: 'product', fields: [
      ['name', 'Product name'], ['category', 'Category'], ['description', 'Description', 'textarea'],
      ['image', 'Image URL'], ['alt', 'Image description'],
    ], empty: { name: '', category: '', description: '', image: '', alt: '' },
  },
  services: {
    label: 'Services', singular: 'service', fields: [
      ['title', 'Service title'], ['category', 'Category'], ['description', 'Description', 'textarea'],
      ['image', 'Image URL'], ['alt', 'Image description'],
    ], empty: { title: '', category: 'Commercial', description: '', image: '', alt: '' },
  },
  projects: {
    label: 'Projects', singular: 'project', fields: [
      ['name', 'Project name'], ['type', 'Project type'], ['location', 'Location'],
      ['description', 'Description', 'textarea'], ['image', 'Image URL'], ['alt', 'Image description'],
    ], empty: { name: '', type: 'Commercial', location: '', description: '', image: '', alt: '' },
  },
};

const singletonSections = {
  about: { label: 'About Us', fields: [['heading', 'Heading'], ['description', 'Description', 'textarea'], ['image', 'Image URL'], ['highlightsText', 'Highlights (comma separated)']] },
  contact: { label: 'Contact', fields: [['phone', 'Phone'], ['email', 'Email'], ['location', 'Location']] },
};

function DashboardIcon(props) { return <svg viewBox="0 0 24 24" fill="none" {...props}><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="11" width="7" height="10" rx="1.5"/><rect x="3" y="14" width="8" height="7" rx="1.5"/></svg>; }
function AddIcon(props) { return <svg viewBox="0 0 24 24" fill="none" {...props}><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>; }
function EditIcon(props) { return <svg viewBox="0 0 24 24" fill="none" {...props}><path d="m14 5 5 5M4 20l4.4-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z"/><path d="M13 20h7"/></svg>; }
function RemoveIcon(props) { return <svg viewBox="0 0 24 24" fill="none" {...props}><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg>; }
function SignOutIcon(props) { return <svg viewBox="0 0 24 24" fill="none" {...props}><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M14 8l4 4-4 4m4-4H9"/></svg>; }

function Field({ label, value, onChange, multiline = false, type = 'text', required = false, className = '' }) {
  const inputClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10';
  return <label className={`block text-sm font-semibold text-slate-700 ${className}`}>
    {label}
    {multiline
      ? <textarea rows={4} required={required} value={value ?? ''} onChange={(event) => onChange(event.target.value)} className={`${inputClass} resize-y`} />
      : <input type={type} required={required} value={value ?? ''} onChange={(event) => onChange(event.target.value)} className={inputClass} />}
  </label>;
}

function ImagePreview({ src }) {
  const [failed, setFailed] = useState(false);
  if (!src) return null;
  return <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:col-span-2"><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Image preview</p>{failed ? <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-700">Image could not be loaded. Check the image URL and try again.</p> : <img src={src} alt="Content preview" onError={() => setFailed(true)} className="h-48 w-full rounded-lg object-cover" />}</div>;
}

function Select({ label, value, options, onChange }) {
  return <label className="block text-sm font-semibold text-slate-700">{label}
    <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-800 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10">
      {options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}
    </select>
  </label>;
}

function StatCard({ label, value, detail, Icon }) {
  return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6">
    <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-3 font-headline text-3xl font-bold tracking-tight text-[#10243A]">{value}</p><p className="mt-1 text-xs text-slate-400">{detail}</p></div><span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-600"><Icon className="h-5 w-5 stroke-current stroke-[1.7]" aria-hidden="true" /></span></div>
  </article>;
}

function PasswordIcon({ visible }) {
  return visible
    ? <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M3 3l18 18M10.6 10.7a2 2 0 0 0 2.7 2.7M9.9 5.2A10.8 10.8 0 0 1 12 5c5.2 0 8.8 4.5 9.8 6.3a1.3 1.3 0 0 1 0 1.4 15 15 0 0 1-3.1 3.6M6.2 6.3a15 15 0 0 0-4 5 1.3 1.3 0 0 0 0 1.4C3.2 14.5 6.8 19 12 19a10 10 0 0 0 3-.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
    : <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M2.2 12s3.6-7 9.8-7 9.8 7 9.8 7-3.6 7-9.8 7-9.8-7-9.8-7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7"/></svg>;
}

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(() => window.localStorage.getItem(ADMIN_SESSION_KEY) === 'true');
  const [email, setEmail] = useState('');
  const [profileEmail, setProfileEmail] = useState(() => window.localStorage.getItem(ADMIN_EMAIL_KEY) || 'admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [content, setContent] = useState(readSiteContent);
  const [collection, setCollection] = useState('products');
  const [selectedIndex, setSelectedIndex] = useState('');
  const [draft, setDraft] = useState(collections.products.empty);
  const [success, setSuccess] = useState('');
  const [saveError, setSaveError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [editSearch, setEditSearch] = useState('');
  const [removeSearch, setRemoveSearch] = useState('');
  const [activity, setActivity] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem(ACTIVITY_KEY) || '[]'); } catch { return []; }
  });

  const persist = (nextContent, message) => {
    try {
      saveSiteContent(nextContent);
      setContent(nextContent);
      const nextActivity = [{ id: Date.now(), text: message, time: new Date().toISOString() }, ...activity].slice(0, 8);
      setActivity(nextActivity);
      try { window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(nextActivity)); } catch { /* Content itself was saved successfully. */ }
      setSuccess(message);
      setSaveError('');
      window.setTimeout(() => setSuccess(''), 3500);
      return true;
    } catch {
      setSuccess('');
      setSaveError('Could not save your changes in this browser. Check available storage and try again.');
      return false;
    }
  };
  const signIn = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setLoginError('Enter your email and password to continue.');
      return;
    }
    window.localStorage.setItem(ADMIN_SESSION_KEY, 'true');
    window.localStorage.setItem(ADMIN_EMAIL_KEY, email.trim());
    setContent(readSiteContent());
    setProfileEmail(email.trim());
    setAuthenticated(true);
    setLoginError('');
  };
  const signOut = () => {
    window.localStorage.removeItem(ADMIN_SESSION_KEY);
    window.localStorage.removeItem(ADMIN_EMAIL_KEY);
    setAuthenticated(false);
    setPassword('');
    setEmail('');
    setActiveMenu('dashboard');
  };
  const chooseMenu = (id) => {
    if (id === 'signout') return signOut();
    setActiveMenu(id);
    setMobileNavOpen(false);
    setSuccess('');
    setSaveError('');
    if (['add', 'edit', 'remove'].includes(id)) {
      setCollection('products');
      setSelectedIndex('');
      setDraft(collections.products.empty);
    }
  };
  const chooseCollection = (key) => {
    setCollection(key);
    setSelectedIndex('');
    setDraft(key in collections ? collections[key].empty : {});
  };
  const updateDraft = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
  const saveNew = (event) => {
    event.preventDefault();
    const nextContent = { ...content, [collection]: [...content[collection], { ...draft, updatedAt: Date.now() }] };
    if (persist(nextContent, `${collections[collection].singular} added successfully.`)) setDraft(collections[collection].empty);
  };
  const saveEdit = (event) => {
    event.preventDefault();
    if (selectedIndex === '') return;
    let nextContent;
    if (collection in singletonSections) {
      const updated = { ...draft };
      if (collection === 'about') {
        updated.highlights = (draft.highlightsText || '').split(',').map((item) => item.trim()).filter(Boolean);
        delete updated.highlightsText;
      }
      nextContent = { ...content, [collection]: updated };
    } else {
      nextContent = { ...content, [collection]: content[collection].map((item, index) => index === Number(selectedIndex) ? { ...draft, updatedAt: Date.now() } : item) };
    }
    persist(nextContent, `${collection in singletonSections ? singletonSections[collection].label : collections[collection].singular} updated successfully.`);
  };
  const selectExisting = (index) => {
    setSelectedIndex(String(index));
    if (collection in singletonSections) {
      const item = content[collection];
      setDraft(collection === 'about' ? { ...item, highlightsText: item.highlights.join(', ') } : { ...item });
    } else {
      setDraft({ ...content[collection][index] });
    }
  };
  const deleteRecord = () => {
    if (!pendingDelete) return;
    const nextContent = { ...content, [collection]: content[collection].filter((_, index) => index !== pendingDelete.index) };
    persist(nextContent, `${collections[collection].singular} removed successfully.`);
    setPendingDelete(null);
  };
  const fieldsFor = (key) => key in singletonSections ? singletonSections[key].fields : collections[key].fields;
  const records = collection in singletonSections ? [content[collection]] : content[collection];
  const displayName = (item, index) => item.name || item.title || singletonSections[collection]?.label || `${collections[collection]?.singular || 'Entry'} ${index + 1}`;
  const renderFields = (key, currentDraft, change) => fieldsFor(key).map(([field, label, kind]) => <Field key={field} className={kind === 'textarea' ? 'sm:col-span-2' : ''} label={label} type={field === 'email' ? 'email' : field === 'image' ? 'url' : 'text'} multiline={kind === 'textarea'} required={['name', 'title', 'heading', 'email', 'category', 'type', 'description'].includes(field)} value={currentDraft[field]} onChange={(value) => change(field, value)} />);
  const filteredRecords = (search) => records.map((item, index) => ({ item, index })).filter(({ item, index }) => `${displayName(item, index)} ${item.category || item.type || ''} ${item.description || ''}`.toLowerCase().includes(search.toLowerCase()));
  const publishedCount = content.products.length + content.services.length + content.projects.length + 2;
  const latestContent = [
    ...content.products.map((item) => ({ title: item.name, type: 'Product', category: item.category, image: item.image, updatedAt: item.updatedAt || 0 })),
    ...content.services.map((item) => ({ title: item.title, type: 'Service', category: item.category, image: item.image, updatedAt: item.updatedAt || 0 })),
    ...content.projects.map((item) => ({ title: item.name, type: 'Project', category: item.type, image: item.image, updatedAt: item.updatedAt || 0 })),
  ].sort((first, second) => second.updatedAt - first.updatedAt).slice(0, 5);

  if (!authenticated) return <main className="grid min-h-screen place-items-center bg-[#071D36] px-4 py-10">
    <div className="pointer-events-none fixed -left-40 -top-40 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
    <form onSubmit={signIn} className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white p-7 shadow-2xl sm:p-9">
      <a href="/" className="text-sm font-semibold text-slate-500 transition hover:text-[#071D36]">â† Back to website</a>
      <div className="mt-8 grid h-12 w-12 place-items-center rounded-2xl bg-amber-400 font-headline text-xl font-black text-[#071D36]">A</div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-amber-600">ApexStruct Construction</p>
      <h1 className="mt-2 font-headline text-3xl font-bold text-[#071D36]">Admin sign in</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to manage your website content.</p>
      <div className="mt-7 space-y-4">
        <Field label="Email address" type="email" required value={email} onChange={setEmail} />
        <label className="block text-sm font-semibold text-slate-700">Password
          <span className="relative mt-2 block">
            <input type={showPassword ? 'text' : 'password'} required value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm text-slate-800 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-r-xl text-slate-500 transition hover:text-[#071D36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500"><PasswordIcon visible={showPassword} /></button>
          </span>
        </label>
      </div>
      {loginError && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{loginError}</p>}
      <button type="submit" className="mt-6 w-full rounded-xl bg-[#071D36] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-amber-500 hover:text-[#071D36] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/40">Sign in</button>
    </form>
  </main>;

  return <div className="min-h-screen bg-slate-100 text-slate-800">
    {mobileNavOpen && <button type="button" onClick={() => setMobileNavOpen(false)} aria-label="Close admin menu" className="fixed inset-0 z-30 bg-[#10243A]/55 backdrop-blur-sm md:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col overflow-y-auto bg-[#10243A] text-white shadow-xl transition-transform duration-300 md:translate-x-0 ${mobileNavOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      <a href="/" className="flex h-[82px] shrink-0 items-center justify-start gap-3 border-b border-white/10 px-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400 font-headline text-lg font-black text-[#071D36]">A</span>
        <span className="min-w-0"><span className="block font-headline text-lg font-bold">ApexStruct</span><span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Admin Panel</span></span>
      </a>
      <nav aria-label="Admin menu" className="flex w-full flex-1 flex-col gap-2 px-3 py-6">
        {menus.map(({ id, label, Icon }) => <button key={id} type="button" onClick={() => chooseMenu(id)} aria-current={activeMenu === id ? 'page' : undefined} title={label} className={`group flex min-h-12 w-full flex-row items-center justify-start gap-3 rounded-xl px-3 text-left text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${activeMenu === id ? 'bg-[#FFBF24] text-[#10243A] shadow-lg shadow-amber-950/10' : 'text-slate-300 hover:bg-white/10 hover:text-white'} ${id === 'signout' ? 'mt-auto' : ''}`}>
          <Icon className="h-5 w-5 shrink-0 stroke-current stroke-[1.7]" aria-hidden="true" /><span>{label}</span>
        </button>)}
      </nav>
      <div className="hidden border-t border-white/10 px-5 py-4 text-xs leading-5 text-slate-400 lg:block">Website content<br />management</div>
    </aside>

    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur md:ml-[250px]">
      <div className="flex min-h-[76px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-9">
        <div className="flex min-w-0 items-center gap-3"><button type="button" onClick={() => setMobileNavOpen(true)} aria-label="Open admin menu" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-[#10243A] transition hover:bg-slate-50 md:hidden"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button><div className="min-w-0"><p className="truncate text-[11px] font-medium text-slate-400 sm:text-xs">Admin / {menus.find((item) => item.id === activeMenu)?.label || 'Dashboard'}</p><h1 className="mt-1 truncate font-headline text-lg font-bold text-[#10243A] sm:text-xl">{menus.find((item) => item.id === activeMenu)?.label || 'Dashboard'}</h1></div></div>
        
        <span className="sr-only">Signed in as {profileEmail}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#10243A] text-xs font-bold uppercase text-amber-300" title={profileEmail} aria-hidden="true">{(profileEmail.split('@')[0].slice(0, 2) || 'AD').toUpperCase()}</span>
      </div>
    </header>

    <main className="min-w-0 overflow-x-hidden px-4 pb-8 pt-6 sm:px-6 md:ml-[250px] md:pb-10 md:pt-8 lg:px-9">
      <div className="mx-auto max-w-6xl">
        {success && <div role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"><span aria-hidden="true">âœ“</span>{success}</div>}
        {saveError && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{saveError}</div>}

        {activeMenu === 'dashboard' && <section>
          <div className="mb-7 rounded-2xl bg-gradient-to-r from-[#10243A] to-[#1A3B5D] p-6 text-white shadow-lg sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Welcome back</p>
            <h2 className="mt-2 max-w-2xl font-headline text-2xl font-bold leading-tight sm:text-3xl">Manage your website with confidence.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80">Create and maintain the content visitors see across your ApexStruct website.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Products" value={content.products.length} detail="Published product entries" Icon={AddIcon} />
            <StatCard label="Services" value={content.services.length} detail="Service categories" Icon={DashboardIcon} />
            <StatCard label="Projects" value={content.projects.length} detail="Featured projects" Icon={EditIcon} />
            <StatCard label="Published content" value={publishedCount} detail="Live site entries and pages" Icon={DashboardIcon} />
          </div>
          <div className="mt-6 grid min-w-0 gap-5 xl:grid-cols-[1.2fr_.8fr]">
            <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-center justify-between gap-3"><div><h3 className="font-headline text-lg font-bold text-[#10243A]">Recently added content</h3><p className="mt-1 text-sm text-slate-500">Latest entries from the current site content.</p></div><button type="button" onClick={() => chooseMenu('edit')} className="shrink-0 rounded-lg px-3 py-2 text-xs font-bold text-amber-700 transition hover:bg-amber-50">View all</button></div>
              {latestContent.length ? <div className="mt-5 overflow-hidden rounded-xl border border-slate-200"><table className="w-full table-fixed text-left"><thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-500"><tr><th className="w-14 px-3 py-3 sm:w-16 sm:px-4" scope="col">Image</th><th className="px-2 py-3 sm:px-4" scope="col">Title</th><th className="hidden w-[22%] px-3 py-3 sm:table-cell" scope="col">Category</th><th className="hidden w-[25%] px-3 py-3 md:table-cell" scope="col">Date</th></tr></thead><tbody className="divide-y divide-slate-100">{latestContent.map((item, index) => <tr key={`${item.type}-${index}`} className="transition-colors hover:bg-slate-50"><td className="px-3 py-3 sm:px-4"><div className="grid h-10 w-10 place-items-center overflow-hidden rounded-lg bg-slate-100">{item.image ? <img src={item.image} alt="" className="h-full w-full object-cover" /> : <span className="text-[10px] text-slate-400">—</span>}</div></td><td className="min-w-0 px-2 py-3 sm:px-4"><p className="truncate text-sm font-semibold text-[#10243A]">{item.title || 'Untitled entry'}</p><p className="mt-1 truncate text-[11px] text-slate-400 sm:hidden">{item.category || item.type}</p></td><td className="hidden truncate px-3 py-3 text-xs text-slate-500 sm:table-cell">{item.category || item.type}</td><td className="hidden whitespace-nowrap px-3 py-3 text-xs text-slate-500 md:table-cell">{item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : '—'}</td></tr>)}</tbody></table></div> : <p className="mt-6 rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">No content has been added yet.</p>}
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><h3 className="font-headline text-lg font-bold text-[#10243A]">Recent activity</h3><p className="mt-1 text-sm text-slate-500">Changes made in this admin panel.</p>
              {activity.length ? <div className="mt-5 space-y-3">{activity.slice(0, 5).map((entry) => <div key={entry.id} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" /><div><p className="text-sm font-medium text-slate-700">{entry.text}</p><time className="mt-1 block text-xs text-slate-400">{new Date(entry.time).toLocaleString()}</time></div></div>)}</div> : <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-500">Activity will appear here after you add, edit, or remove content.</p>}
              <div className="mt-6 border-t border-slate-100 pt-5"><p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Quick actions</p><div className="flex flex-wrap gap-2"><button type="button" onClick={() => chooseMenu('add')} className="rounded-lg bg-[#10243A] px-3 py-2 text-xs font-bold text-white transition hover:bg-amber-400 hover:text-[#10243A]">Add entry</button><button type="button" onClick={() => chooseMenu('edit')} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-amber-400 hover:text-[#10243A]">Edit content</button><button type="button" onClick={() => chooseMenu('remove')} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-red-300 hover:text-red-600">Remove entry</button></div></div>
              <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">Content is stored in this browser. No server API or database is configured in this project.</p>
            </section>
          </div>
        </section>}

        {activeMenu === 'add' && <section className="mx-auto max-w-3xl">
          <div className="mb-6"><h2 className="font-headline text-2xl font-bold text-[#10243A]">Add New Entry</h2><p className="mt-1 text-sm text-slate-500">Create a product, service, or project and publish it on your website.</p></div>
          <form onSubmit={saveNew} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <Select label="Content type" value={collection} options={Object.entries(collections).map(([key, item]) => [key, item.label])} onChange={chooseCollection} />
            <div className="grid gap-4 sm:grid-cols-2">{renderFields(collection, draft, updateDraft)}</div>
            <ImagePreview key={`add-preview-${draft.image}`} src={draft.image} />
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end"><button type="button" onClick={() => { setDraft(collections[collection].empty); setActiveMenu('dashboard'); }} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</button><button type="submit" className="rounded-xl bg-[#FFBF24] px-5 py-3 text-sm font-bold text-[#10243A] shadow-sm transition hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/50">Save {collections[collection].singular}</button></div>
          </form>
        </section>}

        {activeMenu === 'edit' && <section className="mx-auto max-w-4xl">
          <div className="mb-6"><h2 className="font-headline text-2xl font-bold text-[#10243A]">Edit Content</h2><p className="mt-1 text-sm text-slate-500">Search your published content, then update any record.</p></div>
          <div className="mb-5 grid gap-4 sm:grid-cols-[minmax(180px,.65fr)_minmax(220px,1.35fr)]"><Select label="Filter by content type" value={collection} options={[...Object.entries(collections).map(([key, item]) => [key, item.label]), ['about', 'About Us'], ['contact', 'Contact']]} onChange={chooseCollection} /><label className="block text-sm font-semibold text-slate-700">Search records<input value={editSearch} onChange={(event) => setEditSearch(event.target.value)} placeholder="Search by name or category" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10" /></label></div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {filteredRecords(editSearch).length ? <div className="divide-y divide-slate-100">{filteredRecords(editSearch).map(({ item, index }) => <article key={`${collection}-${index}`} className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap sm:px-5"><div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-slate-100">{item.image ? <img src={item.image} alt={item.alt || ''} className="h-full w-full object-cover" /> : <span className="text-[10px] text-slate-400">No image</span>}</div><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-bold text-[#10243A]">{displayName(item, index)}</h3><p className="mt-1 truncate text-xs text-slate-500">{item.category || item.type || singletonSections[collection]?.label || item.location || ''}</p></div><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">Published</span><button type="button" onClick={() => selectExisting(index)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-[#10243A] transition hover:border-amber-400 hover:bg-amber-50">Edit</button></article>)}</div> : <p className="p-8 text-center text-sm text-slate-500">No matching records found.</p>}
          </div>
          {selectedIndex !== '' && <form onSubmit={saveEdit} className="mt-5 space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><div className="flex items-center justify-between gap-3"><div><h3 className="font-headline text-lg font-bold text-[#10243A]">Edit {collection in singletonSections ? singletonSections[collection].label : collections[collection].singular}</h3><p className="mt-1 text-xs text-slate-500">Changes are reflected on the public site after saving.</p></div><button type="button" onClick={() => setSelectedIndex('')} className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100">Close</button></div><div className="grid gap-4 sm:grid-cols-2">{renderFields(collection, draft, updateDraft)}</div>{draft.image && <ImagePreview key={`edit-preview-${draft.image}`} src={draft.image} />}<div className="flex justify-end border-t border-slate-100 pt-5"><button type="submit" className="rounded-xl bg-[#10243A] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-400 hover:text-[#10243A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/50">Save changes</button></div></form>}
        </section>}

        {activeMenu === 'remove' && <section>
          <div className="mb-6"><h2 className="font-headline text-2xl font-bold text-[#10243A]">Remove Content</h2><p className="mt-1 text-sm text-slate-500">Find an entry and confirm before removing it from the public site.</p></div>
          <div className="mb-5 grid gap-4 sm:grid-cols-[minmax(180px,.65fr)_minmax(220px,1.35fr)]"><Select label="Filter by content type" value={collection} options={Object.entries(collections).map(([key, item]) => [key, item.label])} onChange={chooseCollection} /><label className="block text-sm font-semibold text-slate-700">Search records<input value={removeSearch} onChange={(event) => setRemoveSearch(event.target.value)} placeholder="Search by name or category" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10" /></label></div>
          {filteredRecords(removeSearch).length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">No matching {collections[collection].label.toLowerCase()} found.</div> : <div className="grid min-w-0 gap-4 md:grid-cols-2">{filteredRecords(removeSearch).map(({ item, index }) => <article key={`${collection}-${index}`} className="flex min-w-0 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"><div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-slate-100">{item.image ? <img src={item.image} alt={item.alt || ''} className="h-full w-full object-cover" /> : <span className="text-[10px] text-slate-400">No image</span>}</div><div className="min-w-0 flex-1"><h3 className="truncate font-semibold text-[#10243A]">{displayName(item, index)}</h3><p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{item.description || item.category || item.type || ''}</p><button type="button" onClick={() => setPendingDelete({ index, title: displayName(item, index) })} className="mt-3 rounded-lg px-3 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400">Delete entry</button></div></article>)}</div>}
        </section>}
      </div>
    </main>

    {pendingDelete && <div className="fixed inset-0 z-50 grid place-items-center bg-[#071D36]/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingDelete(null); }}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="confirm-delete-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-red-600"><RemoveIcon className="h-5 w-5 stroke-current stroke-[1.8]" aria-hidden="true" /></span>
        <h2 id="confirm-delete-title" className="mt-4 font-headline text-xl font-bold text-[#10243A]">Delete this {collections[collection].singular}?</h2>
        
        <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setPendingDelete(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Cancel</button><button type="button" onClick={deleteRecord} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-300">Confirm Delete</button></div>
      </section>
    </div>}
  </div>;
}
