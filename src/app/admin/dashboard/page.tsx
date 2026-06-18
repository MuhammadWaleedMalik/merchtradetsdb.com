"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiTrash2, FiPauseCircle, FiPlayCircle, FiSave, FiCheckCircle, FiRefreshCw } from "react-icons/fi";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [settings, setSettings] = useState({ contactEmail: '', phone: '' });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const authRes = await fetch('/api/auth/me');
      if (!authRes.ok) throw new Error('Not auth');
      const authData = await authRes.json();
      if (authData.user.role !== 'ADMIN') {
        router.push('/');
        return;
      }
      setUser(authData.user);

      const [usersRes, settingsRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/settings')
      ]);

      if (usersRes.ok) {
        const uData = await usersRes.json();
        setUsers(uData.users);
      }
      if (settingsRes.ok) {
        const sData = await settingsRes.json();
        setSettings({
          contactEmail: sData.settings?.contactEmail || '',
          phone: sData.settings?.phone || ''
        });
      }
    } catch (err) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setUsers(users.filter(u => u._id !== id));
        showMessage('User deleted successfully');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSeizeToggle = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seize: !currentStatus })
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(users.map(u => u._id === id ? data.user : u));
        showMessage(`Package ${!currentStatus ? 'seized' : 'restored'}`);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (res.ok) {
        showMessage('Settings saved successfully');
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="flex-1 p-10 text-center">Loading Dashboard...</div>;

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black text-slate-900">Admin Dashboard</h1>
          <button onClick={fetchData} className="flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600">
            <FiRefreshCw /> Refresh Data
          </button>
        </div>

        {message && (
          <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-3 text-sm font-semibold text-emerald-700 flex items-center gap-2">
            <FiCheckCircle /> {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Users List */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-800">User Management</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 border-b border-slate-100 text-xs uppercase font-bold text-slate-500">
                  <tr>
                    <th className="px-5 py-3">User</th>
                    <th className="px-5 py-3">Plan</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map(u => (
                    <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3">
                        <p className="font-bold text-slate-900">{u.name}</p>
                        <p className="text-xs text-slate-400">{u.email}</p>
                      </td>
                      <td className="px-5 py-3 font-semibold text-emerald-700">{u.plan}</td>
                      <td className="px-5 py-3">
                        {u.planSeized ? (
                          <span className="inline-flex rounded-full bg-rose-50 text-rose-600 px-2 py-0.5 text-xs font-bold border border-rose-100">Seized</span>
                        ) : (
                          <span className="inline-flex rounded-full bg-emerald-50 text-emerald-600 px-2 py-0.5 text-xs font-bold border border-emerald-100">Active</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => handleSeizeToggle(u._id, u.planSeized)} className={`p-1.5 rounded-md border ${u.planSeized ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50' : 'border-amber-200 text-amber-600 hover:bg-amber-50'}`} title={u.planSeized ? 'Restore Plan' : 'Seize Plan'}>
                            {u.planSeized ? <FiPlayCircle className="w-4 h-4" /> : <FiPauseCircle className="w-4 h-4" />}
                          </button>
                          <button onClick={() => handleDeleteUser(u._id)} className="p-1.5 rounded-md border border-rose-200 text-rose-600 hover:bg-rose-50" title="Delete User">
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-5 py-8 text-center text-slate-400">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs h-fit">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-800">Global Settings</h2>
            </div>
            <form onSubmit={handleSaveSettings} className="p-5 space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Contact Email</label>
                <input 
                  type="email" 
                  value={settings.contactEmail} 
                  onChange={e => setSettings({...settings, contactEmail: e.target.value})}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 outline-hidden focus:border-emerald-500" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                <input 
                  type="text" 
                  value={settings.phone} 
                  onChange={e => setSettings({...settings, phone: e.target.value})}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 outline-hidden focus:border-emerald-500" 
                />
              </div>
              <button type="submit" className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white rounded-lg py-2.5 text-sm font-bold hover:bg-slate-800">
                <FiSave /> Save Settings
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
