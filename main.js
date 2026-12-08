// main.js - DONO TARAF SE LIVE TYPING
let isSyncing = false; // Ye lock hai, gol-gol ghumne se rokega

let inp = document.getElementById('inp'); // Left - Krutidev
let out = document.getElementById('out'); // Right - Unicode

// 1. LEFT me type kiya -> RIGHT me Unicode banao
inp.addEventListener('input', function() {
    if (isSyncing) return;
    isSyncing = true;
    out.value = krutiToUnicode(inp.value);
    updateCount();
    isSyncing = false;
});

// 2. RIGHT me type kiya -> LEFT me Krutidev banao
out.addEventListener('input', function() {
    if (isSyncing) return;
    isSyncing = true;
    inp.value = unicodeToKruti(out.value);
    updateCount();
    isSyncing = false;
});

function updateCount() {
    document.getElementById('wIn').innerText = 'Krutidev: ' + (inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0) + ' Words';
    document.getElementById('wOut').innerText = 'Unicode: ' + (out.value.trim() ? out.value.trim().split(/\s+/).length : 0) + ' Words';
}

function setTest(t) {
    inp.value = t;
    out.value = krutiToUnicode(t);
    updateCount();
}

function swapText() {
    let temp = inp.value;
    inp.value = out.value;
    out.value = temp;
    // Swap ke baad fir se sahi kar do
    out.value = krutiToUnicode(inp.value);
    updateCount();
}

function copyOut() {
    out.select();
    document.execCommand('copy');
    alert('Unicode Copy ho gaya!');
}

function copyKruti() {
    inp.select();
    document.execCommand('copy');
    alert('Krutidev Copy ho gaya!');
}

function clearAll() {
    inp.value = '';
    out.value = '';
    updateCount();
}

function downloadTxt() {
    let blob = new Blob([out.value], { type: 'text/plain;charset=utf-8' });
    let a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'deva-converted.txt';
    a.click();
}

// ABHYAS - Wahi purana
const abList = [
    "vH;kl 1 - sdfg ';lk sdfg ';lk",
    "vH;kl 4 - dgk jkg gkj lj dj ;g ;kj",
    "vH;kl 12 - er ty ou py dke ij dy py",
    "Hkkjr dh f'k{kk iz.kkyh cgqr gn rd baxyS.M dh f'k{kk iz.kkyh ds vuq:i gSA",
    "lekt dh egku~ vk'kk Å¡ps&Å¡ps n'kZu'kkL=ksa ij ugha] O;fDrxr pfj= ij vk/kkfjr gSA"
];
let abIdx = 0;
function loadAbhyas() {
    inp.value = abList[abIdx];
    out.value = krutiToUnicode(abList[abIdx]);
    document.getElementById('abTitle').innerText = 'Abhyas ' + (abIdx + 1) + ' / ' + abList.length;
    updateCount();
}
function nextAbhyas() {
    abIdx = (abIdx + 1) % abList.length;
    loadAbhyas();
}