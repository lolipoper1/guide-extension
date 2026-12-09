# Guide — Template & Text Replacement Manager for Chrome

> **Guide** is a lightweight Chrome extension that lets you store, organize, and instantly access your text templates, quick replies, and autocorrect rules on any website. Stop retyping the same phrases — let Guide do it for you.

---

## ✨ Features

- **📂 Tabbed Notes** — Create unlimited tabs and organize your templates the way you want.
- **⚡ Text Replacement** — Define trigger words that automatically expand into full templates as you type, anywhere on the web.
- **🔍 Smart Search** — Quickly find any note with instant search and save your frequent queries.
- **📝 Comments** — Add comments to notes for better organization without affecting the copied text.
- **📤 Export / Import** — Back up all your notes or share them with others in a single file.
- **🎨 Themes** — Light, dark (invert), and a special "Pink theme" for when you need some sparkle.
- **⌨️ Keyboard Navigation** — Use WASD to navigate notes, `G` to open the panel, and standard shortcuts (`Ctrl+S`, `Enter`, `Esc`).
- **🖱️ Drag & Drop** — Rearrange tabs and notes with your mouse. Guide remembers the order.
- **🔗 Link Opening** — Optionally open links from notes directly.
- **📊 Statistics** — See how many notes and clicks you've accumulated.
<img src="s1.png" alt="Guide Main Screen" width="400">
<img src="s2.png" alt="Guide Tab" width="400">
<img src="s3.png" alt="Guide Search" width="400">
<img src="s4.png" alt="Guide Edit" width="400">
---

## 🚀 Installation

### Option 1: From GitHub (Manual)

1. Download the latest `guide-extension.zip` from the [**Releases**](../../releases) page.
2. Extract the archive to a folder on your computer.
3. Open Chrome and go to `chrome://extensions/`.
4. Enable **Developer mode** (toggle in the top-right corner).
5. Click **Load unpacked** and select the extracted folder.
6. The Guide icon should now appear in your extensions bar. Click it or press `G` (if enabled) to open the panel.

### Option 2: From Chrome Web Store

*(Coming soon — stay tuned!)*

---

## 🛠️ How to Use

1. **Open the Panel** — Hover over the left edge of the screen or press `G` (configurable in Settings).
2. **Create a Tab** — Click "New tab" on the main screen and give it a name.
3. **Add a Note** — Open a tab, click "Add a new note", and paste your template.
4. **Use a Note** — Click any note to copy its content to the clipboard.
5. **Text Replacement** — While creating/editing a note, click "Text replacement" to add a trigger word. Now, typing that word in any text field will auto-expand it.

---

## 🧩 Tech Stack

- **Manifest V3**
- **Vanilla JavaScript** (jQuery for DOM manipulation)
- **Chrome Storage API** (`chrome.storage.local` for persistence)
- **CSS3** (custom styles, animations, backdrop-filter)

---

## 📁 Project Structure
guide-extension/
├── manifest.json # Extension manifest (MV3)
├── content.js # Main logic and UI injection
├── styles.css # All styles for the injected panel
├── jquery.js # jQuery library (v3.4.0)
├── icon.png # Extension icon (all sizes)
└── README.md # This file


---

## 🤝 Contributing

Contributions are welcome! If you have ideas for new features, bug reports, or want to improve the code:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 📬 Contact

- **Author:** [Pavel](https://github.com/lolipoper1)
- **Email:** bearban12@gmail.com
- **GitHub:** [@lolipoper1](https://github.com/lolipoper1)

---

**Made with ❤️ for productivity enthusiasts.**
