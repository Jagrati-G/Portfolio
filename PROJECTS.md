# How to Add a New Project

Projects are rendered automatically from a data array in `index.html`.
You never need to duplicate HTML — just add one object to the array.

---

## Step 1 — Add Your Screenshot

Place your project screenshot in the **same folder** as `index.html`.
Use a clear, descriptive filename (e.g. `coderefine.png`, `myproject.png`).

---

## Step 2 — Open `index.html`

Near the bottom of `index.html`, find the `projectsData` array inside the `<script>` block.

---

## Step 3 — Add Your Project Object

Append a new object inside the array, separated by a comma:

```js
{
    title: "My New Project",
    shortDesc: "One or two sentences describing what the project does.",
    image: "mynewproject.png",
    technologies: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://live-demo-url.com",
    githubUrl: "https://github.com/Jagrati-G/repo-name"
}
```

## Field Reference

| Field         | Required | Description                                              |
|---------------|----------|----------------------------------------------------------|
| title         | YES      | Project name — shown as label above/below the card       |
| shortDesc     | YES      | 1-2 sentences visible on the card                        |
| image         | YES      | Screenshot filename (same folder as index.html)          |
| technologies  | YES      | Array of tech strings shown as pills                     |
| liveUrl       | YES      | Full URL for Live Demo button (opens in new tab)         |
| githubUrl     | YES      | Full GitHub repo URL (opens in new tab)                  |

## How the Layout Works

- The tree zigzag layout auto-adjusts as you add projects.
- Up to 4 projects appear in a single row.
- The "Stay Tuned" upcoming node is always the last node automatically.
- On mobile, all nodes collapse to a single column.
- Save index.html and refresh — the new card appears immediately.

## Tech Stack Note

The technologies for CodeRefine are currently set to:
  ["HTML", "CSS", "JavaScript", "AI Integration"]

Update this array to match the actual technologies you used.
