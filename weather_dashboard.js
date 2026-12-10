const sensorData = [
    { id: "S1", temp: 32.5, humidity: 80 },
    { id: "S2", temp: null, humidity: 90 }, // LỖI 1: temp là null
    { id: "S3", temp: 35.1, humidity: 75 },
    { id: "S4", temp: 40.2 }, // LỖI 2: Thiếu object con (ví dụ thiết kế kỳ vọng có .details)
    "Tôi là hacker, tôi gửi chuỗi thay vì object", // LỖI 3: Sai hoàn toàn kiểu dữ liệu
    { id: "S5", temp: 28.0, humidity: 60 }
];

const stressTest = 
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
];

let errorCount = 0;
let processedCount = 0;
let successCount = 0;

function processWeatherData(dataList) {
    console.log("--- BẮT ĐẦU XỬ LÝ DỮ LIỆU ---");
    dataList.forEach((sensor, index) => {
        try {
        validateSensor(sensor);
        let formattedTemp = sensor.temp.toFixed(1); 
        console.log("Đang xử lý:", sensor);
        console.log("Kiểu dữ liệu nhiệt độ:", typeof sensor.temp);
        console.log(`Cảm biến ${sensor.id}: Nhiệt độ là ${formattedTemp}°C`);
        successCount++;
        } catch (error) {
            console.error(`Index ${index}: ${error.message}`, sensor);
            errorCount++;
        } finally {
            processedCount++;
        }
    });
    console.log("--- HOÀN THÀNH XỬ LÝ DỮ LIỆU ---"); 
    console.log(`Processed: ${processedCount}/${dataList.length}`);
    console.log(`Success: ${successCount}`);
    console.log(`Failed: ${errorCount}`);
}

processWeatherData(sensorData);

function validateSensor(sensor) {
    // 1. Validate object
    if (sensor === null || typeof sensor !== "object" || Array.isArray(sensor)) {
        throw new Error("Invalid sensor")
    }
    // 2. Validate sensor ID
    if (typeof sensor.id !== "string" || !sensor.id.trim()) {
        throw new  Error("Invalid id")
    }

    // 3. Validate humidity
    if (!Number.isFinite(sensor.humidity) || sensor.humidity > 100 || sensor.humidity < 0) {
        throw new Error("Invalid humidity value")
    }

    // 4. Validate temperature
    if (!Number.isFinite(sensor.temp)) {
        throw new Error("Invalid temperature value")
    }
}

