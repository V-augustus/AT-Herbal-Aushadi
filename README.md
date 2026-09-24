# AT Herbal Aushadi 🌿

A modern, responsive web platform for **AT Herbal Aushadi**, designed to provide a smooth digital experience for exploring and purchasing herbal and Ayurvedic products.

The project is built with **Next.js and TypeScript**, with Firebase integration, Razorpay payment support, responsive UI components, form validation, animations, and multilingual capabilities.

## ✨ Features

* 🌿 Modern and responsive user interface
* 🛍️ Product browsing and shopping experience
* 💳 Online payments with Razorpay
* 🔥 Firebase integration
* 🌐 Multilingual support using i18next
* 📱 Progressive Web App (PWA) support
* 🎨 Responsive styling with Tailwind CSS
* ✨ Smooth animations using Framer Motion
* 📝 Form handling and validation with React Hook Form and Zod
* 🔔 User notifications with React Hot Toast
* ☁️ Cloudflare deployment support through OpenNext
* ⚡ Built with Next.js for optimized web performance

## 🛠️ Tech Stack

### Frontend

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Framer Motion**
* **Lucide React**

### Backend & Services

* **Firebase**
* **Razorpay**

### Forms & Validation

* **React Hook Form**
* **Zod**

### Internationalization

* **i18next**
* **react-i18next**
* **next-i18next**

### Deployment

* **Cloudflare Workers**
* **OpenNext**
* **Wrangler**

## 📁 Project Structure

```text
AT-Herbal-Aushadi/
├── public/                 # Static assets
├── src/                    # Application source code
├── .gitignore
├── next.config.js          # Next.js configuration
├── open-next.config.ts     # OpenNext configuration
├── package.json            # Dependencies and scripts
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── wrangler.toml           # Cloudflare configuration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/)
* npm
* Git

### 1. Clone the repository

```bash
git clone https://github.com/V-augustus/AT-Herbal-Aushadi.git
```

### 2. Navigate to the project

```bash
cd AT-Herbal-Aushadi
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory and add the environment variables required by the application.

For example:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

> **Important:** Never commit API secrets, payment secrets, or private credentials to GitHub. Keep sensitive values inside environment variables.

### 5. Run the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

## 📦 Available Scripts

| Command              | Description                           |
| -------------------- | ------------------------------------- |
| `npm run dev`        | Starts the development server         |
| `npm run build`      | Creates a production build            |
| `npm start`          | Starts the production server          |
| `npm run lint`       | Runs linting                          |
| `npm run cf:build`   | Builds the application for Cloudflare |
| `npm run cf:deploy`  | Deploys the application to Cloudflare |
| `npm run cf:preview` | Runs a local Cloudflare preview       |

## 💳 Payment Integration

The application uses **Razorpay** for online payment processing.

The Razorpay integration should be configured using environment variables rather than hardcoding credentials into the source code.

For production deployments, make sure:

* Live Razorpay credentials are stored securely.
* The Razorpay secret is never exposed to the client.
* Payment verification is performed on the server.
* Production and test credentials are kept separate.

## 🔥 Firebase

Firebase is used as part of the application's backend/service infrastructure.

Firebase configuration should be provided through environment variables and should not be hardcoded into the repository.

## 🌐 Internationalization

The project includes internationalization support using:

* `i18next`
* `react-i18next`
* `next-i18next`

This allows the application to support multiple languages and makes it easier to expand the platform to additional regional audiences.

## ☁️ Deployment

The project includes configuration for deploying the Next.js application using **OpenNext and Cloudflare Workers**.

Build for Cloudflare:

```bash
npm run cf:build
```

Deploy:

```bash
npm run cf:deploy
```

For local Cloudflare development:

```bash
npm run cf:preview
```

Make sure all required environment variables and Cloudflare configuration are properly configured before deploying.

## 🔐 Security

Please follow these practices when working with the project:

* Never commit `.env` or `.env.local` files.
* Never expose the Razorpay secret key in frontend code.
* Keep Firebase credentials/configuration properly managed.
* Use server-side payment verification.
* Rotate credentials immediately if they are accidentally exposed.

## 🤝 Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a new branch:

```bash
git checkout -b feature/your-feature
```

3. Make your changes.
4. Commit your changes:

```bash
git commit -m "Add your feature"
```

5. Push the branch:

```bash
git push origin feature/your-feature
```

6. Open a Pull Request.

## 📄 License

This project is currently maintained as a private/company project. Please contact the repository owner before reusing the code, assets, branding, or commercial components.

## 👩‍💻 Author

**V-augustus**

GitHub: [@V-augustus](https://github.com/V-augustus)

---

### 🌿 AT Herbal Aushadi

A modern digital platform bringing herbal and Ayurvedic products to a convenient online experience.
