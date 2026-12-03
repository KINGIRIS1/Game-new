// Trang riêng chính sách quyền riêng tư (`quyen-rieng-tu.html`): cùng chữ với bảng trong game (`ui/quyenRiengTu.ts`),
// có địa chỉ riêng để dán vào màn hình xin quyền của Google và để lời đồng ý trong game mở ở thẻ mới.

import { vi } from './text/vi';
import { quyenRiengTuHtml } from './ui/quyenRiengTu';
import './quyenRiengTuTrang.css';

const el = document.getElementById('qrt-trang');
if (el) {
  el.innerHTML = `<h1><small>${vi.gameTitle}</small>${vi.quyenRiengTu.title}</h1>${quyenRiengTuHtml()}
    <p class="qrt-ve"><a href="./">← ${vi.gameTitle}</a></p>`;
}
