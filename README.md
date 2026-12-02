# CLI Report Generator

## نظرة عامة

تطبيق CLI بسيط مبني باستخدام TypeScript وNode.js، يقرأ البيانات من ملف JSON وينشئ تقريراً منظماً يحتوي على العدد الإجمالي للعناصر والبيانات الموجودة في الملف.

## الميزات

- قراءة ملفات JSON باستخدام Async File API.
- التحقق من صحة البيانات باستخدام Type Guards.
- استخدام Generics لبناء Report Generator قابل لإعادة الاستخدام.
- إنشاء التقارير باستخدام Class.
- معالجة أخطاء الملفات والبيانات غير الصالحة.

## المتطلبات

- Node.js
- TypeScript

## تثبيت المشروع

```bash
npm install
```

## تشغيل التطبيق

أولاً، ترجمة ملفات TypeScript:

```bash
npx tsc
```

ثم تشغيل التطبيق مع تمرير مسار ملف JSON:

```bash
node ./dist/exercises/exercises6/cli.js ./data/users.json
```

## مثال على ملف JSON

```json
[
  {
    "id": 1,
    "name": "Ahmad",
    "age": 25
  },
  {
    "id": 2,
    "name": "Sara",
    "age": 22
  },
  {
    "id": 3,
    "name": "Omar",
    "age": 30
  }
]
```

## مثال على المخرجات

```text
========== REPORT ==========

Total Items: 3

{"id":1,"name":"Ahmad","age":25}
{"id":2,"name":"Sara","age":22}
{"id":3,"name":"Omar","age":30}

============================
```

## معالجة الأخطاء

يتعامل التطبيق مع الحالات التالية:

- عدم وجود ملف JSON.
- وجود صيغة JSON غير صحيحة.
- عدم كون البيانات مصفوفة.
- وجود بيانات لا تطابق بنية User المطلوبة.

## تشغيل الاختبارات

```bash
npm test
```

## التحقق من TypeScript

```bash
npx tsc --noEmit
```
