from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os
import re
import string
import joblib

app = Flask(__name__)

# Cấu hình CORS cho frontend chạy ở cổng 8080
CORS(app, resources={
    r"/*": {
        "origins": ["http://localhost:8080", "http://127.0.0.1:8080"],
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

# Biến toàn cục để lưu model
model = None
vectorizer = None
MODEL_PATH = 'FINAL_MODEL_LightGBM_TFIDF.pkl'
VECTORIZER_PATH = 'tfidf_vectorizer_new.pkl'

def clean_text(text):
    """
    Hàm làm sạch dữ liệu văn bản.
    Phải tương đồng với cách bạn xử lý dữ liệu lúc training.
    """
    if not isinstance(text, str):
        return ""
    
    # 1. Chuyển về chữ thường
    text = text.lower()
    
    # 2. Loại bỏ dấu câu và ký tự đặc biệt
    # (Giữ lại khoảng trắng và chữ cái/số)
    text = re.sub(f'[{re.escape(string.punctuation)}]', ' ', text)
    
    # 3. Loại bỏ khoảng trắng thừa
    text = ' '.join(text.split())
    
    return text

def load_resources():
    """Load cả Model và Vectorizer"""
    global model, vectorizer
    status = {"model": False, "vectorizer": False}
    
    # Load Model
#    try:
#        if os.path.exists(MODEL_PATH):      
#            model = joblib.load(MODEL_PATH)
#         print(f"✓ Model loaded: {MODEL_PATH}")
#          status["model"] = True
#       else:
#            print(f"✗ Missing file: {MODEL_PATH}")
#    except Exception as e:
#        print(f"✗ Error loading model: {e}")

    import traceback
    try:
        model = joblib.load(MODEL_PATH)
        print(f"✓ Model loaded: {MODEL_PATH}")
        status["model"] = True
    except Exception as e:
        print("✗ Error loading model:")
        traceback.print_exc()
    # Load Vectorizer
    try:
        if os.path.exists(VECTORIZER_PATH):
            with open(VECTORIZER_PATH, 'rb') as f:
                vectorizer = pickle.load(f)
            print(f"✓ Vectorizer loaded: {VECTORIZER_PATH}")
            print(hasattr(vectorizer, "idf_"))
            print(hasattr(vectorizer, "vocabulary_"))
            print(type(vectorizer))
            status["vectorizer"] = True
            print("TFIDF Vocab Size =", len(vectorizer.vocabulary_))
        else:
            print(f"✗ Missing file: {VECTORIZER_PATH}")
            print("  -> Vui lòng chạy code export trong Notebook để lấy file này!")
    except Exception as e:
        print(f"✗ Error loading vectorizer: {e}")
        
    return status

@app.route('/', methods=['GET'])
def home():
    """Endpoint trang chủ"""
    return jsonify({
        'message': 'ML Model API Server',
        'status': 'running',
        'model_loaded': model is not None,
        'endpoints': {
            'GET /': 'Thông tin API',
            'GET /health': 'Kiểm tra trạng thái server',
            'POST /predict': 'Dự đoán với model',
            'POST /upload-model': 'Upload model PKL mới'
        }
    })
@app.route('/predict', methods=['POST'])
def predict():
    """
    Nhận input từ form của frontend (9 features + full_text_clean)
    → xử lý numeric + TF-IDF → LightGBM dự đoán.
    """

    try:
        if model is None or vectorizer is None:
            return jsonify({
                "error": "Model hoặc TF-IDF vectorizer chưa được load!"
            }), 500

        data = request.get_json()

        # ====================================================
        # 1. Kiểm tra các field bắt buộc
        # ====================================================

        required_fields = [
            "depth_lower_clean",
            "generation_length_years_num",
            "number_of_mature_individuals_num",
            "num_countries",
            "threat_length",
            "full_text_clean",
        ]

        missing = [f for f in required_fields if f not in data]
        if missing:
            return jsonify({"error": f"Thiếu các trường: {', '.join(missing)}"}), 400

        # ====================================================
        # 2. Lấy numeric và binary features
        # ====================================================

        numeric_values = [
            float(data["depth_lower_clean"]),
            float(data["generation_length_years_num"]),
            float(data["number_of_mature_individuals_num"]),
            float(data["num_countries"]),
            float(data["threat_length"]),
#            float(data["is_terrestrial"]),
#            float(data["is_marine"]),
#            float(data["is_freshwater"]),
        ]

        # ====================================================
        # 3. TF-IDF cho phần mô tả
        # ====================================================

        raw_text = data["full_text_clean"]
        cleaned_text = clean_text(raw_text)
        X_text = vectorizer.transform([cleaned_text])  # (1, TFIDF_DIM)

        # ====================================================
        # 4. Combine numeric + TF-IDF
        # ====================================================

        import numpy as np

        X_numeric = np.array(numeric_values).reshape(1, -1)  # (1, 8)
        X_final = np.hstack([X_numeric, X_text.toarray()])   # (1, 8 + tfidf_dim)

        # ====================================================
        # 5. Predict
        # ====================================================

        y_pred = model.predict(X_final)[0]

        proba = None
        if hasattr(model, "predict_proba"):
            proba = model.predict_proba(X_final).tolist()

        return jsonify({
            "success": True,
            "prediction": str(y_pred),
            "probabilities": proba,
            "text_preview": raw_text[:60] + "..."
        })

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    # Load model khi khởi động server
    load_resources()
    # Chạy server
    print("\n🚀 Server đang chạy tại http://localhost:5000")
    print("📝 Xem API docs tại http://localhost:5000/")
    app.run(debug=True, host='0.0.0.0', port=5000)