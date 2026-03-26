export default function RecommendationPanel({ selectedApp, recommendations }) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>Recommendations</h2>
        <p>Top 3 applications from the same category with the highest usage count.</p>
      </div>

      {!selectedApp ? (
        <div className="placeholder-box">Select an application to view recommendations.</div>
      ) : (
        <div>
          <div className="selected-app-banner">
            <strong>Selected:</strong> {selectedApp.name} ({selectedApp.category})
          </div>
          <div className="recommendation-list">
            {recommendations.length === 0 ? (
              <div className="placeholder-box">No recommendations available for this application.</div>
            ) : (
              recommendations.map((app) => (
                <div key={app.app_id} className="recommendation-item">
                  <h3>{app.name}</h3>
                  <p>Version: {app.version}</p>
                  <p>Usage Count: {app.usage_count}</p>
                  <p>Dependencies: {app.dependencies?.length ? app.dependencies.join(", ") : "None"}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}
