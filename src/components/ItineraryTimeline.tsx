import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Building2, Utensils, Camera, Train, ChevronDown } from 'lucide-react';
import type { DayPlan, ItineraryItem } from '../data/trips';

const typeConfig: Record<ItineraryItem['type'], { icon: typeof Plane; color: string; bg: string }> = {
  flight: { icon: Plane, color: '#007AFF', bg: 'bg-blue-50' },
  hotel: { icon: Building2, color: '#5856D6', bg: 'bg-purple-50' },
  food: { icon: Utensils, color: '#FF9500', bg: 'bg-orange-50' },
  activity: { icon: Camera, color: '#34C759', bg: 'bg-green-50' },
  transport: { icon: Train, color: '#FF2D55', bg: 'bg-pink-50' },
};

interface ItineraryTimelineProps {
  days: DayPlan[];
}

export default function ItineraryTimeline({ days }: ItineraryTimelineProps) {
  const [expandedDay, setExpandedDay] = useState(0);

  return (
    <div className="space-y-3">
      {days.map((day, dayIndex) => {
        const isExpanded = expandedDay === dayIndex;
        return (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: dayIndex * 0.05 }}
            className="bg-white rounded-2xl shadow-apple overflow-hidden"
          >
            {/* Day Header */}
            <button
              onClick={() => setExpandedDay(isExpanded ? -1 : dayIndex)}
              className="w-full px-5 py-4 flex items-center justify-between bg-transparent border-none cursor-pointer hover:bg-gray-50/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-apple-bg flex flex-col items-center justify-center">
                  <span className="text-[10px] font-semibold text-apple-secondary leading-none">
                    DAY
                  </span>
                  <span className="text-sm font-bold text-apple-text leading-none mt-0.5">
                    {day.day}
                  </span>
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-apple-text">{day.title}</h4>
                  <p className="text-xs text-apple-secondary">{day.date} &middot; {day.items.length} activities</p>
                </div>
              </div>
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={18} className="text-apple-secondary" />
              </motion.div>
            </button>

            {/* Expanded Items */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-4 space-y-0">
                    {day.items.map((item, itemIndex) => {
                      const config = typeConfig[item.type];
                      const Icon = config.icon;
                      const isLast = itemIndex === day.items.length - 1;

                      return (
                        <motion.div
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: itemIndex * 0.05 }}
                          className="flex gap-3"
                        >
                          {/* Timeline line + icon */}
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}
                            >
                              <Icon size={14} style={{ color: config.color }} />
                            </div>
                            {!isLast && (
                              <div className="w-px h-full bg-gray-100 min-h-[16px]" />
                            )}
                          </div>

                          {/* Content */}
                          <div className={`pb-4 ${isLast ? '' : ''}`}>
                            <p className="text-[11px] font-medium text-apple-secondary mb-0.5">
                              {item.time}
                            </p>
                            <h5 className="text-sm font-semibold text-apple-text leading-snug">
                              {item.title}
                            </h5>
                            <p className="text-xs text-apple-secondary mt-0.5 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
