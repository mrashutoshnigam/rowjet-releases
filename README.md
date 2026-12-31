# Rowjet

A native desktop database IDE for Windows. It works with SQLite files and SQL Server; PostgreSQL, MySQL and Oracle are planned.

## Install

Download `Rowjet-Setup-x.y.z.exe` from the [latest release](https://github.com/mrashutoshnigam/rowjet-releases/releases/latest) and run it. It needs 64-bit Windows 10 or 11, and no administrator.

The installer isn't signed yet, so Windows shows a warning: choose "More info", then "Run anyway". To check the file first, compare the result of `Get-FileHash Rowjet-Setup-x.y.z.exe` in PowerShell with the SHA-256 that GitHub shows next to the file in the release.

A newer installer replaces the installed version and keeps your connections and settings.

This repository has only the installers, not the source code.
