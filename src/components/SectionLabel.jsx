export default function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span className="section-dot" />
      <span>{children}</span>
      {number && <span className="section-number">{number}</span>}
    </div>
  )
}