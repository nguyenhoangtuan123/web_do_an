import { Helmet } from "react-helmet-async";
import SpeciesPredictionForm from "@/components/SpeciesPredictionForm";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Species Population Predictor | Dự đoán xu hướng quần thể</title>
        <meta name="description" content="Công cụ dự đoán xu hướng quần thể loài sinh vật sử dụng Machine Learning. Nhập 10 features để xem kết quả dự đoán: increasing, stable, hoặc decreasing." />
      </Helmet>
      <main>
        <SpeciesPredictionForm />
      </main>
    </>
  );
};

export default Index;
