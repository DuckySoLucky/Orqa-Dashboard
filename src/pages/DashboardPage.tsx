import { ReactElement, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, UserCheck, Shield, UserPlus } from 'lucide-react';
import { useAuthStore } from '../store/auth.store';
import { getUsers, simulateFailedFetch } from '../api/users.api';
import { StatsCard } from '../features/dashboard/StatsCard/StatsCard';
import { ErrorBoundary } from '../components/ErrorBoundary/ErrorBoundary';
import { Card } from '../components/Card/Card';
import './DashboardPage.css';

const FailingWidget = (): ReactElement => {
  const { error, isError, isLoading } = useQuery({
    queryKey: ['analytics-fail'],
    queryFn: simulateFailedFetch,
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="skeleton-analytics">
        <div className="skeleton skeleton-text skeleton-analytics__title" />
        <div className="skeleton skeleton-text skeleton-analytics__chart" />
        <div className="skeleton-analytics-grid">
          <div className="skeleton skeleton-text skeleton-analytics-grid__item" />
          <div className="skeleton skeleton-text skeleton-analytics-grid__item" />
          <div className="skeleton skeleton-text skeleton-analytics-grid__item" />
        </div>
      </div>
    );
  }

  if (isError) throw error;
  return <div />;
};

const DashboardPage = (): ReactElement => {
  const user = useAuthStore((s) => s.user);

  const { data: users = [] } = useQuery({
    queryKey: ['users'],
    queryFn: getUsers,
  });

  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  const { totalUsers, activeUsers, admins, newThisMonth } = useMemo(() => {
    return {
      totalUsers: users.length,
      activeUsers: users.filter((u) => u.status === 'active').length,
      admins: users.filter((u) => u.role === 'admin').length,
      newThisMonth: users.filter((u) => u.joinedAt.startsWith(thisMonth)).length,
    };
  }, [users, thisMonth]);

  return (
    <div className="dashboard-page">
      <header className="page-header">
        <h1 className="page-title">Welcome back, {user?.name ?? 'Admin'}</h1>
        <p className="page-subtitle">
          You have <span className="highlight">{activeUsers}</span> active members on your team
          today.
        </p>
      </header>

      <div className="dashboard-page__grid">
        <StatsCard
          label="Total Users"
          value={totalUsers}
          iconBg="rgba(59,130,246,0.12)"
          icon={<Users size={18} color="#3b82f6" />}
          trend="All time"
        />
        <StatsCard
          label="Active Users"
          value={activeUsers}
          iconBg="rgba(34,197,94,0.12)"
          icon={<UserCheck size={18} color="#22c55e" />}
          trend="79% of total"
          trendUp
        />
        <StatsCard
          label="Admins"
          value={admins}
          iconBg="rgba(230,57,70,0.12)"
          icon={<Shield size={18} color="#e63946" />}
          trend="With full access"
        />
        <StatsCard
          label="New This Month"
          value={newThisMonth}
          iconBg="rgba(245,158,11,0.12)"
          icon={<UserPlus size={18} color="#f59e0b" />}
          trend="May"
        />
      </div>

      <Card title="Traffic Overview" subtitle="Real-time analytics of platform usage">
        <div className="dashboard-page__failed-widget">
          <ErrorBoundary>
            <FailingWidget />
          </ErrorBoundary>
        </div>
      </Card>
    </div>
  );
};

export default DashboardPage;
