const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
// الاستضافات تحدد المنفذ تلقائياً، وإلا سيعمل على 3000 محلياً
const PORT = process.env.PORT || 3000; 

app.use(cors());
app.use(express.json());

// تشغيل ملفات الـ CSS والـ JS من الجذع الرئيسي مباشرة
app.get('/style.css', (req, res) => res.sendFile(path.join(__dirname, 'style.css')));
app.get('/script.js', (req, res) => res.sendFile(path.join(__dirname, 'script.js')));

// عند فتح الرابط الرئيسي، يتم عرض واجهة التحكم
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// الـ API الخاص ببث بيانات البوت لصفحة الـ JS
app.get('/api/bot-stats', (req, res) => {
    const botData = {
        botName: "Saif Admin Bot",
        status: "متصل بالاستضافة 🟢",
        totalUsers: 15420,
        servers: [
            { id: "12345", name: "سيرفر المطورين المحترفين", members: 2300 },
            { id: "67890", name: "مجتمع الألعاب العربي", members: 13120 },
            { id: "11223", name: "ديوانية المبرمجين", members: 850 }
        ]
    };
    res.json(botData);
});

app.listen(PORT, () => {
    console.log(`🚀 السيرفر الحي يعمل الآن بنجاح على المنفذ ${PORT}`);
});
