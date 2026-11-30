# Frontend Mentor - Fylo dark theme landing page solution

This is a solution to the [Fylo dark theme landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/fylo-dark-theme-landing-page-5ca5f2d21e82137ec91a50fd). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the newsletter `input` field is empty or the email address is not formatted correctly

### Links

- Solution URL: [GitHub Repository](https://github.com/AmmaraSirkhot/frontend-mentor-challenges-Fylo-dark-theme-landing-page)
- Live Site URL: [Live site]( https://ammarasirkhot.github.io/frontend-mentor-challenges-Fylo-dark-theme-landing-page/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Responsive units (`rem`)
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework
- [Vite](https://vite.dev/) - Frontend build tool


### What I learned

Building this landing page in React helped me break a multi-section layout down into reusable, data-driven components (such as the feature grid and testimonial cards) rather than repeating markup.

I also learned useState() hook and practiced layering multi-stop CSS linear gradients and background curves cleanly across different viewport widths, and handling interactive states like email validation and smooth SVG hover transitions:

```jsx
function FeaturesCard(props) {
    return (
        <div className="features-card">
            <img src={props.IconImg} alt={props.ImgAlt} />
            <h2>{props.Title}</h2>
            <p>{props.Content}</p>
        </div>
    );
}

export default FeaturesCard;
```
```css
:root {
    /* Primary */
    --Navy-intro-and-email: hsl(217, 28%, 15%);
    --Navy-main-background: hsl(218, 28%, 13%);
    --Navy-footer-background: hsl(216, 53%, 9%);
    --Navy-reviewCard-background: hsl(219, 30%, 18%);

    /* Accent */
    --Teal-color: hsl(176, 68%, 64%);
    --Cyan-color: hsl(198, 60%, 50%);
    --Red-error-color: hsl(0, 100%, 63%);
}

.button {
  background: linear-gradient(to right, var(--Teal-color), var(--Cyan-color));
}
.button:hover {
    background: var(--Teal-color);
}
```
```js
 const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleValidate = () => {
        const trimmedEmail = email.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!trimmedEmail) {
            setError('Please enter an email address.');
        } else if (!emailPattern.test(trimmedEmail)) {
            setError('Please enter a valid email address.');
        } else {
            setError(''); // Clear the warning if valid
            alert('Valid email!'); // Proceed with your form logic here
        }
```

### Continued development

In future projects, I want to continue mastering React and its broader ecosystem of libraries and tools—focusing on state management patterns, accessible form handling, and deploying modular React applications smoothly.

### Useful resources

- React Documentation - Helped structure components cleanly and pass props effectively.

- Vite Guide - Useful for configuring asset handling and building for GitHub Pages.

- MDN Web Docs: linear-gradient() - Great reference for layering multi-stop dark theme backgrounds and button gradients.



### AI Collaboration

- Tools used: Gemini

  How I used it: Used as a thought partner to troubleshoot CSS background image scaling, SVG icon color transitions on hover, and multi-stop gradient transitions between sections.

## Author

- GitHub - @ammarasirkhot
- Frontend Mentor - @ammarasirkhot
