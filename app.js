// let f = 1;
// for (let i = 1; i <= 10; i++) {
//   f = f * i;
// }

// console.log(f);

//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 2-masala karra jadvalini chiqarish  daftar orqasidagidek.

// for (let i = 1; i <= 10; i++) {
//   console.log(`${i} karra`);

//   for (let j = 2; j <= 10; j++) {
//     console.log(`${i} x ${j} = ${j * i}`);
//   }
// }
//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 3-masala 1dan 10gacha sonlar kvadratini chiqarish

// for (let i = 1; i <= 10; i++) {
//   console.log(i * i);
// }

//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

//4-masala 1dan 50gacha techta juft son borligini va nechta toq son borligini chiqarish

let n = 50;

for (let i = 1; i <= n; i++)
  if (i % 2 === 0) {
    console.log(i);
  }
m = n / 2;
console.log(`${m} ta`);

for (let i = 1; i <= n; i++)
  if (i % 2 !== 0) {
    console.log(i);
  }
m = n / 2;
console.log(`${m} ta`);
//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

//5-masala  foydalanuvchi son kiritadi uni tub yoki tub son emasligini aniqlash tub son degani faqat 1ga va o'ziga bo'linadigan son,

//??????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????????

//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 6-masala 1 dan 100 gacha sonlar ichida 7 ga qoldiqsiz boâ€˜linadigan sonlarni chiqarish

// for (let i = 1; i <= 100; i++) {
//   if (i % 7 === 0) {
//     console.log(i);
//   }
// }
//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

//7-masala 1 dan 50 gacha sonlar ichida 3 ga ham 5 ga ham boâ€˜linadigan sonlarni chiqarish bir vaqtda ham 3ga ham 5ga bolinadigan

// for (let i = 1; i <= 50; i++)
//   if (i % 15 === 0) {
//     console.log(i);
//   }
//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 8-masala  1 dan 100 gacha sonlar ichida juft sonlar yigâ€˜indisini topish

// let f = 0;
// for (let i = 1; i <= 100; i++)
//   if (i % 2 === 0) {
//     f = f + i;
//   }

// console.log(f);
//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 9-masala  shu korinishda chiqsin
// output
// 12
// 123
// 1234
// 12345

// for (let i = 1; i <= 40; i++) {
//   let c = "";

//   for (let j = 1; j <= i; j++) {
//     c = c + j;
//   }

//   console.log(c);
// }
//+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 10-masala  1dan 50gacha bolgan sonlar orasida toqlarini 3ga qoldiqsiz bolinadiganlarini yegindisini hisoblash  bu degani ham toq bolsin ham 3ga qoldiqsiz bolinsin degani
// let f = 0;
// for (let i = 1; i <= 100; i++)
//   if (i % 3 === 0) {
//     f = f + i;
//   }
// console.log(f);
