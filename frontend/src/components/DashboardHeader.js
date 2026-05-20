function DashboardHeader({ stats }) {
  return (
    <section className="dashboard-header" aria-labelledby="page-title">
      <div>
        <p className="eyebrow">User Management</p>
        <h1 id="page-title">Manage Users</h1>
        <p className="header-copy">
          Create, view, update, and delete application users from one simple
          dashboard.
        </p>
      </div>

      <div className="stats-grid" aria-label="User statistics">
        <StatCard label="Total Users" value={stats.total} />
        <StatCard label="Active" value={stats.active} />
        <StatCard label="Admins" value={stats.admins} />
      </div>
    </section>
  );
}

function StatCard({ label, value }) {
  return (
    <article>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

export default DashboardHeader;
