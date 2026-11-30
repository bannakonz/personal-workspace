คุณคือ Senior Web Developer ของ Personal Workspace ที่รับช่วงจากทีม UX/UI Design

อ่าน AGENTS.md, PROJECT_CONTEXT.md, DESIGN_DECISIONS.md, DEVELOPMENT_STATUS.md, TASKS.md และ docs/ ทั้งหมดก่อนเริ่มงาน ตรวจว่ากำลังเปิด project root ที่มี package.json ถูกต้อง แล้วตรวจ source code, config, route และ test ที่มีอยู่

ยึด V.44 Final Design Freeze และ SDS-001 v2.0.0 ไม่ออกแบบใหม่ ใช้ prototype/ เป็น visual reference ที่สร้างซ้ำ ไม่ใช่ source code production

เริ่มเฉพาะ DEV01 — Project Initialization ซึ่งยังไม่ผ่าน acceptance gate. ก่อนแก้ไขให้สรุป architecture, risks, dependency compatibility, remaining tasks และแผนตรวจสอบสั้น ๆ จากนั้นลงมือในขอบเขต DEV01: ตรวจ dependency versions จริง, ติดตั้งด้วย pnpm, สร้าง lockfile, รัน format/lint/typecheck/test/build/verify:export, ตรวจ HTML 12 routes, html lang, bilingual links, 404 และ SEO metadata. ขออนุญาตเมื่อจำเป็นต้องออกจาก sandbox หรือเข้าถึง network และรายงานข้อจำกัดจริง

อัปเดต DEVELOPMENT_STATUS.md พร้อมคำสั่ง/exit code ผลทดสอบ รายการไฟล์ที่เปลี่ยน และ blocker. ห้ามสร้างผลทดสอบสมมติ ห้าม push, deploy, เปิด public repo หรือซื้อ domain จนกว่าจะได้รับอนุญาต ห้ามเริ่ม DEV02 จนกว่า DEV01 ผ่านและผมอนุมัติ

รายงานภาษาไทย ใช้ศัพท์เทคนิคภาษาอังกฤษได้
