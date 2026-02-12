import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';
import { trips } from '../data/trips';
import TripCard from '../components/TripCard';

const allVibes = [...new Set(trips.flatMap((t) => t.vibes))];

export default function Explore() {
  const [search, setSearch] = useState('');
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);

  const toggleVibe = (vibe: string) => {
    setSelectedVibes((prev) =>
      prev.includes(vibe) ? prev.filter((v) => v !== vibe) : [...prev, vibe]
    );
  };

  const filtered = trips.filter((trip) => {
    const matchesSearch =
      !search ||
      trip.city.toLowerCase().includes(search.toLowerCase()) ||
      trip.country.toLowerCase().includes(search.toLowerCase()) ||
      trip.tagline.toLowerCase().includes(search.toLowerCase());

    const matchesVibes =
      selectedVibes.length === 0 ||
      selectedVibes.some((v) => trip.vibes.includes(v));

    return matchesSearch && matchesVibes;
  });

  return (
    <div className="pt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold text-apple-text mb-2">Explore</h1>
          <p className="text-apple-secondary text-lg">
            {trips.length} handpicked destinations around the world
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Search */}
          <div className="relative max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-apple-secondary" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white shadow-apple border-none outline-none text-sm text-apple-text placeholder:text-apple-secondary/60 focus:shadow-apple-lg transition-shadow"
            />
          </div>

          {/* Vibe Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={16} className="text-apple-secondary mr-1" />
            {allVibes.map((vibe) => {
              const active = selectedVibes.includes(vibe);
              return (
                <button
                  key={vibe}
                  onClick={() => toggleVibe(vibe)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-apple-blue text-white border-apple-blue'
                      : 'bg-white text-apple-secondary border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {vibe}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((trip, i) => (
            <TripCard key={trip.id} trip={trip} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-5xl mb-4">🔍</p>
            <h3 className="text-xl font-semibold text-apple-text mb-2">No matches found</h3>
            <p className="text-apple-secondary">Try adjusting your filters or search terms</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
