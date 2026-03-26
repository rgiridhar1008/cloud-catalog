export default function Toolbar({
  searchTerm,
  selectedCategory,
  categories,
  onSearchChange,
  onCategoryChange,
  onReset
}) {
  return (
    <section className="card toolbar-card">
      <div className="toolbar-grid">
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by application name"
        />

        <select value={selectedCategory} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button type="button" className="secondary-btn" onClick={onReset}>
          Reset
        </button>
      </div>
    </section>
  );
}
