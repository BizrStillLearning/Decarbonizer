export const mockDataGenerator = {
    getSensorData() {
        return {
            temperature: 70 + Math.random() * 20,
            humidity: 45 + Math.random() * 15,
            smokeVOC: 20 + Math.random() * 60,
            batteryLevel: 85 + Math.random() * 15,
            solarInput: 120 + Math.random() * 30,
            consumption: 90 + Math.random() * 20,
            timestamp: Date.now(),
        };
    },

    getPredictionData() {
        const data = [];
        const now = Date.now();
        for (let i = 0; i < 20; i++) {
            const time = now - (20 - i) * 60000;
            const baseTemp = 75;
            data.push({
                timestamp: time,
                current: baseTemp + Math.random() * 10,
                predicted: baseTemp + 5 + Math.random() * 8,
            });
        }
        return data;
    },

    getFilterHealth() {
        return {
            zeolite: 80 + Math.random() * 15,
            activeCarbon: 75 + Math.random() * 20,
        };
    },

    getLogs() {
        return [
            { id: '1', timestamp: '10:00:01', level: 'SYSTEM', message: 'ESP32 Connected to MQTT Broker' },
            { id: '2', timestamp: '10:00:05', level: 'INFO', message: 'Sensors calibrated successfully' },
            { id: '3', timestamp: '10:00:10', level: 'INFO', message: 'ANN Model loaded: v2.1' },
        ];
    },

    generateRandomLog() {
        const levels = ['INFO', 'INFO', 'SYSTEM', 'WARN', 'ERROR'];
        const messages = [
            'Temperature within optimal range',
            'Solar charging active',
            'Filter efficiency at 92%',
            'Anomaly detected in smoke VOC',
            'ANN prediction: Temperature rising',
            'Data packet sent to cloud storage',
            'Battery voltage stable at 12.6V'
        ];

        const level = levels[Math.floor(Math.random() * levels.length)];
        const message = messages[Math.floor(Math.random() * messages.length)];
        const now = new Date();

        return {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: now.toLocaleTimeString('en-GB'),
            level: level,
            message: message,
        };
    }
};