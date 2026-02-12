import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin } from 'lucide-react';
import type { Trip } from '../data/trips';

interface TripCardProps {
  trip: Trip;
  index?: number;
  size?: 'normal' | 'large';
}

export default function TripCard({ trip, index = 0, size = 'normal' }: TripCardProps) {
  const isLarge = size === 'large';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/trip/${trip.id}`} className="block no-underline group">
        <div
          className={`relative overflow-hidden bg-white shadow-apple hover:shadow-apple-lg transition-all duration-500 ${
            isLarge ? 'rounded-3xl' : 'rounded-2xl'
          }`}
        >
          {/* Gradient Hero */}
          <div
            className={`relative bg-gradient-to-br ${trip.gradient} ${
              isLarge ? 'h-72' : 'h-48'
            } flex items-end p-6 overflow-hidden`}
          >
            {/* Animated decorative circles */}
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10 group-hover:scale-125 transition-transform duration-700" />
            <div className="absolute top-12 -right-4 w-24 h-24 rounded-full bg-white/5 group-hover:scale-110 transition-transform duration-700 delay-75" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-black/5 group-hover:scale-110 transition-transform duration-700 delay-100" />

            {/* Weather badge */}
            <div className="absolute top-4 right-4 glass-dark rounded-full px-3 py-1.5 text-white text-xs font-medium flex items-center gap-1.5">
              <span>{trip.weatherIcon}</span>
              <span>{trip.avgTemp}</span>
            </div>

            {/* City name on gradient */}
            <div className="relative z-10">
              <h3 className={`text-white font-bold leading-tight ${isLarge ? 'text-3xl' : 'text-2xl'}`}>
                {trip.city}
              </h3>
              <p className="text-white/80 text-sm mt-1">{trip.tagline}</p>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5">
            {/* Location */}
            <div className="flex items-center gap-1.5 text-apple-secondary text-sm mb-3">
              <MapPin size={14} />
              <span>{trip.country}</span>
            </div>

            {/* Vibes */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {trip.vibes.map((vibe) => (
                <span
                  key={vibe}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-apple-bg text-apple-secondary"
                >
                  {vibe}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-semibold">{trip.rating}</span>
                  <span className="text-xs text-apple-secondary">
                    ({trip.reviews.toLocaleString()})
                  </span>
                </div>
                <div className="flex items-center gap-1 text-apple-secondary">
                  <Clock size={14} />
                  <span className="text-sm">{trip.duration}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-apple-text">
                  ${trip.price.toLocaleString()}
                </span>
                <span className="text-xs text-apple-secondary ml-1">/ person</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
