import { inputStyle, labelStyle, RED } from '@/lib/theme';

type Props = {
  values: { firstName: string; lastName: string; email: string; phone: string };
  phoneError: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function DetailsFields({ values, phoneError, onChange }: Props) {
  return (
    <>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="block mb-1.5" style={labelStyle}>First name</label>
          <input id="firstName" name="firstName" type="text" required autoComplete="given-name"
            value={values.firstName} onChange={onChange} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="lastName" className="block mb-1.5" style={labelStyle}>Last name</label>
          <input id="lastName" name="lastName" type="text" required autoComplete="family-name"
            value={values.lastName} onChange={onChange} style={inputStyle} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block mb-1.5" style={labelStyle}>Email</label>
        <input id="email" name="email" type="email" required autoComplete="email"
          value={values.email} onChange={onChange} style={inputStyle} />
      </div>

      <div>
        <label htmlFor="phone" className="block mb-1.5" style={labelStyle}>Mobile number (optional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel"
          value={values.phone} onChange={onChange} placeholder="10-digit mobile number"
          aria-invalid={phoneError ? true : undefined}
          aria-describedby={phoneError ? 'phoneError' : undefined}
          style={{ ...inputStyle, ...(phoneError ? { borderColor: RED } : {}) }} />
        {phoneError && (
          <p id="phoneError" role="alert" className="mt-2 text-sm" style={{ color: RED }}>{phoneError}</p>
        )}
        <p className="mt-2 text-xs" style={{ color: 'var(--sw-muted)' }}>Required only if you check a text message box below.</p>
      </div>
    </>
  );
}
