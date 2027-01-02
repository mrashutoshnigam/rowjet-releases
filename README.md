# Rowjet

A native database IDE for Windows, built for speed: its window is there within 0.76 seconds, and the first rows of a million within 0.02. It is also there for macOS, as a preview, and for Linux. It works with SQLite files and SQL Server; PostgreSQL, MySQL and Oracle are planned.

**[Visit the website](https://mrashutoshnigam.github.io/rowjet-releases/)** or **[download the latest version](https://github.com/mrashutoshnigam/rowjet-releases/releases/latest)**

![The Rowjet window: a tree of tables on the left, a query in the SQL editor, and its result below](assets/app-light.png)

## How it compares

| Tool | Window opens | Looks finished | Memory | Program folder |
| --- | ---: | ---: | ---: | ---: |
| Rowjet | 0.64 s | 1.07 s | 22 MB | 44 MB |
| HeidiSQL 12.23 | 1.03 s | 1.47 s | 17 MB | 85 MB |
| SQL Server Management Studio 22.13 | 1.39 s | 2.84 s | 264 MB | 2,933 MB |

We measured this on 1 January 2027 on one Windows 11 computer. Times and memory are the middle ones of five starts, with no database connected. HeidiSQL opens only its small session manager then. Memory is what Task Manager shows. A window looks finished when Windows has faded it in and the tool has filled it. The 0.76 seconds are until Rowjet hands its first picture to the screen, which 19 of 20 starts managed. [How we measured](https://mrashutoshnigam.github.io/rowjet-releases/#method) has the details and limits.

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
