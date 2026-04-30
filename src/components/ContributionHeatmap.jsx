function ContributionHeatmap({ events }) {
  var today = new Date()
  var weeks = 26
  var days = weeks * 7

  var counts = {}
  events.forEach(function(event) {
    if (event.type === 'PushEvent') {
      var date = event.created_at.slice(0, 10)
      counts[date] = (counts[date] || 0) + 1
    }
  })

  var cells = []
  for (var i = days - 1; i >= 0; i--) {
    var d = new Date(today)
    d.setDate(today.getDate() - i)
    var key = d.toISOString().slice(0, 10)
    cells.push({ date: key, count: counts[key] || 0 })
  }

  function getColor(count) {
    if (count === 0) return '#1f2937'
    if (count <= 2) return '#4c1d95'
    if (count <= 5) return '#6d28d9'
    if (count <= 10) return '#7c3aed'
    return '#a78bfa'
  }

  var grid = []
  for (var w = 0; w < weeks; w++) {
    grid.push(cells.slice(w * 7, w * 7 + 7))
  }

  var months = []
  var lastMonth = null
  grid.forEach(function(week, wi) {
    var month = new Date(week[0].date).toLocaleString('default', { month: 'short' })
    if (month !== lastMonth) {
      months.push({ label: month, index: wi })
      lastMonth = month
    }
  })

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <h3 className="text-white font-bold mb-4">Contribution Activity</h3>
      <p className="text-gray-500 text-xs mb-3">Push events — last 6 months</p>
      <div className="overflow-x-auto">
        <div style={{ position: 'relative', paddingTop: '20px' }}>
          <div style={{ display: 'flex', position: 'absolute', top: 0, left: 0, right: 0 }}>
            {months.map(function(m) {
              return (
                <div
                  key={m.label + m.index}
                  style={{ position: 'absolute', left: m.index * 14 + 'px' }}
                  className="text-gray-500 text-xs"
                >
                  {m.label}
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', gap: '2px' }}>
            {grid.map(function(week, wi) {
              return (
                <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {week.map(function(cell) {
                    return (
                      <div
                        key={cell.date}
                        title={cell.date + ': ' + cell.count + ' pushes'}
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '2px',
                          backgroundColor: getColor(cell.count),
                        }}
                      />
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
        <span>Less</span>
        {[0, 2, 5, 10, 15].map(function(v) {
          return (
            <div
              key={v}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '2px',
                backgroundColor: getColor(v),
              }}
            />
          )
        })}
        <span>More</span>
      </div>
    </div>
  )
}

export default ContributionHeatmap
