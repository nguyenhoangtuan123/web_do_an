import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FileText } from "lucide-react";

interface TextInputCardProps {
  value: string;
  onChange: (value: string) => void;
}

const TextInputCard = ({ value, onChange }: TextInputCardProps) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-card animate-slide-up" style={{ animationDelay: "0.2s" }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
          <FileText className="w-5 h-5 text-secondary-foreground" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Text Description
          </h2>
          <p className="text-sm text-muted-foreground">
            Mô tả chi tiết về loài sinh vật
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="full_text_clean">Full Text Description</Label>
        <Textarea
          id="full_text_clean"
          placeholder="Nhập mô tả về loài sinh vật... Ví dụ: đặc điểm sinh học, hành vi, môi trường sống, tình trạng bảo tồn..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default TextInputCard;
