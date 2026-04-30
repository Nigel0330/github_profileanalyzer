function StatCard({ label, value, icon }) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 text-center hover:bg-gray-750 transition-colors">
      {icon && <p className="text-2xl mb-1">{icon}</p>}
      <p className="text-2xl font-bold text-white">
        {value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value}
      </p>
      <p className="text-gray-400 text-sm mt-1">{label}</p>
    </div>
  );
}

export default StatCard;
