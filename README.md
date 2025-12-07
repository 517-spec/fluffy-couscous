# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [Installation](#Installation)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![](./localhost_5173_.png)

### Links

- Solution URL: [Add solution URL here](https://github.com/517-spec/E-commerce-product-page)
- Live Site URL: [Add live site URL here](https://zsneaker.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Tailwind CSS v4
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- React Router - Client-side routing
- Context API - State management
- Vite - Build tool

### What I learned

1. Extracting SVG Attributes to Enable Hover Styling

Initially the SVG wouldn’t change color because the actual color was buried inside the <path /> tag as attributes like fill or fillRule.

I learned to extract those attributes and expose fill so Tailwind or CSS can control it dynamically.

Before (color locked inside SVG)

<svg>
<path fill="#fff" fillRule="evenodd" ... />
</svg>

After (color controlled by parent styles)

<button
onClick={nextImage}
className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-black hover:text-orange-500 transition-colors cursor-pointer "

> <svg width="13" height="18" xmlns="http://www.w3.org/2000/svg">
> <path
> d="m2 1 8 8-8 8"
> stroke="currentColor"
> stroke-width="3"
> fill="none"
> fillRule="evenodd"
> />
> </svg>  
>  </button>

2.  Implementing a Clean Cart Reducer With useReducer
    export function cartReducer(state, action) {
    switch (action.type) {
    case ADD_ITEM: {
    const item = action.payload;
    const existing = state.items.find((p) => p.id === item.id);

          if (existing) {
            return {
              ...state,
              items: state.items.map((p) =>
                p.id === item.id
                  ? { ...p, quantity: p.quantity + item.quantity }
                  : p
              ),
            };
          }

          return { ...state, items: [...state.items, item] };
        }

        case REMOVE_ITEM:
          return {
            ...state,
            items: state.items.filter((p) => p.id !== action.payload.id),
          };

        case CLEAR_CART:
          return { ...state, items: [] };

        default:
          return state;

    }
    }

And then using the reducer inside a global provider:

const [state, dispatch] = useReducer(cartReducer, { items: [] });

### Continued development

While building this project, I identified a few key areas I want to keep improving in future projects:

1. State Management Patterns (Reducers & Context API)
   Understanding when to switch to tools like Zustand or Redux

2. TailwindCSS Architecture & Best Practices
3. Component Decomposition & Reusability
4. Advanced CSS Cleanup & Consistency
5. Routing Structure & Project Scalability
6. Deployment Workflow

### Useful resources

-(https://stackoverflow.com/questions/14061228/remove-white-space-above-and-below-large-text-in-an-inline-block-element) - This helped me to remove default inline-block text margins

## Installation

Clone the repository:

```sh
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```
