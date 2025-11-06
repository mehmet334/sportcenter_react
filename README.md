# 🏋️‍♀️ Sport Center React

Bu proje, haftalık ödev kapsamında geliştirilen **Sport Center** web sitesinin React versiyonudur.
Her **section** ayrı bir component olarak tasarlanmış, ayrıca her section kendi içinde en az **3 alt bileşene** ayrılmıştır.
Tasarım ve işlevsellik, orijinal HTML/CSS sürümüyle birebir korunmuştur.

---

## 🚀 Özellikler

* 🔹 Her section bağımsız bir React bileşeni olarak oluşturulmuştur.
* 🔹 Her bölüm (Header, Hero, Classes, BMI, Trainers, Purchase, Reviews, Contact, Footer) içinde en az 3 alt component bulunur.
* 🔹 Navbar scroll olduğunda renk değiştirir.
* 🔹 Hero bölümünde görsel arka plan + overlay efektleri bulunur.
* 🔹 Classes sekmeleri tıklanarak farklı antrenman içerikleri gösterilir.
* 🔹 BMI bölümünde formdan hesaplanan değere göre dinamik gösterge hareket eder.
* 🔹 Trainer kartları hover olduğunda bilgi kutusu açılır.
* 🔹 Satın alma (Purchase) kartları ve müşteri yorumları (Reviews) orijinal tasarıma uygundur.
* 🔹 Contact bölümünde form + Google Maps entegrasyonu bulunur.

---

## 🧱 Proje Yapısı

```
sportcenter_react/
├── public/
│   └── images/
│       ├── hero-man.jpg
│       ├── logo.png
│       ├── trainer1.jpg
│       ├── purchase1.jpg
│       └── ...
├── src/
│   ├── components/
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── Stats/
│   │   ├── Classes/
│   │   ├── BMI/
│   │   ├── Trainers/
│   │   ├── Purchase/
│   │   ├── Reviews/
│   │   ├── Contact/
│   │   └── Footer/
│   ├── styles/
│   │   ├── global.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── classes.css
│   │   ├── bmi.css
│   │   ├── trainers.css
│   │   ├── purchase.css
│   │   ├── reviews.css
│   │   └── footer.css
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

---

## ⚙️ Kurulum

1️⃣ **Projeyi klonla**

```bash
git clone https://github.com/mehmet334/sportcenter_react.git
cd sportcenter_react
```

2️⃣ **Bağımlılıkları yükle**

```bash
npm install
```

3️⃣ **Geliştirme sunucusunu başlat**

```bash
npm run dev
```

Tarayıcıda şu adresi aç:
👉 [http://localhost:5173](http://localhost:5173)

---

## 🎨 Kullanılan Teknolojiler

| Teknoloji             | Açıklama                         |
| --------------------- | -------------------------------- |
| React 19              | Component tabanlı yapı           |
| Vite 7                | Hızlı geliştirme ortamı          |
| React Router          | Sayfa yönlendirme (isteğe bağlı) |
| CSS3 / Bootstrap 4    | Stil ve responsive yapı          |
| Google Maps Embed API | Konum gösterimi                  |
| JSX + Hooks           | Dinamik UI yönetimi              |

---

## 🌍 Canlı Yayın (GitHub Pages)

Projeyi GitHub Pages’a dağıtmak için:

1️⃣ Paket yükle

```bash
npm install gh-pages --save-dev
```

2️⃣ `package.json` içine şunu ekle

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3️⃣ Yayınla

```bash
npm run deploy
```

📍 Canlı link:

```
https://mehmet334.github.io/sportcenter_react/
```

---

## 🧩 Component Listesi

| Section  | Ana Component  | Alt Componentler                                     |
| -------- | -------------- | ---------------------------------------------------- |
| Header   | `Header.jsx`   | `NavLinks.jsx`, `JoinButton.jsx`                     |
| Hero     | `Hero.jsx`     | `HeroBadge.jsx`, `HeroActions.jsx`                   |
| Stats    | `Stats.jsx`    | `StatGrid.jsx`, `StatCard.jsx`                       |
| Classes  | `Classes.jsx`  | `ClassesTabs.jsx`, `ClassPane.jsx`                   |
| BMI      | `BMI.jsx`      | `BMIForm.jsx`, `BMIScale.jsx`                        |
| Trainers | `Trainers.jsx` | `TrainerGrid.jsx`, `TrainerCard.jsx`                 |
| Purchase | `Purchase.jsx` | `ProductGrid.jsx`, `ProductCard.jsx`                 |
| Reviews  | `Reviews.jsx`  | `ReviewList.jsx`, `ReviewItem.jsx`                   |
| Contact  | `Contact.jsx`  | `ContactInfo.jsx`, `ContactForm.jsx`, `MapEmbed.jsx` |
| Footer   | `Footer.jsx`   | -                                                    |

---
