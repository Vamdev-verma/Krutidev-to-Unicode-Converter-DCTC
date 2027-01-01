// k2u.js - SIRF KRUTIDEV TO UNICODE
function krutiToUnicode(input) {
    let text = input;
    text = text.replace(/vks/g, 'ओ');
    text = text.replace(/=/g, 'त्र');
    text = text.replace(/bZ/g, 'ई');
    text = text.replace(/Q`/g, 'फ्');
    text = text.replace(/Hk/g, 'भ');
    text = text.replace(/LFk/g, 'स्थ');
    text = text.replace(/'k/g, 'श');
    text = text.replace(/Fk/g, 'थ');
    text = text.replace(/izek.k/g, 'प्रमाण');
    text = text.replace(/dz/g, 'क्र');
    text = text.replace(/Ø/g, 'क्र');
    text = text.replace(/dZ/g, 'र्क');
    // text = text.replace(/kS/g, 'ौ');
    text = text.replace(/Mî/g, 'ड्य');
    text = text.replace(/ç/g, 'प्र');
    text = text.replace(/è/g, 'ध्');
    text = text.replace(/ë/g, 'ट्ठ');
    text = text.replace(/ª/g, '्र');
    text = text.replace(/Ý/g, 'फ्र');
    text = text.replace(/í/g, 'द्द');
    text = text.replace(/Ù/g, 'त्त्');
    text = text.replace(/æ/g, 'द्र');
    text = text.replace(/Ü/g, 'श्');
    text = text.replace(/Ê/g, 'र्ी');
    text = text.replace(/ä/g, 'क्त');
    text = text.replace(/¡/g, 'ँ');
    text = text.replace(/Å/g, 'ऊ');
    text = text.replace(/—/g, 'कृ');
    text = text.replace(/Bî/g, 'ठ्य');
    text = text.replace(/sZ/g, 'Zs');
    text = text.replace(/vkW/g, 'ऑ');
    let m = {
        'a': 'ं', 'A': '।', 
        'b': 'इ', 'B': 'ठ', 
        'c': 'ब', 'C': 'ब्',
        'd': 'क', 'D': 'क्', 
        'e': 'म', 'E': 'म्', 
        'f': 'ि', 'F': 'थ्',
        'g': 'ह', 'G': 'ह', 
        'h': 'ी', 'H': 'भ्', 
        'i': 'प', 'I': 'प्',
        'j': 'र', 'J': 'श्र', 
        'k': 'ा', 'K': 'ज्ञ', 
        'l': 'स', 'L': 'स्',
        'm': 'उ', 'M': 'ड', 
        'n': 'द', 'N': 'छ', 
        'o': 'व', 'O': 'व्',
        'p': 'च', 'P': 'च्', 
        'q': 'ु', 'Q': 'फ', 
        'r': 'त', 'R': 'त्',
        's': 'े', 'S': 'ै', 
        't': 'ज', 'T': 'ज्', 
        'u': 'न', 'U': 'न्',
        'v': 'अ', 'V': 'ट', 
        'w': 'ू', 'W': 'ॅ', 
        'x': 'ग', 'X': 'ग्', 
        'y': 'ल', 'Y': 'ल्',
        'z': '्र', 'Z': 'र्',
        ';': 'य', ':': 'रू', 
        "'": 'श्', '"': 'ष्',
        '[': 'ख्', '{': 'क्ष्', 
        ']': ',', '}': 'द्व',
        ',': 'ए', '<': 'ढ', 
        '.': 'ण्', '>': 'झ',
        '/': 'ध्', '?': 'घ', 
        '\\': 'ॽ', '|': 'द्य',
        'ê': 'ट्ट', '¼': '(', '½': ')',
        '`': 'ृ', '~': '्', '=': 'त्र', '+': '़', '¶': 'फ्',
        '!': '!', '@': '/', '#': 'रु', '$': '+', '%': '-',
        '^': "'", '&': '-', '*': "'", '(': ';', ')': 'द्ध'
    };
    let out = '';
    for (let ch of text) { out += (m[ch] !== undefined ? m[ch] : ch); }
    out = out.replace(/्ाा/g, 'ा');
    out = out.replace(/्ा/g, '');
    out = out.replace(/ि((?:[क-ह]्)+[क-ह]|[क-ह])/g, '$1ि');
    out = out.replace(/([क-ह])([ािीुूेैोौृ]?)(र्)/g, 'र्$1$2');
    out = out.replace(/एे/g, 'ऐ');
    out = out.replace(/अे/g, 'ए');
    out = out.replace(/अै/g, 'ऐ');
    out = out.replace(/अा/g, 'आ');
    out = out.replace(/आै/g, 'औ');
    out = out.replace(/अो/g, 'ओ');
    out = out.replace(/ाा/g, 'ा');
    out = out.replace(/रर/g, 'र');
    out = out.replace(/ाे/g, 'ो');
    out = out.replace(/ाै/g, 'ौ');
    out = out.replace(/ो ं/g, 'ों');
    out = out.replace(/ौं/g, 'ौं');
    return out;
}
