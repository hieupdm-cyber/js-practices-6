/**
 * HỆ THỐNG QUAN TRẮC WEATHERSYNC (LEGACY CODE)
 */
// Dữ liệu API trả về (Lẫn lộn dữ liệu tốt và dữ liệu hỏng)
const sensorData = [
    { id: "S1", temp: 32.5, humidity: 80 },
    { id: "S2", temp: null, humidity: 90 }, // LỖI 1: temp là null
    { id: "S3", temp: 35.1, humidity: 75 },
    { id: "S4", temp: 40.2 }, // LỖI 2: Thiếu object con (ví dụ thiết kế kỳ vọng có .details)
    "Tôi là hacker, tôi gửi chuỗi thay vì object", // LỖI 3: Sai hoàn toàn kiểu dữ liệu
    { id: "S5", temp: 28.0, humidity: 60 }
];

function processWeatherData(dataList) {
    console.log("--- BẮT ĐẦU XỬ LÝ DỮ LIỆU ---");
    // Code cũ không có cơ chế bắt lỗi. 1 lỗi xảy ra = sập toàn bộ!
    dataList.forEach(sensor => {
        // Cố tình gọi hàm toFixed() trên một biến có thể không phải là số
        let formattedTemp = sensor.temp.toFixed(1); 
        console.log(`Cảm biến ${sensor.id}: Nhiệt độ là ${formattedTemp}°C`);
    });
    console.log("--- HOÀN THÀNH XỬ LÝ DỮ LIỆU ---"); // Dòng này không bao giờ chạy tới
}

processWeatherData(sensorData);

