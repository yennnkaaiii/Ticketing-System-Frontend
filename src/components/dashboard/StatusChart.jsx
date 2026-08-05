import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { STATUS_LABELS } from '../../utils/constants';

const COLORS = ['#6366f1', '#f59e0b', '#3b82f6', '#a855f7', '#22c55e'];

export default function StatusChart({ data = [] }) {
  const chartData = (data || []).map((d) => ({ ...d, label: STATUS_LABELS[d.status] || d.status }));

  return (
    <div className="card p-4">
      <p className="mb-4 text-sm font-semibold text-slate-700">Ticket berdasarkan Status</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e8f0" />
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 10, border: '1px solid #e4e8f0', fontSize: 13 }}
            cursor={{ fill: '#f5f7fb' }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={entry.status} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
