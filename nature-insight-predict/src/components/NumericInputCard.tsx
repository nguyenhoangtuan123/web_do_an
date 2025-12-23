import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";

interface NumericField {
  name: string;
  label: string;
  placeholder: string;
  value: number | string;
  onChange: (value: string) => void;
}

interface NumericInputCardProps {
  fields: NumericField[];
}

const NumericInputCard = ({ fields }: NumericInputCardProps) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-card animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Numeric Features
          </h2>
          <p className="text-sm text-muted-foreground">
            Nhập các giá trị số liệu
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Input
              id={field.name}
              type="number"
              min="0"
              step="any"
              placeholder={field.placeholder}
              value={field.value}
              onChange={(e) => field.onChange(e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NumericInputCard;
