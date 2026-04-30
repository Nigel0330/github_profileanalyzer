import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

function StarsChart({ repos }) {
  var data = repos
    .filter(function(repo) { return repo.stargazers_count > 0 })
    .sort(function(a, b) { return b.stargazers_count - a.stargazers_count })
    .slice(0, 8)
    .map(function(repo) {
      return {
        name: repo.name.length > 12 ? repo.name.slice(0, 12) + '...' : repo.name,
        stars: repo.stargazers_count,
      }
    })

  if (data.length === 0) {
    return (
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h3 className="text-white font-bold mb-4">Stars per Repo</h3>
        <p className="text-gray-400 text-sm">No starred repos yet</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <h3 className="text-white font-bold mb-4">Stars per Repo</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
          <XAxis
            dataKey="name"
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff',
            }}
            cursor={{ fill: 'rgba(124, 58, 237, 0.1)' }}
          />
          <Bar dataKey="stars" radius={[4, 4, 0, 0]}>
            {data.map(function(entry, index) {
              return <Cell key={entry.name} fill={index === 0 ? '#7c3aed' : '#4c1d95'} />
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default StarsChart
