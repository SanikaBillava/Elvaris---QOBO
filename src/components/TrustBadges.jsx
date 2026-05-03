import React from 'react';
import { Leaf, ShieldCheck, Heart, Award } from 'lucide-react';

export default function TrustBadges() {
  const badges = [
    { icon: Leaf, text: '100% Natural Ingredients' },
    { icon: ShieldCheck, text: 'Dermatologically Tested' },
    { icon: Heart, text: 'Cruelty-Free' },
    { icon: Award, text: 'Chemical-Free' }
  ];

  return (
    <div className="bg-[#FDFBF9] border-y border-gray-100 py-16 duration-500 ease-in-out">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-[#F5F2ED] rounded-full flex items-center justify-center shadow-sm">
                  <Icon className="w-6 h-6 text-[#2D5A27]" />
                </div>
                <p className="text-[10px] sm:text-xs font-semibold text-gray-800 uppercase tracking-widest font-sans">
                  {badge.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}