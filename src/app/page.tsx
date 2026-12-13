'use client';

import { useState, useEffect } from 'react';

// Mock users data with Kenyan locations
const mockUsers = [
  { id: 1, name: 'Amina', age: 24, bio: 'Love hiking and Sheng vibes. Looking for someone genuine.', interests: ['Music', 'Travel', 'Food'], county: 'Nairobi', tribe: 'Kikuyu', lat: -1.2921, lng: 36.8219, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  { id: 2, name: 'Brian', age: 27, bio: 'Professional in tech, church on Sundays. Let\'s connect!', interests: ['Sports', 'Tech', 'Church'], county: 'Nairobi', tribe: 'Luo', lat: -1.2864, lng: 36.8172, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
  { id: 3, name: 'Fatima', age: 22, bio: 'Student mode on. Beach lover from the coast.', interests: ['Beach', 'Dance', 'Books'], county: 'Mombasa', tribe: 'Swahili', lat: -4.0435, lng: 39.6682, photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400' },
  { id: 4, name: 'David', age: 30, bio: 'Business owner. Looking for serious connection.', interests: ['Business', 'Travel', 'Fitness'], county: 'Kisumu', tribe: 'Luo', lat: -0.0917, lng: 34.7680, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' },
  { id: 5, name: 'Grace', age: 25, bio: 'Teacher who loves nature and family values.', interests: ['Nature', 'Cooking', 'Family'], county: 'Kiambu', tribe: 'Kikuyu', lat: -1.1714, lng: 36.8356, photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400' },
];

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return Math.round(R * c);
}

export default function Home() {
  const [step, setStep] = useState<'landing' | 'auth' | 'profile' | 'discover' | 'matches' | 'chat'>('landing');
  const [user, setUser] = useState<any>(null);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<any[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [filters, setFilters] = useState({ county: '', maxDistance: 50, minAge: 18, maxAge: 40 });
  const [chatWith, setChatWith] = useState<any>(null);
  const [messages, setMessages] = useState<{[key: number]: string[]}>({});

  useEffect(() => {
    if (navigator.geolocation && step === 'discover') {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setLocation({ lat: -1.2921, lng: 36.8219 }) // Default Nairobi
      );
    }
  }, [step]);

  const handleAuth = (name: string) => {
    setUser({ name, age: 25, bio: '', interests: [], county: 'Nairobi' });
    setStep('profile');
  };

  const handleLike = () => {
    const current = mockUsers[currentIndex];
    if (current && Math.random() > 0.5) {
      setMatches([...matches, current]);
      alert(`It's a match with ${current.name}! 🎉`);
    }
    setLiked([...liked, current.id]);
    setCurrentIndex(currentIndex + 1);
  };

  const handlePass = () => {
    setCurrentIndex(currentIndex + 1);
  };

  const filteredUsers = mockUsers.filter(u => {
    if (filters.county && u.county !== filters.county) return false;
    if (u.age < filters.minAge || u.age > filters.maxAge) return false;
    if (location) {
      const dist = calculateDistance(location.lat, location.lng, u.lat, u.lng);
      if (dist > filters.maxDistance) return false;
    }
    return true;
  });

  const currentUser = filteredUsers[currentIndex % filteredUsers.length] || filteredUsers[0];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-pink-600">Kenya Near Swipe 🇰🇪</h1>
        {user && (
          <div className="flex gap-4">
            <button onClick={() => setStep('discover')} className="px-4 py-2 bg-pink-500 text-white rounded-full">Discover</button>
            <button onClick={() => setStep('matches')} className="px-4 py-2 bg-purple-500 text-white rounded-full">Matches ({matches.length})</button>
            <button onClick={() => { setUser(null); setStep('landing'); }} className="text-gray-600">Logout</button>
          </div>
        )}
      </header>

      {step === 'landing' && (
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-5xl font-bold mb-4 text-gray-800">Pata Match Near You</h2>
          <p className="text-xl mb-6 text-gray-600">Location-based dating for Kenya. Connect with people in your county — Nairobi, Mombasa, Kisumu, Kiambu and more. Swipe, match, chat. Sheng vibes welcome!</p>
          <div className="flex gap-4 justify-center mb-8">
            <span className="bg-pink-100 px-4 py-2 rounded-full">📍 GPS Matching</span>
            <span className="bg-purple-100 px-4 py-2 rounded-full">🇰🇪 County Filters</span>
            <span className="bg-blue-100 px-4 py-2 rounded-full">💬 Chat</span>
          </div>
          <button onClick={() => setStep('auth')} className="bg-pink-600 text-white px-8 py-4 rounded-full text-xl font-semibold hover:bg-pink-700">Get Started</button>
          <p className="mt-4 text-sm text-gray-500">Premium features & M-Pesa coming soon. Report any issues for safety.</p>
        </div>
      )}

      {step === 'auth' && (
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Join Kenya Near Swipe</h2>
          <input placeholder="Your name" className="w-full p-3 border rounded mb-4" id="nameInput" />
          <button onClick={() => {
            const name = (document.getElementById('nameInput') as HTMLInputElement).value || 'Guest';
            handleAuth(name);
          }} className="w-full bg-pink-600 text-white py-3 rounded-full">Continue (Demo Login)</button>
          <p className="text-sm mt-4 text-gray-500">Demo mode — no real auth yet. In production: email/phone + OTP or Google.</p>
        </div>
      )}

      {step === 'profile' && user && (
        <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Setup Your Profile</h2>
          <p className="mb-2">Name: {user.name}</p>
          <input placeholder="Age" type="number" className="w-full p-3 border rounded mb-2" defaultValue={user.age} onChange={e => setUser({...user, age: +e.target.value})} />
          <textarea placeholder="Bio" className="w-full p-3 border rounded mb-2" onChange={e => setUser({...user, bio: e.target.value})} />
          <input placeholder="County (e.g. Nairobi)" className="w-full p-3 border rounded mb-2" defaultValue={user.county} onChange={e => setUser({...user, county: e.target.value})} />
          <input placeholder="Interests (comma separated)" className="w-full p-3 border rounded mb-4" onChange={e => setUser({...user, interests: e.target.value.split(',')})} />
          <button onClick={() => setStep('discover')} className="w-full bg-pink-600 text-white py-3 rounded-full">Start Matching</button>
        </div>
      )}

      {step === 'discover' && currentUser && (
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-4">
            <img src={currentUser.photo} alt={currentUser.name} className="w-full h-96 object-cover" />
            <div className="p-4">
              <h3 className="text-2xl font-bold">{currentUser.name}, {currentUser.age}</h3>
              <p className="text-gray-600">{currentUser.county} • {location ? `${calculateDistance(location.lat, location.lng, currentUser.lat, currentUser.lng)} km away` : 'Nearby'}</p>
              <p className="mt-2">{currentUser.bio}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                {currentUser.interests.map((i: string) => <span key={i} className="bg-pink-100 text-pink-800 px-2 py-1 rounded-full text-sm">{i}</span>)}
              </div>
              <p className="text-sm mt-2 text-gray-500">Tribe: {currentUser.tribe} (optional filter)</p>
            </div>
          </div>
          <div className="flex justify-center gap-8">
            <button onClick={handlePass} className="bg-gray-200 w-16 h-16 rounded-full text-3xl">✖️</button>
            <button onClick={handleLike} className="bg-pink-500 w-16 h-16 rounded-full text-3xl text-white">❤️</button>
          </div>
          <div className="mt-4 text-sm">
            <label>Filter County: </label>
            <select value={filters.county} onChange={e => setFilters({...filters, county: e.target.value})} className="border p-1">
              <option value="">All</option>
              <option>Nairobi</option><option>Mombasa</option><option>Kisumu</option><option>Kiambu</option>
            </select>
          </div>
          <button onClick={() => alert('Report submitted. Safety first!')} className="mt-4 text-red-500 text-sm">Report User</button>
        </div>
      )}

      {step === 'matches' && (
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4">Your Matches</h2>
          {matches.length === 0 ? <p>No matches yet. Keep swiping!</p> : matches.map(m => (
            <div key={m.id} className="bg-white p-4 rounded-lg mb-2 flex items-center gap-4 cursor-pointer" onClick={() => { setChatWith(m); setStep('chat'); }}>
              <img src={m.photo} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <p className="font-bold">{m.name}, {m.age}</p>
                <p className="text-sm text-gray-600">{m.county}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {step === 'chat' && chatWith && (
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-4 h-96 flex flex-col">
          <h3 className="font-bold mb-2">Chat with {chatWith.name}</h3>
          <div className="flex-1 overflow-y-auto mb-2 border p-2 rounded">
            {(messages[chatWith.id] || ['Hey! How are you? 👋']).map((msg, i) => <p key={i} className="mb-1">{msg}</p>)}
          </div>
          <div className="flex gap-2">
            <input id="msgInput" className="flex-1 border p-2 rounded" placeholder="Type a message..." />
            <button onClick={() => {
              const input = document.getElementById('msgInput') as HTMLInputElement;
              const msg = input.value;
              if (msg) {
                setMessages({...messages, [chatWith.id]: [...(messages[chatWith.id] || []), `You: ${msg}`, `${chatWith.name}: Cool!` ]});
                input.value = '';
              }
            }} className="bg-pink-500 text-white px-4 rounded">Send</button>
          </div>
          <button onClick={() => setStep('matches')} className="mt-2 text-sm text-gray-500">Back to matches</button>
        </div>
      )}

      <footer className="mt-12 text-center text-sm text-gray-500">
        Kenya Near Swipe • Location-based matchmaking • Safety first • Report issues • Premium & M-Pesa soon
      </footer>
    </div>
  );
}