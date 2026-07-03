' Silently starts the Bitcoin School app's local server, hidden (no console window).
' Used by the Startup-folder shortcut so it runs automatically at login.
Set objShell = CreateObject("WScript.Shell")
objShell.CurrentDirectory = "C:\Users\Mansur Madaki\Documents\Bitcoin open source\bitcoin-school-app"
objShell.Run """C:\Users\Mansur Madaki\nodejs\node-v22.22.3-win-x64\node.exe"" serve.js", 0, False
