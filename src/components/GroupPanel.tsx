import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import type { GroupMember } from '../data/trips';

interface GroupPanelProps {
  members: GroupMember[];
}

const statusColors: Record<GroupMember['status'], { bg: string; text: string; label: string }> = {
  confirmed: { bg: 'bg-green-50', text: 'text-green-600', label: 'Confirmed' },
  pending: { bg: 'bg-amber-50', text: 'text-amber-600', label: 'Pending' },
  maybe: { bg: 'bg-gray-100', text: 'text-gray-500', label: 'Maybe' },
};

export default function GroupPanel({ members }: GroupPanelProps) {
  const confirmed = members.filter((m) => m.status === 'confirmed').length;

  return (
    <div className="bg-white rounded-2xl shadow-apple p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-apple-text">Travel Group</h3>
          <p className="text-sm text-apple-secondary">
            {confirmed} of {members.length} confirmed
          </p>
        </div>
        <button className="w-9 h-9 rounded-xl bg-apple-blue/10 flex items-center justify-center hover:bg-apple-blue/20 transition-colors border-none cursor-pointer">
          <UserPlus size={16} className="text-apple-blue" />
        </button>
      </div>

      <div className="space-y-2.5">
        {members.map((member, i) => {
          const status = statusColors[member.status];
          return (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center justify-between py-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-apple-bg flex items-center justify-center text-lg">
                  {member.avatar}
                </div>
                <span className="text-sm font-medium text-apple-text">{member.name}</span>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
                {status.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
