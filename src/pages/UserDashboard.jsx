import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PawPrint, LayoutDashboard, FileText, PlusCircle, Heart, UserCog,
  Menu, LogOut, ChevronRight, XCircle, Search, Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const statusColors = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  rejected: 'bg-red-100 text-red-700 border-red-200',
  completed: 'bg-blue-100 text-blue-700 border-blue-200',
};

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'requests', label: 'My Requests', icon: FileText },
  { id: 'submitted', label: 'Pets Submitted', icon: PlusCircle },
  { id: 'favorites', label: 'Favorites', icon: Heart },
  { id: 'profile', label: 'Profile', icon: UserCog },
];

export default function UserDashboard() {
  const navigate = useNavigate();
  const { isLoggedIn, currentUser, favorites, adoptionRequests, pets, toggleFavorite, logout, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    location: currentUser?.location || '',
  });

  if (!isLoggedIn || !currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-500 mb-6">You need to be logged in to access the dashboard.</p>
          <button onClick={() => navigate('/login')} className="w-full py-3 px-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors">
            Go to Login
          </button>
        </motion.div>
      </div>
    );
  }

  const userRequests = adoptionRequests.filter((r) => r.userId === currentUser.id);
  const userSubmittedPets = pets.filter((p) => p.owner?.email === currentUser.email);
  const favoritePets = pets.filter((p) => favorites.includes(p.id));

  const stats = { adopted: userRequests.filter(r => r.status === 'completed').length, requests: userRequests.length, submitted: userSubmittedPets.length, favorites: favoritePets.length };

  const recentRequests = [...userRequests].sort((a, b) => new Date(b.submittedDate) - new Date(a.submittedDate)).slice(0, 5);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Overlay */}
      <AnimatePresence>{sidebarOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}</AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'spring', damping: 25, stiffness: 300 }} className="fixed inset-y-0 left-0 w-72 bg-white z-50 shadow-2xl lg:hidden">
            <SidebarContent activeTab={activeTab} setActiveTab={(t) => { setActiveTab(t); setSidebarOpen(false); }} currentUser={currentUser} onLogout={handleLogout} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-72 bg-white shadow-lg z-30">
        <SidebarContent activeTab={activeTab} setActiveTab={setActiveTab} currentUser={currentUser} onLogout={handleLogout} />
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen lg:ml-72">
        <header className="lg:hidden sticky top-0 z-20 bg-white shadow-sm px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-gray-100 rounded-xl"><Menu className="w-6 h-6 text-gray-700" /></button>
          <div className="flex items-center gap-2"><div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-amber-500 rounded-lg flex items-center justify-center"><PawPrint className="w-5 h-5 text-white" /></div><span className="font-bold">PetPal</span></div>
          <div className="w-8" />
        </header>

        <header className="hidden lg:flex items-center justify-between px-8 py-4 border-b border-gray-200 bg-white sticky top-0 z-20">
          <div><h1 className="text-xl font-bold text-gray-900">{navItems.find((n) => n.id === activeTab)?.label}</h1><p className="text-sm text-gray-500">Welcome back, {currentUser.name?.split(' ')[0]}!</p></div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-xl relative"><Bell className="w-5 h-5 text-gray-500" /><span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" /></button>
            <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{currentUser.name?.[0]?.toUpperCase()}</div>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <DashboardTab key="d" stats={stats} recentRequests={recentRequests} setActiveTab={setActiveTab} navigate={navigate} currentUser={currentUser} pets={pets} />}
            {activeTab === 'requests' && <RequestsTab key="r" requests={userRequests} pets={pets} />}
            {activeTab === 'submitted' && <SubmittedTab key="s" pets={userSubmittedPets} navigate={navigate} />}
            {activeTab === 'favorites' && <FavoritesTab key="f" pets={favoritePets} favorites={favorites} toggleFavorite={toggleFavorite} navigate={navigate} />}
            {activeTab === 'profile' && <ProfileTab key="p" currentUser={currentUser} profileForm={profileForm} setProfileForm={setProfileForm} showToast={showToast} />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SidebarContent({ activeTab, setActiveTab, currentUser, onLogout }) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-gray-200"><div className="flex items-center gap-3"><div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center"><PawPrint className="w-6 h-6 text-white" /></div><span className="text-xl font-bold">PetPal</span></div></div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => { const Icon = item.icon; const isActive = activeTab === item.id; return (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}>
            <Icon className={`w-5 h-5 ${isActive ? 'text-orange-500' : ''}`} />{item.label}
          </button>
        ); })}
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3 px-2"><div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">{currentUser.name?.[0]?.toUpperCase()}</div><div className="flex-1 min-w-0"><p className="text-sm font-semibold truncate">{currentUser.name}</p><p className="text-xs text-gray-500 truncate">{currentUser.email}</p></div></div>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"><LogOut className="w-5 h-5" /><span className="font-medium">Logout</span></button>
      </div>
    </div>
  );
}

function DashboardTab({ stats, recentRequests, setActiveTab, navigate, currentUser, pets }) {
  const statCards = [
    { key: 'adopted', label: 'Adopted', icon: PawPrint, gradient: 'from-orange-400 to-amber-500' },
    { key: 'requests', label: 'Requests', icon: FileText, gradient: 'from-teal-400 to-emerald-500' },
    { key: 'submitted', label: 'Submitted', icon: PlusCircle, gradient: 'from-rose-400 to-pink-500' },
    { key: 'favorites', label: 'Favorites', icon: Heart, gradient: 'from-violet-400 to-purple-500' },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 lg:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
        <h2 className="text-2xl font-bold mb-2">Welcome back, {currentUser.name?.split(' ')[0]}!</h2>
        <p className="text-orange-100">Here's what's happening with your pet adoption journey.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => { const Icon = card.icon; return (
          <motion.div key={card.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center mb-3`}><Icon className="w-6 h-6 text-white" /></div>
            <p className="text-3xl font-bold text-gray-900">{stats[card.key]}</p>
            <p className="text-sm text-gray-500 mt-1">{card.label}</p>
          </motion.div>
        ); })}
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between"><h3 className="font-bold text-lg">Recent Requests</h3><button onClick={() => setActiveTab('requests')} className="text-sm text-orange-500 font-medium flex items-center gap-1">View All <ChevronRight className="w-4 h-4" /></button></div>
          <div className="divide-y divide-gray-100">
            {recentRequests.length === 0 ? <div className="p-8 text-center text-gray-500"><FileText className="w-12 h-12 mx-auto mb-3 opacity-50" /><p>No requests yet</p></div> :
              recentRequests.map((req) => { const pet = pets.find(p => p.id === req.petId); return (
                <div key={req.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                  {pet && <img src={pet.images?.[0]} alt={pet.name} className="w-12 h-12 rounded-xl object-cover" />}
                  <div className="flex-1 min-w-0"><p className="font-semibold text-gray-900 truncate">{pet?.name || 'Unknown Pet'}</p><p className="text-sm text-gray-500">{req.submittedDate}</p></div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[req.status] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>{req.status}</span>
                </div>
              ); })}
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-5 border-b border-gray-100"><h3 className="font-bold text-lg">Quick Actions</h3></div>
          <div className="p-5 space-y-3">
            <button onClick={() => navigate('/pets')} className="w-full flex items-center gap-3 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors group"><div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-500 rounded-lg flex items-center justify-center"><Search className="w-5 h-5 text-white" /></div><div className="text-left"><p className="font-semibold text-sm">Browse Pets</p><p className="text-xs text-gray-500">Find your companion</p></div><ChevronRight className="w-4 h-4 text-gray-400 ml-auto" /></button>
            <button onClick={() => navigate('/give-adoption')} className="w-full flex items-center gap-3 p-4 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors group"><div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-lg flex items-center justify-center"><PlusCircle className="w-5 h-5 text-white" /></div><div className="text-left"><p className="font-semibold text-sm">Give for Adoption</p><p className="text-xs text-gray-500">Help a pet find home</p></div><ChevronRight className="w-4 h-4 text-gray-400 ml-auto" /></button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function RequestsTab({ requests, pets }) {
  const sorted = [...requests].sort((a, b) => new Date(b.submittedDate) - new Date(a.submittedDate));
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100"><h3 className="font-bold text-lg">My Adoption Requests</h3></div>
        {sorted.length === 0 ? <div className="p-12 text-center"><FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h4 className="text-lg font-semibold text-gray-600 mb-2">No Requests Yet</h4><p className="text-gray-500">Start by browsing pets and submitting adoption requests.</p></div> :
          <div className="overflow-x-auto"><table className="w-full"><thead><tr className="bg-gray-50"><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Pet</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Message</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th><th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th></tr></thead><tbody className="divide-y divide-gray-100">
            {sorted.map((req) => { const pet = pets.find(p => p.id === req.petId); return (
              <tr key={req.id} className="hover:bg-gray-50 transition-colors"><td className="px-5 py-4"><div className="flex items-center gap-3">{pet && <img src={pet.images?.[0]} alt={pet.name} className="w-10 h-10 rounded-lg object-cover" />}<span className="font-semibold">{pet?.name || 'Unknown'}</span></div></td><td className="px-5 py-4"><p className="text-sm text-gray-600 max-w-xs truncate">{req.message}</p></td><td className="px-5 py-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[req.status] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>{req.status}</span></td><td className="px-5 py-4 text-sm text-gray-500">{req.submittedDate}</td></tr>
            ); })}
          </tbody></table></div>}
      </div>
    </motion.div>
  );
}

function SubmittedTab({ pets, navigate }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="mb-6"><h3 className="font-bold text-lg">Pets Submitted by You</h3></div>
      {pets.length === 0 ? <div className="bg-white rounded-2xl p-12 text-center"><PlusCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h4 className="text-lg font-semibold text-gray-600 mb-2">No Pets Submitted</h4><p className="text-gray-500 mb-4">You haven't submitted any pets yet.</p><button onClick={() => navigate('/give-adoption')} className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors">Submit a Pet</button></div> :
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{pets.map((pet, i) => (
          <motion.div key={pet.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden"><img src={pet.images?.[0]} alt={pet.name} className="w-full h-full object-cover" /><span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold border ${pet.status === 'Available' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-amber-100 text-amber-700 border-amber-200'}`}>{pet.status}</span></div>
            <div className="p-4"><h4 className="font-bold text-lg">{pet.name}</h4><p className="text-sm text-gray-500 mt-1">{pet.breed} • {pet.age} yrs</p></div>
          </motion.div>
        ))}</div>}
    </motion.div>
  );
}

function FavoritesTab({ pets, favorites, toggleFavorite, navigate }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
      <div className="mb-6"><h3 className="font-bold text-lg">Favorite Pets</h3></div>
      {pets.length === 0 ? <div className="bg-white rounded-2xl p-12 text-center"><Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" /><h4 className="text-lg font-semibold text-gray-600 mb-2">No Favorites Yet</h4><p className="text-gray-500 mb-4">Start adding pets to your favorites.</p><button onClick={() => navigate('/pets')} className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl">Browse Pets</button></div> :
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{pets.map((pet, i) => (
          <motion.div key={pet.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative h-48 overflow-hidden"><img src={pet.images?.[0]} alt={pet.name} className="w-full h-full object-cover" /><button onClick={() => toggleFavorite(pet.id)} className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"><Heart className={`w-5 h-5 ${favorites.includes(pet.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} /></button></div>
            <div className="p-4"><div className="flex items-start justify-between"><div><h4 className="font-bold text-lg">{pet.name}</h4><p className="text-sm text-gray-500">{pet.breed} • {pet.age} yrs</p></div><span className="px-2.5 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-lg">{pet.type}</span></div><button onClick={() => navigate(`/pets/${pet.id}`)} className="mt-4 w-full py-2.5 text-sm font-semibold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors">View Details</button></div>
          </motion.div>
        ))}</div>}
    </motion.div>
  );
}

function ProfileTab({ currentUser, profileForm, setProfileForm, showToast }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-5"><div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">{currentUser.name?.[0]?.toUpperCase()}</div><div><h3 className="text-xl font-bold">{currentUser.name}</h3><p className="text-gray-500">{currentUser.email}</p><p className="text-sm text-gray-400 mt-1">Member since {currentUser.joinedDate}</p></div></div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-lg mb-6">Profile Information</h3>
        <div className="space-y-5">
          <div><label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label><input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-2">Email</label><input type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
          <div className="grid grid-cols-2 gap-5"><div><label className="block text-sm font-medium text-gray-700 mb-2">Phone</label><input type="tel" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" /></div><div><label className="block text-sm font-medium text-gray-700 mb-2">Location</label><input type="text" value={profileForm.location} onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" /></div></div>
          <div className="pt-4"><button onClick={() => showToast('Profile updated successfully!', 'success')} className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors shadow-sm">Save Changes</button></div>
        </div>
      </div>
    </motion.div>
  );
}
