import { MetricGrid } from '../components/MetricGrid';
import { PerformanceCard } from '../components/PerformanceCard';
import { CapacityDonut } from '../components/CapacityDonut';
import { TeamTable } from '../components/TeamTable';
import '../dashboard.css';

export function OverviewPage() {
  return (
    <div className="overview-page">
      <section aria-label="Key metrics">
        <MetricGrid />
      </section>

      <section aria-label="Performance and traffic" className="overview-page__split">
        <PerformanceCard />
        <CapacityDonut />
      </section>

      <section aria-label="Team performance">
        <TeamTable />
      </section>
    </div>
  );
}