document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('uploadForm');
    const uploadStatus = document.getElementById('uploadStatus');
    const filesContainer = document.getElementById('filesContainer');
    
    const BACKEND_URL = 'https://YOUR_RENDER_URL'; // ضع رابط Render هنا

    // رفع الملف
    uploadForm.addEventListener('submit', async e => {
        e.preventDefault();
        const title = document.getElementById('videoTitle').value;
        const file = document.getElementById('videoFile').files[0];
        if (!file) return uploadStatus.innerHTML = 'اختر ملف أولاً!';

        const formData = new FormData();
        formData.append('title', title);
        formData.append('file', file);

        uploadStatus.innerHTML = 'جاري رفع الملف...';
        try {
            const res = await fetch(`${BACKEND_URL}/upload`, { method: 'POST', body: formData });
            const data = await res.json();
            if (res.ok) {
                uploadStatus.innerHTML = 'تم رفع الملف!';
                loadFiles();
                uploadForm.reset();
            } else {
                uploadStatus.innerHTML = 'حدث خطأ: ' + data.message;
            }
        } catch (err) {
            uploadStatus.innerHTML = 'فشل الاتصال بالسيرفر.';
            console.error(err);
        }
    });

    // تحميل الملفات
    async function loadFiles() {
        try {
            const res = await fetch(`${BACKEND_URL}/api/files`);
            const files = await res.json();
            filesContainer.innerHTML = '';
            files.forEach(f => {
                const div = document.createElement('div');
                div.className = 'col-md-4 mb-3';
                div.innerHTML = `
                    <div class="card p-2">
                        ${f.name.endsWith('.pdf') ? 
                          `<a href="${BACKEND_URL}${f.url}" target="_blank">📄 ${f.name}</a>` : 
                          `<video src="${BACKEND_URL}${f.url}" controls class="w-100"></video>`}
                        <div class="mt-2">${f.name}</div>
                    </div>`;
                filesContainer.appendChild(div);
            });
        } catch (err) {
            console.error(err);
        }
    }

    loadFiles();
});
