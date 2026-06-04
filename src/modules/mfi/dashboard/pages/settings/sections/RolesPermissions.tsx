import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import settingsService, { Role } from '../settingsService';

const RolesPermissionsSection = () => {
    const [roles, setRoles] = useState<Role[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        settingsService.getRoles().then(res => {
            if (res.success && res.data) setRoles(res.data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="flex justify-center py-20"><Icon icon="solar:refresh-bold-duotone" className="w-6 h-6 text-violet-500 animate-spin" /></div>;

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Manage roles and what each role can access.</p>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors">
                    <Icon icon="solar:add-circle-bold" className="w-4 h-4" />Create Role
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roles.map(role => (
                    <div key={role.id} className="bg-white rounded-xl border border-slate-100 p-4 space-y-3 hover:border-violet-200 transition-colors">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-bold text-slate-800">{role.name}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{role.description}</p>
                            </div>
                            <div className="flex gap-1">
                                <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-violet-600 transition-colors">
                                    <Icon icon="solar:pen-bold-duotone" className="w-4 h-4" />
                                </button>
                                {role.name !== 'Super Admin' && (
                                    <button className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors">
                                        <Icon icon="solar:trash-bin-trash-bold-duotone" className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-slate-500">
                            <div className="flex items-center gap-1.5">
                                <Icon icon="solar:users-group-rounded-bold-duotone" className="w-3.5 h-3.5 text-violet-400" />
                                <span>{role.userCount} user{role.userCount !== 1 ? 's' : ''}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Icon icon="solar:calendar-bold-duotone" className="w-3.5 h-3.5 text-slate-400" />
                                <span>Created {role.createdAt}</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            {role.permissions.slice(0, 4).map(p => (
                                <span key={p} className="px-2 py-0.5 bg-violet-50 text-violet-600 text-[10px] font-semibold rounded-md">
                                    {p === 'all' ? 'All Permissions' : p}
                                </span>
                            ))}
                            {role.permissions.length > 4 && (
                                <span className="px-2 py-0.5 bg-slate-50 text-slate-500 text-[10px] font-semibold rounded-md">
                                    +{role.permissions.length - 4} more
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RolesPermissionsSection;
