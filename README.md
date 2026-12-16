# Vela for Windows

**A place to start. A way back to what you were doing.**

Vela opens on a quiet orbital landscape. Start a search, pick up your last tab, or find a bookmark you saved in another browser. The Chromium engine starts when a page or a browser feature needs it.

[Download the Windows beta](https://github.com/III85III/Vela-Releases/releases/tag/v1.3.0) · [Visit Vela](https://iii85iii.github.io/Vela-Releases/) · [Privacy](https://iii85iii.github.io/Vela-Releases/privacy.html)

![Vela in Night orbit](night.png)

## Three shortcuts worth learning

| Shortcut | What happens |
| --- | --- |
| Ctrl + Shift + A | Search open tabs and jump straight to one |
| Ctrl + Shift + O | Search your locally imported Chrome and Firefox library |
| Ctrl + Space | Find a tool by name |

Switch from Night orbit to Opal orbit with one click. Use Performance to put eligible inactive tabs to sleep. Choose from 20 interface languages at first launch or in Settings → Language. Some controls are still in English.

## Two pages, one window · 1.2

![Vertical tabs and tools](workspace.png)

Open two sites in separate tabs. Right-click the other tab and select **Split with this tab**. Use ⇄ to put the other page under the toolbar. Toggle the collapsible vertical tab list in **Tools → Vertical tabs & sidebar**.

- **Spaces** keeps your sign-ins, bookmarks and settings in separate local profiles.
- **Island** floats above your window with playback controls and download status.
- **Focus** runs a timer and blocks new visits to domains you list. **Boost** puts eligible idle tabs to sleep. Battery saver pauses wallpaper animation.
- **Drop** transfers one file on trusted private Wi-Fi. Vela encrypts the file and its name with a key in the QR link. Each link works once and expires in five minutes. The limit is 128 MiB in either direction. Use trusted Wi-Fi only. An attacker on the network could replace the phone page served over HTTP. Anyone on the network with the link may use it. Incoming files require confirmation, are limited to 128 MiB and use the .download suffix. Verify files before opening them.
- Use **Reader view**, save a full-page PNG or search text PDFs locally. Translation sends the public page address to Google Translate after language selection.

## More ways to browse

- **Ctrl + Shift + N** opens a private window. Temporary files can remain after a crash. Downloads are kept.
- **Tab groups** are available from the tab context menu. Search by group with Ctrl + Shift + A.
- **Site controls** can deny specific permission requests or exempt an origin from the limited tracker filter.
- **Bookmark sync** exchanges encrypted changes through a synced folder you choose. Use a dedicated folder and the same pairing key on both devices. Deletions sync. Back up bookmarks before connecting.
- **Browser colors** accepts hex codes. **Picture in picture** requires a compatible playing video on the main page.
- The MSI registers Vela for HTTP and HTTPS. To use it by default, select Vela in Windows Default apps.

## Before you install

Windows x64 and .NET Framework 4.8 are required. The beta is unsigned. Windows may display a publisher warning. Verify the SHA-256 digest on the release page before opening a file. Save passwords manually under Settings → Passwords. Anyone using your unlocked Windows account can view them. You can explicitly fill a supported login form on its matching HTTPS origin. No form capture, submission or password sync. Keep a separate copy of important bookmarks.

Optional update checks read a signed release notice from GitHub. Installed copies offer a verified installer download and request confirmation before opening setup. Upgrading from 1.0.1 and updating portable copies require a manual download. Uninstall through Windows Settings → Apps. This leaves your local profile in %LOCALAPPDATA%\Vela.

## Feedback

[Open an issue](https://github.com/III85III/Vela-Releases/issues/new) with your Vela version, Windows version, steps and expected result. Issues are public. Remove personal URLs, screenshots of private tabs and access keys before posting.

این مخزن برای دریافت نسخه‌های ویندوز و ثبت بازخورد عمومی است. نسخهٔ بتا امضای دیجیتال ویندوز ندارد. لطفاً اطلاعات خصوصی را در گزارش خطا ننویسید.
