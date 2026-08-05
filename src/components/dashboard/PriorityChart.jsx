import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PRIORITY_LABELS } from '../../utils/constants';

const COLORS = { LOW: '#22c55e', MEDIUM: '#eab308', HIGH: '#f97316', CRITICAL: '#ef4444' };

export default function PriorityChart({ data = [] }) {
  const chartData = (data || []).map((d) => ({ ...d, label: PRIORITY_LABELS[d.priority] || d.priority }));

  return (
    <div className="card p-4">
      <p className="mb-4 text-sm font-semibold text-slate-700">Ticket berdasarkan Prioritas</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="label"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.priority} fill={COLORS[entry.priority] || '#94a3b8'} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e4e8f0', fontSize: 13 }} />
          <Legend
            verticalAlign="bottom"
            height={32}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, color: '#64748b' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
