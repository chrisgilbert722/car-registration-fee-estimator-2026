import { CarRegistrationInput } from '../logic/carRegistrationCalculations';
interface Props { inputs: CarRegistrationInput; setInputs: (v: CarRegistrationInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: field === 'vehicleValue' ? Number(value) : value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Vehicle Value ($)</label><input type="number" min="1000" max="200000" step="1000" value={inputs.vehicleValue} onChange={e => u('vehicleValue', e.target.value)} /></div>
            <div className="input-group"><label>Vehicle Age</label><select value={inputs.vehicleAge} onChange={e => u('vehicleAge', e.target.value)}><option value="new">New (0–3 years)</option><option value="mid">Mid (4–7 years)</option><option value="old">Old (8–12 years)</option><option value="very_old">Very Old (13+ years)</option></select></div>
            <div className="input-group"><label>State / Region</label><select value={inputs.region} onChange={e => u('region', e.target.value)}><option value="northeast">Northeast</option><option value="southeast">Southeast</option><option value="midwest">Midwest</option><option value="southwest">Southwest</option><option value="west">West</option></select></div>
            <div className="input-group"><label>Weight Class</label><select value={inputs.weightClass} onChange={e => u('weightClass', e.target.value)}><option value="light">Light (compact/sedan)</option><option value="standard">Standard (midsize)</option><option value="heavy">Heavy (SUV/large)</option><option value="truck">Truck / Commercial</option></select></div>
        </div></div>);
}
