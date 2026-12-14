# Jagdish Shaw — Personal Portfolio

A responsive personal portfolio built for **OIBSIP Web Development & Designing, Level 1 Task 2**. It presents my background, skills, projects, and contact information using HTML, CSS, and vanilla JavaScript.

## Task 2 features

- **Profile and role:** introduces Jagdish Shaw as an aspiring software developer, with a profile photo and initials fallback.
- **About:** summarizes my computer science studies and interests in building web, backend, and security projects.
- **Skills:** displays skills in a visual grid, grouped by language, frontend, backend/data, and tools.
- **Projects:** shows GitHub repository cards with descriptions and links. The page loads public repositories and uses the curated entries in `data.js` if GitHub’s API is unavailable.
- **Contact:** provides my name, email link, and a name/email/message form that opens a prefilled email draft.
- **Navigation:** links to the page sections with smooth scrolling.
- **Responsive design:** adapts the navigation, hero, cards, and content layout for mobile screens.

## Run locally

From this folder, run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. On Windows, `start-local.bat` also starts the server and opens the page.

## Demo checklist

1. Show the profile, role, and avatar in the hero section.
2. Use the navigation to visit About, Education, Skills, Projects, Certificates, and Contact.
3. Show at least two project cards and open a GitHub project link.
4. Enter a name, email, and message in the contact form to show the prefilled email draft. Do not send the draft during the demo.
5. Resize to a mobile width and show the responsive navigation and sections.

For the required recording, begin with a 2-second title card showing **Jagdish Shaw**, **Web Development & Designing**, and **Task 2 — Personal Portfolio**.

## Update portfolio content

- Edit `data.js` for role phrases, education, skills, and fallback GitHub repositories.
- Edit `certificates.js` to add verified certificate details.
- Replace `assets/jagdish_shaw_resume.pdf` to update the resume.
- Update the profile image URL in `index.html` if needed; the initials fallback appears if it fails to load.

## Deployment

The portfolio uses relative paths and can be served as a static site. See the repository README for the OIBSIP Level 1 project links and submission checklist.

## Screenshot

![Desktop screenshot](screenshots/JagdishShaw_Task2.png)

