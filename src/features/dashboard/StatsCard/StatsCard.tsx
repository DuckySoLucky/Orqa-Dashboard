import { ReactNode, ReactElement } from 'react';
import { Card } from '../../../components/Card/Card';
import './StatsCard.css';

interface StatsCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  iconBg: string;
  trend?: string;
  trendUp?: boolean;
}

export const StatsCard = ({
  label,
  value,
  icon,
  iconBg,
  trend,
  trendUp,
}: StatsCardProps): ReactElement => (
  <Card className="stats-card">
    <div className="stats-card__header">
      <div className="stats-card__icon" style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <span className="stats-card__label">{label}</span>
    </div>
    <div className="stats-card__body">
      <div className="stats-card__value">{value}</div>
      {trend && (
        <div className={`stats-card__trend stats-card__trend--${trendUp ? 'up' : 'neutral'}`}>
          <span className="trend-indicator">{trendUp ? '↑' : '—'}</span>
          <span>{trend}</span>
        </div>
      )}
    </div>
  </Card>
);
