import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import settingsService, { User } from '../settingsService';

const AVATAR_COLORS = ['bg-violet-100 text-violet-600', 'bg-blue-100 text-blue-600', 'bg-emerald-100 text-emerald-600', 'bg-amber-100 text-amber-600', 'bg-rose-100 text-rose-600'];
const avatarColor = (name: string) => AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
const initials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

const StatusBadge = ({ status }: { status: User['status'] }) => {
    const map = { Active: 'bg-emerald-50 text-emerald-600', Inactive: 'bg-slate-100 text-slate-500', Pending: 'bg-amber-50 text-amber-600' };
    return <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${map[status]}`}>{status}</span>;
};

const UserManagementSection = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        settingsService.getUsers().then(res => {
            if (res.success && res.data) setUsers(res.data);
            setLoading(false);
        });
    }, []);

    const filtered = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;

    return (
        <div className="space-y-5">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-xs">
                    <Icon icon="solar:magnifer-bold" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-200 bg-slate-50 placeholder:text-slate-400" />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors">
                    <Icon icon="solar:user-plus-bold-duotone" className="w-4 h-4" />Invite User
                </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="border-b border-slate-100">
                        <tr>
                            {['User', 'Role', 'Status', 'Last Active', 'Actions'].map(h => (
                                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-slate-500">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {filtered.map(user => (
                            <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarColor(user.name)}`}>
                                            {initials(user.name)}
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-slate-800">{user.name}</p>
                                            <p className="text-[10px] text-slate-400">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3.5">
                                    <span className="text-xs text-slate-600 font-medium">{user.role}</span>
                                </td>
                                <td className="px-4 py-3.5"><StatusBadge status={user.status} /></td>
                                <td className="px-4 py-3.5 text-xs text-slate-400">{user.lastActive}</td>
                                <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-1">
                                        <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-violet-600 transition-colors">
                                            <Icon icon="solar:pen-bold-duotone" className="w-4 h-4" />
                                        </button>
                                        <button className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors">
                                            <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagementSection;
