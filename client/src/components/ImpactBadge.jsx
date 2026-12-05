import { Droplets, Leaf, Recycle, TreePine } from 'lucide-react';

export default function ImpactBadge({ wasteKg = 0 }) {
  const kg = Number(wasteKg) || 0;
  const trees = (kg * 0.017).toFixed(2);
  const water = Math.round(kg * 26.5);
  const co2 = (kg * 1.5).toFixed(1);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div className="p-3 rounded-xl bg-cream border border-sand">
        <div className="flex items-center gap-1.5 text-kraft text-xs font-semibold">
          <Recycle className="w-3.5 h-3.5" />
          Waste Diverted
        </div>
        <p className="font-display text-xl font-bold text-pine mt-1">{kg} kg</p>
      </div>
      <div className="p-3 rounded-xl bg-cream border border-sand">
        <div className="flex items-center gap-1.5 text-forest text-xs font-semibold">
          <TreePine className="w-3.5 h-3.5" />
          Trees Spared
        </div>
        <p className="font-display text-xl font-bold text-pine mt-1">{trees}</p>
      </div>
      <div className="p-3 rounded-xl bg-cream border border-sand">
        <div className="flex items-center gap-1.5 text-forest text-xs font-semibold">
          <Droplets className="w-3.5 h-3.5" />
          Water Saved
        </div>
        <p className="font-display text-xl font-bold text-pine mt-1">{water.toLocaleString()} L</p>
      </div>
      <div className="p-3 rounded-xl bg-cream border border-sand">
        <div className="flex items-center gap-1.5 text-sprout-dark text-xs font-semibold">
          <Leaf className="w-3.5 h-3.5" />
          CO₂ Avoided
        </div>
        <p className="font-display text-xl font-bold text-pine mt-1">{co2} kg</p>
      </div>
    </div>
  );
}
