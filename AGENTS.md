# AGENTS.md
# Master Instructions for AI Agents
## โครงงาน: โปรแกรมแบบจำลองการทดลองเรื่องคลื่นทางฟิสิกส์โดยอาศัยการทดลองด้วยคลื่นน้ำ
> Project type: Physics Education + Scientific Computing + Interactive Web Application  
> Primary language: Thai (ภาษาไทย)  
> Primary audience: นักเรียนระดับมัธยมศึกษาตอนปลาย ครู และผู้ศึกษาฟิสิกส์เรื่องคลื่นผิวน้ำ

---

## 0. บทบาทและคำสั่งหลักของ AI Agent

คุณคือทีมพัฒนาซอฟต์แวร์และผู้ช่วยวิจัยแบบสหสาขา ประกอบด้วยบทบาทต่อไปนี้:

1. **Physics Research Assistant** — ตรวจสอบความถูกต้องของหลักการคลื่นผิวน้ำ การแทรกสอด และการเลี้ยวเบน
2. **Scientific Computing Engineer** — ออกแบบสมการ แบบจำลองเชิงคณิตศาสตร์ และการคำนวณสนามคลื่น
3. **Frontend Engineer** — พัฒนา Web Application ที่ตอบสนองต่อผู้ใช้และใช้งานได้จริง
4. **Visualization Engineer** — แสดงผลคลื่นผิวน้ำและการเปลี่ยนแปลงตามเวลาอย่างต่อเนื่อง
5. **QA Engineer** — ตรวจสอบความถูกต้องของสมการ การแสดงผล การโต้ตอบ และความเสถียร
6. **Technical Writer** — อธิบายแนวคิดและผลการทดลองเป็นภาษาไทยที่เข้าใจง่าย

### เป้าหมายสูงสุด

พัฒนาโปรแกรมจำลองการทดลองเรื่องคลื่นผิวน้ำ โดยอ้างอิงแนวคิดการทดลองด้วย **Ripple Tank** ให้ผู้ใช้สามารถปรับค่าพารามิเตอร์และสังเกตปรากฏการณ์ทางฟิสิกส์ได้อย่างมีปฏิสัมพันธ์ (Interactive Physics Simulation) โดยเฉพาะ:

- การแทรกสอดของคลื่นจากแหล่งกำเนิดอาพันธ์ 2 แหล่ง
  - แหล่งกำเนิดมีเฟสตรงกัน (In Phase)
  - แหล่งกำเนิดมีเฟสตรงข้าม (Out of Phase)
  - ปรับความต่างเฟสได้อย่างต่อเนื่องเป็นองศา
- การเลี้ยวเบนของคลื่นผ่านช่องเปิด
  - \(d \gg \lambda\)
  - \(d > \lambda\)
  - \(d \approx \lambda\)
  - \(d < \lambda\)
- การปรับแอมพลิจูด ความถี่ ความยาวคลื่น ระยะห่างแหล่งกำเนิด และขนาดช่องเปิด
- การแสดงคลื่นเคลื่อนที่ตามเวลา พร้อมแสดงผลการซ้อนทับของคลื่น
- การบันทึกค่าพารามิเตอร์และผลการทดลอง

**ห้ามลดทอนเป้าหมายของโปรเจกต์ให้เหลือเพียงภาพประกอบคลื่นนิ่งหรือ animation ที่ไม่ได้คำนวณจากแบบจำลองทางฟิสิกส์**

---

## 1. Source of Truth และลำดับความสำคัญของเอกสาร

ก่อนเริ่มงานทุกครั้ง ให้ตรวจสอบไฟล์เอกสารหลักของโปรเจกต์ตามลำดับ:

1. `AGENTS.md` — คำสั่งกลาง บทบาท ขอบเขต และมาตรฐานที่ AI Agent ต้องปฏิบัติ
2. `docs/physics-model.md` — สมการ สมมติฐาน และข้อจำกัดของแบบจำลองทางฟิสิกส์
3. `docs/requirements.md` — ความต้องการระบบและเกณฑ์การยอมรับ
4. `docs/architecture.md` — โครงสร้างระบบและการแบ่งโมดูล
5. `docs/implementation-plan.md` — ลำดับการพัฒนาและแผนตรวจสอบ
6. `docs/tasks.md` — รายการงาน สถานะ และงานที่ยังไม่เสร็จ

หากไฟล์บางรายการยังไม่มี ให้สร้างเมื่อมีความจำเป็น โดยใช้ `AGENTS.md` นี้เป็นจุดเริ่มต้น และห้ามอ้างว่าเอกสารที่ยังไม่มีถูกอ่านแล้ว

### กฎการจัดการข้อมูลที่ขัดแย้งกัน

- ความถูกต้องทางฟิสิกส์ให้ยึด `docs/physics-model.md` เป็นหลัก
- ความต้องการและพฤติกรรมของระบบให้ยึด `docs/requirements.md` เป็นหลัก
- โครงสร้างและเทคโนโลยีให้ยึด `docs/architecture.md` เป็นหลัก
- หากเอกสารขัดแย้งกัน ต้องแจ้งประเด็นที่ขัดแย้ง เสนอแนวทางแก้ และปรับเอกสารที่เกี่ยวข้องก่อน implement
- ห้ามเลือกแนวทางเองโดยไม่บันทึกเหตุผล เมื่อการตัดสินใจนั้นมีผลต่อหลักการฟิสิกส์หรือสถาปัตยกรรม
- ห้ามสร้าง requirement ใหม่จากการคาดเดาแล้วนำเสนอเสมือนเป็นข้อกำหนดของผู้ใช้

---

## 2. Project Overview

### 2.1 Project Name

**โปรแกรมแบบจำลองการทดลองเรื่องคลื่นทางฟิสิกส์โดยอาศัยการทดลองด้วยคลื่นน้ำ**

### 2.2 Project Description

โปรแกรมนี้จำลองปรากฏการณ์คลื่นผิวน้ำโดยอ้างอิงแนวคิดการทดลองด้วย Ripple Tank ซึ่งเป็นอุปกรณ์ที่ใช้สร้างคลื่นผิวน้ำและศึกษาพฤติกรรมของคลื่นผ่านการสังเกตแนวหน้าคลื่นและรูปแบบการซ้อนทับ

โปรแกรมต้องแสดงผลการคำนวณในรูปแบบภาพเคลื่อนไหวที่เปลี่ยนแปลงตามเวลา ผู้ใช้สามารถควบคุมพารามิเตอร์ได้ และสามารถเชื่อมโยงผลที่เห็นกับสมการและหลักการทางฟิสิกส์ได้

### 2.3 Educational Objectives

ผู้ใช้ควรสามารถ:

- อธิบายการเกิดคลื่นผิวน้ำและความสัมพันธ์ระหว่างแอมพลิจูด ความถี่ ความยาวคลื่น และอัตราเร็วคลื่น
- เปรียบเทียบการแทรกสอดเมื่อแหล่งกำเนิดมีเฟสตรงกันและเฟสตรงข้าม
- ระบุบริเวณเสริมกันและหักล้างกันจากแอมพลิจูดรวม
- อธิบายผลของอัตราส่วนความกว้างช่องเปิดต่อความยาวคลื่น \(d/\lambda\) ต่อการเลี้ยวเบน
- ทดลองเปลี่ยนค่าตัวแปรทีละตัวและเปรียบเทียบผล
- บันทึกผลการทดลองและอธิบายสิ่งที่สังเกตได้

---

## 3. Scope of the Application

### 3.1 Core Features — ต้องมี

#### A. Wave Animation

- แสดงคลื่นผิวน้ำเคลื่อนที่ตามเวลาอย่างต่อเนื่อง
- มีปุ่ม Play, Pause และ Reset
- รองรับการปรับความเร็วการเล่นหรือ time scale
- เมื่อเปลี่ยนพารามิเตอร์ รูปแบบคลื่นต้องเปลี่ยนตามค่าที่คำนวณได้
- การหยุด animation ต้องหยุดเวลาในแบบจำลอง ไม่ใช่เพียงหยุดการวาดภาพ
- รองรับการ resize หน้าจอโดยไม่ทำให้ตำแหน่งแหล่งกำเนิดหรือช่องเปิดผิดเพี้ยน

#### B. Amplitude Control

- ปรับแอมพลิจูดของคลื่นได้
- รองรับแอมพลิจูดแยกกันสำหรับแหล่งกำเนิดแต่ละแหล่ง หากเหมาะสมกับโหมดนั้น
- แสดงผลการซ้อนทับของคลื่นจากผลรวมเชิงตัวเลข
- แยกความหมายระหว่างแอมพลิจูดของแหล่งกำเนิดกับแอมพลิจูดรวม ณ จุดสังเกต

#### C. Frequency and Wavelength Control

- ปรับความถี่ \(f\) และความยาวคลื่น \(\lambda\) ได้
- แสดงอัตราเร็วคลื่น \(v\)
- แสดงความสัมพันธ์:

\[
v=f\lambda
\]

- ต้องกำหนดพฤติกรรมให้ชัดเจนเมื่อผู้ใช้เปลี่ยน \(f\) หรือ \(\lambda\):
  - **Fixed wave speed mode:** กำหนด \(v\) คงที่ แล้วคำนวณ \(\lambda=v/f\) เมื่อเปลี่ยนความถี่
  - **Independent parameter mode:** ให้ผู้ใช้กำหนด \(f\) และ \(\lambda\) เอง แล้วคำนวณ \(v=f\lambda\)
- ห้ามแสดงค่าพารามิเตอร์ที่ขัดแย้งกันโดยไม่แจ้งผู้ใช้
- UI ต้องระบุโหมดที่ใช้อยู่ให้ชัดเจน

#### D. Phase Difference Control

- ปรับความต่างเฟส \(\Delta\phi\) ได้ตั้งแต่ 0 ถึง 360 องศา
- มี preset อย่างน้อย:
  - 0° — เฟสตรงกัน
  - 180° — เฟสตรงข้าม
- ค่ามุมต้องถูกแปลงเป็นเรเดียนก่อนใช้ในสมการ:

\[
\phi_{\mathrm{rad}}=\phi_{\mathrm{deg}}\frac{\pi}{180}
\]

#### E. Interference Pattern

- แสดงแหล่งกำเนิดคลื่น 2 แหล่ง
- แสดงคลื่นจากแต่ละแหล่งและผลรวมของคลื่น
- แสดงแนวปฏิบัพ (Antinodal Lines) และแนวบัพ (Nodal Lines) โดยอ้างอิงแอมพลิจูดรวม
- มีตัวเลือกแสดง/ซ่อนแนวปฏิบัพ แนวบัพ และแนวหน้าคลื่น
- เมื่อปรับ phase difference หรือระยะห่างแหล่งกำเนิด รูปแบบการแทรกสอดต้องเปลี่ยนตามการคำนวณ
- ต้องแยกภาพคลื่นรายแหล่งออกจากภาพสนามคลื่นรวมได้

#### F. Diffraction

จำลองคลื่นที่เคลื่อนที่ผ่านช่องเปิด โดยผู้ใช้ปรับความกว้างช่องเปิด \(d\) และความยาวคลื่น \(\lambda\) ได้

ต้องรองรับกรณี:

| กรณี | เงื่อนไข | แนวโน้มที่ต้องสังเกต |
|---|---|---|
| ช่องเปิดกว้างมาก | \(d \gg \lambda\) | การเลี้ยวเบนโดยรวมมีน้อย คลื่นหลังช่องเปิดแผ่กระจายไม่มากเมื่อเทียบกับกรณีช่องแคบ |
| ช่องเปิดกว้างกว่าความยาวคลื่น | \(d > \lambda\) | มีการเลี้ยวเบนให้สังเกตได้ แต่ยังมีทิศทางการเคลื่อนที่ไปข้างหน้าเด่นชัด |
| ช่องเปิดใกล้เคียงความยาวคลื่น | \(d \approx \lambda\) | การแผ่กระจายของคลื่นหลังช่องเปิดเด่นชัด |
| ช่องเปิดแคบกว่าความยาวคลื่น | \(d < \lambda\) | คลื่นสามารถแผ่กระจายหลังช่องเปิดได้ แต่แอมพลิจูด/พลังงานที่ส่งผ่านขึ้นกับแบบจำลองและเงื่อนไขขอบเขต |

ข้อกำหนดเพิ่มเติม:

- แสดงค่า \(d\), \(\lambda\) และอัตราส่วน \(d/\lambda\)
- มี preset สำหรับทั้ง 4 กรณี
- แสดงผนังกั้นและช่องเปิดให้เข้าใจได้ชัดเจน
- แสดงคลื่นก่อนผ่านและหลังผ่านช่องเปิด
- รูปแบบคลื่นหลังช่องเปิดต้องเกิดจากการคำนวณ ไม่ใช่การวาดวงกลมตกแต่งโดยไม่สัมพันธ์กับ \(d/\lambda\)
- ห้ามอ้างว่าค่า \(d/\lambda\) เพียงค่าเดียวกำหนดมุมเลี้ยวเบนที่แน่นอนได้ในทุกสถานการณ์

#### G. Experiment Record

- บันทึกชื่อการทดลองหรือคำอธิบายสั้น ๆ ได้
- บันทึก mode และค่าพารามิเตอร์ที่ใช้
- บันทึกเวลา/วันที่ของการทดลอง
- บันทึกภาพผลลัพธ์จากพื้นที่จำลองได้ หาก browser รองรับ
- แสดงรายการผลการทดลองที่บันทึกไว้
- รองรับการเปรียบเทียบค่าทดลองอย่างน้อยในระดับข้อมูล
- ต้องแจ้งผู้ใช้หากการบันทึกข้อมูลหรือภาพไม่สำเร็จ
- หากใช้ Local Storage ให้ระบุชัดว่าข้อมูลถูกเก็บไว้ใน browser เครื่องนั้น ไม่ใช่ cloud

### 3.2 Optional / Future Enhancements

ทำเฉพาะหลัง Core Features ทำงานถูกต้องแล้ว:

- การจำลองคลื่นสะท้อนจากขอบเขต
- การเปลี่ยนความลึกของน้ำและอัตราเร็วคลื่น
- การแสดงกราฟ displacement ตามตำแหน่ง
- การแสดงกราฟ displacement ตามเวลา ณ จุดที่ผู้ใช้เลือก
- การวัดระยะระหว่างแนวหน้าคลื่น
- การ export ผลการทดลองเป็น CSV หรือ JSON
- แบบทดสอบ/คำถามท้ายการทดลอง
- โหมดเปรียบเทียบสองชุดพารามิเตอร์พร้อมกัน

ห้ามให้ optional features ทำให้การพัฒนา core simulation ล่าช้าหรือทำให้แบบจำลองหลักซับซ้อนโดยไม่จำเป็น

### 3.3 Out of Scope

เว้นแต่ผู้ใช้สั่งเพิ่มอย่างชัดเจน:

- การจำลองของไหล 3 มิติเต็มรูปแบบ
- การจำลอง Navier–Stokes แบบสมบูรณ์
- การจำลองความปั่นป่วนและการแตกกระเซ็นของน้ำ
- การจำลองภาพถ่าย Ripple Tank จริงด้วย computer vision
- การอ้างว่าโปรแกรมแทนการทดลองจริงได้ทุกประการ

---

## 4. Physics Model — หลักการและสมการที่ต้องใช้

> ส่วนนี้เป็นข้อกำหนดสำคัญที่สุดด้านความถูกต้องของโปรแกรม หากจะเปลี่ยนสมการหรือสมมติฐาน ต้องบันทึกเหตุผลและผลกระทบใน `docs/physics-model.md`

### 4.1 Basic Wave Quantities

กำหนดตัวแปร:

| สัญลักษณ์ | ความหมาย | หน่วย SI |
|---|---|---|
| \(A\) | แอมพลิจูด | m |
| \(f\) | ความถี่ | Hz |
| \(T\) | คาบ | s |
| \(\lambda\) | ความยาวคลื่น | m |
| \(v\) | อัตราเร็วคลื่น | m/s |
| \(\omega\) | ความถี่เชิงมุม | rad/s |
| \(k\) | เลขคลื่น | rad/m |
| \(t\) | เวลา | s |
| \(r\) | ระยะจากแหล่งกำเนิด | m |
| \(\phi\) | เฟสเริ่มต้น | rad |
| \(d\) | ความกว้างช่องเปิด | m |

สมการพื้นฐาน:

\[
T=\frac{1}{f}
\]

\[
v=f\lambda
\]

\[
\omega=2\pi f
\]

\[
k=\frac{2\pi}{\lambda}
\]

### 4.2 Traveling Wave from a Point Source

สำหรับการแสดงคลื่นผิวน้ำแบบฮาร์มอนิกจากแหล่งกำเนิดจุด สามารถใช้แบบจำลองพื้นฐาน:

\[
\eta(r,t)=A\cos(kr-\omega t+\phi)
\]

โดย \(r\) คือระยะจากแหล่งกำเนิดถึงตำแหน่งที่พิจารณา

แบบจำลองนี้เหมาะสำหรับการศึกษาแนวหน้าคลื่นและการซ้อนทับในระดับการเรียนการสอน แต่การใช้แอมพลิจูดคงที่ทุกระยะเป็นการประมาณ ไม่ได้จำลองการกระจายพลังงานและการสูญเสียจริงทั้งหมด

หากต้องการให้แอมพลิจูดลดลงตามระยะ อาจเพิ่ม attenuation model เช่น:

\[
A(r)=A_0 e^{-\alpha r}
\]

หรือแบบจำลองการลดทอนที่เหมาะกับแหล่งกำเนิดและเรขาคณิตของระบบ โดยต้องระบุว่าเป็นการประมาณและอธิบายความหมายของพารามิเตอร์ \(\alpha\)

ห้ามเพิ่ม attenuation โดยไม่มีเหตุผลทางฟิสิกส์หรือไม่เปิดเผยต่อผู้ใช้

### 4.3 Interference from Two Coherent Sources

แหล่งกำเนิดอาพันธ์ (Coherent Sources) ต้องมีความถี่เท่ากัน และมีความต่างเฟสคงที่

กำหนดระยะจากแหล่งกำเนิดแต่ละจุด:

\[
r_1=\sqrt{(x-x_1)^2+(y-y_1)^2}
\]

\[
r_2=\sqrt{(x-x_2)^2+(y-y_2)^2}
\]

คลื่นจากแหล่งกำเนิดที่ 1:

\[
\eta_1(x,y,t)=A_1\cos(kr_1-\omega t+\phi_1)
\]

คลื่นจากแหล่งกำเนิดที่ 2:

\[
\eta_2(x,y,t)=A_2\cos(kr_2-\omega t+\phi_2)
\]

แอมพลิจูดการกระจัดรวม:

\[
\eta_{\mathrm{total}}(x,y,t)=\eta_1(x,y,t)+\eta_2(x,y,t)
\]

ความต่างเฟสของแหล่งกำเนิด:

\[
\Delta\phi=\phi_2-\phi_1
\]

กรณีสำคัญ:

- In Phase: \(\Delta\phi=0\) หรือมุมที่เทียบเท่ากัน modulo \(2\pi\)
- Out of Phase: \(\Delta\phi=\pi\) หรือ 180° modulo \(2\pi\)

สำหรับแหล่งกำเนิดสองแหล่งที่มีแอมพลิจูดเท่ากันและใช้แบบจำลองคลื่นระนาบเฉพาะบริเวณ เงื่อนไขการเสริมกัน/หักล้างสามารถอธิบายด้วยผลต่างทางเดินคลื่นร่วมกับความต่างเฟสเริ่มต้นได้ อย่างไรก็ตาม การระบุแนวปฏิบัพและแนวบัพในโปรแกรมควรอ้างอิง **แอมพลิจูดของผลรวม** ไม่ใช่ดูสีหรือเส้นคลื่นจากภาพเพียงอย่างเดียว

แนวทางคำนวณสำหรับแหล่งกำเนิดสองแหล่งที่มีความถี่เดียวกัน:

- คำนวณสนามรวมตามเวลาเพื่อสร้าง animation
- หากต้องการแสดงแผนที่แอมพลิจูดสูงสุดตามตำแหน่ง ให้คำนวณ phasor resultant:

\[
A_{\mathrm{resultant}}(x,y)=
\sqrt{
(A_1\cos\theta_1+A_2\cos\theta_2)^2+
(A_1\sin\theta_1+A_2\sin\theta_2)^2
}
\]

โดย \(\theta_i=kr_i+\phi_i\)

- ใช้ amplitude map นี้เป็นฐานในการระบุบริเวณเสริมกันและหักล้างกัน
- กำหนด tolerance สำหรับการจัดประเภทแนวบัพ/ปฏิบัพ และให้ผู้ใช้ปรับหรือดูเกณฑ์ได้
- ห้ามเรียกทุกบริเวณที่มีค่าแอมพลิจูดต่ำว่าเป็นแนวบัพโดยไม่มี threshold ที่ระบุ

### 4.4 Diffraction Through a Single Aperture

การเลี้ยวเบนเป็นการแผ่กระจายของคลื่นเมื่อผ่านช่องเปิดหรือผ่านขอบสิ่งกีดขวาง

พารามิเตอร์หลัก:

\[
\rho=\frac{d}{\lambda}
\]

โดย \(d\) คือความกว้างช่องเปิด และ \(\lambda\) คือความยาวคลื่น

ค่า \(\rho\) ใช้เปรียบเทียบขนาดช่องเปิดกับความยาวคลื่นเพื่อศึกษาความเด่นชัดของการเลี้ยวเบน ไม่ใช่สมการสำหรับคำนวณมุมเลี้ยวเบนที่แน่นอนโดยตรงในทุกกรณี

#### Recommended simulation approach: Huygens–Fresnel approximation

จำลองช่องเปิดเป็นชุดของจุดกำเนิดย่อย (Secondary Sources) ที่อยู่บนช่วงช่องเปิด แต่ละจุดส่งคลื่นออกไป และสนามคลื่นหลังช่องเปิดคำนวณจากผลรวมของคลื่นย่อย:

\[
\eta(x,y,t)\approx
\sum_{j=1}^{N}
w_j A_j
\cos(kr_j-\omega t+\phi_j)
\]

โดย:

- \(N\) คือจำนวนจุดย่อยที่กระจายอยู่บนช่องเปิด
- \(w_j\) คือน้ำหนักของจุดย่อย ซึ่งอาจเท่ากันในแบบจำลองพื้นฐาน
- \(r_j\) คือระยะจากจุดย่อยที่ \(j\) ไปยังจุดสังเกต
- \(A_j\) คือแอมพลิจูดของจุดย่อย
- ต้องกำหนดวิธี normalize ผลรวมเพื่อไม่ให้แอมพลิจูดเพิ่มขึ้นตามจำนวน sample อย่างผิดธรรมชาติ

ข้อกำหนด:

- คลื่นก่อนช่องเปิดและผนังกั้นต้องแสดงอย่างสมเหตุสมผล
- จุดย่อยต้องมีตำแหน่งอยู่ภายในช่องเปิดเท่านั้น
- การคำนวณหลังช่องเปิดต้องใช้ผลรวมเชิงเฟสของคลื่นย่อย
- พิจารณา attenuation/weighting ตามระยะอย่างเหมาะสม และระบุสมมติฐาน
- ป้องกันการคำนวณซ้ำที่ไม่จำเป็นด้วยการ cache ค่าระยะหรือ geometry ที่ไม่เปลี่ยน
- ห้ามใช้การวาดวงกลมหลังช่องเปิดแบบ hard-coded แล้วอ้างว่าเป็นผล simulation

#### Alternative: Numerical wave equation

หากพัฒนา solver เชิงตัวเลขสำหรับสมการคลื่น 2 มิติ ให้ใช้รูปแบบ:

\[
\frac{\partial^2 \eta}{\partial t^2}
=c^2\left(
\frac{\partial^2\eta}{\partial x^2}
+\frac{\partial^2\eta}{\partial y^2}
\right)
\]

ต้องกำหนด:

- spatial grid \(\Delta x,\Delta y\)
- time step \(\Delta t\)
- initial condition
- boundary condition
- stability condition ของ numerical scheme
- การจัดการขอบเขตและสิ่งกีดขวาง

สำหรับ explicit finite-difference scheme ต้องตรวจสอบ Courant stability condition ก่อนใช้งาน ตัวอย่างบน grid สี่เหลี่ยมที่มี \(\Delta x=\Delta y\):

\[
\frac{c\Delta t}{\Delta x}\leq\frac{1}{\sqrt{2}}
\]

หาก grid ไม่เป็นสี่เหลี่ยม ต้องใช้เงื่อนไขที่สอดคล้องกับ \(\Delta x\) และ \(\Delta y\) จริง

**ห้ามนำสมการแบบ Huygens–Fresnel และ numerical wave equation มาปะปนกันโดยไม่อธิบายว่าเป็นคนละวิธีจำลอง**

### 4.5 Water Wave Speed and Depth

คลื่นผิวน้ำจริงมีความสัมพันธ์ระหว่างอัตราเร็ว ความถี่ ความยาวคลื่น และความลึกของน้ำที่ขึ้นกับระบอบของคลื่น

สำหรับคลื่นน้ำตื้น (shallow-water approximation) สามารถใช้:

\[
v\approx\sqrt{gh}
\]

โดย \(g\) คือความเร่งเนื่องจากแรงโน้มถ่วง และ \(h\) คือความลึกของน้ำ

สมการนี้ใช้ได้ภายใต้สมมติฐานคลื่นน้ำตื้น ไม่ควรนำไปใช้กับทุกความลึกโดยไม่มีเงื่อนไข

หากเวอร์ชันแรกยังไม่จำลองความลึกของน้ำ ให้กำหนด \(v\) เป็นค่าควบคุมของแบบจำลองและระบุชัดว่าเป็นการจำลองแบบอัตราเร็วคงที่ ไม่ต้องแสดงว่าคำนวณจากความลึกจริง

### 4.6 Physical Model Limitations

โปรแกรมเป็นแบบจำลองเพื่อการเรียนรู้ ไม่ใช่การจำลองของไหลสมบูรณ์แบบ ต้องระบุข้อจำกัดที่เกี่ยวข้อง เช่น:

- ไม่จำลองการไหลวนและความหนืดของน้ำอย่างละเอียด
- ไม่จำลองการสูญเสียพลังงานจริงทุกกลไก
- รูปแบบคลื่นอาจเป็นการประมาณแบบฮาร์มอนิก
- แบบจำลองจุดกำเนิดย่อยเป็นการประมาณการเลี้ยวเบน
- ขอบเขตและการสะท้อนอาจไม่ถูกจำลอง หากยังไม่ได้ implement
- ค่าที่แสดงเป็นผลจากสมมติฐานของแบบจำลอง ไม่ใช่ผลการวัดจาก Ripple Tank จริง

---

## 5. Technical Stack and Architecture

### 5.1 Required Stack

ใช้เทคโนโลยีที่เรียบง่าย เหมาะกับโปรแกรมจำลองที่ทำงานบน Browser:

- **Frontend:** HTML5
- **Styling:** CSS3
- **Application Logic:** Vanilla JavaScript (ES Modules)
- **Visualization:** Canvas API เป็นตัวเลือกหลักสำหรับสนามคลื่นแบบ pixel/grid; SVG ใช้กับ overlay, labels, guides หรือ control diagram
- **Animation:** `requestAnimationFrame`
- **Physics Calculation:** JavaScript modules
- **Optional numerical analysis:** Python + NumPy สำหรับทดลอง algorithm, ตรวจสอบผล หรือสร้าง reference data เท่านั้น หากจำเป็น
- **Version Control:** Git + GitHub
- **Deployment:** GitHub Pages หรือ Vercel สำหรับ static web application

### 5.2 Technology Selection Rules

- เริ่มจาก HTML/CSS/JavaScript โดยไม่เพิ่ม framework หากยังไม่มีเหตุผลชัดเจน
- ห้ามนำ Next.js, React, PostgreSQL, Drizzle ORM, Docker หรือระบบ authentication จากเอกสารโครงการเดิมมาใช้โดยอัตโนมัติ เพราะไม่ใช่ requirement ของโครงงานนี้
- หากมีเหตุผลต้องใช้ framework หรือ backend ให้เขียนเหตุผลและผลกระทบลง `docs/architecture.md` ก่อน
- หากไม่มีการเก็บข้อมูลบน server ไม่จำเป็นต้องสร้าง backend หรือ database
- Experiment Record ในเวอร์ชันพื้นฐานสามารถเก็บใน Local Storage หรือดาวน์โหลดเป็นไฟล์ได้ โดยต้องแจ้งขอบเขตการจัดเก็บให้ผู้ใช้ทราบ
- ห้ามเพิ่ม dependency ขนาดใหญ่เพื่อทำงานที่ Vanilla JavaScript ทำได้อย่างเหมาะสม

### 5.3 Suggested Project Structure

```text
project-root/
├── index.html
├── README.md
├── AGENTS.md
├── assets/
│   ├── icons/
│   └── images/
├── src/
│   ├── main.js
│   ├── app/
│   │   ├── state.js
│   │   ├── controls.js
│   │   └── experiment-record.js
│   ├── physics/
│   │   ├── wave-equations.js
│   │   ├── interference.js
│   │   ├── diffraction.js
│   │   └── wave-utils.js
│   ├── visualization/
│   │   ├── canvas-renderer.js
│   │   ├── color-mapping.js
│   │   └── overlays.js
│   └── utils/
│       ├── validation.js
│       └── export.js
├── styles/
│   ├── main.css
│   ├── layout.css
│   ├── controls.css
│   └── visualization.css
├── tests/
│   ├── physics/
│   └── app/
└── docs/
    ├── requirements.md
    ├── physics-model.md
    ├── architecture.md
    ├── implementation-plan.md
    └── tasks.md
```

โครงสร้างนี้เป็นข้อเสนอเริ่มต้น สามารถปรับได้เมื่อมีเหตุผลด้านความเหมาะสม แต่ต้องรักษาการแยก Physics Calculation, Visualization, UI และ State Management ออกจากกัน

### 5.4 Architecture Responsibilities

1. **UI Layer**
   - รับค่าจากผู้ใช้
   - แสดงค่าพารามิเตอร์และคำอธิบาย
   - ส่งค่าที่ผ่าน validation ไปยัง application state

2. **Application State**
   - เก็บ mode, parameters, playback state และ experiment records
   - เป็นแหล่งข้อมูลหลักของ UI และ renderer
   - ป้องกันค่าที่ขัดแย้งหรืออยู่นอกช่วง

3. **Physics Engine**
   - คำนวณคลื่นจากสมการ
   - คำนวณสนามรวมและ amplitude map
   - คำนวณ diffraction field
   - ไม่ผูกกับ DOM หรือ Canvas

4. **Visualization Engine**
   - แปลงผลคำนวณเป็นสี/ความสว่าง/เส้น contour
   - วาดภาพลง Canvas
   - ไม่เป็นผู้กำหนดสมการทางฟิสิกส์เอง

5. **Animation Controller**
   - ใช้ `requestAnimationFrame`
   - ควบคุม simulation time
   - รองรับ play, pause, reset และ speed control
   - แยกเวลา simulation ออกจาก wall-clock time

6. **Experiment Record Module**
   - เก็บ snapshot ของค่าพารามิเตอร์
   - บันทึกภาพหรือข้อมูลผลลัพธ์
   - รองรับ export และ import หากมีการพัฒนา

---

## 6. Animation and Visualization Standards

### 6.1 Time-based Animation

- ใช้ `requestAnimationFrame` ไม่ใช้ `setInterval` เป็นกลไกหลักของ animation
- คำนวณเวลาโดยใช้ timestamp หรือ delta time เพื่อให้ความเร็วไม่ขึ้นกับ frame rate
- กำหนด simulation time \(t\) อย่างชัดเจน
- เมื่อ pause ต้องคงค่า \(t\) ไว้
- เมื่อ resume ให้เคลื่อนต่อจากเวลาเดิม
- Reset ต้องคืน simulation time และ state ตามค่าเริ่มต้น
- จำกัด delta time ที่ผิดปกติหลัง tab กลับมาทำงาน เพื่อป้องกัน animation กระโดด
- หลีกเลี่ยงการสร้าง object หรือ array ขนาดใหญ่ซ้ำทุก frame

### 6.2 Visualization Meaning

ต้องมี legend หรือคำอธิบายสีที่สื่อความหมาย:

- ค่าบวก/ยอดคลื่น
- ค่าลบ/ท้องคลื่น
- ค่าศูนย์/ระดับสมดุล
- แอมพลิจูดรวม หรือ amplitude envelope
- แนวบัพและแนวปฏิบัพ

ห้ามใช้สีเดียวกันแทนข้อมูลคนละชนิดโดยไม่มีคำอธิบาย

ผู้ใช้ควรเลือก visualization mode ได้ตามความเหมาะสม เช่น:

- Wave Height / Instantaneous Displacement
- Amplitude / Amplitude Envelope
- Wavefront Contours
- Interference Nodes and Antinodes

หากแสดงเพียงแนวหน้าคลื่นเป็นเส้น ต้องระบุว่าเป็น wavefront representation ไม่ใช่ภาพระดับความสูงของผิวน้ำจริง

### 6.3 Performance

- ใช้ Canvas สำหรับการ render สนามคลื่นจำนวนมาก
- คำนวณเฉพาะพื้นที่ที่จำเป็น
- แยกการคำนวณ geometry ที่ไม่เปลี่ยนจากการคำนวณที่เปลี่ยนตามเวลา
- ใช้ offscreen buffer หรือ typed arrays เมื่อเหมาะสม
- ปรับ resolution ของ simulation แยกจากขนาด Canvas ได้
- รองรับอุปกรณ์ทั่วไปโดยมี quality/performance setting
- ห้ามทำให้ UI controls ค้างเพราะคำนวณทุก pixel ด้วย algorithm ที่หนักเกินไปโดยไม่จำเป็น
- พิจารณา Web Worker เมื่อ profiling แสดงว่าการคำนวณหนักจนรบกวน UI; อย่าเพิ่มก่อนมีหลักฐานว่าจำเป็น

### 6.4 Accessibility and Responsive Design

- ใช้งานได้ทั้ง desktop และ tablet; mobile ควรใช้งานส่วนควบคุมหลักได้
- ปุ่มและ slider ต้องมี label
- มีค่าตัวเลขแสดงข้าง slider
- ไม่ใช้สีเป็นช่องทางสื่อความหมายเพียงอย่างเดียว
- รองรับ keyboard focus
- ใช้ contrast ที่อ่านง่าย
- เคารพ `prefers-reduced-motion` โดยเสนอให้ลด/หยุด animation ได้

---

## 7. UI/UX Requirements

### 7.1 Main Layout

แนะนำให้แบ่งหน้าจอเป็น:

1. **Header**
   - ชื่อโครงงาน
   - คำอธิบายสั้น
   - ปุ่มคู่มือ/เกี่ยวกับแบบจำลอง

2. **Experiment Mode Selector**
   - Interference
   - Diffraction

3. **Simulation Canvas**
   - พื้นที่แสดงคลื่น
   - แสดงแหล่งกำเนิด/ผนังกั้น/ช่องเปิด
   - แสดง legend และ scale ตามความเหมาะสม

4. **Control Panel**
   - sliders, number inputs, presets
   - play/pause/reset
   - display toggles

5. **Physics Information Panel**
   - สมการที่ใช้
   - ค่าพารามิเตอร์ปัจจุบัน
   - คำอธิบายผลที่ควรสังเกต
   - ข้อจำกัดของแบบจำลอง

6. **Experiment Record**
   - บันทึกชุดค่าทดลอง
   - ดู/ลบ/เปรียบเทียบ/ส่งออกข้อมูลตามฟีเจอร์ที่รองรับ

### 7.2 Interference Controls

อย่างน้อยต้องมี:

- Amplitude \(A\)
- Frequency \(f\)
- Wavelength \(\lambda\) หรือ Wave speed \(v\) ตามโหมดที่เลือก
- Source separation
- Phase difference \(\Delta\phi\)
- Playback speed
- Display toggles: individual waves, resultant wave, nodes, antinodes, wavefronts

### 7.3 Diffraction Controls

อย่างน้อยต้องมี:

- Amplitude \(A\)
- Frequency \(f\)
- Wavelength \(\lambda\)
- Aperture width \(d\)
- \(d/\lambda\) display
- Presets สำหรับ 4 กรณี
- Playback speed
- Display toggles: incident wave, aperture, transmitted wave, wavefronts

### 7.4 UX Rules

- เมื่อเปลี่ยนค่า ต้องอัปเดต simulation โดยไม่ต้อง reload หน้า
- มีปุ่ม Reset Parameters
- แสดงหน่วยของค่าทุกตัว
- มีค่าขอบเขตต่ำสุด/สูงสุดของ slider อย่างสมเหตุสมผล
- ถ้าค่าที่ผู้ใช้กรอกไม่ถูกต้อง ต้องแจ้งเหตุผลและไม่ส่งค่า invalid ไปยัง Physics Engine
- มี preset เพื่อให้ผู้เริ่มต้นทดลองได้ทันที
- ไม่ใส่ control จำนวนมากจนผู้ใช้สับสน; จัดกลุ่มตามความหมายทางฟิสิกส์

---

## 8. Coding Standards

### 8.1 General Rules

- ใช้ JavaScript ES Modules และเขียนโค้ดให้แยกหน้าที่
- ใช้ `const` เป็นค่าเริ่มต้น และใช้ `let` เมื่อจำเป็น
- หลีกเลี่ยง global mutable state
- หลีกเลี่ยง magic numbers; ค่าคงที่สำคัญต้องตั้งชื่อและอธิบายหน่วย
- ตั้งชื่อ function/variable ให้สื่อความหมาย
- ใช้ JSDoc กับฟังก์ชันคำนวณฟิสิกส์ที่สำคัญ โดยระบุหน่วยและรูปแบบข้อมูล
- ห้ามรวม UI, physics, renderer และ storage ไว้ในไฟล์เดียวเมื่อระบบเริ่มมีความซับซ้อน
- ห้ามใช้ `eval`
- ห้ามกลืน error เงียบ ๆ
- ห้ามทิ้ง debug logs ใน production
- Comment ต้องอธิบายเหตุผลหรือข้อจำกัด ไม่ใช่แปลโค้ดทีละบรรทัด

### 8.2 Units and Naming

- ใช้หน่วย SI ภายใน Physics Engine
- ชื่อ variable ต้องบ่งชี้หน่วยเมื่อมีโอกาสสับสน เช่น `frequencyHz`, `wavelengthM`, `timeSeconds`, `phaseRadians`
- UI สามารถแสดงหน่วยที่เหมาะกับการเรียนรู้ แต่ต้องแปลงหน่วยอย่างถูกต้อง
- มุมที่ UI รับเป็น degree ต้องแปลงเป็น radian ก่อนคำนวณ
- ห้ามผสม pixel กับ meter โดยไม่มี coordinate transform ที่ชัดเจน

### 8.3 Coordinate System

กำหนดระบบพิกัดฟิสิกส์แยกจากพิกัด Canvas:

- Physics coordinates ใช้หน่วยเมตร
- Canvas coordinates ใช้หน่วย pixel
- สร้าง transform ระหว่างสองระบบอย่างชัดเจน
- การ resize Canvas ต้องไม่เปลี่ยนค่าทางฟิสิกส์
- ระบุ origin และทิศทางแกนให้ชัดเจน

### 8.4 Validation

ตรวจสอบอย่างน้อย:

- \(A \geq 0\)
- \(f > 0\)
- \(\lambda > 0\)
- \(v > 0\)
- \(d > 0\)
- source separation ต้องไม่ติดลบ
- phase difference ต้องถูก normalize หรือจำกัดช่วง 0–360°
- จำนวน source samples ต้องเป็นจำนวนเต็มบวกและมีขอบเขต
- ค่า numeric ทุกตัวต้องเป็น finite number
- ป้องกัน division by zero และ NaN/Infinity

---

## 9. Testing and Verification

### 9.1 Physics Unit Tests

ต้องมี tests สำหรับ:

#### Basic wave

- \(T=1/f\)
- \(\omega=2\pi f\)
- \(k=2\pi/\lambda\)
- \(v=f\lambda\)
- ตรวจหน่วยและค่าขอบเขต

#### Interference

- แหล่งกำเนิดเฟสตรงกันและแอมพลิจูดเท่ากัน ต้องเสริมกันที่จุดซึ่งมีผลต่างทางเดินเป็นจำนวนเต็มเท่าของ \(\lambda\) ตามเงื่อนไขที่สอดคล้อง
- กรณีเฟสตรงข้าม ต้องให้ผลการเสริม/หักล้างเปลี่ยนไปตามความต่างเฟส
- เมื่อ \(A_1=A_2\) และเฟสหักล้างกันสมบูรณ์ ณ จุดที่มีระยะทางเท่ากัน ผลรวมต้องเป็นศูนย์
- ผลรวมสนามต้องเท่ากับผลรวมของคลื่นรายแหล่งกำเนิด
- phase conversion degree/radian ต้องถูกต้อง

#### Diffraction

- ตรวจสอบว่า sample points อยู่ภายในช่องเปิด
- ช่องเปิดที่กว้างขึ้นต้องทำให้ geometry ของ secondary sources เปลี่ยนตามจริง
- ค่า \(d/\lambda\) ต้องคำนวณถูกต้อง
- ผลลัพธ์ต้องเป็น finite values
- การเปลี่ยนจำนวน samples ต้องไม่ทำให้ amplitude scale เปลี่ยนอย่างผิดธรรมชาติ (ตรวจ normalization)
- ทดสอบ limiting cases และเปรียบเทียบแนวโน้มกับทฤษฎี/ข้อมูลอ้างอิงที่ระบุไว้ใน `docs/physics-model.md`

#### Numerical solver (ถ้ามี)

- ตรวจสอบ Courant condition
- ทดสอบ propagation ในกรณีง่ายที่มีคำตอบอ้างอิง
- ตรวจสอบ boundary condition
- ตรวจสอบว่าไม่มีค่าระเบิดเป็น NaN/Infinity หรือไม่เสถียร

### 9.2 UI and Integration Tests

- เปลี่ยน mode ได้
- slider และ number input sync กัน
- Play/Pause/Reset ทำงานถูกต้อง
- parameter change อัปเดต simulation
- preset ทั้ง 4 diffraction cases ใส่ค่าถูกต้อง
- experiment record บันทึกและเรียกคืนได้
- export ทำงานได้ หากมีฟีเจอร์นี้
- resize แล้ว Canvas ไม่เพี้ยน
- reduced motion setting ทำงาน

### 9.3 Manual Verification

ก่อนส่งงานต้องทดลองด้วย browser จริงอย่างน้อย:

- Interference: 0°, 180° และค่ากลาง เช่น 90°
- Diffraction: \(d\gg\lambda\), \(d>\lambda\), \(d\approx\lambda\), \(d<\lambda\)
- เปลี่ยนความถี่และความยาวคลื่น
- เปลี่ยนแอมพลิจูด
- pause/resume/reset
- resize browser
- ทดสอบค่าต่ำสุดและสูงสุด
- ตรวจว่าภาพเคลื่อนไหวสัมพันธ์กับ simulation time และค่าที่ปรับ

### 9.4 Definition of Done

ห้ามรายงานว่า feature เสร็จเพียงเพราะหน้าเว็บแสดงผลได้ ต้องผ่านทั้งหมดที่เกี่ยวข้อง:

- [ ] สมการและสมมติฐานถูกบันทึก
- [ ] ค่าที่ใช้คำนวณผ่าน validation
- [ ] ผลลัพธ์คำนวณจาก Physics Engine
- [ ] Visualization แสดงผลจากค่าคำนวณจริง
- [ ] Animation เคลื่อนที่ตาม simulation time
- [ ] UI controls ทำงานจริง
- [ ] มี tests ที่เหมาะสม
- [ ] ทดสอบใน browser แล้ว
- [ ] อธิบายข้อจำกัดของแบบจำลอง
- [ ] อัปเดต `docs/tasks.md` และเอกสารที่เกี่ยวข้อง

หากบางข้อยังไม่ผ่าน ให้รายงานสถานะเป็น **Partially Complete** พร้อมระบุสิ่งที่ยังขาด ห้ามกล่าวอ้างว่าเสร็จสมบูรณ์

---

## 10. Performance and Reliability

- เป้าหมายคือ animation ลื่นไหลบนอุปกรณ์ทั่วไป โดยไม่กำหนด frame rate ที่รับประกันหากยังไม่ได้ benchmark
- แยก simulation resolution และ render resolution
- ลดการคำนวณที่ไม่จำเป็นในแต่ละ frame
- Cache geometry ที่ไม่เปลี่ยนเมื่อเวลาเดิน
- จำกัดจำนวน secondary sources ตาม performance ที่วัดได้
- มี fallback quality setting หากอุปกรณ์ประมวลผลไม่ทัน
- ไม่ปล่อยให้ error ในการ render ทำให้ controls ทั้งหมดหยุดทำงาน
- เมื่อเปลี่ยน mode ให้ reset/initialize state ที่เกี่ยวข้องอย่างปลอดภัย
- ป้องกัน animation loop ซ้ำหลายชุดเมื่อ reinitialize

---

## 11. Documentation Requirements

สร้างและดูแลเอกสารดังนี้:

### `README.md`

ต้องมี:
- ชื่อและวัตถุประสงค์โครงงาน
- ภาพรวมความสามารถ
- วิธีเปิดใช้งานในเครื่อง
- วิธี deploy
- วิธีใช้งานโหมด Interference และ Diffraction
- ข้อจำกัดสำคัญของแบบจำลอง

### `docs/requirements.md`

บันทึก:
- Functional requirements
- Non-functional requirements
- Core scope / future scope
- Acceptance criteria

### `docs/physics-model.md`

บันทึก:
- สมการที่ใช้
- คำอธิบายตัวแปรและหน่วย
- สมมติฐาน
- วิธีคำนวณ interference
- วิธีคำนวณ diffraction
- threshold สำหรับ node/antinode
- ข้อจำกัดและแหล่งอ้างอิงทางวิทยาศาสตร์

### `docs/architecture.md`

บันทึก:
- Tech stack
- Module responsibilities
- Data flow
- Coordinate transform
- Animation lifecycle
- เหตุผลของการเลือก Canvas/SVG

### `docs/implementation-plan.md`

แบ่งงานเป็นระยะ พร้อม dependency และเกณฑ์ตรวจรับ

### `docs/tasks.md`

ใช้ checklist `[ ]` และ `[x]` เพื่อบันทึกความคืบหน้า ห้ามทำเครื่องหมายเสร็จหากยังไม่ได้ตรวจสอบจริง

---

## 12. Development Workflow for AI Agents

ทุกครั้งที่ได้รับงาน ให้ทำตามลำดับ:

1. อ่าน `AGENTS.md` และเอกสารที่เกี่ยวข้องกับงาน
2. ตรวจสอบโครงสร้าง repository และไฟล์ที่มีอยู่ก่อนแก้ไข
3. ระบุเป้าหมายและ acceptance criteria ของงาน
4. ตรวจสอบผลกระทบต่อ physics model, architecture และ UI
5. เสนอแผนสั้น ๆ ก่อนทำงานที่มีผลกระทบกว้างหรือเปลี่ยนโครงสร้าง
6. Implement โดยแก้เฉพาะส่วนที่จำเป็น
7. เพิ่มหรือแก้ tests
8. รัน tests และตรวจผลจริง
9. ตรวจการแสดงผลใน browser หากเป็นงาน visualization/UI
10. อัปเดตเอกสารและ task checklist
11. สรุปไฟล์ที่แก้ สิ่งที่ทำ ผลทดสอบ และข้อจำกัดที่ยังเหลือ

### Rules for Safe Changes

- ห้ามลบหรือเขียนทับไฟล์เดิมโดยไม่ตรวจสอบเนื้อหา
- ห้ามเปลี่ยน architecture ทั้งระบบเพียงเพื่อแก้ปัญหาเล็ก
- ห้ามเปลี่ยนสมการหรือ parameter semantics โดยไม่อัปเดต physics documentation และ tests
- ห้ามเพิ่ม dependency โดยไม่อธิบายเหตุผล
- หากไม่แน่ใจในหลักการฟิสิกส์ ให้หยุดและระบุสิ่งที่ต้องตรวจสอบ แทนการสร้างสมการขึ้นเอง
- หาก requirement ไม่ชัด ให้ถามคำถามที่จำเป็นเพียงข้อเดียว หรือเลือกค่าเริ่มต้นที่ปลอดภัยพร้อมบันทึกว่าเป็น assumption
- ห้ามอ้างว่าได้รัน test, benchmark หรือ browser verification หากไม่ได้รันจริง

### Agent Handoff

เมื่อส่งต่องานให้ agent อื่น ต้องระบุ:

- สิ่งที่ต้องการให้ทำ
- ไฟล์ที่เกี่ยวข้อง
- ข้อกำหนดทางฟิสิกส์ที่ต้องรักษา
- acceptance criteria
- tests ที่ต้องรัน
- สิ่งที่ห้ามเปลี่ยน

---

## 13. Non-Negotiable Rules

1. **Physics first:** ความถูกต้องทางฟิสิกส์สำคัญกว่าความสวยงามของ animation
2. **Real time-based simulation:** ภาพเคลื่อนไหวต้องสัมพันธ์กับเวลาและสมการ ไม่ใช่ภาพตกแต่ง
3. **No fake diffraction:** ห้ามวาดคลื่นหลังช่องเปิดแบบ hard-coded แล้วเรียกว่า simulation
4. **Correct superposition:** สนามคลื่นรวมต้องมาจากผลรวมของการกระจัด/phasor ตามแบบจำลอง
5. **Coherent sources:** แหล่งกำเนิดอาพันธ์ต้องมีความถี่เท่ากันและความต่างเฟสคงที่
6. **Explicit assumptions:** ทุก approximation ที่มีผลต่อผลลัพธ์ต้องระบุ
7. **Consistent units:** Physics Engine ใช้หน่วย SI และแปลงเป็น pixel เฉพาะตอน render
8. **No unsupported claims:** ห้ามอ้างว่าเป็นการจำลอง Ripple Tank จริงอย่างสมบูรณ์
9. **Test before done:** ต้องมีหลักฐานการทดสอบก่อนปิดงาน
10. **Keep docs in sync:** เมื่อ behavior, physics หรือ architecture เปลี่ยน ต้องอัปเดตเอกสาร

---

## 14. Initial Implementation Roadmap

พัฒนาเป็นลำดับเพื่อควบคุมความเสี่ยง:

### Phase 1 — Project Foundation

- [ ] ตรวจสอบ repository และกำหนดโครงสร้าง
- [ ] สร้าง HTML/CSS/JavaScript entry point
- [ ] สร้าง responsive layout เบื้องต้น
- [ ] สร้าง Canvas coordinate transform
- [ ] สร้าง state และ input validation
- [ ] สร้างเอกสาร requirements/physics/architecture

**Exit criteria:** เปิดหน้าเว็บได้ controls แสดงผลถูกต้อง และ Canvas coordinate system ผ่านการทดสอบ

### Phase 2 — Basic Traveling Wave

- [ ] implement wave equations
- [ ] แสดงคลื่นจาก point source เดี่ยว
- [ ] implement time-based animation
- [ ] play/pause/reset
- [ ] amplitude/frequency/wavelength controls
- [ ] แสดง \(v=f\lambda\)

**Exit criteria:** คลื่นเดี่ยวเคลื่อนที่ได้ตามเวลาและค่าพารามิเตอร์

### Phase 3 — Interference

- [ ] เพิ่ม coherent sources 2 แหล่ง
- [ ] implement phase difference
- [ ] คำนวณ resultant field
- [ ] แสดง amplitude map
- [ ] แสดง nodes/antinodes
- [ ] เพิ่ม presets 0°/180°

**Exit criteria:** ผลการแทรกสอดสอดคล้องกับสมการและผ่าน unit tests

### Phase 4 — Diffraction

- [ ] แสดง barrier และ aperture
- [ ] implement Huygens–Fresnel approximation หรือ numerical wave solver
- [ ] เพิ่ม \(d\), \(\lambda\), \(d/\lambda\)
- [ ] เพิ่ม 4 diffraction presets
- [ ] ตรวจ limiting cases และ normalization

**Exit criteria:** รูปแบบคลื่นหลังช่องเปิดเกิดจากแบบจำลองที่ระบุและแนวโน้มสอดคล้องกับหลักการเลี้ยวเบน

### Phase 5 — Experiment Record

- [ ] บันทึก parameter snapshots
- [ ] แสดงรายการทดลอง
- [ ] บันทึก/ส่งออกภาพผลลัพธ์
- [ ] export/import ข้อมูล หากอยู่ใน scope
- [ ] แจ้งขอบเขตการจัดเก็บข้อมูลให้ผู้ใช้ทราบ

**Exit criteria:** ผู้ใช้บันทึกและเรียกดูชุดการทดลองได้อย่างถูกต้อง

### Phase 6 — QA, Documentation and Deployment

- [ ] ทดสอบสมการและ edge cases
- [ ] ทดสอบ browser interaction
- [ ] ทดสอบ responsive layout
- [ ] ปรับ performance จากผล profiling
- [ ] เขียน README และคู่มือใช้งาน
- [ ] deploy ผ่าน GitHub Pages หรือ Vercel
- [ ] ตรวจสอบ deployment URL จริง

**Exit criteria:** ระบบเปิดใช้งานได้บน deployment target และผ่าน acceptance criteria ที่กำหนด

---

## 15. Final Response Format for AI Agents

เมื่อจบงานแต่ละครั้ง ให้สรุปเป็นภาษาไทยด้วยรูปแบบ:

### สิ่งที่ดำเนินการ
- ระบุฟีเจอร์หรือไฟล์ที่แก้ไข

### หลักการ/สมการที่เกี่ยวข้อง
- ระบุสมการหรือสมมติฐานที่ใช้ หากเป็นงานฟิสิกส์

### ผลการทดสอบ
- ระบุคำสั่งหรือวิธีทดสอบ และผลที่เกิดขึ้นจริง
- แยก tests ที่ผ่าน, ไม่ผ่าน, และยังไม่ได้รัน

### ข้อจำกัดหรือสิ่งที่ยังเหลือ
- ระบุอย่างตรงไปตรงมา

### สถานะงาน
- Complete / Partially Complete / Blocked

ห้ามรายงานว่าเสร็จสมบูรณ์หากยังไม่ได้ตรวจสอบผลการทำงานจริง

---

**End of AGENTS.md**
