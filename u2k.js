// u2k.js - SIRF UNICODE TO KRUTIDEV
// k2u.js ka bilkul ulta, same-to-same
// Rule: Lambe replace pehle, chhote m baad me

function unicodeToKruti(input) {
    let text = input;

    // STEP 1: k2u ke aakhri wale fix ko ulta karo
    // k2u me अ + आ = आ hua tha, ab wapas todo
    // Yahan kuch nahi todna, sidha reverse mapping karenge

    // STEP 2: i-matra ko wapas aage lao
    // Unicode: क + ि = कि | Krutidev: f + d = fdk
    // Isliye (consonant + halant*) + ि -> f + consonant
    text = text.replace(/([क-ह](?:्[क-ह])*?)ि/g, 'f$1');

    // STEP 3: Reph ko wapas peeche le jao
    // Unicode: र् + क = र्क | Krutidev: d + Z = dZ
    text = text.replace(/र्([क-ह])/g, '$1Z');

    // STEP 4: LAMBE WALE REPLACE - SABSE PEHLE (Mahatva inko hi)
    // Ye k2u ke upar wale replace ka ulta hai, lambe se chhota
    let revLong = [
        ['प्रमाण', 'izek.k'],
        ['स्थ', 'LFk'],
        ['फ्', 'Q`'],
        ['ड्य', 'Mî'],
        ['ठ्य', 'Bî'],
        ['फ्र', 'Ý'],
        ['द्र', 'æ'],
        ['क्त', 'ä'],
        ['ट्ट', 'ê'],
        ['द्व', '}' ],
        ['क्ष्', '{'],
        ['श्र', 'J'],
        ['ज्ञ', 'K'],
        ['क्र', 'Ø'],
        ['क्र', 'dz'],
        ['त्र', '='],
        ['प्र', 'ç'],
        ['ध्', 'è'],
        ['ट्ठ', 'ë'],
        ['द्द', 'í'],
        ['त्त्', 'Ù'],
        ['श्', 'Ü'],
        ['र्ी', 'Ê'],
        ['कृ', '—'],
        ['ाॅ', '‚'],
        ['र्क', 'dZ'],
        ['ई', 'bZ'],
        ['ओ', 'vks'],
        ['श', "'k"],
        ['थ', 'Fk'],
        ['भ', 'Hk'],
        ['ौ', 'kS'],
        ['ँ', '¡'],
        ['ऊ', 'Å'],
        ['्र', 'ª'],
        ['्र', 'z'],
        ['र्', 'Z']
    ];

    // Lambe pehle - sort by Unicode length desc
    revLong.sort((a, b) => b[0].length - a[0].length);

    for (let [uni, kru] of revLong) {
        text = text.split(uni).join('\u0000' + kru + '\u0000');
    }

    // STEP 5: CHHOTA WALA m - AB ISKA NUMBER
    // Ye k2u ke let m ka ulta hai
    let revM = {
        'ं': 'a', '।': 'A',
        'इ': 'b', 'ठ': 'B',
        'ब': 'c', 'ब्': 'C',
        'क': 'd', 'क्': 'D',
        'म': 'e', 'म्': 'E',
        'थ्': 'F',
        'ह': 'g',
        'ी': 'h', 'भ्': 'H',
        'प': 'i', 'प्': 'I',
        'र': 'j',
        'ा': 'k',
        'स': 'l', 'स्': 'L',
        'उ': 'm', 'ड': 'M',
        'द': 'n', 'छ': 'N',
        'व': 'o', 'व्': 'O',
        'च': 'p', 'च्': 'P',
        'ु': 'q', 'फ': 'Q',
        'त': 'r', 'त्': 'R',
        'े': 's', 'ै': 'S',
        'ज': 't', 'ज्': 'T',
        'न': 'u', 'न्': 'U',
        'अ': 'v', 'ट': 'V',
        'ू': 'w', 'ॅ': 'W',
        'ग': 'x', 'ग्': 'X',
        'ल': 'y', 'ल्': 'Y',
        'य': ';', 'रू': ':',
        'श्': "'",
        'ष्': '"',
        'ख्': '[',
        ',': ']',
        'ए': ',',
        'ढ': '<',
        'ण्': '.',
        'झ': '>',
        'ध्': '/',
        'घ': '?',
        'ॽ': '\\',
        'द्य': '|',
        'ृ': '`',
        '्': '~',
        '़': '+',
        '!': '!', '/': '@',
        'रु': '#', '+': '$',
        '-': '%',
        "'": '^',
        '-': '&',
        "'": '*',
        ';': '(',
        'द्ध': ')',
        '(': '¼',
        ')': '½'
    };

    // Lambe key pehle taaki 'ब्' pehle bane, 'ब' baad me
    let keys = Object.keys(revM).sort((a, b) => b.length - a.length);

    let out = '';
    // \u0000 wale part ko chhedo mat, wo pehle se ban chuke hain
    let parts = text.split('\u0000');
    for (let pi = 0; pi < parts.length; pi++) {
        let part = parts[pi];
        if (pi % 2 === 1) {
            out += part; // Ye lambe wala hai, isko aise hi rakho
            continue;
        }
        let tmp = '';
        for (let ch of part) {
            tmp += (revM[ch] !== undefined ? revM[ch] : ch);
        }
        out += tmp;
    }

    // STEP 6: sZ wala sudhar wapas
    // k2u me sZ -> Zs kiya tha, isliye yahan Zs -> sZ wapas
    out = out.replace(/Zs/g, 'sZ');

    return out;
}