import StatsSection from '../StatsSection';

export default function StatsSectionExample() {
  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "200+", label: "Happy Clients" },
    { value: "15+", label: "Years Experience" },
    { value: "50+", label: "Team Members" },
  ];

  return <StatsSection stats={stats} />;
}
