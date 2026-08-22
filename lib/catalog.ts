import type { Category, UtilityTool, WeeklyIssue } from "./types";

/**
 * Hand-curated Windows utility listings. They identify an official route and
 * public license information; they are not a substitute for malware testing,
 * security review, or a publisher endorsement.
 */
export const categories: Category[] = [
  { id: "accessibility", label: "Accessibility", description: "Tools that improve readability, input, audio, or everyday comfort.", accent: "violet" },
  { id: "automation", label: "Automation", description: "Repeatable shortcuts, launchers, and task automation.", accent: "amber" },
  { id: "capture", label: "Capture", description: "Screenshots, recordings, and visual communication.", accent: "rose" },
  { id: "developer", label: "Developer", description: "Coding, terminals, and workstation setup.", accent: "cyan" },
  { id: "files", label: "Files", description: "Archive, transfer, sync, and file-navigation utilities.", accent: "blue" },
  { id: "media", label: "Media", description: "Playback and content-creation tools.", accent: "fuchsia" },
  { id: "network", label: "Network", description: "Local transfer and remote file access.", accent: "teal" },
  { id: "privacy", label: "Privacy", description: "Local-first credential and data-control tools.", accent: "emerald" },
  { id: "productivity", label: "Productivity", description: "Focused utilities for daily Windows work.", accent: "orange" },
  { id: "storage", label: "Storage", description: "Disk-space visibility and boot-media tools.", accent: "lime" },
  { id: "system", label: "System", description: "Windows customization, diagnostics, and system management.", accent: "indigo" },
];

export const tools: UtilityTool[] = [
  {
    slug: "powertoys", name: "Microsoft PowerToys", publisher: "Microsoft", officialUrl: "https://github.com/microsoft/PowerToys", comparisonIds: ["powertoys", "microsoft-powertoys"], platform: "Windows 10 and Windows 11", pricing: "Free", license: "MIT License", licenseKind: "open-source", openSource: true,
    description: "A collection of power-user utilities including window zones, a launcher, image resizing, and keyboard tools.", categories: ["productivity", "system"], alternatives: ["AutoHotkey", "Flow Launcher"],
    safety: { level: "moderate", summary: "Listed official route is Microsoft GitHub; WinSignal does not perform malware testing.", disclosure: "Several modules integrate deeply with Windows and may request elevated permission. Enable only the modules you need." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm the current release and installer source before use." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "sysinternals-suite", name: "Sysinternals Suite", publisher: "Microsoft", officialUrl: "https://learn.microsoft.com/sysinternals/downloads/sysinternals-suite", comparisonIds: ["sysinternals-suite", "microsoft-sysinternals"], platform: "Windows", pricing: "Free", license: "Microsoft Sysinternals license terms", licenseKind: "freeware", openSource: false,
    description: "Microsoft diagnostic and administration utilities such as Process Explorer, Autoruns, and TCPView.", categories: ["system", "developer"], alternatives: ["Windows Task Manager", "Process Hacker"],
    safety: { level: "elevated", summary: "Official Microsoft documentation route is listed; WinSignal does not perform malware testing.", disclosure: "These are advanced diagnostic tools that can expose, alter, or terminate system processes and startup entries." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. verify the current tool documentation before changing system state." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "windows-terminal", name: "Windows Terminal", publisher: "Microsoft", officialUrl: "https://github.com/microsoft/terminal", comparisonIds: ["windows-terminal", "microsoft-terminal"], platform: "Windows 10 and Windows 11", pricing: "Free", license: "MIT License", licenseKind: "open-source", openSource: true,
    description: "A modern terminal application for Command Prompt, PowerShell, WSL, and SSH profiles.", categories: ["developer", "productivity"], alternatives: ["ConEmu", "WezTerm"],
    safety: { level: "moderate", summary: "Official Microsoft GitHub route is listed; WinSignal does not perform malware testing.", disclosure: "A terminal can execute commands with your account permissions. Review pasted commands before running them." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check current Windows compatibility and releases." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "7-zip", name: "7-Zip", publisher: "Igor Pavlov", officialUrl: "https://www.7-zip.org/", comparisonIds: ["7-zip", "seven-zip"], platform: "Windows", pricing: "Free", license: "GNU LGPL v2.1 or later, with exceptions for some components", licenseKind: "open-source", openSource: true,
    description: "File archiver and extractor with support for 7z, ZIP, TAR, and many other archive formats.", categories: ["files", "productivity"], alternatives: ["NanaZip", "PeaZip"],
    safety: { level: "low", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Archives from untrusted senders can contain harmful files. Scan and inspect extracted content before opening it." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm the latest supported build at the official site." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "nanazip", name: "NanaZip", publisher: "M2Team", officialUrl: "https://github.com/M2Team/NanaZip", comparisonIds: ["nanazip", "m2team-nanazip"], platform: "Windows 10 and Windows 11", pricing: "Free", license: "MIT License", licenseKind: "open-source", openSource: true,
    description: "A Windows-focused archive utility with Explorer integration, built from the 7-Zip codebase.", categories: ["files", "productivity"], alternatives: ["7-Zip", "PeaZip"],
    safety: { level: "low", summary: "Official project repository is listed; WinSignal does not perform malware testing.", disclosure: "Explorer integrations operate on files you select. Treat downloaded archives as untrusted until inspected." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check release notes and Windows compatibility before install." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "everything", name: "Everything", publisher: "voidtools", officialUrl: "https://www.voidtools.com/", comparisonIds: ["everything", "voidtools-everything"], platform: "Windows", pricing: "Free for personal and commercial use", license: "Proprietary freeware", licenseKind: "freeware", openSource: false,
    description: "An ultra-fast filename and path search tool that builds an index of local NTFS volumes.", categories: ["files", "productivity"], alternatives: ["Windows Search", "Flow Launcher"],
    safety: { level: "moderate", summary: "Official vendor website is listed; WinSignal does not perform malware testing.", disclosure: "Its index can reveal filenames and paths to anyone using the same Windows account. Review sharing and startup settings." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm the current installer and license terms." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "wiztree", name: "WizTree", publisher: "Antibody Software", officialUrl: "https://diskanalyzer.com/", comparisonIds: ["wiztree", "antibody-wiztree"], platform: "Windows", pricing: "Free for personal use; business licensing is offered", license: "Proprietary freeware", licenseKind: "freeware", openSource: false,
    description: "A disk-space analyzer that reads NTFS file-system metadata to show large folders and files quickly.", categories: ["storage", "system"], alternatives: ["WinDirStat", "Windows Storage settings"],
    safety: { level: "low", summary: "Official vendor website is listed; WinSignal does not perform malware testing.", disclosure: "The app displays file and folder metadata. Do not delete items solely from a size view without confirming their purpose." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm the appropriate license for your use." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "windirstat", name: "WinDirStat", publisher: "WinDirStat contributors", officialUrl: "https://windirstat.net/", comparisonIds: ["windirstat", "win-dir-stat"], platform: "Windows", pricing: "Free", license: "GNU GPL v2", licenseKind: "open-source", openSource: true,
    description: "A visual disk-usage viewer that maps files and folders by size.", categories: ["storage", "system"], alternatives: ["WizTree", "Windows Storage settings"],
    safety: { level: "low", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Use its cleanup actions carefully: deleting system or application files can make Windows or software unusable." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. review current Windows support and releases." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "bulk-crap-uninstaller", name: "Bulk Crap Uninstaller", publisher: "Klocman Software", officialUrl: "https://github.com/Klocman/Bulk-Crap-Uninstaller", comparisonIds: ["bulk-crap-uninstaller", "bcu"], platform: "Windows", pricing: "Free", license: "Apache License 2.0", licenseKind: "open-source", openSource: true,
    description: "An advanced uninstaller that can find, remove, and batch-manage installed applications.", categories: ["system", "productivity"], alternatives: ["Windows Settings > Apps", "Revo Uninstaller"],
    safety: { level: "elevated", summary: "Official project repository is listed; WinSignal does not perform malware testing.", disclosure: "Uninstalling in bulk or removing leftovers can delete application data. Review every selection and keep backups." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. verify compatibility before removing installed software." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "sharex", name: "ShareX", publisher: "ShareX Team", officialUrl: "https://github.com/ShareX/ShareX", comparisonIds: ["sharex", "share-x"], platform: "Windows", pricing: "Free", license: "GNU GPL v3", licenseKind: "open-source", openSource: true,
    description: "A configurable screenshot, screen-recording, annotation, and sharing workflow tool.", categories: ["capture", "productivity"], alternatives: ["Greenshot", "Snipping Tool"],
    safety: { level: "moderate", summary: "Official project repository is listed; WinSignal does not perform malware testing.", disclosure: "Automation and upload destinations can send captures off-device. Check capture scope, history, and destination settings." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. review enabled upload services and release notes." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "greenshot", name: "Greenshot", publisher: "Greenshot Team", officialUrl: "https://getgreenshot.org/", comparisonIds: ["greenshot", "green-shot"], platform: "Windows", pricing: "Free", license: "GNU GPL", licenseKind: "open-source", openSource: true,
    description: "A lightweight screenshot utility with annotation and export options.", categories: ["capture", "productivity"], alternatives: ["ShareX", "Snipping Tool"],
    safety: { level: "moderate", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Screenshots may contain sensitive information. Confirm the capture region and export target before sharing." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check the current release and supported integrations." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "keepass", name: "KeePass", publisher: "Dominik Reichl", officialUrl: "https://keepass.info/", comparisonIds: ["keepass", "keepass-password-safe"], platform: "Windows; cross-platform ports are available", pricing: "Free", license: "GNU GPL v2", licenseKind: "open-source", openSource: true,
    description: "A local password manager that stores encrypted credentials in a database you control.", categories: ["privacy", "productivity"], alternatives: ["Bitwarden", "Windows Credential Manager"],
    safety: { level: "moderate", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Your master password and backup strategy are critical. Keep database copies and recovery information secure." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. verify the current build and plugin compatibility." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "syncthing", name: "Syncthing", publisher: "Syncthing Foundation", officialUrl: "https://syncthing.net/", comparisonIds: ["syncthing", "syncthing-foundation"], platform: "Windows, macOS, Linux, Android, and BSD", pricing: "Free", license: "Mozilla Public License 2.0", licenseKind: "open-source", openSource: true,
    description: "A peer-to-peer file synchronization service that can keep chosen folders aligned across your devices.", categories: ["files", "network", "privacy"], alternatives: ["LocalSend", "OneDrive"],
    safety: { level: "moderate", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "It can replicate deletions and changes across devices. Review folder sharing, device IDs, and versioning before enabling sync." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check discovery, relay, and device security settings." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "sumatrapdf", name: "SumatraPDF", publisher: "Krzysztof Kowalczyk", officialUrl: "https://www.sumatrapdfreader.org/", comparisonIds: ["sumatrapdf", "sumatra-pdf"], platform: "Windows", pricing: "Free", license: "GNU GPL v3", licenseKind: "open-source", openSource: true,
    description: "A fast, minimal reader for PDF, ePub, MOBI, XPS, DjVu, and comic-book formats.", categories: ["productivity", "files"], alternatives: ["Microsoft Edge", "Adobe Acrobat Reader"],
    safety: { level: "low", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Documents from unknown sources may include malicious content or links. Apply updates and avoid untrusted downloads." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm the current stable release before install." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "vlc", name: "VLC media player", publisher: "VideoLAN", officialUrl: "https://www.videolan.org/vlc/", comparisonIds: ["vlc", "vlc-media-player"], platform: "Windows, macOS, Linux, Android, and iOS", pricing: "Free", license: "GNU GPL v2 or later", licenseKind: "open-source", openSource: true,
    description: "A cross-platform media player that supports a broad range of local and network media formats.", categories: ["media", "productivity"], alternatives: ["Windows Media Player", "MPV"],
    safety: { level: "low", summary: "Official VideoLAN route is listed; WinSignal does not perform malware testing.", disclosure: "Keep media parsers updated and be cautious with streams or files from unknown sources." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm the current supported download at VideoLAN." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "obs-studio", name: "OBS Studio", publisher: "OBS Project", officialUrl: "https://obsproject.com/", comparisonIds: ["obs-studio", "obs"], platform: "Windows, macOS, and Linux", pricing: "Free", license: "GNU GPL v2", licenseKind: "open-source", openSource: true,
    description: "A scene-based application for recording and live streaming video.", categories: ["media", "capture"], alternatives: ["Xbox Game Bar", "ShareX"],
    safety: { level: "moderate", summary: "Official OBS Project website is listed; WinSignal does not perform malware testing.", disclosure: "Display and audio capture can expose sensitive content. Verify sources, scene visibility, and streaming destinations before going live." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check plug-in compatibility and release notes." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "localsend", name: "LocalSend", publisher: "Tien Do Nam and contributors", officialUrl: "https://localsend.org/", comparisonIds: ["localsend", "local-send"], platform: "Windows, macOS, Linux, Android, and iOS", pricing: "Free", license: "Apache License 2.0", licenseKind: "open-source", openSource: true,
    description: "A local-network file-transfer app for sharing directly between nearby devices.", categories: ["network", "files"], alternatives: ["Syncthing", "Nearby Share"],
    safety: { level: "moderate", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Only accept transfers from devices you recognize, and use trusted networks when sharing sensitive material." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. verify current platform support and network settings." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "rufus", name: "Rufus", publisher: "Akeo Consulting", officialUrl: "https://rufus.ie/", comparisonIds: ["rufus", "rufus-usb"], platform: "Windows", pricing: "Free", license: "GNU GPL v3", licenseKind: "open-source", openSource: true,
    description: "A utility for creating bootable USB drives from operating-system images.", categories: ["storage", "system"], alternatives: ["Ventoy", "Windows Media Creation Tool"],
    safety: { level: "elevated", summary: "Official Rufus website is listed; WinSignal does not perform malware testing.", disclosure: "Writing an image erases the selected USB drive. Confirm the target drive and obtain operating-system images from trusted sources." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check supported image formats and release notes." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "ventoy", name: "Ventoy", publisher: "Ventoy", officialUrl: "https://www.ventoy.net/", comparisonIds: ["ventoy", "ventoy-usb"], platform: "Windows and Linux", pricing: "Free", license: "GNU GPL v3", licenseKind: "open-source", openSource: true,
    description: "A bootable-USB tool that lets you copy multiple ISO files to a prepared drive.", categories: ["storage", "system"], alternatives: ["Rufus", "Windows Media Creation Tool"],
    safety: { level: "elevated", summary: "Official Ventoy website is listed; WinSignal does not perform malware testing.", disclosure: "Preparing a drive can erase data, and boot images run with broad system access. Verify both the drive and image origin." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm UEFI and Secure Boot requirements for your device." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "winscp", name: "WinSCP", publisher: "Martin Prikryl", officialUrl: "https://winscp.net/", comparisonIds: ["winscp", "win-scp"], platform: "Windows", pricing: "Free", license: "GNU GPL", licenseKind: "open-source", openSource: true,
    description: "A graphical SFTP, SCP, FTP, and WebDAV client with synchronization features.", categories: ["network", "files"], alternatives: ["FileZilla", "Windows OpenSSH"],
    safety: { level: "moderate", summary: "Official WinSCP website is listed; WinSignal does not perform malware testing.", disclosure: "Saved credentials and remote-delete actions need care. Verify host keys and avoid storing secrets on shared machines." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. review protocol and credential settings before connecting." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "filezilla", name: "FileZilla Client", publisher: "FileZilla Project", officialUrl: "https://filezilla-project.org/", comparisonIds: ["filezilla", "filezilla-client"], platform: "Windows, macOS, and Linux", pricing: "Free", license: "GNU GPL v2", licenseKind: "open-source", openSource: true,
    description: "A graphical FTP, FTPS, and SFTP client for transferring files to remote servers.", categories: ["network", "files"], alternatives: ["WinSCP", "Windows OpenSSH"],
    safety: { level: "moderate", summary: "Official FileZilla Project website is listed; WinSignal does not perform malware testing.", disclosure: "Use encrypted protocols when available, verify remote hosts, and protect any saved passwords or site profiles." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check current protocol support and downloads." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "qbittorrent", name: "qBittorrent", publisher: "qBittorrent contributors", officialUrl: "https://www.qbittorrent.org/", comparisonIds: ["qbittorrent", "q-bittorrent"], platform: "Windows, macOS, Linux, and FreeBSD", pricing: "Free", license: "GNU GPL v2", licenseKind: "open-source", openSource: true,
    description: "A BitTorrent client with search, RSS, queueing, and remote-control capabilities.", categories: ["network", "files"], alternatives: ["Transmission", "Deluge"],
    safety: { level: "moderate", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Use only torrents and files you are legally authorized to download and share; this listing does not endorse infringement. BitTorrent exposes your IP address to peers, and downloaded files may be harmful." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. review current privacy, proxy, and binding settings." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "libreoffice", name: "LibreOffice", publisher: "The Document Foundation", officialUrl: "https://www.libreoffice.org/", comparisonIds: ["libreoffice", "libre-office"], platform: "Windows, macOS, and Linux", pricing: "Free", license: "MPL 2.0 and LGPL v3 or later", licenseKind: "open-source", openSource: true,
    description: "A full office suite for documents, spreadsheets, presentations, and drawings.", categories: ["productivity", "files"], alternatives: ["Microsoft 365", "OnlyOffice"],
    safety: { level: "low", summary: "Official Document Foundation website is listed; WinSignal does not perform malware testing.", disclosure: "Office documents can contain macros and external links. Use macro security settings and scrutinize unknown files." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check compatibility needs and current release notes." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "autohotkey", name: "AutoHotkey", publisher: "AutoHotkey Foundation LLC", officialUrl: "https://www.autohotkey.com/", comparisonIds: ["autohotkey", "auto-hotkey"], platform: "Windows", pricing: "Free", license: "GNU GPL v2", licenseKind: "open-source", openSource: true,
    description: "A scripting language for keyboard shortcuts, hotkeys, and Windows task automation.", categories: ["automation", "productivity"], alternatives: ["Microsoft PowerToys", "Power Automate"],
    safety: { level: "elevated", summary: "Official AutoHotkey website is listed; WinSignal does not perform malware testing.", disclosure: "Scripts can automate input and execute commands. Read scripts from other people before running them and limit sensitive shortcuts." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm v1 versus v2 script compatibility before use." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "flow-launcher", name: "Flow Launcher", publisher: "Flow Launcher contributors", officialUrl: "https://www.flowlauncher.com/", comparisonIds: ["flow-launcher", "flowlauncher"], platform: "Windows", pricing: "Free", license: "MIT License", licenseKind: "open-source", openSource: true,
    description: "A keyboard-first launcher with file search, plugins, and quick commands.", categories: ["automation", "productivity"], alternatives: ["Microsoft PowerToys Run", "Everything"],
    safety: { level: "moderate", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Plugins may run code and access local data. Install only plugins you trust and review their permissions or source." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check supported plug-ins and current releases." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "eartrumpet", name: "EarTrumpet", publisher: "File-New-Project", officialUrl: "https://github.com/File-New-Project/EarTrumpet", comparisonIds: ["eartrumpet", "ear-trumpet"], platform: "Windows 10 and Windows 11", pricing: "Free", license: "MIT License", licenseKind: "open-source", openSource: true,
    description: "A taskbar audio-control utility with per-app volume and playback-device controls.", categories: ["accessibility", "productivity"], alternatives: ["Windows volume mixer", "PowerToys Video Conference Mute"],
    safety: { level: "low", summary: "Official project repository is listed; WinSignal does not perform malware testing.", disclosure: "It changes local audio routing and volume settings. Check the selected output device before calls or recordings." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm Windows-version support and release notes." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "windhawk", name: "Windhawk", publisher: "Ramen Software", officialUrl: "https://windhawk.net/", comparisonIds: ["windhawk", "ramen-windhawk"], platform: "Windows", pricing: "Free", license: "GNU GPL v3", licenseKind: "open-source", openSource: true,
    description: "A framework for installing community-made Windows customization mods.", categories: ["system", "productivity"], alternatives: ["Microsoft PowerToys", "StartAllBack"],
    safety: { level: "elevated", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Mods can inject into Windows processes and may break after updates. Read each mod source and disable it when troubleshooting." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. review mod compatibility with your Windows build." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "dev-home", name: "Dev Home", publisher: "Microsoft", officialUrl: "https://github.com/microsoft/devhome", comparisonIds: ["dev-home", "microsoft-dev-home"], platform: "Windows 11", pricing: "Free", license: "MIT License", licenseKind: "open-source", openSource: true,
    description: "A Windows developer dashboard for machine setup, repositories, widgets, and developer environment management.", categories: ["developer", "system"], alternatives: ["Windows Settings", "Microsoft PowerToys"],
    safety: { level: "moderate", summary: "Official Microsoft GitHub route is listed; WinSignal does not perform malware testing.", disclosure: "Developer setup features can install tools or change settings. Review each setup task and any linked accounts before continuing." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check current Windows 11 availability and project status." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "peazip", name: "PeaZip", publisher: "Giorgio Tani", officialUrl: "https://peazip.github.io/", comparisonIds: ["peazip", "pea-zip"], platform: "Windows and Linux", pricing: "Free", license: "GNU LGPL v3", licenseKind: "open-source", openSource: true,
    description: "An archive manager with encryption, conversion, and broad format support.", categories: ["files", "privacy"], alternatives: ["7-Zip", "NanaZip"],
    safety: { level: "low", summary: "Official project website is listed; WinSignal does not perform malware testing.", disclosure: "Encryption does not make unknown archives safe. Inspect files before opening and retain any passwords securely." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. check the current release and format support." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
  {
    slug: "pc-manager", name: "Microsoft PC Manager", publisher: "Microsoft", officialUrl: "https://pcmanager.microsoft.com/", comparisonIds: ["pc-manager", "microsoft-pc-manager"], platform: "Windows 10 and Windows 11", pricing: "Free", license: "Microsoft license terms", licenseKind: "freeware", openSource: false,
    description: "A Microsoft utility offering cleanup, startup, process, and basic PC-health management features.", categories: ["system", "storage"], alternatives: ["Windows Settings", "Microsoft PowerToys"],
    safety: { level: "moderate", summary: "Official Microsoft website is listed; WinSignal does not perform malware testing.", disclosure: "Cleanup and startup changes can affect applications and system behavior. Review recommendations before applying them." },
    freshness: { curatedOn: "2026-08-21", officialUrlCheckedOn: "2026-08-21", state: "initial-curation", note: "Initial catalog seed created on 2026-08-21; this is not an individual release verification. confirm your regional availability and current license terms." },
    editorial: { reviewer: "WinSignal editorial seed (automation-assisted)", sourceType: "official-publisher-route", reviewScope: "initial-metadata-only", nextReviewOn: "2026-11-21" },
  },
];

export const issues: WeeklyIssue[] = [
  {
    id: "issue-001", number: 1, publishedOn: "2026-08-21", title: "A calmer Windows toolkit", summary: "A starter collection for focused search, screenshots, archives, and practical system cleanup.", featuredToolSlugs: ["powertoys", "everything", "sharex", "7-zip", "windirstat"],
  },
  {
    id: "issue-002", number: 2, publishedOn: "2026-08-14", title: "Move files with intent", summary: "Tools for direct local transfer, synchronized folders, secure remote access, and archive management.", featuredToolSlugs: ["localsend", "syncthing", "winscp", "nanazip", "peazip"],
  },
  {
    id: "issue-003", number: 3, publishedOn: "2026-08-07", title: "See what Windows is doing", summary: "Advanced diagnostics, disk visibility, audio control, and launch workflows for attentive power users.", featuredToolSlugs: ["sysinternals-suite", "wiztree", "eartrumpet", "flow-launcher", "windows-terminal"],
  },
];

export function getToolBySlug(slug: string): UtilityTool | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: Category["id"]): UtilityTool[] {
  return tools.filter((tool) => tool.categories.includes(category));
}

export function getIssueById(id: string): WeeklyIssue | undefined {
  return issues.find((issue) => issue.id === id);
}