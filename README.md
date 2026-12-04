# VELORA — E-commerce Store 🛍️

> **A considered approach to online shopping.**

VELORA is a modern e-commerce storefront built with **Next.js, React, JavaScript, and Material UI**. It provides a responsive shopping interface where users can browse products, explore product details, manage a shopping basket, save favorites, and switch between light and dark themes.

This project was developed primarily as a **hands-on learning experience** to strengthen my understanding of React and Next.js through practical implementation.

Rather than focusing on advanced SEO or production-level e-commerce infrastructure, I focused on understanding React Hooks, component architecture, state management, and how different parts of a modern front-end application work together.

🎬 **Live Demo:** [View VELORA](https://velora-ecommerce-store-qvnh5yq38-ftmdhns-projects.vercel.app/)

---

## Preview

<img width="1536" height="1024" alt="Velora Ecommerce Lifestyle Showcase" src="https://github.com/user-attachments/assets/acfb758d-9fea-4e24-bacb-31e7902390f4" />

## Concept

Building an online store involves more than displaying products. It requires managing user interactions, keeping application state consistent, organizing reusable components, and creating a smooth shopping experience.

VELORA was an opportunity to explore these concepts in a practical project.

I paid particular attention to working with **React Hooks**, sharing state between components, managing shopping basket data with Zustand, and using Context API for application-wide functionality.

The main goal was to understand the logic behind these features instead of simply building a static interface.

## Features

- **Home page:** A storefront landing page introducing the shopping experience.
- **Product collection:** Browse products retrieved from the DummyJSON Products API.
- **Product details:** Dedicated product pages with information such as price, brand, category, rating, and availability.
- **Shopping basket:** Add products, update quantities, and remove items.
- **Persistent basket:** Basket data is saved in localStorage using Zustand Persist.
- **Wishlist:** Save and manage favorite products using React Context API.
- **Dark / Light mode:** Switch between two visual themes using a custom Theme Context.
- **Search and sorting:** Explore products through search and sorting functionality.
- **Reusable components:** Shared UI components for products, navigation, and other interface elements.
- **Responsive design:** Layouts adapted for different screen sizes.
- **Custom notifications:** Display feedback for shopping basket interactions.
- **Dynamic routing:** Navigate between product pages using Next.js routing.

## What I Practiced

This project was mainly focused on strengthening my React fundamentals and understanding how state and UI interact.

### React & Hooks

- **useState:** Managing component-level state and handling user interactions.
- **useEffect:** Handling side effects and working with data fetching and browser-related functionality.
- **useContext:** Sharing application-wide state and functionality between components without unnecessary prop drilling.
- **Custom Hooks:** Organizing reusable logic into custom hooks.
- **Component Lifecycle & Re-rendering:** Understanding how state changes affect component rendering.
- **Conditional Rendering:** Displaying different UI states based on application data.
- **Props & Component Communication:** Passing data and functions between reusable components.

### State Management

- **Zustand:** Managing shopping basket state through a centralized store.
- **Zustand Persist:** Keeping basket data available after page refreshes using localStorage.
- **React Context API:** Managing shared functionality such as wishlist and theme settings.
- **Local Storage:** Working with browser storage to persist user preferences and application data.
- **State Updates:** Implementing actions such as adding products, increasing and decreasing quantities, and removing items.

### Next.js & JavaScript

- **App Router:** Understanding Next.js project structure and file-based routing.
- **Dynamic Routes:** Creating individual product pages.
- **Client Components:** Using the `'use client'` directive when browser APIs, hooks, and interactive functionality are needed.
- **API Integration:** Fetching product data from an external API.
- **Async JavaScript:** Working with asynchronous operations and `async/await`.
- **Next.js Navigation:** Using `next/link` for application navigation.
- **Image Handling:** Working with product images and Next.js image configuration.

### UI Development

- **Material UI:** Building interfaces with reusable UI components.
- **MUI Icons:** Using icons throughout the shopping interface.
- **Theme Management:** Implementing light and dark themes.
- **Responsive Styling:** Creating layouts for different screen sizes.
- **Component Reusability:** Keeping the code organized and maintainable.

## SEO & Project Scope

VELORA was primarily developed as a front-end learning project, with a strong focus on React functionality and state management.

Advanced SEO was not the main objective of this project. The implementation prioritizes practicing client-side interactions, React Hooks, shared state, and application architecture rather than comprehensive search-engine optimization.

This is a learning-focused project, not a fully production-ready e-commerce platform.

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Material UI](https://img.shields.io/badge/Material_UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![DummyJSON](https://img.shields.io/badge/DummyJSON-323330?style=for-the-badge)

| Area | Technology |
| --- | --- |
| Framework | Next.js |
| UI Library | React |
| Language | JavaScript |
| UI Components | Material UI |
| State Management | Zustand |
| Shared State | React Context API |
| Persistence | Local Storage / Zustand Persist |
| Data Source | DummyJSON Products API |
| Styling | CSS / Material UI |

## State Management

One of the main learning objectives of VELORA was understanding different approaches to managing state in React.

| Tool | Purpose |
| --- | --- |
| useState | Managing local component state |
| useEffect | Handling side effects |
| useContext | Sharing wishlist and theme state |
| Zustand | Centralized shopping basket management |
| Zustand Persist | Persisting basket data in localStorage |
| Local Storage | Saving browser-side application data |

Using different state management approaches helped me understand when local state is sufficient and when shared or centralized state is more useful.

## Data Source

Product information is retrieved from the **DummyJSON Products API**.

- [DummyJSON Products API](https://dummyjson.com/products?limit=0)
- [DummyJSON Documentation](https://dummyjson.com/docs/products)

The API provides sample product data, including images, prices, categories, ratings, brands, and stock information.

## How It Works

| Step | What happens |
| --- | --- |
| 1. Browse | Users explore the available products. |
| 2. Fetch | Product data is retrieved from the DummyJSON API. |
| 3. Explore | Users open individual product detail pages. |
| 4. Wishlist | Favorite products are managed through Context API. |
| 5. Add to basket | Zustand updates the shopping basket. |
| 6. Persist | Basket data is stored in localStorage. |
| 7. Customize | Users can switch between light and dark themes. |

## Getting Started 🚀

### Prerequisites

- Node.js
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/FtmDhn/velora-ecommerce-store.git

# Navigate to the project directory
cd velora-ecommerce-store

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Future Improvements

- [ ] Improve SEO and metadata configuration.
- [ ] Add more advanced product filtering.
- [ ] Improve loading and error states.
- [ ] Add a complete checkout flow.
- [ ] Integrate a real backend and database.
- [ ] Improve accessibility and keyboard navigation.
- [ ] Add automated tests.
- [ ] Further optimize performance and image loading.

## Developer

**Fatemeh Dehghani** — Junior Front-End Developer

I'm a Computer Engineering graduate interested in building modern, responsive web applications.

VELORA is one of my practical projects for improving my React and Next.js skills. Through this project, I focused on React Hooks, state management, reusable components, API integration, and building interactive user interfaces.

I'm continuously learning, improving my skills, and working on projects that help me grow as a front-end developer.

[![GitHub](https://img.shields.io/badge/GitHub-FtmDhn-181717?style=for-the-badge&logo=github)](https://github.com/FtmDhn)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Fatemeh%20Dehghani-0A66C2?style=for-the-badge&logo=linkedin)](https://ir.linkedin.com/in/fatemeh-dehgani-060973314)
[![Instagram](https://img.shields.io/badge/Instagram-@ftm.dehgni-E4405F?style=for-the-badge&logo=instagram)](https://instagram.com/ftm.dehgni)

---

<div align="center">

**Explore. Discover. Shop. 🛍️**

<sub>A practical project built to learn, experiment, and grow.</sub>

</div>
