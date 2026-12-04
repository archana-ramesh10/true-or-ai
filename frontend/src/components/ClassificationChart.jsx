import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CLASSIFICATIONS } from '../data/constants.js'

export default function ClassificationChart({ items }) {
  const data = Object.entries(CLASSIFICATIONS).map(([key, { label }]) => ({
    label,
    count: items.filter((item) => item.classification === key).length,
  }))

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 32 }}>
          <XAxis type="number" hide allowDecimals={false} />
          <YAxis type="category" dataKey="label" width={150} axisLine={false} tickLine={false} tick={{ fill: '#29332D', fontSize: 12 }} />
          <Tooltip cursor={{ fill: '#F7FAF6' }} formatter={(v) => [v, 'Images']} />
          <Bar dataKey="count" fill="#4F8763" radius={[0, 4, 4, 0]} barSize={18} isAnimationActive={false}>
            <LabelList dataKey="count" position="right" fill="#29332D" fontSize={12} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
