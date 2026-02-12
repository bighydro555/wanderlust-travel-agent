import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Sparkles, TrendingUp, Users, Shield } from 'lucide-react';
import { trips, vibeExamples } from '../data/trips';
import TripCard from '../components/TripCard';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/planner?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleVibeClick = (vibe: string) => {
    navigate(`/planner?q=${encodeURIComponent(vibe)}`);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute top-40 right-40 w-64 h-64 rounded-full bg-white/3 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6"
            >
              <Sparkles size={14} />
              AI-Powered Travel Planning
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-5">
              Where do you
              <br />
              want to go?
            </h1>
            <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto leading-relaxed">
              Describe a vibe, and our AI finds the perfect trip. No more endless searching — just tell us how you want to feel.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-6">
              <div className="relative group">
                <div className="absolute -inset-1 bg-white/20 rounded-2xl blur-lg group-hover:bg-white/30 transition-all duration-300" />
                <div className="relative flex items-center bg-white rounded-2xl shadow-apple-xl">
                  <Search size={20} className="ml-5 text-apple-secondary flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Try 'warm beaches with great food under $2k'..."
                    className="flex-1 py-4.5 px-4 bg-transparent border-none outline-none text-base text-apple-text placeholder:text-apple-secondary/60"
                  />
                  <button
                    type="submit"
                    className="mr-2 px-5 py-2.5 rounded-xl bg-apple-blue text-white text-sm font-semibold border-none cursor-pointer hover:bg-blue-600 transition-colors flex items-center gap-1.5"
                  >
                    Search
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </form>

            {/* Vibe Suggestions */}
            <div className="flex flex-wrap justify-center gap-2">
              {vibeExamples.slice(0, 4).map((vibe) => (
                <button
                  key={vibe}
                  onClick={() => handleVibeClick(vibe)}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white/80 text-sm transition-all duration-200 cursor-pointer backdrop-blur-sm"
                >
                  {vibe}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-apple-text">Featured Destinations</h2>
              <p className="text-apple-secondary mt-1">Curated trips our community loves</p>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="flex items-center gap-1.5 text-apple-blue text-sm font-medium hover:underline bg-transparent border-none cursor-pointer"
            >
              View all
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.slice(0, 3).map((trip, i) => (
              <TripCard key={trip.id} trip={trip} index={i} />
            ))}
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-apple-text text-center mb-3">
            Travel planning, reimagined
          </h2>
          <p className="text-apple-secondary text-center mb-12 max-w-lg mx-auto">
            Three steps to your perfect trip. No more 47 browser tabs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Describe your vibe',
                description: 'Tell us how you want to feel — adventurous, relaxed, cultured. Our AI translates vibes into destinations.',
                gradient: 'from-blue-500 to-cyan-500',
              },
              {
                icon: TrendingUp,
                title: 'Get smart plans',
                description: 'Receive optimized itineraries with real pricing, local insights, and budget breakdowns. Adjust anything.',
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                icon: Users,
                title: 'Invite your crew',
                description: 'Share with friends, negotiate preferences, and find the overlap. Group trips made painless.',
                gradient: 'from-orange-500 to-red-500',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white rounded-2xl shadow-apple p-7 text-center"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mx-auto mb-4`}
                >
                  <feature.icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-apple-text mb-2">{feature.title}</h3>
                <p className="text-sm text-apple-secondary leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Trust Bar */}
      <section className="border-t border-gray-200/60">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-wrap items-center justify-center gap-8 text-apple-secondary text-sm">
            <div className="flex items-center gap-2">
              <Shield size={16} />
              <span>Best price guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={16} />
              <span>AI-optimized itineraries</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} />
              <span>50,000+ happy travelers</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
