# 🌿 Species Population Trend Predictor

Ứng dụng Web dự đoán xu hướng phát triển của quần thể sinh vật (Tăng, Giảm hoặc Ổn định) dựa trên các đặc điểm sinh học và môi trường sống. Dự án sử dụng Machine Learning (LightGBM) kết hợp xử lý ngôn ngữ tự nhiên (TF-IDF).

## 🚀 Tính năng chính

- **Dự đoán thông minh:** Sử dụng mô hình LightGBM đã được huấn luyện trên dữ liệu IUCN Red List.
- **Xử lý văn bản:** Phân tích mô tả văn bản (text description) của loài bằng TF-IDF.
- **Giao diện thân thiện:** Frontend xây dựng bằng ReactJS với các form nhập liệu trực quan.
- **API Backend:** Flask Server xử lý yêu cầu và trả về kết quả thời gian thực.

## 🛠 Công nghệ sử dụng

### Backend
- **Python** (Flask)
- **Machine Learning:** Scikit-learn, LightGBM, Imbalanced-learn (SMOTE)
- **NLP:** TF-IDF Vectorizer
- **Data Processing:** Pandas, NumPy

### Frontend
- **ReactJS** (Vite/Create React App)
- **Styling:** Tailwind CSS, Shadcn/UI
- **State Management:** React Hooks

## 📂 Cấu trúc dự án

```bash
My_Project/
├── backend/               # Server Python & Model
│   ├── run.py             # File chạy server Flask
│   ├── FINAL_MODEL...pkl  # Model đã train
│   └── ...
├── frontend/              # Giao diện React
│   ├── src/
│   ├── public/
│   └── ...
└── README.md              # Tài liệu dự án

```

## ⚙️ Hướng dẫn cài đặt & Chạy

### 1. Yêu cầu hệ thống

* Python 3.9
* Node.js & npm

### 2. Cài đặt & Chạy Backend (Cổng 5000)

Mở terminal và trỏ vào thư mục backend:

```bash
cd backend

# Tạo môi trường ảo (Khuyên dùng anaconda)
conda create -n <tên-môi-trường> python=3.9
# Kích hoạt môi trường (Windows)
conda activate <tên-môi-trường>

# Cài đặt thư viện
pip install -r requirement.txt

# Chạy server
python run.py

```

*Server sẽ chạy tại: `http://localhost:5000*`

### 3. Cài đặt & Chạy Frontend (Cổng 8080/3000)

Mở một terminal mới và trỏ vào thư mục frontend:

```bash
cd frontend

# Cài đặt thư viện node
npm install

# Chạy ứng dụng
npm run dev
# Hoặc: npm start (tùy vào cấu hình của bạn)

```

*Truy cập Web tại: `http://localhost:8080` (hoặc port hiển thị trên màn hình)*

## 🧠 Thông tin Mô hình (Model Info)

Mô hình dự đoán dựa trên các thông số đầu vào:

1. **Depth Lower:** Độ sâu thấp nhất.
2. **Generation Length:** Độ dài thế hệ.
3. **Mature Individuals:** Số lượng cá thể trưởng thành.
4. **Number of Countries:** Số quốc gia phân bố.
5. **Threat Length:** Độ dài văn bản mô tả mối đe dọa.
6. **Full Text:** Mô tả chi tiết về loài (được xử lý qua TF-IDF).

```

### Bước 3: Hoàn thiện 

1.  Chạy web lên, điền thử thông tin và ra kết quả dự đoán. Chụp màn hình lại, lưu vào thư mục dự án, rồi thêm dòng này vào README để người xem thấy giao diện:
    `![Giao diện dự đoán](anh_web.png)`

2.  **Tạo file `requirements.txt` cho Backend:**
    Người khác sẽ không biết máy bạn cài thư viện gì. Hãy vào thư mục `backend`, mở terminal và chạy lệnh này để tạo danh sách thư viện tự động:
    ```bash
    pip freeze > requirements.txt
