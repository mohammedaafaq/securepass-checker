# 🔐 SecurePass Checker

A privacy-first password strength checker and secure password generator built with vanilla HTML, CSS, and JavaScript.

**Live demo:** https://mohammedaafaq.github.io/securepass-checker/

## Features

- Real-time password strength estimate and five-point security checklist
- Secure password generation using the browser Web Crypto API
- Adjustable password length (8–32 characters)
- Optional uppercase, lowercase, numbers, and symbols
- Show/hide password and one-click copy
- Responsive dark interface for desktop and mobile
- Client-side processing: passwords are not sent to a server

## Run locally

1. Clone this repository.
2. Open `index.html` in a modern browser.
3. Enter a password to view the live analysis, or generate a new one.

No build tools, dependencies, or backend are required.

## Privacy and security notes

Password analysis runs locally in your browser. Generated passwords use `crypto.getRandomValues()`; generation will show an error if secure randomness is unavailable. Use a unique password for every account and store it in a reputable password manager.

The strength meter is an educational estimate, not a guarantee that a password is safe or has not appeared in a data breach. This project does not transmit passwords to an external service.

## Tech stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- Web Crypto API

## Deployment

The project is configured for GitHub Pages through the workflow in `.github/workflows/deploy.yml`. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions** if it is not already selected.

## License

MIT — see [LICENSE](LICENSE).

## Author

**Mohammed Aafaq**  
[GitHub](https://github.com/mohammedaafaq) · [LinkedIn](https://www.linkedin.com/in/mohammed-aafaq-dev/)
