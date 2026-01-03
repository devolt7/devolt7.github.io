# 🚀 DevPort - Animated Developer Portfolio

A high-performance, cartoon-style animated portfolio website built with **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Designed for scalability, this portfolio is fully data-driven. You can update 99% of the content without touching complex logic—just update the data arrays!

---

## 🛠️ Quick Start (Run Locally)

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Start Development Server:**
    ```bash
    npm run dev
    ```
3.  **Build for Production:**
    ```bash
    npm run build
    ```

---

## 📘 THE "FUTURE YOU" MAINTENANCE GUIDE

Here is exactly how to update every section of this website as you grow in your career.

### 1. 🖼️ Changing Images & Resume
*All static assets should live in the `public/` folder.*

*   **To Change Your Profile Photo:**
    1.  Save your new photo as `heroimg.jpeg` (or any name).
    2.  Put it in the `public/components/` folder (or just `public/`).
    3.  Go to `components/Hero.tsx`.
    4.  Find: `<img src="components/heroimg.jpeg" ... />` and update the path.

*   **To Update Your Resume:**
    1.  Save your new resume as `resume.pdf`.
    2.  Replace the existing file in the `public/` folder.
    3.  *That's it!* The button in `Hero.tsx` and the Footer link point to `/resume.pdf` automatically.

---

### 2. 🦸 Hero Section (Introduction)
*File:* `components/Hero.tsx`

*   **Change Name:** Search for `<h1>` and change "Devkant Prajapati".
*   **Change Typing Text:** Look for the `words` array:
    ```typescript
    const words = [
      "Software Developer", 
      "Java Spring Boot Developer", 
      "Full Stack Developer" // Add more roles here
    ];
    ```
*   **Social Links:** Update `href` inside the `SocialLink` components.

---

### 3. 📝 About Me
*File:* `components/About.tsx`

*   **Update Bio:** Search for the paragraph tags `<p>` inside the `About` component.
*   **"Currently Exploring":** Look for the section with the `Sparkles` icon to update what you are currently learning.
*   **Holographic Cards (The Grid):**
    *   Scroll down to the `return` statement.
    *   You will see `<HologramCard ... />` components.
    *   Change the `title`, `shortDesc`, `detailedDesc`, and `techStack` props directly there.

---

### 4. ⚡ Skills (Percentages & Categories)
*File:* `components/Skills.tsx`

*   **Update Skill Levels:**
    *   Look for `skillCategories` array at the top of the file.
    *   Change the `level` number (0-100) to adjust the liquid bar fill.
    *   Example: `{ name: "Java", level: 95 }`
*   **Add New Skills:**
    *   Just add a new object `{ name: "New Skill", level: 50 }` to the `skills` array inside any category.

---

### 5. 📂 Projects (Adding New Work)
*File:* `components/Projects.tsx`

*   **Add a New Project:**
    *   Find the `const projects: Project[] = [...]` array.
    *   Add a new object to the list:
    ```typescript
    {
      id: 5, // Increment ID
      title: "New Amazing App",
      description: "Description of what it does.",
      tags: ["Next.js", "Supabase", "AI"],
      image: "/path-to-your-image.png", // Put image in public folder
      link: "https://github.com/yourusername/project",
      color: "emerald" // Options: cyan, blue, indigo, purple, emerald
    }
    ```
*   **Mark as "In Progress":**
    *   Add "In Progress" to the `tags` array, and the card will automatically show the glowing "IN PROGRESS" badge instead of "LIVE SYSTEM".

---

### 6. 🎓 Experience & Achievements (Timeline)
*File:* `components/Experience.tsx`

*   **Add Education/Job:**
    *   Find `const education: EducationItem[] = [...]`.
    *   Add a new object. Use `status: "Ongoing"` for current roles (it makes the node glow cyan).
*   **Update Achievements (Hall of Fame):**
    *   Find `const achievements: Achievement[] = [...]`.
    *   Add/Edit objects here.
    *   *Icons:* You can import new icons from `lucide-react` at the top of the file and pass them into the object.

---

### 7. 📬 Contact & Footer
*File:* `components/Contact.tsx`

*   **Update Email:** Search for `workfordevkant@gmail.com` and replace it.
*   **Social Links:** Update the `SocialItem` components.
*   **Footer Year:** The year updates automatically (`new Date().getFullYear()`), so you don't need to touch it!

---

## 🌍 Deployment (GitHub Pages)

This project is configured with **GitHub Actions**.

1.  Push your code to the `main` branch.
2.  Go to your GitHub Repository -> **Settings** -> **Pages**.
3.  Under "Build and deployment", switch Source to **GitHub Actions**.
4.  The action defined in `.github/workflows/main.yml` will automatically build and deploy your site whenever you push changes.

### Important: `vite.config.ts`
If your repository is named `my-portfolio`, make sure your `vite.config.ts` has:
```typescript
export default defineConfig({
  plugins: [react()],
  base: '/my-portfolio/', // MUST MATCH REPO NAME
})
```

---

*Built with ❤️ by Devkant Prajapati*
