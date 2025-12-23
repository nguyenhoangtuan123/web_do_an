import { TrendingUp, Minus, TrendingDown, Loader2 } from "lucide-react";

interface PredictionResultProps {
  prediction: string | null;
  isLoading: boolean;
  error: string | null;
}

const PredictionResult = ({ prediction, isLoading, error }: PredictionResultProps) => {
  if (isLoading) {
    return (
      <div className="bg-card rounded-xl border border-border p-8 shadow-card animate-fade-in">
        <div className="flex flex-col items-center justify-center gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-muted-foreground font-medium">Đang dự đoán...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-destructive/10 rounded-xl border border-destructive/30 p-8 animate-fade-in">
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">Lỗi</p>
          <p className="text-destructive/80 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return null;
  }

  const config = {
    increasing: {
      icon: TrendingUp,
      label: "Increasing",
      description: "Xu hướng quần thể đang tăng",
      className: "prediction-increasing",
    },
    stable: {
      icon: Minus,
      label: "Stable",
      description: "Xu hướng quần thể ổn định",
      className: "prediction-stable",
    },
    decreasing: {
      icon: TrendingDown,
      label: "Decreasing",
      description: "Xu hướng quần thể đang giảm",
      className: "prediction-decreasing",
    },
  };

  const currentConfig = config[prediction as keyof typeof config] || config.stable;
  const Icon = currentConfig.icon;

  return (
    <div className={`prediction-card rounded-xl p-8 ${currentConfig.className} animate-slide-up`}>
      <div className="flex flex-col items-center justify-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="font-display text-3xl font-bold text-white mb-2">
            {currentConfig.label}
          </h3>
          <p className="text-white/90 font-medium">
            {currentConfig.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
