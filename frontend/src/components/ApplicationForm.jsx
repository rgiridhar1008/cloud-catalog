const categories = ["AI", "DevOps", "Storage", "Security", "Analytics", "Database"];

export default function ApplicationForm({
  formData,
  onChange,
  onSubmit,
  isEditing,
  onCancel
}) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>{isEditing ? "Update Application" : "Add Application"}</h2>
        <p>Track cloud application versions, categories, usage, and dependencies.</p>
      </div>

      <form className="app-form" onSubmit={onSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="Application name"
          required
        />
        <input
          name="version"
          value={formData.version}
          onChange={onChange}
          placeholder="Version"
          required
        />
        <select name="category" value={formData.category} onChange={onChange} required>
          <option value="">Select category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          name="usage_count"
          value={formData.usage_count}
          onChange={onChange}
          placeholder="Usage count"
          required
        />
        <input
          name="dependencies"
          value={formData.dependencies}
          onChange={onChange}
          placeholder="Dependencies (comma separated)"
        />

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            {isEditing ? "Update App" : "Add App"}
          </button>
          {isEditing && (
            <button type="button" className="secondary-btn" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
