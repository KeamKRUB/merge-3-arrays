# Merge 3 Arrays

โปรเจกต์ TypeScript สำหรับรวม array ตัวเลข 3 array ให้เป็น array เดียวที่เรียงจากน้อยไปมาก 

เงื่อนไข:
- array 1 และ 3 เรียงจากน้อยไปมาก
- array 2 เรียงจากมากไปน้อย

## ติดตั้งโปรเจกต์

ใช้ Git และ Node.js version 22.12.0 ขึ้นไปใน version 22.x

```bash
git clone https://github.com/KeamKRUB/merge-3-arrays.git
cd merge-3-arrays
npm install
```

## รันโค้ด

```bash
npm start
```

example input
```text
Array 1 (ascending): [1,2] 
Array 2 (descending): [5,4,3] 
Array 3 (ascending): [6,7,8]
```
ผลลัพธ์ที่ได้

```text
result: [1,2,3,4,5,6,7,8]
```

## รัน Unit Tests

```bash
npm test
```

โปรเจกต์ใช้ Vitest รันทดสอบ 7 กรณีใน `tests/merge.test.ts` มีการทดสอบ ดังนี้

- การรวมอาร์เรย์ทั้งสาม 
- ค่าซ้ำ 
- ความยาวต่างกัน 
- เลขติดลบและศูนย์ 
- อาร์เรย์ว่างหนึ่งอัน 
- อาร์เรย์ว่างทั้งหมด 
- และอาร์เรย์ที่มีอย่างละหนึ่งค่า