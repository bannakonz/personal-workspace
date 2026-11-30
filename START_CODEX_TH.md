# วิธีเปิด Personal Workspace ใน Codex บน MacBook

1. แตก ZIP แล้วเก็บโฟลเดอร์ `personal-workspace` ใน `~/Documents/Projects/` หรือโฟลเดอร์ที่ต้องการ ไม่ต้องสร้าง GitHub ก่อน และไม่ต้องติดตั้ง dependencies เองหากให้ Codex ทำ
2. ดาวน์โหลด/เปิด ChatGPT Desktop จาก https://chatgpt.com/download/ และเข้าสู่ระบบบัญชีเดิม เลือก Codex จากเมนูบนแอป
3. เปิด local folder / project แล้วเลือกโฟลเดอร์ `personal-workspace` ที่มี `AGENTS.md` และ `package.json` โดยตรง ไม่ใช่ ZIP หรือโฟลเดอร์แม่ เปิด New chat ในบริบทของโฟลเดอร์นั้น ชื่อเมนูอาจต่างตามเวอร์ชัน
4. คัดลอกข้อความใน CODEX_START_PROMPT.md ส่งเป็นข้อความแรก ให้ Codex ตรวจไฟล์และรายงานแผนก่อนแก้ไข
5. อนุญาตการอ่าน/เขียนใน project folder และ network install เมื่อเห็นว่าจำเป็น ตรวจคำสั่งและ diff ก่อนอนุมัติ อย่าเปิด unrestricted access เพียงเพื่อแก้ปัญหา network อย่าให้ push/deploy/purchase โดยไม่ตั้งใจ
6. เมื่อ Codex รายงานผล ให้ดูคำสั่งจริง exit code และ check results หากไม่ผ่านให้แก้ DEV01 ก่อน ไม่ข้ามไป DEV02. ถ้ายังไม่สร้าง GitHub ให้รายงาน CI pending และค่อยสร้าง private repo/เชื่อมเมื่อพร้อม
7. เปิด `prototype/v44.html` ด้วย browser (double click) เพื่ออ้างอิงดีไซน์ที่จำลองใหม่จาก V.44 ไม่ใช่ Next app หรือ exact original. ยึด docs/ และ V.44 เดิมเมื่อรายละเอียดต่างกัน
8. เมื่อ DEV01 ผ่านจริงและคุณอนุมัติ จึงสั่ง DEV02. ใช้แชต Codex เดิมต่อ หรือเปิดแชตใหม่ใน folder เดิมแล้วให้ Codex อ่าน status ล่าสุด

## Terminal (ถ้าต้องการตรวจเอง)
```bash
cd ~/Documents/Projects/personal-workspace
pwd
ls -la
node -v
pnpm -v
```

หาก Node/pnpm ยังไม่พร้อม ให้ Codex ตรวจ runtime ที่รองรับก่อนติดตั้ง ไม่ต้องใช้ sudo โดยไม่จำเป็น. Candidate versions ใน package.json ยังไม่ได้ยืนยันจาก registry. หลังติดตั้งและตรวจสอบแล้ว:
```bash
pnpm format
pnpm check
pnpm dev
```
`pnpm check` รวม format check, lint, typecheck, unit test, build และ export verification. ดู README.md สำหรับ SITE_URL/test origin และ static server. `pnpm dev` เปิด localhost:3000 เป็น DEV01 route stubs ไม่ใช่ UI V.44 จริง.

## หากไม่พบ local folder / Codex
อัปเดตแอป ตรวจว่าอยู่ใน Codex view ไม่ใช่ Chat และเปิดสิทธิ์เข้าถึงโฟลเดอร์ที่เลือกบน macOS. ถามให้ Codex อ่าน AGENTS.md และรายงาน current working directory ก่อนทำงาน. ถ้าทำไม่ได้ให้หยุดแก้ไฟล์จนกว่าจะเปิดถูก folder.

Official references: https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex ; https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide

ชุดนี้ส่งต่อบริบทผ่านไฟล์ ไม่ได้ย้าย ChatGPT conversation history เข้า Codex. ไม่มีการติดตั้งหรือแก้ไขเครื่อง Mac ของคุณจากการสร้าง ZIP.
