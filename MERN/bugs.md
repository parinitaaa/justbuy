# bugs.md

## Overview
This document lists potential bugs, code‑quality issues, and security concerns identified across the **MERN** folder of the JustBuy Grocery Delivery site. The findings are grouped by file and include a brief description, severity rating, and suggested remediation.

---

## 1. HTML Files
| File | Issue | Severity | Suggestion |
|------|-------|----------|------------|
| **index.html** | Inline `onclick` handlers (`setCategory(...)`) – mixes markup with behavior, harder to maintain and can lead to XSS if not sanitized. | Medium | Move event handling to separate JavaScript file and use `addEventListener`.
| | Form `action` attributes point to static pages (`home.html`, `index.html`). No server‑side validation shown. | High | Implement proper POST handling on server, add client‑side validation.
| | Missing `<meta name="viewport">` for responsive design. | Low | Add responsive meta tag.
| | No `alt` attributes on images (if any). | Medium | Provide descriptive `alt` text for accessibility.
| **login.html** | Uses `<input type="submit" value="Login">` without CSRF token or client validation. | High | Add CSRF protection, validate inputs before submission.
| **cart.html**, **checkout.html**, **product.html**, etc. | Likely contain duplicate element IDs (e.g., multiple `id="login"` in different pages). Duplicate IDs can cause JS conflicts. | Medium | Ensure IDs are unique across the DOM.
| **profile.html** | Uses `<img src="profile.png">` without `alt`. | Medium | Add `alt` attribute.
| **All HTML files** | Hard‑coded image paths (e.g., `apple.jpg`). May break if directory changes. | Low | Consider using a config or asset pipeline.

---

## 2. CSS Files
| File | Issue | Severity | Suggestion |
|------|-------|----------|------------|
| **login.css**, **style.css**, **home.css** | Uses fixed pixel sizes, not responsive (`width: 400px`). | Medium | Switch to relative units (`%`, `rem`) and media queries.
| | No CSS variables for colors – makes theme updates cumbersome. | Low | Introduce a design token system with `--primary-color` etc.
| | Some selectors overly generic (`.cat`) could clash with other components. | Low | Scope selectors or use BEM naming.

---

## 3. JavaScript Files
| File | Issue | Severity | Suggestion |
|------|-------|----------|------------|
| **cd.js** | Uses inline `onclick` attributes in HTML (see index.html) for category selection – same concern as above. | Medium | Refactor to attach listeners in JS.
| | Product data is hard‑coded in the client side, exposing full catalog. | High | Move product data to backend API and fetch securely.
| | No error handling for missing images or malformed data. | Low | Add fallback images / try‑catch when accessing properties.
| | No linting rules enforced – possible unused variables, inconsistent formatting. | Low | Run ESLint with a standard config.

---

## 4. General Issues
- **Security**: No Content Security Policy (CSP) headers observed; site may be vulnerable to XSS.
- **Accessibility**: Lack of ARIA attributes, missing focus outlines on interactive elements.
- **Performance**: Large image assets (e.g., `snacks.jpg` 473KB) could impact load time; consider optimization/compression.
- **Maintainability**: Mixing presentation (HTML/CSS) with behavior (inline JS) reduces scalability.
- **SEO**: Pages lack meta description tags and proper heading hierarchy (`<h1>` missing on many pages).

---

## 5. Recommendations Summary
1. **Refactor event handling** – move all inline `onclick` to external JS with `addEventListener`.
2. **Backend Integration** – serve product data via API, protect routes, add CSRF tokens.
3. **Responsive Design** – adopt fluid layout, CSS variables, and media queries.
4. **Accessibility & SEO** – add `alt` texts, ARIA labels, meta tags, proper headings.
5. **Security Hardening** – implement CSP, sanitize any dynamic content, avoid eval.
6. **Performance Optimizations** – compress images, lazy‑load assets.
7. **Linting & Code Quality** – set up ESLint/Prettier, enforce consistent style.

---

