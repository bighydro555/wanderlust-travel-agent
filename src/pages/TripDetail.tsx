import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Globe,
  DollarSign,
  Calendar,
  Thermometer,
  Languages,
  Share2,
  Heart,
} from 'lucide-react';
import { getTripById } from '../data/trips';
import ItineraryTimeline from '../components/ItineraryTimeline';
import BudgetChart from '../components/BudgetChart';
import GroupPanel from '../components/GroupPanel';

export default function TripDetail() {
  const { id } = useParams<{ id: string }>();
  const trip = getTripById(id || '');

  if (!trip) {
    return (
      <div className="pt-16 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-5xl mb-4">🗺️</p>
          <h2 className="text-2xl font-bold text-apple-text mb-2">Trip not found</h2>
          <Link to="/explore" className="text-apple-blue hover:underline text-sm">
            Browse all destinations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 pb-20">
      {/* Hero */}
      <div className={`relative bg-gradient-to-br ${trip.heroGradient} overflow-hidden`}>
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 left-10 w-64 h-64 rounded-full bg-black/5 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          {/* Back nav + actions */}
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/explore"
              className="flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium no-underline transition-colors"
            >
              <ArrowLeft size={16} />
              All destinations
            </Link>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center border-none cursor-pointer transition-colors">
                <Share2 size={16} className="text-white" />
              </button>
              <button className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center border-none cursor-pointer transition-colors">
                <Heart size={16} className="text-white" />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {trip.vibes.map((vibe) => (
                <span
                  key={vibe}
                  className="px-3 py-1 rounded-full bg-white/15 text-white/90 text-xs font-medium backdrop-blur-sm"
                >
                  {vibe}
                </span>
              ))}
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white mb-3">
              {trip.city}
            </h1>
            <p className="text-xl text-white/70 mb-6 max-w-xl">{trip.tagline}</p>

            <div className="flex flex-wrap items-center gap-5 text-white/80 text-sm">
              <div className="flex items-center gap-1.5">
                <MapPin size={15} />
                {trip.country}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={15} />
                {trip.duration}
              </div>
              <div className="flex items-center gap-1.5">
                <Star size={15} className="text-amber-300 fill-amber-300" />
                {trip.rating} ({trip.reviews.toLocaleString()} reviews)
              </div>
              <div className="flex items-center gap-1.5">
                <DollarSign size={15} />
                From ${trip.price.toLocaleString()} / person
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl shadow-apple p-6"
            >
              <h2 className="text-xl font-semibold text-apple-text mb-3">About this trip</h2>
              <p className="text-sm text-apple-secondary leading-relaxed mb-5">
                {trip.description}
              </p>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Calendar, label: 'Best time', value: trip.bestTime },
                  { icon: Languages, label: 'Language', value: trip.language },
                  { icon: Globe, label: 'Currency', value: trip.currency },
                  { icon: Thermometer, label: 'Avg temp', value: `${trip.weatherIcon} ${trip.avgTemp}` },
                ].map((info) => (
                  <div key={info.label} className="p-3 rounded-xl bg-apple-bg">
                    <info.icon size={16} className="text-apple-secondary mb-1.5" />
                    <p className="text-[11px] text-apple-secondary font-medium">{info.label}</p>
                    <p className="text-xs font-semibold text-apple-text mt-0.5">{info.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white rounded-2xl shadow-apple p-6"
            >
              <h2 className="text-xl font-semibold text-apple-text mb-4">Highlights</h2>
              <div className="grid grid-cols-2 gap-3">
                {trip.highlights.map((h, i) => (
                  <div key={h} className="flex items-center gap-3 p-3 rounded-xl bg-apple-bg">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${trip.gradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                      {i + 1}
                    </div>
                    <span className="text-sm font-medium text-apple-text">{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Itinerary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-xl font-semibold text-apple-text mb-4">
                Day-by-day itinerary
              </h2>
              <ItineraryTimeline days={trip.itinerary} />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white rounded-2xl shadow-apple p-6 sticky top-24"
            >
              <div className="text-center mb-5">
                <p className="text-sm text-apple-secondary">Starting from</p>
                <p className="text-4xl font-bold text-apple-text mt-1">
                  ${trip.price.toLocaleString()}
                </p>
                <p className="text-sm text-apple-secondary">per person &middot; {trip.duration}</p>
              </div>

              <button className="w-full py-3.5 rounded-xl bg-apple-blue text-white font-semibold text-sm border-none cursor-pointer hover:bg-blue-600 transition-colors mb-3">
                Book this trip
              </button>
              <button className="w-full py-3.5 rounded-xl bg-apple-bg text-apple-text font-semibold text-sm border-none cursor-pointer hover:bg-gray-200 transition-colors">
                Customize itinerary
              </button>

              <div className="mt-5 pt-5 border-t border-gray-100">
                {/* Avatars */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {trip.group.slice(0, 3).map((m) => (
                      <div
                        key={m.name}
                        className="w-7 h-7 rounded-full bg-apple-bg border-2 border-white flex items-center justify-center text-sm"
                      >
                        {m.avatar}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-apple-secondary">
                    {trip.group.length} traveler{trip.group.length > 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Budget */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <BudgetChart items={trip.budget} />
            </motion.div>

            {/* Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <GroupPanel members={trip.group} />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
