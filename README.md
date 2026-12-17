# Mask Detector (LAB08)

เว็บแอปมือถือตรวจจับการใส่หน้ากากอนามัย พัฒนาโดย รุ่งเรือง สุขวิทย์

- โมเดล: Google Teachable Machine (Standard image model) 2 คลาส `MASK` / `NO MASK`
- ไลบรารี: TensorFlow.js + @teachablemachine/image
- เปิดแอป: https://rungreang119.github.io/mask-detector/

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | หน้าจอแอป |
| `style.css` | การจัดหน้าตา |
| `model.js` | โหลดโมเดลและทำนายผล |
| `app.js` | เปิดกล้องมือถือ วนทำนาย และแสดงผล MASK / NO MASK พร้อมร้อยละ |
| `manifest.json`, `sw.js`, `icon-*.png` | ทำให้ติดตั้งลงหน้าจอโฮมได้ (PWA) |
