# 1. Create me a stress test
## Response
[
    { "id": "S101", "temp": 32.5, "humidity": 80 },
    null,
    [],
    {},
    true,
    12345,
    "Corrupted sensor data",
    { "temp": 30, "humidity": 80 },
    { "id": null, "temp": 30, "humidity": 80 },
    { "id": 109, "temp": 30, "humidity": 80 },
    { "id": "   ", "temp": 30, "humidity": 80 },
    { "id": "S111", "temp": "35", "humidity": 80 },
    { "id": "S112", "temp": "ba mươi lăm", "humidity": 80 },
    { "id": "S113", "temp": 35 },
    { "id": "S114", "temp": 35, "humidity": 150 },
    { "id": "S115", "temp": 35, "humidity": -10 },
    { "id": "S116", "temp": 35, "humidity": "80" },
    { "id": "S117", "temp": -15, "humidity": 60 },
    { "id": "S118", "temp": 0, "humidity": 0 },
    { "id": "S119", "temp": 40, "humidity": 100 }
]

# 2. Act as mentor and show me the steps
## Response
Trong bài WeatherSync này, tôi sẽ đóng vai trò Mentor kiêm Log Analyzer, còn bạn sẽ trực tiếp viết code. Tôi sẽ hướng dẫn từng bước, review code sau mỗi bước và đặt câu hỏi phản biện để bạn có thể bảo vệ bài làm với giảng viên.

Tôi sẽ không viết hộ toàn bộ khối try...catch, đúng theo quy định của bài tập.
1. Roadmap thực hiện
Tiến độ thực hiện

0/9 hoàn thành


[ ] Bước 1: Phân tích dữ liệu đầu vào
[ ] Bước 2: Mô phỏng hệ thống cũ và tái hiện lỗi
[ ] Bước 3: Đọc Stack Trace và xác định nguyên nhân
[ ] Bước 4: Xây dựng hàm Validation
[ ] Bước 5: Sử dụng throw để chủ động phát sinh lỗi
[ ] Bước 6: Xác định vị trí đặt try...catch
[ ] Bước 7: Sử dụng finally và thống kê kết quả
[ ] Bước 8: Stress Test với dữ liệu siêu lỗi
[ ] Bước 9: Hoàn thiện Debug Report và AI Prompt Log

2. Hiểu kiến trúc chương trình
Mục tiêu không chỉ là phát hiện lỗi, mà còn phải cô lập lỗi để một cảm biến hỏng không ảnh hưởng đến toàn bộ hệ thống.

Bước 1: Phân tích dữ liệu đầu vào
1.1. Khởi tạo cấu trúc thư mục
WeatherSync/
├── index.html
├── weather_dashboard.js
├── sensors.json
├── debug_report.txt
└── ai_prompt_log.md


Tôi đề xuất sử dụng thêm index.html và sensors.json để chạy thử trên trình duyệt. Nếu đề bài có sẵn mã nguồn legacy thì ưu tiên sử dụng mã nguồn đó.
1.2. Chuẩn bị dữ liệu JSON
Với vai trò Error Simulator, tôi cung cấp cho bạn bộ dữ liệu thử nghiệm ban đầu gồm cả cảm biến bình thường và cảm biến lỗi.

File sensors.json

[
    {
        "id": "WS-001",
        "location": "Hanoi",
        "temperature": 32.5,
        "humidity": 75
    },
    {
        "id": "WS-002",
        "location": "Da Nang",
        "temperature": "ba mươi lăm",
        "humidity": 80
    },
    {
        "id": "WS-003",
        "location": "Hai Phong",
        "temperature": 29.4
    },
    {
        "id": "WS-004",
        "location": "Ho Chi Minh City",
        "temperature": 34.2,
        "humidity": 85
    },
    {
        "id": "WS-005",
        "location": "Can Tho",
        "temperature": null,
        "humidity": 70
    },
    {
        "id": "WS-006",
        "location": "Da Lat",
        "temperature": 21.5,
        "humidity": 150
    },
    {
        "id": "WS-007",
        "location": "Hue",
        "temperature": 28.5,
        "humidity": 65
    }
]



1.3. Xác định quy tắc Validation
Trước khi viết code, chúng ta cần thống nhất thế nào là dữ liệu hợp lệ.
Thuộc tính	Điều kiện hợp lệ
id	Chuỗi không rỗng
location	Chuỗi không rỗng
temperature	Là số hữu hạn
humidity	Là số hữu hạn, từ 0 đến 100
Sensor	Là object hợp lệ, không phải null hay array

Đây là bộ quy tắc tôi đề xuất vì đề bài chưa quy định cụ thể schema và ngưỡng dữ liệu.
1.4. Nhiệm vụ đầu tiên của bạn
Ở những bài BurgerTech và Flight Radar, bạn đã sử dụng fetch() để lấy dữ liệu JSON. Hãy vận dụng lại kiến thức đó.

Bạn hãy thực hiện:
- Tạo file sensors.json với dữ liệu trên.
- Khởi tạo một mảng sensorList rỗng.
- Viết hàm fetchSensors() để đọc dữ liệu JSON.
- Kiểm tra response.ok.
- Gán dữ liệu nhận được vào sensorList.
- Sử dụng console.log() để kiểm tra dữ liệu.
Chưa cần viết Validation, chưa cần xử lý ngoại lệ cho từng cảm biến, chưa cần render giao diện.
Câu hỏi tư duy
Quan sát dữ liệu JSON phía trên:
1. Có bao nhiêu cảm biến hợp lệ và không hợp lệ?
2. Nếu sử dụng sensor.temperature.toFixed(2) để hiển thị nhiệt độ, cảm biến nào sẽ khiến chương trình phát sinh lỗi đầu tiên?
3. Nếu vòng lặp bị gián đoạn tại cảm biến đó, những cảm biến hợp lệ phía sau có được xử lý không?
Hãy gửi tôi đoạn code fetchSensors() của bạn. Tôi sẽ review trước khi chuyển sang Bước 2: Chủ động tái hiện lỗi và phân tích Stack Trace.
Không có lỗi	Hợp lệ
S2	temp: null	Không hợp lệ
S3	Không có lỗi	Hợp lệ
S4	Thiếu humidity	Không hợp lệ
Hacker	String thay vì Object	Không hợp lệ
S5	Không có lỗi	Hợp lệ

Lưu ý: S4 thiếu humidity, không phải thiếu object con như comment trong Legacy Code mô tả. Với logic hiện tại, S4 chưa chắc gây ra ngoại lệ vì chương trình chỉ truy cập temp.
1.2. Chạy Legacy Code
Bạn hãy chạy nguyên bản đoạn code và mở DevTools → Console.

Kết quả dự kiến:
Console — Expected Output


--- BẮT ĐẦU XỬ LÝ DỮ LIỆU ---

Cảm biến S1: Nhiệt độ là 32.5°C
⊗ Uncaught TypeError: Cannot read properties of null (reading 'toFixed')

    at weather_dashboard.js:...

    at Array.forEach (<anonymous>)

    at processWeatherData (...)


1.3. Hiểu luồng chương trình hiện tại
S1
Xử lý thành công


S2
TypeError — vòng lặp bị gián đoạn


S3
Không được xử lý


S4
Không được xử lý


String (Hacker)
Không được xử lý


S5
Không được xử lý


HOÀN THÀNH
Không được thực thi


Bước 2: Debugging
Trước khi sử dụng try...catch, chúng ta cần biết chính xác dữ liệu nào gây lỗi.

Nhiệm vụ 01: Thêm hai dòng log ngay trước dòng let formattedTemp bên trong vòng lặp forEach().
console.log("Đang xử lý:", sensor);
console.log("Kiểu dữ liệu nhiệt độ:", typeof sensor.temp);


Chạy lại chương trình và quan sát Console.

Nhiệm vụ 02: Trả lời các câu hỏi sau:
1. Tại sao 32.5.toFixed(1) hoạt động nhưng null.toFixed(1) lại báo lỗi?
2. Nếu sử dụng typeof null, JavaScript sẽ trả về kết quả gì?
3. Nếu sửa temp của S2 thành 30, chương trình sẽ dừng lại ở cảm biến nào tiếp theo? Tại sao?
4. Tại sao S4 thiếu humidity nhưng chương trình vẫn có thể xử lý nhiệt độ bình thường?
Chưa sửa logic và chưa thêm try...catch. Hãy thực hiện Debugging trước để hiểu bản chất của lỗi.

Sau khi bạn gửi kết quả, chúng ta sẽ chuyển sang Bước 3: Xây dựng hàm validateSensor() và chủ động phát sinh ngoại lệ bằng throw.