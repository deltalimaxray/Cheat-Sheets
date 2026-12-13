; ============================================================================
; MODULE: compilation_guard.mrc — 99-Min Sector Guard & Hash Table Loader
; ============================================================================

on *:LOAD:{
  if ($hget(comp_deck)) hfree comp_deck
  hmake comp_deck 50
  echo -a [SPEC-042] Compilation Guard Module Loaded (Max: 445,500 Sectors).
}

on *:UNLOAD:{
  if ($hget(comp_deck)) hfree comp_deck
  echo -a [SPEC-042] Compilation Guard Module Unloaded.
}

; Usage: /addtrack <no> <artist> <song> <seconds> <bpm> <direction>
alias addtrack {
  var %no = $1, %artist = $2, %song = $3, %sec = $4, %bpm = $5, %dir = $6
  var %sectors = $calc(%sec * 75)
  var %cur_sec = $hget(comp_deck, total_seconds)
  var %new_sec = $calc(%cur_sec + %sec)

  ; Guard Check: 5940 seconds = 99:00 (445,500 sectors)
  if (%new_sec > 5940) {
    echo -a [SAFETY HALT] Track %no exceeds 99:00 cap ( $+ $calc(%new_sec * 75) $+ / 445500 sectors).
    return
  }

  hadd comp_deck total_seconds %new_sec
  hadd comp_deck track_ $+ %no %artist $+ | $+ %song $+ | $+ %sec $+ | $+ %bpm $+ | $+ %dir
  echo -a [OK] Added #%no: %artist - %song ( $+ $duration(%new_sec) $+ / 99:00)
}
