import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import {
  PawPrint, LayoutDashboard, Users, FileText, Shield, Menu,
  LogOut, XCircle, Bell, CheckCircle2, XCircle as XIcon, Clock, TrendingUp, Eye
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const COLORS = ['#f97316', '#14b8a6', '#8b5cf6', '#f43f5e'];

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'pets', label: 'Manage Pets', icon: PawPrint },
  { id: 'requests', label: 'Adoption Requests', icon: FileText },
  { id: 'users', label: 'Users', icon: Users },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { isLoggedIn, currentUser, pets, adoptionRequests, users, updateRequestStatus, deletePet, logout, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isLoggedIn || currentUser?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><Shield className="w-10 h-10 text-red-500" /></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Access Only</h2>
          <p className="text-gray-500 mb-6">You need admin privileges to access this panel.</p>
          <button onClick={() => navigate('/login')} className="w-full py-3 px-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors">Go to Login</button>
        </motion.div>
      </div>
    );
  }

  const handleLogout = () => { logout(); navigate('/'); };

  const petTypeData = ['Dog', 'Cat', 'Bird', 'Rabbit'].map(type => ({ name: type, count: pets.filter(p => p.type === type).length }));
  const statusData = [
    { name: 'Available', value: pets.filter(p => p.status === 'Available').length },
    { name: 'Pending', value: pets.filter(p => p.status === 'Pending').length },
    { name: 'Adopted', value: pets.filter(p => p.status === 'Adopted').length },
  ];

  const pendingRequests = adoptionRequests.filter(r => r.status === 'pending');
  const otherRequests = adoptionRequests.filter(r => r.status !== 'pending');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AnimatePresence>{sidebarOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}</AnimatePresence>
      <AnimatePresence>{sidebarOpen && (
        <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'spring', damping: 25 }} className="fixed inset-y-0 left-0 w-72 bg-white z-50 shadow-2xl lg:hidden">
          <AdminSidebar activeTab={activeTab} setActiveTab={(t) => { setActiveTab(t); setSidebarOpen(false); }} onLogout={handleLogout} />
        </motion.aside>
      )}</AnimatePresence>
      <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-72 bg-white shadow-lg z-30">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      </aside>

      <main className="flex-1 min-h-screen lg:ml-72">
        <header className="lg:hidden sticky top-0 z-20 bg-white shadow-sm px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-gray-100 rounded-xl"><Menu className="w-6 h-6 text-gray-700" /></button>
          <div className="flex items-center gap-2"><div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-amber-500 rounded-lg flex items-center justify-center"><PawPrint className="w-5 h-5 text-white" /></div><span className="font-bold">PetPal Admin</span></div>
          <div className="w-8" />
        </header>
        <header className="hidden lg:flex items-center justify-between px-8 py-4 border-b border-gray-200 bg-white sticky top-0 z-20">
          <div><h1 className="text-xl font-bold text-gray-900">{navItems.find(n => n.id === activeTab)?.label}</h1><p className="text-sm text-gray-500">Admin Panel</p></div>
          <div className="flex items-center gap-4"><button className="p-2 hover:bg-gray-100 rounded-xl relative"><Bell className="w-5 h-5 text-gray-500" />{pendingRequests.length > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />}</button><div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">A</div></div>
        </header>

        <div className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && <OverviewTab key="o" pets={pets} users={users} adoptionRequests={adoptionRequests} petTypeData={petTypeData} statusData={statusData} pendingRequests={pendingRequests} />}
            {activeTab === 'pets' && <PetsTab key="p" pets={pets} deletePet={deletePet} navigate={navigate} showToast={showToast} />}
            {activeTab === 'requests' && <RequestsTab key="r" requests={adoptionRequests} pets={pets} updateRequestStatus={updateRequestStatus} showToast={showToast} />}
            {activeTab === 'users' && <UsersTab key="u" users={users} />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function AdminSidebar({ activeTab, setActiveTab, onLogout }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-gray-200"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center"><Shield className="w-6 h-6 text-white" /></div><div><span className="text-xl font-bold">PetPal</span><p className="text-xs text-gray-500">Admin Panel</p></div></div></div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(item => { const Icon = item.icon; const isActive = activeTab === item.id; return (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}>
            <Icon className={`w-5 h-5 ${isActive ? 'text-orange-500' : ''}`} />{item.label}
          </button>
        ); })}
      </nav>
      <div className="p-4 border-t border-gray-200"><button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"><LogOut className="w-5 h-5" /><span className="font-medium">Logout</span></button></div>
    </div>
  );
}

function OverviewTab({ pets, users, adoptionRequests, petTypeData, statusData, pendingRequests }) {
  const stats = [
    { label: 'Total Pets', value: pets.length, icon: PawPrint, gradient: 'from-orange-400 to-amber-500' },
    { label: 'Total Users', value: users.length, icon: Users, gradient: 'from-teal-400 to-emerald-500' },
    { label: 'Adoption Requests', value: adoptionRequests.length, icon: FileText, gradient: 'from-violet-400 to-purple-500' },
    { label: 'Pending Review', value: pendingRequests.length, icon: Clock, gradient: 'from-rose-400 to-pink-500' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => { const Icon = stat.icon; return (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center mb-3`}><Icon className="w-6 h-6 text-white" /></div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </motion.div>
        ); })}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-lg mb-6">Pets by Type</h3>
          <ResponsiveContainer width="100%" height={250}><BarChart data={petTypeData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="count" fill="#f97316" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-lg mb-6">Adoption Status</h3>
          <ResponsiveContainer width="100%" height={250}><PieChart><Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value">{statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">{statusData.map((d, i) => <div key={d.name} className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} /><span className="text-xs text-gray-600">{d.name}: {d.value}</span></div>)}</div>
        </div>
      </div>
    </motion.div>
  );
}

function PetsTab({ pets, deletePet, navigate, showToast }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between"><h3 className="font-bold text-lg">All Pets ({pets.length})</h3></div>
        <div className="overflow-x-auto"><table className="w-full"><thead><tr className="bg-gray-50"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Pet</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Type</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Location</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th></tr></thead><tbody className="divide-y divide-gray-100">
          {pets.map(pet => (
            <tr key={pet.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4"><div className="flex items-center gap-3"><img src={pet.images?.[0]} alt={pet.name} className="w-10 h-10 rounded-lg object-cover" /><span className="font-semibold">{pet.name}</span></div></td>
              <td className="px-5 py-4 text-sm text-gray-600">{pet.type}</td>
              <td className="px-5 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${pet.status === 'Available' ? 'bg-emerald-100 text-emerald-700' : pet.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'}`}>{pet.status}</span></td>
              <td className="px-5 py-4 text-sm text-gray-600">{pet.location}</td>
              <td className="px-5 py-4"><div className="flex items-center gap-2"><button onClick={() => navigate(`/pets/${pet.id}`)} className="p-2 hover:bg-gray-100 rounded-lg"><Eye className="w-4 h-4 text-gray-500" /></button><button onClick={() => deletePet(pet.id)} className="p-2 hover:bg-red-50 rounded-lg"><XIcon className="w-4 h-4 text-red-500" /></button></div></td>
            </tr>
          ))}
        </tbody></table></div>
      </div>
    </motion.div>
  );
}

function RequestsTab({ requests, pets, updateRequestStatus, showToast }) {
  const sorted = [...requests].sort((a, b) => { if (a.status === 'pending' && b.status !== 'pending') return -1; if (a.status !== 'pending' && b.status === 'pending') return 1; return new Date(b.submittedDate) - new Date(a.submittedDate); });
  const statusColors = { pending: 'bg-amber-100 text-amber-700', approved: 'bg-emerald-100 text-emerald-700', rejected: 'bg-red-100 text-red-700', completed: 'bg-blue-100 text-blue-700' };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-bold text-lg">All Adoption Requests ({requests.length})</h3></div>
        <div className="overflow-x-auto"><table className="w-full"><thead><tr className="bg-gray-50"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Applicant</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Pet</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th></tr></thead><tbody className="divide-y divide-gray-100">
          {sorted.map(req => { const pet = pets.find(p => p.id === req.petId); return (
            <tr key={req.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4"><div><p className="font-semibold text-gray-900">{req.applicantName}</p><p className="text-xs text-gray-500">{req.applicantEmail}</p></div></td>
              <td className="px-5 py-4"><div className="flex items-center gap-3">{pet && <img src={pet.images?.[0]} alt={pet.name} className="w-10 h-10 rounded-lg object-cover" />}<span className="font-semibold">{pet?.name || 'Unknown'}</span></div></td>
              <td className="px-5 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[req.status] || 'bg-gray-100 text-gray-700'}`}>{req.status}</span></td>
              <td className="px-5 py-4 text-sm text-gray-500">{req.submittedDate}</td>
              <td className="px-5 py-4">
                {req.status === 'pending' && (
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateRequestStatus(req.id, 'approved')} className="p-2 hover:bg-emerald-50 rounded-lg" title="Approve"><CheckCircle2 className="w-4 h-4 text-emerald-500" /></button>
                    <button onClick={() => updateRequestStatus(req.id, 'rejected')} className="p-2 hover:bg-red-50 rounded-lg" title="Reject"><XIcon className="w-4 h-4 text-red-500" /></button>
                  </div>
                )}
                {req.status !== 'pending' && <span className="text-xs text-gray-400">Reviewed</span>}
              </td>
            </tr>
          ); })}
        </tbody></table></div>
      </div>
    </motion.div>
  );
}

function UsersTab({ users }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-bold text-lg">All Users ({users.length})</h3></div>
        <div className="overflow-x-auto"><table className="w-full"><thead><tr className="bg-gray-50"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">User</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Joined</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Favorites</th></tr></thead><tbody className="divide-y divide-gray-100">
          {users.map(user => (
            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{user.name?.[0]?.toUpperCase()}</div><div><p className="font-semibold text-gray-900">{user.name}</p><p className="text-xs text-gray-500">{user.email}</p></div></div></td>
              <td className="px-5 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.role === 'admin' ? 'bg-violet-100 text-violet-700' : 'bg-gray-100 text-gray-700'}`}>{user.role}</span></td>
              <td className="px-5 py-4 text-sm text-gray-500">{user.joinedDate}</td>
              <td className="px-5 py-4 text-sm text-gray-500">{user.favorites?.length || 0}</td>
            </tr>
          ))}
        </tbody></table></div>
      </div>
    </motion.div>
  );
}
