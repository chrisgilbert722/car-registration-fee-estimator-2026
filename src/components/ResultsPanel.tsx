import { CarRegistrationResult } from '../logic/carRegistrationCalculations';
interface Props { result: CarRegistrationResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Annual Registration Fee</h2>
        <div className="hero-number">{fmt(result.totalFeeLow)} &ndash; {fmt(result.totalFeeHigh)}</div>
        <div className="hero-label">Estimated annual registration cost</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.baseFeeLow)}</div><div className="stat-label">Base Fee Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalFee)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.regionalSurchargeHigh)}</div><div className="stat-label">Surcharge High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not official fee documentation.</p>
    </div>);
}
