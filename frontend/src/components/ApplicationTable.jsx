const categoryClassMap = {
  AI: "tag-ai",
  DevOps: "tag-devops",
  Storage: "tag-storage",
  Security: "tag-security",
  Analytics: "tag-analytics",
  Database: "tag-database"
};

export default function ApplicationTable({ apps, onEdit, onDelete, onRecommend }) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>Application Catalog</h2>
        <p>Click Recommend to view related applications from the same category.</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Version</th>
              <th>Category</th>
              <th>Usage</th>
              <th>Dependencies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {apps.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-cell">
                  No applications found.
                </td>
              </tr>
            ) : (
              apps.map((app) => (
                <tr key={app.app_id}>
                  <td>{app.name}</td>
                  <td>{app.version}</td>
                  <td>
                    <span className={`category-tag ${categoryClassMap[app.category] || ""}`}>
                      {app.category}
                    </span>
                  </td>
                  <td>{app.usage_count}</td>
                  <td>{app.dependencies?.length ? app.dependencies.join(", ") : "None"}</td>
                  <td>
                    <div className="row-actions">
                      <button type="button" className="primary-btn small-btn" onClick={() => onRecommend(app)}>
                        Recommend
                      </button>
                      <button type="button" className="secondary-btn small-btn" onClick={() => onEdit(app)}>
                        Edit
                      </button>
                      <button type="button" className="danger-btn small-btn" onClick={() => onDelete(app.app_id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
