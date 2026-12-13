/* ==========================================================================
   CP437 (IBM PC DOS) Single-Byte Codec (0-127 Standard + 128-255 Extended)
   ========================================================================== */
var CP437 = (function() {
  'use strict';

  // Exact Unicode mappings for CP437 bytes 0x80 (128) through 0xFF (255)
  var HIGH_TABLE = [
    0x00C7, 0x00FC, 0x00E9, 0x00E2, 0x00E4, 0x00E0, 0x00E5, 0x00E7, // 80-87: Ç ü é â ä à å ç
    0x00EA, 0x00EB, 0x00E8, 0x00EF, 0x00EE, 0x00EC, 0x00C4, 0x00C5, // 88-8F: ê ë è ï î ì Ä Å
    0x00C9, 0x00E6, 0x00C6, 0x00F4, 0x00F6, 0x00F2, 0x00FB, 0x00F9, // 90-97: É æ Æ ô ö ò û ù
    0x00FF, 0x00D6, 0x00DC, 0x00A2, 0x00A3, 0x00A5, 0x20A7, 0x0192, // 98-9F: ÿ Ö Ü ¢ £ ¥ ₧ ƒ
    0x00E1, 0x00ED, 0x00F3, 0x00FA, 0x00F1, 0x00D1, 0x00AA, 0x00BA, // A0-A7: á í ó ú ñ Ñ ª º
    0x00BF, 0x2310, 0x00AC, 0x00BD, 0x00BC, 0x00A1, 0x00AB, 0x00BB, // A8-AF: ¿ ⌐ ¬ ½ ¼ ¡ « »
    0x2591, 0x2592, 0x2593, 0x2502, 0x2524, 0x2561, 0x2562, 0x2556, // B0-B7: ░ ▒ ▓ │ ┤ ╡ ╢ ╖
    0x2555, 0x2563, 0x2551, 0x2557, 0x255D, 0x255C, 0x255B, 0x2510, // B8-BF: ╕ ╣ ║ ╗ ╝ ╜ ╛ ┐
    0x2514, 0x2534, 0x252C, 0x251C, 0x2500, 0x253C, 0x255E, 0x255F, // C0-C7: └ ┴ ┬ ├ ─ ┼ ╞ ╟
    0x255A, 0x2554, 0x2569, 0x2566, 0x2560, 0x2550, 0x256C, 0x2567, // C8-CF: ╚ ╔ ╩ ╦ ╠ ═ ╬ ╧
    0x2568, 0x2564, 0x2565, 0x2559, 0x2558, 0x2552, 0x2553, 0x256B, // D0-D7: ╨ ╤ ╥ ╙ ╘ ╒ ╓ ╫
    0x256A, 0x2518, 0x250C, 0x2588, 0x2584, 0x258C, 0x2590, 0x2580, // D8-DF: ╪ ┘ ┌ █ ▄ ▌ ▐ ▀
    0x03B1, 0x00DF, 0x0393, 0x03C0, 0x03A3, 0x03C3, 0x00B5, 0x03C4, // E0-E7: α ß Γ π Σ σ µ τ
    0x03A6, 0x0398, 0x03A9, 0x03B4, 0x221E, 0x03C6, 0x03B5, 0x2229, // E8-EF: Φ Θ Ω δ ∞ φ ε ∩
    0x2261, 0x00B1, 0x2265, 0x2264, 0x2320, 0x2321, 0x00F7, 0x2248, // F0-F7: ≡ ± ≥ ≤ ⌠ ⌡ ÷ ≈
    0x00B0, 0x2219, 0x00B7, 0x221A, 0x207F, 0x00B2, 0x25A0, 0x00A0  // F8-FF: ° ∙ · √ ⁿ ² ■ NBSP
  ];

  // Build reverse lookup map (Unicode code point -> CP437 byte 0x00..0xFF)
  var REVERSE_MAP = {};
  for (var i = 0; i < 128; i++) {
    REVERSE_MAP[i] = i;
  }
  for (var j = 0; j < HIGH_TABLE.length; j++) {
    REVERSE_MAP[HIGH_TABLE[j]] = 128 + j;
  }

  // Encode JS string into strict 1-byte-per-char CP437 Uint8Array
  function encode(str, strictAscii127) {
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      var byteVal = REVERSE_MAP[code];
      if (byteVal === undefined || (strictAscii127 && byteVal > 127)) {
        out[i] = 0x3F; // Fallback '?' (63)
      } else {
        out[i] = byteVal;
      }
    }
    return out;
  }

  // Decode raw CP437 Uint8Array (0-255) back to displayable string
  function decode(uint8Arr) {
    var chars = [];
    for (var i = 0; i < uint8Arr.length; i++) {
      var b = uint8Arr[i] & 0xFF;
      if (b < 128) {
        chars.push(String.fromCharCode(b));
      } else {
        chars.push(String.fromCharCode(HIGH_TABLE[b - 128]));
      }
    }
    return chars.join('');
  }

  // Export raw CP437 binary Blob (zero UTF-8 BOM, exact 1 byte per glyph)
  function toBlob(str, strictAscii127) {
    var rawBytes = encode(str, strictAscii127);
    return new Blob([rawBytes], { type: 'application/octet-stream' });
  }

  return {
    encode: encode,
    decode: decode,
    toBlob: toBlob
  };
})();
