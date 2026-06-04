// JavaScript Асослари — Амалий Топшириқлар
// Бажарди: Dildora Yusupova
// ==========================================

// 1
let ism = prompt("Ismingiz?");
let yosh = prompt("Yoshingiz?");
alert("Ism: " + ism + ", Yosh: " + yosh);

// 2
let uzunlik = Number(prompt("Uzunlik?"));
let eni = Number(prompt("Eni?"));
let yuza = uzunlik * eni;
alert("Yuza: " + yuza);

// 3
let r = Number(prompt("Radius?"));
let aylana = 2 * 3.14 * r;
alert("Aylana uzunligi: " + aylana);

// 4
let son = Number(prompt("Son kiriting:"));
if (son % 2 == 0) {
    alert("Juft son");
} else {
    alert("Toq son");
}

// 5
let son2 = Number(prompt("Son kiriting:"));
if (son2 > 0) {
    alert("Musbat son");
} else if (son2 < 0) {
    alert("Manfiy son");
} else {
    alert("Nol");
}

// 6
let a = Number(prompt("a:"));
let b = Number(prompt("b:"));
a = a + b;
b = a - b;
a = a - b;
alert("Almashtirildi: a = " + a + ", b = " + b);

// 7
let x = Number(prompt("1-son:"));
let y = Number(prompt("2-son:"));
let z = Number(prompt("3-son:"));
if (x > y && x > z) {
    alert("Eng katta: " + x);
} else if (y > z) {
    alert("Eng katta: " + y);
} else {
    alert("Eng katta: " + z);
}

// 8
let son3 = Number(prompt("Son:"));
if (son3 % 3 == 0 && son3 % 5 == 0) {
    alert("Ikkalasiga bo'linadi");
} else if (son3 % 3 == 0) {
    alert("Faqat 3 ga bo'linadi");
} else if (son3 % 5 == 0) {
    alert("Faqat 5 ga bo'linadi");
} else {
    alert("Hech biriga bo'linmaydi");
}

// 9
let natija9 = "";
for (let i = 1; i <= 100; i++) {
    natija9 += i + " ";
}
alert("1 dan 100 gacha sonlar:\n" + natija9);

// 10
let n = Number(prompt("N ni kiriting:"));
let yigindi = 0;
for (let i = 1; i <= n; i++) {
    yigindi = yigindi + i;
}
alert("Yig'indi: " + yigindi);

// 11
let natija11 = "";
for (let i = 1; i <= 100; i++) {
    if (i % 2 == 0) {
        natija11 += i + " ";
    }
}
alert("1 dan 100 gacha juft sonlar:\n" + natija11);

// 12
let n2 = Number(prompt("N:"));
let kopaytma = 1;
for (let i = 1; i <= n2; i++) {
    kopaytma = kopaytma * i;
}
alert("Ko'paytma: " + kopaytma);

// 13
let n3 = Number(prompt("N:"));
let juftSoni = 0;
for (let i = 1; i <= n3; i++) {
    if (i % 2 == 0) {
        juftSoni = juftSoni + 1;
    }
}
alert("Juft sonlar soni: " + juftSoni);

// 14
let natija14 = "";
for (let i = 1; i <= 50; i++) {
    if (i % 3 == 0) {
        natija14 += i + " ";
    }
}
alert("1 dan 50 gacha 3 ga bo'linadiganlar:\n" + natija14);

// 15
let num1 = Number(prompt("1-sonni kiriting:"));
let num2 = Number(prompt("2-sonni kiriting:"));
alert("Yig'indi: " + (num1 + num2));

// 16
let k = Number(prompt("Kvadratini topish uchun son kiriting:"));
alert("Kvadrati: " + (k * k));

// 17
let ku = Number(prompt("Kubini topish uchun son kiriting:"));
alert("Kubi: " + (ku * ku * ku));

// 18
let arr = [1, 4, 8, 9, 10, 32, 22, 45];
let summa = 0;
for (let i = 0; i < arr.length; i++) {
    summa = summa + arr[i];
}
alert("Massiv elementlari yig'indisi: " + summa);

// 19
let arr2 = [1, 4, 8, 9, 10, 32, 22, 45];
let engKatta = arr2[0];
for (let i = 1; i < arr2.length; i++) {
    if (arr2[i] > engKatta) {
        engKatta = arr2[i];
    }
}
alert("Massivdagi eng katta son: " + engKatta);

// 20
let arr3 = [1, 4, 8, 9, 10, 32, 22, 45];
let juftlar = [];
for (let i = 0; i < arr3.length; i++) {
    if (arr3[i] % 2 == 0) {
        juftlar.push(arr3[i]);
    }
}
alert("Massivdagi juft sonlar: " + juftlar);
