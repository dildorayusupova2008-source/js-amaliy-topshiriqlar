// JavaScript Асослари — Амалий Топшириқлар
// Бажарди: Dildora Yusupova
// ==========================================

// 1-масала: Шахсий маълумотларни чиқариш
function dynamicProfile(ism, yosh) {
    console.log("Ism: " + ism);
    console.log("Yosh: " + yosh);
}
dynamicProfile("Dildora Yusupova", 27);


// 2-масала: Тўртбурчак юзасини ҳисоблаш
function tortburchakYuzasi(uzunlik, eni) {
    return uzunlik * eni;
}
console.log("Yuza: " + tortburchakYuzasi(5, 3));


// 3-масала: Айлана узунлигини ҳисоблаш
function aylanaUzunligi(radius) {
    return 2 * 3.14 * radius;
}
console.log("Aylana uzunligi: " + aylanaUzunligi(7));


// 4-масала: Жуфт ёки тоқ сонни аниқлаш
function juftYokiToq(son) {
    if (son % 2 == 0) {
        console.log(son + " - juft son");
    } else {
        console.log(son + " - toq son");
    }
}
juftYokiToq(8);


// 5-масала: Соннинг мусбат, манфий ёки ноллигини аниқлаш
function sonHolati(son) {
    if (son > 0) {
        console.log("Musbat son");
    } else if (son < 0) {
        console.log("Manfiy son");
    } else {
        console.log("Nol");
    }
}
sonHolati(-5);


// 6-масала: Икки ўзгарувчининг қийматини алмаштириш
let tugilganYil = 1998;
let tugilganKun = 20;
tugilganYil = tugilganYil + tugilganKun; 
tugilganKun = tugilganYil - tugilganKun; 
tugilganYil = tugilganYil - tugilganKun; 
console.log("Almashtirilgan Yil (a): " + tugilganYil); 
console.log("Almashtirilgan Kun (b): " + tugilganKun); 


// 7-масала: Учта сондан энг каттасини топиш
function engKattasiniTop(x, y, z) {
    if (x > y && x > z) {
        console.log("Eng katta: " + x);
    } else if (y > z) {
        console.log("Eng katta: " + y);
    } else {
        console.log("Eng katta: " + z);
    }
}
engKattasiniTop(4, 9, 6);


// 8-масала: 3 ва 5 га бўлиниш белгиларини текшириш
function bolinishFiltr(son) {
    if (son % 3 == 0 && son % 5 == 0) {
        console.log("Ikkalasiga bo'linadi");
    } else if (son % 3 == 0) {
        console.log("Faqat 3 ga bo'linadi");
    } else if (son % 5 == 0) {
        console.log("Faqat 5 ga bo'linadi");
    } else {
        console.log("Hech biriga bo'linmaydi");
    }
}
bolinishFiltr(15);


// 9-масала: 1 dan 100 gacha бўлган сонларни чиқариш
function yuzgachaSana() {
    for (let i = 1; i <= 100; i++) {
        console.log(i);
    }
}


// 10-масала: 1 dan n gacha бўлган сонлар йиғиндиси
function sonlarYigindisi(n) {
    let yigindi = 0;
    for (let i = 1; i <= n; i++) {
        yigindi = yigindi + i;
    }
    return yigindi;
}
console.log("Yig'indi: " + sonlarYigindisi(10));


// 11-масала: 1 dan 100 gacha бўлган жуфт сонларни чиқариш
function juftlarniChikar() {
    for (let i = 1; i <= 100; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
}


// 12-масала: Факториал (Кўпайтма) ҳисоблаш
function factorial(n) {
    let kopaytma = 1;
    for (let i = 1; i <= n; i++) {
        kopaytma = kopaytma * i;
    }
    return kopaytma;
}
console.log("Ko'paytma: " + factorial(5));


// 13-масала: 1 dan n gacha бўлган жуфт сонлар сонини аниқлаш
function juftSonlarSoni(n) {
    let juftSoni = 0;
    for (let i = 1; i <= n; i++) {
        if (i % 2 == 0) {
            juftSoni = juftSoni + 1;
        }
    }
    return juftSoni;
}
console.log("Juft sonlar soni: " + juftSonlarSoni(20));


// 14-масала: 1 dan 50 gacha бўлган 3 га бўлинадиган сонларни чиқариш
function uchinchiKarrali() {
    for (let i = 1; i <= 50; i++) {
        if (i % 3 == 0) {
            console.log(i);
        }
    }
}


// 15-масала: Икки сон йиғиндиси функцияси
function yigindiFn(a, b) {
    return a + b;
}
console.log(yigindiFn(4, 5));


// 16-масала: Соннинг квадратини ҳисоблаш
function kvadrat(n) {
    return n * n;
}
console.log(kvadrat(6));


// 17-масала: Соннинг кубини ҳисоблаш
function kub(n) {
    return n * n * n;
}
console.log(kub(3));


// 18-масала: Массив элементлари йиғиндисини ҳисоблаш
function massivYigindisi(arr) {
    let summa = 0;
    for (let i = 0; i < arr.length; i++) {
        summa = summa + arr[i];
    }
    return summa;
}
console.log("Yig'indi: " + massivYigindisi([1, 4, 8, 9, 10, 32, 22, 45]));


// 19-масала: Массив ичидаги энг катта элементни топиш
function massivMax(arr) {
    let engKatta = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > engKatta) {
            engKatta = arr[i];
        }
    }
    return engKatta;
}
console.log("Eng katta: " + massivMax([1, 4, 8, 9, 10, 32, 22, 45]));


// 20-масала: Массивдан фақат жуфт сонларни ажратиб олиш
function massivJuftlari(arr) {
    let juftlar = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            juftlar.push(arr[i]);
        }
    }
    return juftlar;
}
console.log("Juft sonlar: " + massivJuftlari([1, 4, 8, 9, 10, 32, 22, 45]));
