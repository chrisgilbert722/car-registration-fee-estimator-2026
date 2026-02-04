import { CarRegistrationResult, CarRegistrationInput } from '../logic/carRegistrationCalculations';
interface Props { result: CarRegistrationResult; inputs: CarRegistrationInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const ageLabels = { new: 'New (0–3 yrs)', mid: 'Mid (4–7 yrs)', old: 'Old (8–12 yrs)', very_old: 'Very Old (13+ yrs)' } as const;
    const regionLabels = { northeast: 'Northeast', southeast: 'Southeast', midwest: 'Midwest', southwest: 'Southwest', west: 'West' } as const;
    const weightLabels = { light: 'Light', standard: 'Standard', heavy: 'Heavy', truck: 'Truck' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Vehicle Value</td><td style={{ textAlign: 'right' }}>{fmt(inputs.vehicleValue)}</td></tr>
        <tr><td>Vehicle Age</td><td style={{ textAlign: 'right' }}>{ageLabels[inputs.vehicleAge]}</td></tr>
        <tr><td>Region</td><td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td></tr>
        <tr><td>Weight Class</td><td style={{ textAlign: 'right' }}>{weightLabels[inputs.weightClass]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Base Fee</td><td style={{ textAlign: 'right' }}>{fmt(result.baseFeeLow)} &ndash; {fmt(result.baseFeeHigh)}</td></tr>
        <tr><td>Regional Surcharge</td><td style={{ textAlign: 'right' }}>{fmt(result.regionalSurchargeLow)} &ndash; {fmt(result.regionalSurchargeHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Registration Fee</td><td style={{ textAlign: 'right' }}>{fmt(result.totalFeeLow)} &ndash; {fmt(result.totalFeeHigh)}</td></tr>
        </tbody></table></div>);
}
