// ฟังก์ชันสร้างปฏิทิน (Dark Style)
function initCalendar() {
    const calContainer = document.getElementById('calendar');
    const d = new Date();
    const month = d.getMonth();
    const year = d.getFullYear();
    const date = d.getDate();

    const months = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
    
    let html = `<p style="text-align:center; margin-bottom:10px;">${months[month]} ${year + 543}</p>`;
    html += `<table class="calendar-table"><tr><th>อา</th><th>จ</th><th>อ</th><th>พ</th><th>พฤ</th><th>ศ</th><th>ส</th></tr><tr>`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        html += '<td></td>';
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const isToday = (i === date) ? 'class="today"' : '';
        html += `<td ${isToday}>${i}</td>`;
        if ((i + firstDay) % 7 === 0) html += '</tr><tr>';
    }

    html += '</tr></table>';
    calContainer.innerHTML = html;
}

// ฟังก์ชันจัดการการคลิกเมนูลัด
function handleMenu(name) {
    alert("ระบบกำลังนำคุณไปสู่หน้า: " + name);
    // ในโปรเจกต์จริงสามารถใช้ window.location.href = 'page.html';
}

// เรียกใช้งานเมื่อโหลดเสร็จ
document.addEventListener('DOMContentLoaded', () => {
    initCalendar();
    
    // เพิ่มกิมมิค: กดที่ Tag แล้วให้มี Log บอก
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("Filter by tag: " + tag.innerText);
            tag.style.backgroundColor = '#00ADB5';
        });
    });
});