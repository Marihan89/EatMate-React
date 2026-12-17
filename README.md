# EatMate 🍽️

**No Waste. More Taste.**

EatMate is a recipe and meal-planning web application designed to make
everyday cooking easier, smarter, and more sustainable.

The goal of EatMate is to help users discover recipes, plan meals,
organise shopping lists, and reduce food waste by making better use of
the ingredients they have.

## ✨ Features

EatMate is being developed with the following features in mind:

- **Meal Planning** -- Plan meals and organise what to cook.
- **Recipe Discovery** -- Browse recipes and discover new meal ideas.
- **Smart Shopping** -- Organise ingredients into shopping lists.
- **Save Money** -- Make better use of available ingredients and
  reduce unnecessary purchases.
- **Favourites** -- Save and easily find favourite recipes.
- **Recipe Search** -- Search for recipes by name or ingredients.
- **Recipe Categories** -- Explore recipes by food category.
- **Popular Recipes** -- Discover popular recipes based on user
  interest.

## 🛠️ Technologies

- **React** -- Building the user interface.
- **TypeScript** -- Adding type safety to the application.
- **Vite** -- Development server and build tool.
- **CSS** -- Styling and responsive layouts.
- **Bootstrap Icons** -- Interface icons.

## 📁 Project Structure

```text
EatMate/
├── public/
│   └── images/
├── CSS/
│   ├── base.css
│   ├── components.css
│   ├── features.css
│   ├── Filter.css
│   ├── footer.css
│   ├── formpage.css
│   ├── header.css
│   ├── layout.css
│   ├── recipes.css
│   └── variables.css
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Content.tsx
│   │   ├── Feature.tsx
│   │   ├── Features.tsx
│   │   ├── Filter.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── RecipeCard.tsx
│   │   ├── Recipes.tsx
│   │   └── TopHeader.tsx
│   ├── data/
│   │   ├── features.ts
│   │   ├── footeritems.ts
│   │   ├── headerconfig.ts
│   │   ├── recipes.json
│   │   └── recipes.ts
│   ├── App.css
│   └── App.tsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.ts
```

_This structure reflects the current project layout and may change as
development continues._

## 🧩 Code Organisation

### Components

The `src/components/` folder contains reusable React components:

- **Content.tsx** -- Main page content area.
- **Feature.tsx** and **Features.tsx** -- Individual feature item and
  feature section.
- **Filter.tsx** -- Recipe search and filtering interface.
- **Footer.tsx** -- Bottom navigation.
- **Header.tsx** and **TopHeader.tsx** -- Page header and top
  navigation area.
- **RecipeCard.tsx** -- Displays an individual recipe.
- **Recipes.tsx** -- Displays a collection of recipes.

### Data

The `src/data/` folder contains data used by the components:

- **features.ts** -- Homepage feature shortcut data.
- **footeritems.ts** -- Footer navigation item data.
- **headerconfig.ts** -- Header configuration for different pages.
- **recipes.json** -- Sample recipe data.
- **recipes.ts** -- Recipe-related TypeScript types and definitions.

### CSS

The `CSS/` folder contains styles organised by purpose:

- **variables.css** -- Global design tokens, such as colours, spacing,
  fonts, and border radii.
- **base.css** -- Global defaults and base styles for HTML elements.
- **layout.css** -- Main page layout and shared structural styling.
- **components.css** -- Shared styles for reusable components.
- **header.css** -- Header and banner styles.
- **features.css** -- Homepage feature shortcuts.
- **Filter.css** -- Search and filter section styles.
- **recipes.css** -- Recipe gallery and recipe card styles.
- **footer.css** -- Bottom navigation styles.
- **formpage.css** -- Styles for form-related pages.

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/YOUR-USERNAME/eatmate-react.git
    ```

2.  Navigate to the project folder:

    ```bash
    cd eatmate-react
    ```

3.  Install dependencies:

    ```bash
    npm install
    ```

4.  Start the development server:

    ```bash
    npm run dev
    ```

5.  Open the local URL displayed in your terminal.

## 📱 Design

EatMate follows a mobile-first design approach, with a warm and
welcoming visual style.

The interface uses a combination of beige, brown, orange, and green
tones to create a friendly cooking and food-planning experience.

The layout is designed to adapt Mobile phones and later it will adapt to different screen sizes, including
tablets, and desktop devices.

## 📌 Project Status

EatMate is currently under development.

Features and functionality are being added incrementally. Some features
may still be incomplete or use sample data during development.

## 🎯 Project Goal

The goal of EatMate is to bring recipes, meal planning, and shopping
organisation together in one place while encouraging more sustainable
cooking habits.

**EatMate -- No Waste. More Taste.**
