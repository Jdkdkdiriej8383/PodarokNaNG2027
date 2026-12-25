$arr = New-Object byte[] 19460
[System.IO.File]::WriteAllBytes('public/audio/jingle-bells.wav', $arr)
