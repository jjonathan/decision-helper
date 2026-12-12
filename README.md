# Decision Helper

<div align="center">

**A simple, static web tool to help you visualize and compare your choices**

[![GitHub stars](https://img.shields.io/github/stars/jjonathan/decision-helper)](https://github.com/jjonathan/decision-helper/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/jjonathan/decision-helper)](https://github.com/jjonathan/decision-helper/issues)

*A decision sandbox for clarity.*

</div>

---

## 📖 About

Decision Helper is a lightweight, static web application designed to help you make better decisions by visualizing your options. Simply enter your question, add your choices (up to 4), and list the pros and cons for each. The tool presents a clean, visual comparison to help you gain clarity.

### Why Decision Helper?

- **No sign-up required** — runs entirely in your browser
- **Private** — your data stays on your device (localStorage)
- **Simple** — no complex features, just focused decision support
- **Multilingual** — English and Portuguese (Brazil) support
- **Free & Open Source** — no hidden costs, transparent code

---

## 🚀 Getting Started

### Quick Start

1. Visit: https://jjonathan.github.io/decision-helper/
2. Enter your question (e.g., "What should I have for lunch?")
3. Add your choices (Pizza, Sushi, Salad)
4. For each choice, add pros (+) and cons (-)
5. Toggle to **View Mode** to see the comparison

### Local Development

```bash
# Clone the repository
git clone https://github.com/jjonathan/decision-helper.git
cd decision-helper

# Open in browser (or use a simple server)
open index.html

# Or serve with Python
python3 -m http.server 8000
# Then visit http://localhost:8000
```

**Requirements:** None. Just a modern web browser.

---

## 🎯 Features

| Feature | Status |
|---------|--------|
| Question input | ✅ |
| Up to 4 choices | ✅ |
| Add/remove pros & cons | ✅ |
| Visual comparison (✓ / ✗) | ✅ |
| English / Portuguese (BR) | ✅ |
| Edit / View modes | ✅ |
| Data persistence (localStorage) | ✅ |
| Responsive design | ✅ |

---

## 📁 Project Structure

```
decision-helper/
├── index.html      # Main HTML structure
├── style.css       # All styling (responsive, cards, badges)
├── script.js       # Application logic & state management
├── README.md       # This file
├── .spec/          # Detailed specification documents
│   └── README.md   # Technical specs & data structures
└── new-features/   # Ideas for future improvements
    └── README.md   # Feature proposals template
```

---

## 🌍 Languages

- **English (EN)** — Default
- **Português (BR)** — Toggle via button in header

---

## 🤝 Contributing

Contributions are welcome! Please read our guidelines below.

### How to Contribute

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Areas for Contribution

- 🐛 **Bug fixes** — Found an issue? Fix it!
- ✨ **New features** — Check `new-features/` for ideas
- 🌐 **Translations** — Add more languages
- 📝 **Documentation** — Improve guides and docs
- 🎨 **UI/UX** — Enhancements to styling

### Development Tips

- Plain HTML/CSS/JS — no build tools required
- Run `python3 -m http.server 8000` to preview changes
- Test in multiple browsers before submitting

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Inspired by pros/cons list-making techniques
- Built with simplicity in mind
- Thanks to all contributors!

---

<div align="center">

**Made with clarity in mind**

*Decision Helper — Because decisions deserve clarity.*

</div>