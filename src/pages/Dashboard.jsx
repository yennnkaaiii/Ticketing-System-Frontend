import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchDashboardData,
  selectDashboardSummary,
  selectStatusChart,
  selectPriorityChart,
  selectDashboardStatus,
} from '../features/dashboard/dashboardSlice';
import { useAuth } from '../hooks/useAuth';
import MetricCard from '../components/dashboard/MetricCard';
import StatusChart from '../components/dashboard/StatusChart';
import PriorityChart from '../components/dashboard/PriorityChart';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const summary = useSelector(selectDashboardSummary);
  const statusChart = useSelector(selectStatusChart);
  const priorityChart = useSelector(selectPriorityChart);
  const status = useSelector(selectDashboardStatus);

  useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Halo, {user?.name || 'User'} 👋</h1>
        <p className="mt-1 text-sm text-slate-500">Ringkasan aktivitas ticketing Anda hari ini.</p>
      </div>

      {status === 'loading' && <LoadingState label="Memuat dashboard..." />}

      {status === 'failed' && (
        <ErrorState onRetry={() => dispatch(fetchDashboardData())} />
      )}

      {status === 'succeeded' && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <MetricCard label="Total" value={summary.total} />
            <MetricCard label="Open" value={summary.open} colorClass="text-indigo-600" />
            <MetricCard label="Assigned" value={summary.assigned} colorClass="text-amber-600" />
            <MetricCard label="In Progress" value={summary.inProgress} colorClass="text-blue-600" />
            <MetricCard label="QA" value={summary.qa} colorClass="text-purple-600" />
            <MetricCard label="Done" value={summary.done} colorClass="text-green-600" />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <StatusChart data={statusChart} />
            <PriorityChart data={priorityChart} />
          </div>
        </>
      )}
    </div>
  );
}
