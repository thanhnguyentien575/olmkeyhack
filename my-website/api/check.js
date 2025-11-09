// File: /api/check.js (Backend Logic - Chạy trên Vercel)
const fs = require('fs');
const path = require('path');

// ⚠️ DANH SÁCH KEY BÍ MẬT CỦA BẠN (Đã thêm key bạn cung cấp)
const VALID_KEYS = ["260902", "OLM-VIP-2025", "SECRET-2026"]; 

function readScriptTemplate() {
    // Đọc nội dung file olm_userscript_template.js
    const filePath = path.join(__dirname, '..', 'olm_userscript_template.js');
    return fs.readFileSync(filePath, 'utf8');
}

module.exports = (req, res) => {
    // Chỉ chấp nhận POST và kiểm tra dữ liệu đầu vào
    if (req.method !== 'POST' || !req.body || !req.body.key) { 
        return res.status(400).send(JSON.stringify({ success: false, message: "Yêu cầu không hợp lệ." })); 
    }

    const userKey = req.body.key;

    // KIỂM TRA KEY BÍ MẬT
    if (!VALID_KEYS.includes(userKey)) {
        return res.status(401).send(JSON.stringify({ success: false, message: "Key không hợp lệ." }));
    }

    // Key hợp lệ! Đọc và kích hoạt Script
    const template = readScriptTemplate();
    const activatedScript = template.replace(
        'const IS_KEY_VALID_STATICALLY = false;', // Tìm dòng này
        'const IS_KEY_VALID_STATICALLY = true;'  // Thay bằng dòng này
    );

    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(JSON.stringify({ 
        success: true, 
        script: activatedScript 
    }));
};