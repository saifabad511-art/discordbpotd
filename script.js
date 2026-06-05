// جلب البيانات من الـ API المباشر للمشروع تلقائياً
const API_URL = "/api/bot-stats";

async function loadBotDashboard() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("فشل الاتصال بالسيرفر البرمجي");
        
        const data = await response.json();

        // تحديث أرقام لوحة التحكم الحية
        document.getElementById('total-users').innerText = data.totalUsers.toLocaleString();
        document.getElementById('total-servers').innerText = data.servers.length;
        document.getElementById('bot-status').innerText = data.status;

        // تفريغ وحقن كروت السيرفرات المتواجد فيها البوت
        const serversList = document.getElementById('servers-list');
        serversList.innerHTML = ""; 

        data.servers.forEach(server => {
            serversList.innerHTML += `
                <div class="server-card" id="server-${server.id}">
                    <img src="https://via.placeholder.com/60" alt="Server Icon">
                    <h4>${server.name}</h4>
                    <p>الأعضاء: ${server.members.toLocaleString()} عضو</p>
                    <button class="btn btn-manage">إدارة الإعدادات</button>
                    <button class="btn btn-leave" onclick="leaveServer('${server.id}')">مغادرة السيرفر</button>
                </div>
            `;
        });

    } catch (error) {
        console.error("خطأ واجهة جافا سكريبت:", error);
        document.getElementById('bot-status').innerText = "خطأ في جلب البيانات";
    }
}

function leaveServer(serverId) {
    if (confirm("هل أنت متأكد أنك تريد مغادرة البوت من هذا السيرفر؟")) {
        console.log(`تم إرسال طلب مغادرة السيرفر ID: ${serverId}`);
        document.getElementById(`server-${serverId}`).remove();
    }
}

// تشغيل الدالة تلقائياً بمجرد اكتمال تحميل الصفحة
document.addEventListener("DOMContentLoaded", loadBotDashboard);
