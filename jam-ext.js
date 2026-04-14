// =========================
// JAM + WETON (AKURAT)
// =========================
function updateClock() {
    const now = new Date();

    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const bulan = ["Januari","Februari","Maret","April","Mei","Juni",
                   "Juli","Agustus","September","Oktober","November","Desember"];

    let hariIni = hari[now.getDay()];

    // WETON (kode kamu yang akurat)
    let weton;
    let selisihDina = Math.floor(now.getTime() / (1000 * 60 * 60 * 24));
    let indexPasaran = (selisihDina + 3) % 5;

    switch (indexPasaran) {
        case 0: weton = "Legi"; break;
        case 1: weton = "Pahing"; break;
        case 2: weton = "Pon"; break;
        case 3: weton = "Wage"; break;
        case 4: weton = "Kliwon"; break;
    }

    const tanggal = now.getDate();
    const bulanIni = bulan[now.getMonth()];
    const tahun = now.getFullYear();

    let jam = String(now.getHours()).padStart(2, '0');
    let menit = String(now.getMinutes()).padStart(2, '0');
    let detik = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("date").innerHTML =
        `${hariIni} ${weton}, ${tanggal} ${bulanIni} ${tahun}`;

    document.getElementById("time").innerHTML =
        `${jam}:${menit}:${detik}`;
}

setInterval(updateClock, 1000);
updateClock();


// =========================
// 🌸 BUNGA JATUH
// =========================
function createFlower() {
    const flower = document.createElement("div");
    flower.classList.add("flower");

    const flowers = ["🌸","🌷","💮","🌹"];
    flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.fontSize = (15 + Math.random() * 20) + "px";
    flower.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.querySelector(".flowers").appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 10000);
}

setInterval(createFlower, 500);


// =========================
// 💖 CURSOR IMUT (1 DOANG)
// =========================
const cursor = document.getElementById("cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    cursor.innerHTML = "💖";
});