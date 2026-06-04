import { useState } from 'react';
import { Icon } from '@iconify/react';
import OrganizationProfileSection from './sections/OrganizationProfile';
import UserManagementSection from './sections/UserManagement';
import RolesPermissionsSection from './sections/RolesPermissions';
import {
    SecuritySection,
    NotificationPreferencesSection,
    TransactionLimitsSection,
    ComplianceSection,
    AuditLogsSection,
} from './sections/OtherSections';

// ─── Nav config ───────────────────────────────────────────────────────────────

type SectionId =
    | 'organization'
    | 'users'
    | 'roles'
    | 'security'
    | 'notifications'
    | 'transaction-limits'
    | 'compliance'
    | 'audit-logs';

interface NavItem {
    id: SectionId;
    label: string;
    description: string;
    icon: string;
}

const NAV_ITEMS: NavItem[] = [
    { id: 'organization',       label: 'Organization Profile',      description: 'Manage organization details',     icon: 'solar:buildings-bold-duotone' },
    { id: 'users',              label: 'User Management',           description: 'Manage users and roles',          icon: 'solar:users-group-rounded-bold-duotone' },
    { id: 'roles',              label: 'Roles & Permissions',       description: 'Configure access control',        icon: 'solar:shield-user-bold-duotone' },
    { id: 'security',           label: 'Security',                  description: 'Manage security settings',        icon: 'solar:lock-bold-duotone' },
    { id: 'notifications',      label: 'Notification Preferences',  description: 'Configure email and alerts',      icon: 'solar:bell-bold-duotone' },
    { id: 'transaction-limits', label: 'Transaction Limits',        description: 'Set limits and thresholds',       icon: 'solar:transfer-horizontal-bold-duotone' },
    { id: 'compliance',         label: 'Compliance',                description: 'KYC, AML and compliance',        icon: 'solar:document-add-bold-duotone' },
    { id: 'audit-logs',         label: 'Audit Logs',                description: 'View system audit logs',         icon: 'solar:clipboard-list-bold-duotone' },
];

const SECTION_TITLES: Record<SectionId, string> = {
    'organization':       'Organization Profile',
    'users':              'User Management',
    'roles':              'Roles & Permissions',
    'security':           'Security',
    'notifications':      'Notification Preferences',
    'transaction-limits': 'Transaction Limits',
    'compliance':         'Compliance',
    'audit-logs':         'Audit Logs',
};

const SECTION_DESCRIPTIONS: Record<SectionId, string> = {
    'organization':       'View and update your organization information',
    'users':              'Invite and manage users in your organization',
    'roles':              'Define what each role can access and do',
    'security':           'Manage your account and organization security',
    'notifications':      'Choose how and when you want to be notified',
    'transaction-limits': 'Set daily and per-transaction limits',
    'compliance':         'Manage KYC requirements and compliance policies',
    'audit-logs':         'Track all actions performed in your organization',
};

// ─── Main Page ────────────────────────────────────────────────────────────────

const SettingsPage = () => {
    const [activeSection, setActiveSection] = useState<SectionId>('organization');

    const renderSection = () => {
        switch (activeSection) {
            case 'organization':       return <OrganizationProfileSection />;
            case 'users':              return <UserManagementSection />;
            case 'roles':              return <RolesPermissionsSection />;
            case 'security':           return <SecuritySection />;
            case 'notifications':      return <NotificationPreferencesSection />;
            case 'transaction-limits': return <TransactionLimitsSection />;
            case 'compliance':         return <ComplianceSection />;
            case 'audit-logs':         return <AuditLogsSection />;
        }
    };

    return (
        <div className="flex h-full min-h-screen bg-slate-50">

            {/* ── Left sub-nav ── */}
            <div className="w-[240px] shrink-0 bg-white border-r border-slate-100 overflow-y-auto">
                <div className="p-4 space-y-1">
                    {NAV_ITEMS.map(item => {
                        const isActive = activeSection === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveSection(item.id)}
                                className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                                    isActive
                                        ? 'bg-violet-50 text-violet-600'
                                        : 'text-slate-600 hover:bg-slate-50'
                                }`}
                            >
                                <Icon
                                    icon={item.icon}
                                    className={`w-4 h-4 mt-0.5 shrink-0 ${isActive ? 'text-violet-600' : 'text-slate-400'}`}
                                />
                                <div>
                                    <p className={`text-xs font-semibold ${isActive ? 'text-violet-700' : 'text-slate-700'}`}>
                                        {item.label}
                                    </p>
                                    <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{item.description}</p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ── Main content ── */}
            <div className="flex-1 min-w-0 overflow-y-auto">
                <div className="p-6 space-y-5">
                    {/* Section header */}
                    <div>
                        <h1 className="text-xl font-bold text-slate-800">{SECTION_TITLES[activeSection]}</h1>
                        <p className="text-sm text-slate-500 mt-0.5">{SECTION_DESCRIPTIONS[activeSection]}</p>
                    </div>

                    {/* Active section */}
                    {renderSection()}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
