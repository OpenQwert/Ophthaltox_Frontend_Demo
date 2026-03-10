# OphthalTox Frontend Demo

[![Demo Status](https://img.shields.io/badge/demo-live-success)](https://your-username.github.io/Ophthaltox_Frontend_Demo/)
[![GitHub Pages](https://img.shields.io/badge/deployment-github_pages-blue)](https://pages.github.com/)

A professional static demo of the OphthalTox ophthalmic drug safety monitoring platform. Built with pure HTML/CSS/JavaScript, featuring a modern Novix-style design with bilingual support (English/Chinese).

## ✨ Features

- 🎨 **Modern UI Design** - Clean, professional interface inspired by Novix.science
- 🌍 **Bilingual Support** - Seamless English/Chinese language switching
- 📱 **Responsive Design** - Perfect display on desktop, tablet, and mobile devices
- ⚡ **Fast Loading** - Pure static files, no backend required
- 🎯 **Simulated Data** - 10 ophthalmic drugs with realistic mock data
- 🔬 **Professional Features**:
  - Drug safety query interface
  - Risk level assessment (High/Medium/Low/No Signal)
  - Three algorithm scores (PRR, ROR, BCPNN)
  - Top 5 adverse events ranking
  - Clinical recommendations

## 🚀 Live Demo

Visit the live demo: **[https://your-username.github.io/Ophthaltox_Frontend_Demo/](https://your-username.github.io/Ophthaltox_Frontend_Demo/)**

## 📦 Quick Start

### Local Preview

```bash
# Clone this repository
git clone https://github.com/your-username/Ophthaltox_Frontend_Demo.git
cd Ophthaltox_Frontend_Demo

# Start a local server
python -m http.server 8000

# Open in browser
# http://localhost:8000
```

### Deploy to Your GitHub

1. **Fork or Clone this repository**
   ```bash
   git clone https://github.com/your-username/Ophthaltox_Frontend_Demo.git
   ```

2. **Push to your GitHub**
   ```bash
   cd Ophthaltox_Frontend_Demo
   git remote set-url origin https://github.com/your-username/Ophthaltox_Frontend_Demo.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to repository **Settings** > **Pages**
   - **Source**: Select **GitHub Actions**
   - Wait for automatic deployment (1-2 minutes)

4. **Access your demo**
   ```
   https://your-username.github.io/Ophthaltox_Frontend_Demo/
   ```

## 📁 Project Structure

```
Ophthaltox_Frontend_Demo/
├── index.html              # Main page (English default)
├── styles.css              # Main styles (Novix design)
├── demo-styles.css         # Demo-specific styles
├── app.js                  # Demo logic with mock data
├── i18n.js                 # Internationalization (EN/ZH)
├── 长征医院logo.jpg        # Hospital logo
├── .github/
│   └── workflows/
│       └── deploy.yml      # Auto-deployment config
└── README.md               # This file
```

## 🎨 Customization

### Modify Drug List

Edit `app.js` - Line 7-18:

```javascript
const MOCK_DRUGS = [
    { chinese_name: '阿柏西普', count: 5234 },
    { chinese_name: '雷珠单抗', count: 4892 },
    // Add more drugs...
];
```

### Modify Query Results

Edit `app.js` - Line 20-88:

```javascript
const MOCK_RESULTS = {
    '阿柏西普': {
        drug: '阿柏西普',
        case_count: 5234,
        signal_scores: { /* ... */ },
        top_events: [/* ... */],
        clinical_recommendations: [/* ... */]
    }
};
```

### Change Colors/Theme

Edit `styles.css` - Line 6-45 (CSS variables):

```css
:root {
    --primary-from: #006cb7;  /* Blue */
    --primary-to: #ef1d2a;    /* Red */
    /* Modify colors here */
}
```

### Add Translations

Edit `i18n.js`:

```javascript
const translations = {
    'en-US': {
        'your.key': 'Your translation'
    },
    'zh-CN': {
        'your.key': '你的翻译'
    }
};
```

## 🌐 Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid/Flexbox
- **JavaScript (ES6+)** - Pure vanilla JS, no frameworks
- **Google Fonts** - Inter + Libre Baskerville
- **SVG Icons** - Inline scalable icons

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ⚠️ Important Notes

### This is a Demo Version

- **Data**: All query results are **simulated mock data**
- **Purpose**: Interface demonstration only
- **Limitation**: Cannot connect to real database
- **Usage**: Not for clinical decision making

### For Full Version

The complete OphthalTox system with real FDA FAERS data access requires:
- Backend API server (Python/FastAPI)
- PostgreSQL database with FAERS data
- Full deployment instructions

Visit: [OphthalTox-MVP](https://github.com/your-username/OphthalTox-MVP)

## 📊 Demo Data

Currently includes **10 ophthalmic drugs**:

1. 阿柏西普 (Aflibercept) - 5,234 cases
2. 雷珠单抗 (Ranibizumab) - 4,892 cases
3. 贝伐珠单抗 (Bevacizumab) - 3,654 cases
4. 康柏西普 (Conbercept) - 2,341 cases
5. 地塞米松 (Dexamethasone) - 1,987 cases
6. 氟轻松 (Fluocinolone) - 1,543 cases
7. 曲安奈德 (Triamcinolone) - 1,432 cases
8. 布林佐胺 (Brinzolamide) - 1,234 cases
9. 噻吗洛尔 (Timolol) - 1,098 cases
10. 拉坦前列素 (Latanoprost) - 987 cases

## 🤝 Contributing

This is a demo project. For the main project:
- Report issues: [OphthalTox-MVP Issues](https://github.com/your-username/OphthalTox-MVP/issues)
- Pull requests: [OphthalTox-MVP](https://github.com/your-username/OphthalTox-MVP)

## 📄 License

Same as the main OphthalTox-MVP project.

## 🔗 Links

- **Main Project**: [OphthalTox-MVP](https://github.com/your-username/OphthalTox-MVP)
- **Live Demo**: [https://your-username.github.io/Ophthaltox_Frontend_Demo/](https://your-username.github.io/Ophthaltox_Frontend_Demo/)
- **FDA FAERS Data**: [https://www.fda.gov/drugs/questions-and-answers-fdas-adverse-event-reporting-system-faers](https://www.fda.gov/drugs/questions-and-answers-fdas-adverse-event-reporting-system-faers)

---

**Made with ❤️ by OphthalTox Team**

*Shanghai Changzheng Hospital - Ophthalmic Drug Safety Monitoring*
