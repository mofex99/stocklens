function IndustryFilter({ industry, industries, onChange }) {
  return (
    <div>
      <label htmlFor="industry">Filter by industry</label>

      <select
        id="industry"
        value={industry}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All Industries</option>

        {industries.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  )
}

export default IndustryFilter