// Амалий топшириқлар тўплами (JavaScript асослари)
// Талаба: Юсупова Дилдора Алишер қизи
// Туғилган санаси: 20.08.1998
// Шахсий амалий иш вазифалари
// ===================================================

// 1
let ism = prompt("Ismingiz?");
let yosh = prompt("Yoshingiz?");
alert("Ism: " + ism + ", Yosh: " + yosh);

// 2
let uzunlik = +prompt("Uzunlikni kiriting:");
let eni = +prompt("Enini kiriting:");
let yuza = uzunlik * eni;
alert("To'rtburchak yuzi: " + yuza);

// 3
let r = +prompt("Radiusni kiriting:");
let aylana = 2 * 3.14 * r;
alert("Aylana uzunligi: " + aylana);

// 4
let son = +prompt("Son kiriting:");
if (son % 2 == 0) {
    alert("Bu juft son");
} else {
    alert("Bu toq son");
}

// 5
let son2 = +prompt("Son kiriting:");
if (son2 > 0) {
    alert("Musbat son");
} else if (son2 < 0) {
    alert("Manfiy son");
} else {
    alert("Kiritilgan son nol");
}

// 6
let a = +prompt("a sonini kiriting:");
let b = +prompt("b sonini kiriting:");
a = a + b;
b = a - b;
a = a - b;
alert("Qiymatlar almashtirildi: a = " + a + ", b = " + b);

// 7
let x = +prompt("1-sonni kiriting:");
let y = +prompt("2-sonni kiriting:");
let z = +prompt("3-sonni kiriting:");
if (x > y && x > z) {
    alert("Eng katta son: " + x);
} else if (y > z) {
    alert("Eng katta son: " + y);
} else {
    alert("Eng katta son: " + z);
}

// 8
let son3 = +prompt("Son kiriting:");
if (son3 % 3 == 0 && son3 % 5 == 0) {
    alert("Bu son 3 ga ham, 5 ga ham bo'linadi");
} else if (son3 % 3 == 0) {
    alert("Faqat 3 ga bo'linadi");
} else if (son3 % 5 == 0) {
    alert("Faqat 5 ga bo'linadi");
} else {
    alert("Hech biriga bo'linmaydi");
}

// 9
alert("Hozir konsolda 1 dan 100 gacha sonlar chiqadi");
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// 10
let n = +prompt("N sonini kiriting:");
let yigindi = 0;
for (let i = 1; i <= n; i++) {
    yigindi = yigindi + i;
}
alert("1 dan N gacha sonlar yig'indisi: " + yigindi);

// 11
alert("Hozir konsolda 1 dan 100 gacha faqat juft sonlar chiqadi");
for (let i = 1; i <= 100; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}

// 12
let n2 = +prompt("N sonini kiriting:");
let kopaytma = 1;
for (let i = 1; i <= n2; i++) {
    kopaytma = kopaytma * i;
}
alert("Ko'paytma (faktorial): " + kopaytma);

// 13
let n3 = +prompt("N sonini kiriting:");
let juftSoni = 0;
for (let i = 1; i <= n3; i++) {
    if (i % 2 == 0) {
        juftSoni = juftSoni + 1;
    }
}
alert("Juft sonlar soni: " + juftSoni);

// 14
alert("Hozir konsolda 1 dan 50 gacha 3 ga bo'linadigan sonlar chiqadi");
for (let i = 1; i <= 50; i++) {
    if (i % 3 == 0) {
        console.log(i);
    }
}

// 15
let num1 = +prompt("1-son:");
let num2 = +prompt("2-son:");
let jami = num1 + num2;
alert("Yig'indi: " + jami);

// 16
let k = +prompt("Son kiriting:");
alert("Sonning kvadrati: " + (k * k));

// 17
let ku = +prompt("Son kiriting:");
alert("Sonning kubi: " + (ku * ku * ku));

// 18
let arr = [1, 4, 8, 9, 10, 32, 22, 45];
let summa = 0;
for (let i = 0; i < arr.length; i++) {
    summa = summa + arr[i];
}
alert("Massiv ichidagi sonlar yig'indisi: " + summa);

// 19
let arr2 = [1, 4, 8, 9, 10, 32, 22, 45];
let engKatta = arr2[0];
for (let i = 1; i < arr2.length; i++) {
    if (arr2[i] > engKatta) {
        engKatta = arr2[i];
    }
}
alert("Massiv ichidagi eng katta son: " + engKatta);

// 20
let arr3 = [1, 4, 8, 9, 10, 32, 22, 45];
let juftlar = [];
for (let i = 0; i < arr3.length; i++) {
    if (arr3[i] % 2 == 0) {
        juftlar.push(arr3[i]);
    }
}
alert("Massiv ichidagi juft sonlar: " + juftlar);
