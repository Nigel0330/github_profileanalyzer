import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

var COLORS = [
  '#7c3aed', '#2563eb', '#059669', '#d97706',
  '#dc2626', '#0891b2', '#7c3aed', '#db2777',
]

function LanguageChart({ repos }) {
  var languageCounts = {}

  repos.forEach(function(repo) {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1
    }
  })

  var data = Object.keys(languageCounts)
    .map(function(lang) {
      return { name: lang, value: languageCounts[lang] }
    })
    .sort(function(a, b) { return b.value - a.value })
    .slice(0, 8)

  if (data.length === 0) {
    return (
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h3 className="text-white font-bold mb-4">Language Breakdown</h3>
        <p className="text-gray-400 text-sm">No language data available</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <h3 className="text-white font-bold mb-4">Language Breakdown</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map(function(entry, index) {
              return (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              )
            })}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend
            formatter={function(value) {
              return <span style={{ color: '#9ca3af', fontSize: '12px' }}>{value}</span>
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LanguageChart
