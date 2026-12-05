# Gutti Rahul — AWS & DevOps Portfolio

A responsive single-page portfolio built with HTML5, CSS3, and vanilla JavaScript. No front-end frameworks or build tools are required.

## Run locally
1. Extract the `rahul-portfolio.zip` archive.
2. Open `index.html` in a modern browser.
3. For local development, you can optionally use VS Code's Live Server extension, but it is not required.

## Resume
The supplied resume PDF is stored at `assets/Rahul_Gutti_Resume.pdf`. The hero's **Download Resume** link points to this file. Replace it with an updated PDF using the same filename to keep the link working.

## Profile visual
The hero currently uses a CSS-generated GR / cloud illustration rather than a fabricated photograph. If you want to use your own photo:
1. Add your image as `assets/profile.jpg`.
2. Replace the `.profile-placeholder` contents in `index.html` with:
   `<img class="profile-photo" src="assets/profile.jpg" alt="Portrait of Gutti Rahul">`
3. Add CSS for `.profile-photo` (for example, `width:100%; height:100%; object-fit:cover; border-radius:50%;`).

## Contact links
Email, LinkedIn, and GitHub links are filled using the details in the provided resume. Update their `href` values and visible labels in `index.html` if those details change.

## Project links
The DevOps CI/CD project links to the repository shared in the project context. The AWS infrastructure card links to the GitHub profile because a specific repository URL for that project was not included in the resume. Replace it with the exact repository URL if you publish that project.

## Deploy as a static website
Upload the project folder to any static hosting provider that supports HTML/CSS/JS, such as GitHub Pages, Netlify, or Amazon S3 static website hosting. Keep `index.html`, `style.css`, `script.js`, and the `assets/` folder together.

## Features checklist
- [x] Responsive navigation and mobile menu
- [x] Dark/light theme toggle (saves preference when browser storage is available)
- [x] Typing effect and scroll reveal animations
- [x] Reduced-motion accessibility support
- [x] Active navigation and back-to-top button
- [x] Resume download link
- [x] Email, LinkedIn, and GitHub links
- [x] Project, education, training, and certificates sections
- [ ] Add a real profile photo if desired
- [ ] Replace the AWS infrastructure GitHub profile link with a specific repository if available
