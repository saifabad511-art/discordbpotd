<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>لوحة تحكم بوتات الديسكورد</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>

    <div class="sidebar">
        <div class="logo">
            <h2><i class="fab fa-discord"></i> تـحـكّـم</h2>
        </div>
        <ul class="nav-links">
            <li class="active"><a href="#"><i class="fas fa-home"></i> الرئيسة</a></li>
            <li><a href="#"><i class="fas fa-server"></i> السيرفرات</a></li>
            <li><a href="#"><i class="fas fa-cogs"></i> الإعدادات</a></li>
        </ul>
    </div>

    <div class="main-content">
        
        <header>
            <div class="bot-selector">
                <label for="bot-select">البوت النشط حالياً:</label>
                <select id="bot-select">
                    <option value="saif-bot">Saif Admin Bot</option>
                </select>
            </div>
            <div class="user-profile">
                <span>أهلاً، سيف</span>
                <img src="https://via.placeholder.com/40" alt="User Avatar">
            </div>
        </header>

        <div class="stats-container">
            <div class="card">
                <div class="card-icon"><i class="fas fa-users"></i></div>
                <div class="card-info">
                    <h3 id="total-users">0</h3>
                    <p>إجمالي المستخدمين</p>
                </div>
            </div>
            <div class="card">
                <div class="card-icon server-icon"><i class="fas fa-database"></i></div>
                <div class="card-info">
                    <h3 id="total-servers">0</h3>
                    <p>عدد السيرفرات المشتركة</p>
                </div>
            </div>
            <div class="card">
                <div class="card-icon status-icon"><i class="fas fa-circle"></i></div>
                <div class="card-info">
                    <h3 id="bot-status">جاري التحميل...</h3>
                    <p>حالة البوت الحالية</p>
                </div>
            </div>
        </div>

        <div class="content-section">
            <div class="section-header">
                <h2><i class="fas fa-server"></i> السيرفرات التي يتواجد فيها البوت</h2>
            </div>
            <div class="servers-grid" id="servers-list">
                </div>
        </div>

    </div>

    <script src="script.js"></script>
</body>
</html>
