import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import settingsService, { SecuritySettings, NotificationPreference, TransactionLimit, ComplianceSettings, AuditLog } from '../settingsService';

const fmt = (n: number) => `₦${n.toLocaleString('en-NG')}`;


const Toggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button onClick={() => onChange(!checked)}
        className={`relative w-10 h-6 rounded-full transition-colors ${checked ? 'bg-violet-600' : 'bg-slate-200'}`}>
        <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
);


export const SecuritySection = () => {
    const [data, setData] = useState<SecuritySettings | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        settingsService.getSecuritySettings().then(res => {
            if (res.success && res.data) setData(res.data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;
    if (!data) return null;

    return (
        <div className="space-y-5">
            <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                        <Icon icon="solar:shield-check-bold-duotone" className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-800">Security Status</p>
                        <p className="text-xs text-emerald-600 font-semibold">Secure</p>
                    </div>
                </div>
                {[
                    { label: 'Two-Factor Authentication', value: data.twoFactorEnabled ? 'Enabled' : 'Disabled', ok: data.twoFactorEnabled },
                    { label: 'Password Policy', value: data.passwordPolicy, ok: data.passwordPolicy === 'Strong' },
                    { label: 'Last Password Change', value: data.lastPasswordChange, ok: true },
                    { label: 'Active Sessions', value: `${data.activeSessions} Devices`, ok: true },
                ].map(row => (
                    <div key={row.label} className="flex justify-between items-center py-1.5 border-t border-slate-50">
                        <div className="flex items-center gap-2">
                            <Icon icon="solar:check-circle-bold-duotone" className={`w-4 h-4 ${row.ok ? 'text-emerald-500' : 'text-rose-400'}`} />
                            <span className="text-xs text-slate-600">{row.label}</span>
                        </div>
                        <span className="text-xs font-semibold text-slate-700">{row.value}</span>
                    </div>
                ))}
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors mt-2">
                    <Icon icon="solar:shield-bold-duotone" className="w-4 h-4" />Manage Security
                </button>
            </div>
            <div className="bg-white rounded-xl border border-rose-100 p-5 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                    <Icon icon="solar:danger-triangle-bold-duotone" className="w-5 h-5 text-rose-500" />
                    <p className="text-sm font-bold text-rose-600">Danger Zone</p>
                    <span className="text-[10px] text-slate-400 ml-1">Irreversible and sensitive actions</span>
                </div>
                {[
                    { label: 'Change Password', desc: 'Update your account password', icon: 'solar:lock-bold-duotone' },
                    { label: 'Deactivate Account', desc: 'Temporarily deactivate your account', icon: 'solar:sleep-bold-duotone' },
                    { label: 'Delete Account', desc: 'Permanently delete your account', icon: 'solar:trash-bin-trash-bold-duotone' },
                ].map(item => (
                    <button key={item.label} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-rose-50 transition-colors text-left border border-transparent hover:border-rose-100">
                        <div className="flex items-center gap-3">
                            <Icon icon={item.icon} className="w-4 h-4 text-rose-400" />
                            <div>
                                <p className="text-xs font-semibold text-slate-700">{item.label}</p>
                                <p className="text-[10px] text-slate-400">{item.desc}</p>
                            </div>
                        </div>
                        <Icon icon="solar:alt-arrow-right-bold" className="w-4 h-4 text-slate-300" />
                    </button>
                ))}
                <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-rose-200 text-sm font-semibold text-rose-500 hover:bg-rose-50 transition-colors mt-1">
                    Contact Support to Delete Account
                </button>
            </div>
        </div>
    );
};


export const NotificationPreferencesSection = () => {
    const [prefs, setPrefs] = useState<NotificationPreference | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState<string | null>(null);

    useEffect(() => {
        settingsService.getNotificationPreferences().then(res => {
            if (res.success && res.data) setPrefs(res.data);
            setLoading(false);
        });
    }, []);

    const set = (field: keyof NotificationPreference, value: boolean) =>
        setPrefs(prev => prev ? { ...prev, [field]: value } : prev);

    const handleSave = async () => {
        if (!prefs) return;
        setSaving(true);
        const res = await settingsService.updateNotificationPreferences(prefs);
        setSaving(false);
        setToast(res.message || 'Saved!');
        setTimeout(() => setToast(null), 3000);
    };

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;
    if (!prefs) return null;

    const channels = [
        { key: 'emailNotifications' as const, label: 'Email Notifications', desc: 'Receive important updates via email', icon: 'solar:letter-bold-duotone' },
        { key: 'smsNotifications' as const, label: 'SMS Notifications', desc: 'Receive important updates via SMS', icon: 'solar:chat-round-bold-duotone' },
        { key: 'inAppNotifications' as const, label: 'In-App Notifications', desc: 'Receive notifications in the application', icon: 'solar:bell-bold-duotone' },
    ];

    const alerts = [
        { key: 'repaymentReminders' as const, label: 'Repayment Reminders', desc: 'Get reminded when repayments are due' },
        { key: 'loanDisbursementAlerts' as const, label: 'Loan Disbursement Alerts', desc: 'Get notified when a loan is disbursed' },
        { key: 'defaultAlerts' as const, label: 'Default Alerts', desc: 'Alerts when a borrower defaults' },
    ];

    return (
        <div className="space-y-5">
            {toast && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-semibold">
                    <Icon icon="solar:check-circle-bold" className="w-4 h-4" />{toast}
                </div>
            )}

            <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-1">
                <p className="text-xs font-bold text-slate-600 mb-3">Notification Channels</p>
                {channels.map(ch => (
                    <div key={ch.key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-violet-50 rounded-lg flex items-center justify-center">
                                <Icon icon={ch.icon} className="w-4 h-4 text-violet-500" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700">{ch.label}</p>
                                <p className="text-xs text-slate-400">{ch.desc}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-semibold ${prefs[ch.key] ? 'text-emerald-600' : 'text-slate-400'}`}>
                                {prefs[ch.key] ? 'Enabled' : 'Disabled'}
                            </span>
                            <Toggle checked={prefs[ch.key]} onChange={v => set(ch.key, v)} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-1">
                <p className="text-xs font-bold text-slate-600 mb-3">Alert Types</p>
                {alerts.map(a => (
                    <div key={a.key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                        <div>
                            <p className="text-sm font-semibold text-slate-700">{a.label}</p>
                            <p className="text-xs text-slate-400">{a.desc}</p>
                        </div>
                        <Toggle checked={prefs[a.key]} onChange={v => set(a.key, v)} />
                    </div>
                ))}
            </div>

            <div className="flex justify-end">
                <button onClick={handleSave} disabled={saving}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors">
                    {saving ? <Icon icon="solar:refresh-bold-duotone" className="w-4 h-4 animate-spin" /> : <Icon icon="solar:disk-bold-duotone" className="w-4 h-4" />}
                    {saving ? 'Saving...' : 'Save Preferences'}
                </button>
            </div>
        </div>
    );
};


export const TransactionLimitsSection = () => {
    const [limits, setLimits] = useState<TransactionLimit[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        settingsService.getTransactionLimits().then(res => {
            if (res.success && res.data) setLimits(res.data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Set and manage transaction limits for your organization.</p>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors">
                    <Icon icon="solar:add-circle-bold" className="w-4 h-4" />Add Limit
                </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="border-b border-slate-100">
                        <tr>
                            {['Transaction Type', 'Daily Limit', 'Single Limit', 'Currency', 'Status', 'Actions'].map(h => (
                                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {limits.map(limit => (
                            <tr key={limit.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3.5 text-xs font-semibold text-slate-700">{limit.type}</td>
                                <td className="px-4 py-3.5 text-xs text-slate-600">{fmt(limit.dailyLimit)}</td>
                                <td className="px-4 py-3.5 text-xs text-slate-600">{fmt(limit.singleLimit)}</td>
                                <td className="px-4 py-3.5 text-xs text-slate-600">{limit.currency}</td>
                                <td className="px-4 py-3.5">
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${limit.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                        {limit.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3.5">
                                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-violet-600 transition-colors">
                                        <Icon icon="solar:pen-bold-duotone" className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


export const ComplianceSection = () => {
    const [data, setData] = useState<ComplianceSettings | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        settingsService.getComplianceSettings().then(res => {
            if (res.success && res.data) setData(res.data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;
    if (!data) return null;

    const riskColor = { Low: 'text-emerald-600 bg-emerald-50', Medium: 'text-amber-600 bg-amber-50', High: 'text-rose-600 bg-rose-50' }[data.riskLevel];

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-4">
                    <p className="text-sm font-bold text-slate-800">KYC & AML Settings</p>
                    {[
                        { label: 'KYC Required', value: data.kycRequired, key: 'kycRequired' },
                        { label: 'AML Screening Enabled', value: data.amlEnabled, key: 'amlEnabled' },
                    ].map(item => (
                        <div key={item.key} className="flex items-center justify-between py-2 border-t border-slate-50">
                            <span className="text-xs font-semibold text-slate-600">{item.label}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${item.value ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                {item.value ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                    ))}
                    <div className="flex items-center justify-between py-2 border-t border-slate-50">
                        <span className="text-xs font-semibold text-slate-600">Risk Level</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${riskColor}`}>{data.riskLevel}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-slate-50">
                        <span className="text-xs font-semibold text-slate-600">Last Audit</span>
                        <span className="text-xs text-slate-600">{data.lastAuditDate}</span>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-4">
                    <p className="text-sm font-bold text-slate-800">License Information</p>
                    {[
                        { label: 'Compliance Officer', value: data.complianceOfficer },
                        { label: 'License Number', value: data.licenseNumber },
                        { label: 'License Expiry', value: data.licenseExpiry },
                    ].map(item => (
                        <div key={item.label} className="flex items-center justify-between py-2 border-t border-slate-50">
                            <span className="text-xs font-semibold text-slate-600">{item.label}</span>
                            <span className="text-xs text-slate-700 font-medium">{item.value}</span>
                        </div>
                    ))}
                    <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors mt-2">
                        <Icon icon="solar:document-bold-duotone" className="w-4 h-4" />View Full Compliance Report
                    </button>
                </div>
            </div>
        </div>
    );
};

// ─── Audit Logs ───────────────────────────────────────────────────────────────

export const AuditLogsSection = () => {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        settingsService.getAuditLogs().then(res => {
            if (res.success && res.data) setLogs(res.data);
            setLoading(false);
        });
    }, []);

    const filtered = logs.filter(l =>
        l.action.toLowerCase().includes(search.toLowerCase()) ||
        l.performedBy.toLowerCase().includes(search.toLowerCase())
    );

    const statusConfig = {
        Success: 'bg-emerald-50 text-emerald-600',
        Failed: 'bg-rose-50 text-rose-600',
        Warning: 'bg-amber-50 text-amber-600',
    };

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-xs">
                    <Icon icon="solar:magnifer-bold" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search logs..." value={search} onChange={e => setSearch(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-200 bg-slate-50 placeholder:text-slate-400" />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                    <Icon icon="solar:export-bold-duotone" className="w-4 h-4" />Export Logs
                </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="border-b border-slate-100">
                        <tr>
                            {['Action', 'Performed By', 'IP Address', 'Timestamp', 'Status', 'Details'].map(h => (
                                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filtered.map(log => (
                            <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3.5 text-xs font-semibold text-slate-700 whitespace-nowrap">{log.action}</td>
                                <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">{log.performedBy}</td>
                                <td className="px-4 py-3.5 text-xs text-slate-400 font-mono">{log.ipAddress}</td>
                                <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                                <td className="px-4 py-3.5">
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusConfig[log.status]}`}>{log.status}</span>
                                </td>
                                <td className="px-4 py-3.5 text-xs text-slate-400 max-w-[200px] truncate">{log.details}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
