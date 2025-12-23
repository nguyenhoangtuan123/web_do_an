import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Leaf } from "lucide-react";
import NumericInputCard from "./NumericInputCard";
import TextInputCard from "./TextInputCard";
import PredictionResult from "./PredictionResult";
import { useToast } from "@/hooks/use-toast";

// API endpoint - change this to your backend URL
const API_URL = "http://localhost:5000/predict";

interface FormData {
  depth_lower_clean: string;
  generation_length_years_num: string;
  number_of_mature_individuals_num: string;
  num_countries: string;
  threat_length: string;
  full_text_clean: string;
}

const SpeciesPredictionForm = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    depth_lower_clean: "",
    generation_length_years_num: "",
    number_of_mature_individuals_num: "",
    num_countries: "",
    threat_length: "",
    full_text_clean: "",
  });

  const numericFields = [
    {
      name: "depth_lower_clean",
      label: "Depth Lower (m)",
      placeholder: "Độ sâu tối đa sinh sống (mét)",
      value: formData.depth_lower_clean,
      onChange: (value: string) => setFormData({ ...formData, depth_lower_clean: value }),
    },
    {
      name: "generation_length_years_num",
      label: "Generation Length (years)",
      placeholder: "Thời gian một thế hệ (năm)",
      value: formData.generation_length_years_num,
      onChange: (value: string) => setFormData({ ...formData, generation_length_years_num: value }),
    },
    {
      name: "number_of_mature_individuals_num",
      label: "Number of Mature Individuals",
      placeholder: "Số lượng cá thể trưởng thành",
      value: formData.number_of_mature_individuals_num,
      onChange: (value: string) => setFormData({ ...formData, number_of_mature_individuals_num: value }),
    },
    {
      name: "num_countries",
      label: "Number of Countries",
      placeholder: "Số quốc gia phân bố",
      value: formData.num_countries,
      onChange: (value: string) => setFormData({ ...formData, num_countries: value }),
    },
    {
      name: "threat_length",
      label: "Threat Length",
      placeholder: "Độ dài mối đe dọa",
      value: formData.threat_length,
      onChange: (value: string) => setFormData({ ...formData, threat_length: value }),
    },
  ];

  const validateForm = (): boolean => {
    const numericValues = [
      formData.depth_lower_clean,
      formData.generation_length_years_num,
      formData.number_of_mature_individuals_num,
      formData.num_countries,
      formData.threat_length,
    ];

    for (const value of numericValues) {
      if (value === "") {
        toast({
          title: "Thiếu thông tin",
          description: "Vui lòng nhập đầy đủ các giá trị số.",
          variant: "destructive",
        });
        return false;
      }
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) {
        toast({
          title: "Giá trị không hợp lệ",
          description: "Các giá trị số phải là số không âm.",
          variant: "destructive",
        });
        return false;
      }
    }

    if (!formData.full_text_clean.trim()) {
      toast({
        title: "Thiếu mô tả",
        description: "Vui lòng nhập mô tả về loài sinh vật.",
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setError(null);
    setPrediction(null);

    const payload = {
      depth_lower_clean: parseFloat(formData.depth_lower_clean),
      generation_length_years_num: parseFloat(formData.generation_length_years_num),
      number_of_mature_individuals_num: parseFloat(formData.number_of_mature_individuals_num),
      num_countries: parseInt(formData.num_countries, 10),
      threat_length: parseInt(formData.threat_length, 10),
      full_text_clean: formData.full_text_clean.trim(),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setPrediction(result.prediction);
      
      toast({
        title: "Dự đoán thành công!",
        description: `Kết quả: ${result.prediction}`,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Đã xảy ra lỗi khi dự đoán";
      setError(errorMessage);
      toast({
        title: "Lỗi",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-[680px] mx-auto">
        {/* Header */}
        <header className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Leaf className="w-4 h-4" />
            Species Population Predictor
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Dự đoán xu hướng quần thể
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Nhập thông tin về loài sinh vật để dự đoán xu hướng quần thể: 
            tăng (increasing), ổn định (stable), hoặc giảm (decreasing).
          </p>
        </header>

        {/* Form Cards */}
        <div className="space-y-6 mb-8">
          <NumericInputCard fields={numericFields} />
          <TextInputCard
            value={formData.full_text_clean}
            onChange={(value) => setFormData({ ...formData, full_text_clean: value })}
          />
        </div>

        {/* Predict Button */}
        <div className="mb-8">
          <Button
            variant="predict"
            size="xl"
            className="w-full"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            <Sparkles className="w-5 h-5" />
            {isLoading ? "Đang xử lý..." : "Predict"}
          </Button>
        </div>

        {/* Result */}
        <PredictionResult
          prediction={prediction}
          isLoading={isLoading}
          error={error}
        />

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>Powered by Machine Learning • Species Conservation Tool</p>
        </footer>
      </div>
    </div>
  );
};

export default SpeciesPredictionForm;
