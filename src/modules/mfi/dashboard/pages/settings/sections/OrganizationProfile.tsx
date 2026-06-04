import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import settingsService, { OrganizationProfile } from '../settingsService';

const INDUSTRY_TYPES = ['Financial Services', 'Banking', 'Insurance', 'Microfinance', 'Investment', 'Other'];
const COUNTRIES = ['Nigeria', 'Ghana', 'Kenya', 'South Africa', 'Uganda', 'Tanzania'];

const inputClass = "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 placeholder:text-slate-300";
const selectClass = "w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400 appearance-none cursor-pointer";

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-slate-600">{label}</label>
        {children}
    </div>
);

const OrganizationProfileSection = () => {
    const [form, setForm] = useState<OrganizationProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    useEffect(() => {
        settingsService.getOrganizationProfile().then(res => {
            if (res.success && res.data) setForm(res.data);
            setLoading(false);
        });
    }, []);

    const set = (field: keyof OrganizationProfile, value: string) =>
        setForm(prev => prev ? { ...prev, [field]: value } : prev);

    const handleSave = async () => {
        if (!form) return;
        setSaving(true);
        const res = await settingsService.updateOrganizationProfile(form);
        setSaving(false);
        setToast({ type: res.success ? 'success' : 'error', message: res.message || (res.success ? 'Saved!' : 'Failed to save.') });
        setTimeout(() => setToast(null), 3000);
    };

    if (loading) return (
        <div className="flex items-center justify-center py-20">
            <Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" />
        </div>
    );

    if (!form) return null;

    return (
        <div className="space-y-6">
            {/* Toast */}
            {toast && (
                <div className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold ${toast.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                    <Icon icon={toast.type === 'success' ? 'solar:check-circle-bold' : 'solar:danger-bold'} className="w-4 h-4" />
                    {toast.message}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Form */}
                <div className="lg:col-span-2 space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Organization Name">
                            <input type="text" value={form.name} onChange={e => set('name', e.target.value)} className={inputClass} />
                        </Field>
                        <Field label="Country">
                            <div className="relative">
                                <select value={form.country} onChange={e => set('country', e.target.value)} className={selectClass}>
                                    {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                                <Icon icon="solar:alt-arrow-down-bold" className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                            </div>
                        </Field>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Registration Number">
                            <input type="text" value={form.registrationNumber} onChange={e => set('registrationNumber', e.target.value)} className={inputClass} />
                        </Field>
                        <Field label="Business Address">
                            <textarea value={form.businessAddress} onChange={e => set('businessAddress', e.target.value)} rows={2}
                                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-200 resize-none" />
                        </Field>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Industry Type">
                            <div className="relative">
                                <select value={form.industryType} onChange={e => set('industryType', e.target.value)} className={selectClass}>
                                    {INDUSTRY_TYPES.map(t => <option key={t}>{t}</option>)}
                                </select>
                                <Icon icon="solar:alt-arrow-down-bold" className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                            </div>
                        </Field>
                        <Field label="Phone Number">
                            <input type="text" value={form.phoneNumber} onChange={e => set('phoneNumber', e.target.value)} className={inputClass} />
                        </Field>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Organization Email">
                            <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={inputClass} />
                        </Field>
                        <Field label="Website (Optional)">
                            <input type="text" value={form.website} onChange={e => set('website', e.target.value)} className={inputClass} />
                        </Field>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button onClick={handleSave} disabled={saving}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors">
                            {saving ? <Icon icon="solar:refresh-bold-duotone" className="w-4 h-4 animate-spin" /> : <Icon icon="solar:disk-bold-duotone" className="w-4 h-4" />}
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="bg-slate-50 rounded-2xl p-5 flex flex-col items-center gap-4 border border-slate-100">
                        <p className="text-xs font-bold text-slate-600 self-start">Organization Logo</p>
                        <div className="w-20 h-20 bg-white rounded-2xl border border-slate-200 flex items-center justify-center shadow-sm">
                            <Icon icon="solar:buildings-bold-duotone" className="w-10 h-10 text-violet-400" />
                        </div>
                        <p className="text-sm font-bold text-slate-700">{form.name}</p>
                        <p className="text-[10px] text-slate-400 text-center">Recommended size: 512×512px<br />JPG, PNG or SVG. Max size 2MB</p>
                        <div className="flex gap-2 w-full">
                            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-white transition-colors">
                                <Icon icon="solar:upload-bold-duotone" className="w-3.5 h-3.5" />Change Logo
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-rose-100 text-xs font-semibold text-rose-500 hover:bg-rose-50 transition-colors">
                                <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-3.5 h-3.5" />Remove
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrganizationProfileSection;
