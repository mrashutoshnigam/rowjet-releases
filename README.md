# Rowjet

A native database IDE for Windows, macOS and Linux that opens in under a second. It works with SQLite files and SQL Server; PostgreSQL, MySQL and Oracle are planned.

**[Visit the website](https://mrashutoshnigam.github.io/rowjet-releases/)** or **[download the latest version](https://github.com/mrashutoshnigam/rowjet-releases/releases/latest)**

![The Rowjet window: a tree of tables on the left, a query in the SQL editor, and its result below](assets/app-light.png)

## How it compares

| Tool | Ready after | Memory on Linux | Windows installer |
| --- | ---: | ---: | ---: |
| Rowjet | 0.34 s | 61 MB | 13 MB |
| HeidiSQL 12.23 | 0.71 s | 51 MB | 18 MB |
| DbGate 7.4.0 | 1.00 s | 229 MB | 151 MB |
| DBX 0.6.86 | 1.07 s | 249 MB | 38 MB |
| Beekeeper Studio 6.3.7 | 2.55 s | 711 MB | 282 MB |
| DBeaver Community 26.3.1 | 3.95 s | 482 MB | 120 MB |

**On Windows, Rowjet needs about 22 MB of memory** with one empty tab, as Task Manager shows it. That is the largest of five runs on Windows 11. Linux counts memory differently, and we have not measured the other tools on Windows, so don't compare this figure with the table.

We measured the table on 1 January 2027 on one Linux computer with a virtual screen. Each time is the middle one of five starts. Installer sizes are those of the Windows downloads. [How we measured](https://mrashutoshnigam.github.io/rowjet-releases/#method) has the details and limits.

## What it does

- Stops any running query, and gives each tab its own session
- Asks before an `UPDATE` or `DELETE` without a `WHERE`, and before it closes an open transaction
- Shows the colour of the connection across the window, so you see where a statement will run
- Completes the names of tables and columns
- Edits the procedures, functions and triggers of SQL Server
- Exports whole results as CSV, JSON or SQL
- Keeps passwords in the password store of your system

## Install

Take the file for your system from the [latest release](https://github.com/mrashutoshnigam/rowjet-releases/releases/latest). None of them is signed yet, so your system asks before it opens Rowjet for the first time.

- **Windows 10 or 11, 64-bit:** run `Rowjet-Setup-x.y.z.exe`. In the warning, choose "More info", then "Run anyway". It needs no administrator.
- **macOS 12 or newer, Apple processor (preview):** open `Rowjet-x.y.z-arm64.dmg`, drag Rowjet to Applications and open it. Then open System Settings, Privacy & Security, and choose "Open Anyway".
- **Ubuntu 24.04, Debian 13 or newer, Intel or AMD 64-bit:** run `sudo apt install ./rowjet_x.y.z_amd64.deb`.

To check a file first, compare its SHA-256 with the one that GitHub shows next to it in the release. A newer version replaces the installed one and keeps your connections and settings.

## Questions and problems

[Open an issue](https://github.com/mrashutoshnigam/rowjet-releases/issues). This repository has the installers and the website, not the source code. The fonts of the website are under the [SIL Open Font License](assets/fonts).
