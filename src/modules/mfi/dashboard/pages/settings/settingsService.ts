import apiClient from '../../../../../shared/services/apiClient';
import { ApiResponse } from '../../../../../types';

const isMockEnabled = import.meta.env.VITE_USE_MOCK_API !== 'false';
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));


export interface OrganizationProfile {
    name: string;
    country: string;
    registrationNumber: string;
    businessAddress: string;
    industryType: string;
    phoneNumber: string;
    email: string;
    website: string;
    logoUrl?: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    status: 'Active' | 'Inactive' | 'Pending';
    lastActive: string;
    avatar?: string;
}

export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: string[];
    userCount: number;
    createdAt: string;
}

export interface SecuritySettings {
    twoFactorEnabled: boolean;
    passwordPolicy: 'Strong' | 'Medium' | 'Weak';
    lastPasswordChange: string;
    activeSessions: number;
    sessionTimeout: number;
}

export interface NotificationPreference {
    emailNotifications: boolean;
    smsNotifications: boolean;
    inAppNotifications: boolean;
    repaymentReminders: boolean;
    loanDisbursementAlerts: boolean;
    defaultAlerts: boolean;
}

export interface TransactionLimit {
    id: string;
    type: string;
    dailyLimit: number;
    singleLimit: number;
    currency: string;
    status: 'Active' | 'Inactive';
}

export interface ComplianceSettings {
    kycRequired: boolean;
    amlEnabled: boolean;
    riskLevel: 'Low' | 'Medium' | 'High';
    lastAuditDate: string;
    complianceOfficer: string;
    licenseNumber: string;
    licenseExpiry: string;
}

export interface AuditLog {
    id: string;
    action: string;
    performedBy: string;
    ipAddress: string;
    timestamp: string;
    status: 'Success' | 'Failed' | 'Warning';
    details: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_ORG: OrganizationProfile = {
    name: 'Prime Capital Ltd.',
    country: 'Nigeria',
    registrationNumber: 'RC 1234567',
    businessAddress: '123, Marina Road, Victoria Island, Lagos, Nigeria.',
    industryType: 'Financial Services',
    phoneNumber: '+234 801 234 5678',
    email: 'info@primecapital.com',
    website: 'https://primecapital.com',
};

const MOCK_USERS: User[] = [
    { id: 'u1', name: 'Admin User', email: 'admin@primecapital.com', role: 'Super Admin', status: 'Active', lastActive: 'Just now' },
    { id: 'u2', name: 'Jane Smith', email: 'jane@primecapital.com', role: 'Loan Officer', status: 'Active', lastActive: '2 hours ago' },
    { id: 'u3', name: 'Michael Brown', email: 'michael@primecapital.com', role: 'Accountant', status: 'Inactive', lastActive: 'May 28, 2025' },
    { id: 'u4', name: 'Alice Johnson', email: 'alice@primecapital.com', role: 'Viewer', status: 'Pending', lastActive: 'Never' },
];

const MOCK_ROLES: Role[] = [
    { id: 'r1', name: 'Super Admin', description: 'Full access to all modules and settings', permissions: ['all'], userCount: 1, createdAt: 'Jan 1, 2025' },
    { id: 'r2', name: 'Loan Officer', description: 'Can create, view and manage loans', permissions: ['loans.create', 'loans.view', 'loans.edit'], userCount: 3, createdAt: 'Jan 5, 2025' },
    { id: 'r3', name: 'Accountant', description: 'Access to disbursements and repayments', permissions: ['disbursements.view', 'repayments.view'], userCount: 2, createdAt: 'Jan 10, 2025' },
    { id: 'r4', name: 'Viewer', description: 'Read-only access to reports and dashboard', permissions: ['dashboard.view', 'reports.view'], userCount: 5, createdAt: 'Feb 1, 2025' },
];

const MOCK_SECURITY: SecuritySettings = {
    twoFactorEnabled: true,
    passwordPolicy: 'Strong',
    lastPasswordChange: 'May 15, 2025',
    activeSessions: 3,
    sessionTimeout: 30,
};

const MOCK_NOTIFICATIONS: NotificationPreference = {
    emailNotifications: true,
    smsNotifications: true,
    inAppNotifications: true,
    repaymentReminders: true,
    loanDisbursementAlerts: true,
    defaultAlerts: false,
};

const MOCK_LIMITS: TransactionLimit[] = [
    { id: 'tl1', type: 'Loan Disbursement', dailyLimit: 10000000, singleLimit: 5000000, currency: 'NGN', status: 'Active' },
    { id: 'tl2', type: 'Repayment Collection', dailyLimit: 5000000, singleLimit: 2000000, currency: 'NGN', status: 'Active' },
    { id: 'tl3', type: 'Wallet Transfer', dailyLimit: 2000000, singleLimit: 500000, currency: 'NGN', status: 'Active' },
    { id: 'tl4', type: 'International Transfer', dailyLimit: 1000000, singleLimit: 250000, currency: 'USD', status: 'Inactive' },
];

const MOCK_COMPLIANCE: ComplianceSettings = {
    kycRequired: true,
    amlEnabled: true,
    riskLevel: 'Low',
    lastAuditDate: 'Apr 15, 2025',
    complianceOfficer: 'Chidi Okafor',
    licenseNumber: 'CBN/MFB/NG/LAG/2024/001',
    licenseExpiry: 'Dec 31, 2026',
};

const MOCK_AUDIT_LOGS: AuditLog[] = [
    { id: 'al1', action: 'Loan Created', performedBy: 'Admin User', ipAddress: '102.89.34.12', timestamp: 'May 31, 2025 09:15 AM', status: 'Success', details: 'Created loan LN-2025-00124 for John Doe' },
    { id: 'al2', action: 'User Login', performedBy: 'Jane Smith', ipAddress: '102.89.34.45', timestamp: 'May 31, 2025 08:42 AM', status: 'Success', details: 'Successful login from Chrome on Windows' },
    { id: 'al3', action: 'Loan Disbursed', performedBy: 'Admin User', ipAddress: '102.89.34.12', timestamp: 'May 30, 2025 03:22 PM', status: 'Success', details: 'Disbursed ₦150,000 to Jane Smith' },
    { id: 'al4', action: 'Failed Login', performedBy: 'Unknown', ipAddress: '41.203.77.99', timestamp: 'May 30, 2025 11:05 AM', status: 'Failed', details: 'Invalid credentials — 3 attempts' },
    { id: 'al5', action: 'Role Updated', performedBy: 'Admin User', ipAddress: '102.89.34.12', timestamp: 'May 29, 2025 02:10 PM', status: 'Success', details: 'Updated permissions for Loan Officer role' },
    { id: 'al6', action: 'Settings Changed', performedBy: 'Admin User', ipAddress: '102.89.34.12', timestamp: 'May 28, 2025 10:30 AM', status: 'Warning', details: 'Transaction limit increased for Loan Disbursement' },
];

// ─── Service ──────────────────────────────────────────────────────────────────

const settingsService = {

    getOrganizationProfile: async (): Promise<ApiResponse<OrganizationProfile>> => {
        if (isMockEnabled) { await delay(500); return { success: true, data: MOCK_ORG }; }
        try {
            const res = await apiClient.get<any>('/settings/organization');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    updateOrganizationProfile: async (data: Partial<OrganizationProfile>): Promise<ApiResponse<OrganizationProfile>> => {
        if (isMockEnabled) { await delay(800); return { success: true, data: { ...MOCK_ORG, ...data }, message: 'Organization profile updated successfully.' }; }
        try {
            const res = await apiClient.put<any>('/settings/organization', data);
            return { success: true, data: res.data, message: res.message };
        } catch (e: any) { return { success: false, message: e.message, errors: e.errors }; }
    },

    getUsers: async (): Promise<ApiResponse<User[]>> => {
        if (isMockEnabled) { await delay(500); return { success: true, data: MOCK_USERS }; }
        try {
            const res = await apiClient.get<any>('/settings/users');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    getRoles: async (): Promise<ApiResponse<Role[]>> => {
        if (isMockEnabled) { await delay(500); return { success: true, data: MOCK_ROLES }; }
        try {
            const res = await apiClient.get<any>('/settings/roles');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    getSecuritySettings: async (): Promise<ApiResponse<SecuritySettings>> => {
        if (isMockEnabled) { await delay(400); return { success: true, data: MOCK_SECURITY }; }
        try {
            const res = await apiClient.get<any>('/settings/security');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    getNotificationPreferences: async (): Promise<ApiResponse<NotificationPreference>> => {
        if (isMockEnabled) { await delay(400); return { success: true, data: MOCK_NOTIFICATIONS }; }
        try {
            const res = await apiClient.get<any>('/settings/notifications');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    updateNotificationPreferences: async (data: Partial<NotificationPreference>): Promise<ApiResponse<NotificationPreference>> => {
        if (isMockEnabled) { await delay(600); return { success: true, data: { ...MOCK_NOTIFICATIONS, ...data }, message: 'Notification preferences updated.' }; }
        try {
            const res = await apiClient.put<any>('/settings/notifications', data);
            return { success: true, data: res.data, message: res.message };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    getTransactionLimits: async (): Promise<ApiResponse<TransactionLimit[]>> => {
        if (isMockEnabled) { await delay(500); return { success: true, data: MOCK_LIMITS }; }
        try {
            const res = await apiClient.get<any>('/settings/transaction-limits');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    getComplianceSettings: async (): Promise<ApiResponse<ComplianceSettings>> => {
        if (isMockEnabled) { await delay(400); return { success: true, data: MOCK_COMPLIANCE }; }
        try {
            const res = await apiClient.get<any>('/settings/compliance');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },

    getAuditLogs: async (): Promise<ApiResponse<AuditLog[]>> => {
        if (isMockEnabled) { await delay(600); return { success: true, data: MOCK_AUDIT_LOGS }; }
        try {
            const res = await apiClient.get<any>('/settings/audit-logs');
            return { success: true, data: res.data };
        } catch (e: any) { return { success: false, message: e.message }; }
    },
};

export default settingsService;
