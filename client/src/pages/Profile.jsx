import { 
  LayoutGrid, Home, PlaySquare, Heart, Clock, 
  Settings, ShoppingBag, Users, Image, Edit3 
} from 'lucide-react'; // Using lucide-react for the icons

const Profile = () => {
  return (
    <div className="flex min-h-screen bg-[#0f0f0f] text-white font-sans">
      
      

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-x-hidden">
        
        {/* Banner Area */}
        <div className="relative h-48 md:h-64 lg:h-80 w-full">
          <img 
            src="https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1500&q=80" 
            alt="Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-2 bg-black/40 backdrop-blur-md rounded-lg"><Edit3 size={18} /></button>
            <button className="p-2 bg-black/40 backdrop-blur-md rounded-lg"><Image size={18} /></button>
          </div>
        </div>

        {/* Profile Header */}
        <div className="px-6 md:px-12 -mt-12 md:-mt-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
              {/* Profile Avatar */}
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" 
                  alt="Avatar" 
                  className="w-32 h-32 md:w-40 md:h-40 rounded-2xl border-4 border-[#0f0f0f] object-cover shadow-2xl"
                />
              </div>

              {/* Name & Stats */}
              <div className="text-center md:text-left pb-2">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h1 className="text-2xl md:text-3xl font-bold">Ikako Talavadze</h1>
                  <Settings size={18} className="text-gray-400 cursor-pointer" />
                </div>
                <p className="text-sm text-gray-400 mt-1">123,354 Views</p>
                <p className="text-xs text-gray-500">Art Direction UX/UI DESIGNER Founder of AdzeDesign</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 pb-2">
              <button className="bg-[#f3d082] text-black px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-[#e2bc68] transition-colors">
                UPLOAD NEW VIDEO
              </button>
              <div className="text-center">
                <p className="text-[10px] text-gray-400 uppercase mb-1">54K Followers</p>
                <button className="bg-gray-700 px-6 py-2 rounded-lg font-bold text-sm hover:bg-gray-600 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="mt-10 border-b border-gray-800 overflow-x-auto no-scrollbar">
          <div className="px-6 md:px-12 flex gap-8 text-sm text-gray-400 whitespace-nowrap">
            {['Business Suit', 'Videos', 'VIP Zone', 'Digital Cards', 'Landing', 'Interests', 'Community', 'My Store'].map((tab) => (
              <span 
                key={tab} 
                className={`pb-4 cursor-pointer hover:text-white ${tab === 'Community' ? 'text-white border-b-2 border-white' : ''}`}
              >
                {tab}
              </span>
            ))}
          </div>
        </nav>

        {/* Content Section */}
        <section className="p-6 md:p-12">
          <div className="flex gap-4 mb-8">
            <button className="bg-[#f3d082] text-black px-4 py-2 rounded-lg text-sm font-bold">My Channel</button>
            <button className="bg-gray-800/50 px-4 py-2 rounded-lg text-sm font-bold border border-gray-700">Private Area</button>
          </div>

          {/* Subscribers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i} className="bg-[#1a1a1a] p-4 rounded-xl flex flex-col items-center border border-transparent hover:border-gray-700 transition-all">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-3">
                  <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="user" />
                </div>
                <p className="text-xs font-bold mb-1">ikako.T</p>
                <p className="text-[10px] text-gray-500 mb-3">1.3 M subscriber</p>
                <button className="w-full py-1.5 bg-gray-700/50 rounded-md text-[10px] font-bold hover:bg-gray-600">subscriber</button>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};

export default Profile;