import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const colors = ["#0f766e", "#0284c7", "#f97316", "#dc2626", "#7c3aed", "#4f46e5"];

export default function AnalyticsPanel({ analytics }) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>Analytics Dashboard</h2>
        <p>Most used applications and category distribution.</p>
      </div>

      <div className="chart-grid">
        <div className="chart-box">
          <h3>Most Used Applications</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={analytics.mostUsedApps}>
              <XAxis dataKey="name" interval={0} angle={-15} textAnchor="end" height={70} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="usage_count" fill="#0f172a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Category Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={analytics.categoryDistribution}
                dataKey="count"
                nameKey="category"
                outerRadius={95}
                label
              >
                {analytics.categoryDistribution.map((entry, index) => (
                  <Cell key={entry.category} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
