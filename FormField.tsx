import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

type BaseProps = { label: string; required?: boolean; className?: string };

export function TextField({ label, required, value, onChange, placeholder, type = 'text', min, max, step, className }: BaseProps & {
  value: string | number | undefined;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className={className}>
      <Label className="text-sm font-medium">{label}{required && <span className="text-destructive ml-0.5">*</span>}</Label>
      <Input
        type={type}
        value={value ?? ''}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        className="mt-1.5"
      />
    </div>
  );
}

export function TextAreaField({ label, required, value, onChange, placeholder, className }: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-sm font-medium">{label}{required && <span className="text-destructive ml-0.5">*</span>}</Label>
      <Textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="mt-1.5" rows={4} />
      <p className="text-xs text-muted-foreground mt-1">{value.length} characters</p>
    </div>
  );
}

export function SelectField({ label, required, value, onChange, options, placeholder, className }: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder?: string;
}) {
  return (
    <div className={className}>
      <Label className="text-sm font-medium">{label}{required && <span className="text-destructive ml-0.5">*</span>}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="mt-1.5"><SelectValue placeholder={placeholder || 'Select...'} /></SelectTrigger>
        <SelectContent>
          {options.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}

export function MultiCheckboxField({ label, options, selected, onChange, className }: BaseProps & {
  options: string[];
  selected: string[];
  onChange: (v: string[]) => void;
}) {
  const toggle = (opt: string) => {
    onChange(selected.includes(opt) ? selected.filter(s => s !== opt) : [...selected, opt]);
  };
  return (
    <div className={className}>
      <Label className="text-sm font-medium mb-2 block">{label}</Label>
      <div className="grid grid-cols-2 gap-2">
        {options.map(o => (
          <label key={o} className="flex items-center gap-2 text-sm cursor-pointer">
            <Checkbox checked={selected.includes(o)} onCheckedChange={() => toggle(o)} />
            {o}
          </label>
        ))}
      </div>
    </div>
  );
}

export function RadioField({ label, required, options, value, onChange, className }: BaseProps & {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className={className}>
      <Label className="text-sm font-medium">{label}{required && <span className="text-destructive ml-0.5">*</span>}</Label>
      <div className="flex flex-wrap gap-2 mt-2">
        {options.map(o => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
              value === o ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border hover:border-primary/50'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
