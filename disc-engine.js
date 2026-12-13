// Enforce strict 7-bit ASCII (0-127) or 8-bit Extended ASCII (0-255)
function forceAsciiBytes(str, allowExtended255) {
  var maxCode = allowExtended255 ? 255 : 127;
  var bytes = new Uint8Array(str.length);
  var cleanChars = [];

  for (var i = 0; i < str.length; i++) {
    var code = str.charCodeAt(i);
    // Clamp out-of-range Unicode characters (>127 or >255) to '?' (0x3F)
    var safeByte = (code <= maxCode) ? (code & maxCode) : 0x3F;
    bytes[i] = safeByte;
    cleanChars.push(String.fromCharCode(safeByte));
  }

  return {
    text: cleanChars.join(''),
    bytes: bytes // Exact 1-byte-per-char Uint8Array for CRC42 & Blob export
  };
}

// Updated byte-exact 8-bit CRC42 feed (processes 0-255 bytes directly)
function crc42FromBytes(uint8Arr) {
  var MASK42 = (1n << 42n) - 1n;
  var POLY42 = 0x35B2C9A471Dn;
  var TOP42  = 1n << 41n;
  var crc = MASK42;

  for (var i = 0; i < uint8Arr.length; i++) {
    crc ^= (BigInt(uint8Arr[i]) << 34n);
    for (var b = 0; b < 8; b++) {
      if ((crc & TOP42) !== 0n) {
        crc = ((crc << 1n) ^ POLY42) & MASK42;
      } else {
        crc = (crc << 1n) & MASK42;
      }
    }
  }
  return ((crc ^ MASK42) & MASK42).toString(16).toUpperCase().padStart(11, '0');
}
