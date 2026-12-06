export default function Badge({ children, tone = 'blue' }) { return <span className={`badge-soft ${tone}`}>{children}</span> }
