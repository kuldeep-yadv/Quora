# Copilot Instructions for Quora Codebase

## Project Overview
- This is a simple Express.js web application for posting and viewing short messages ("posts") in a Quora-like style.
- The app uses EJS templates for rendering views and stores posts in an in-memory array (no database).
- Main entry point: `index.js`.

## Architecture & Data Flow
- All logic is in `index.js`. Posts are managed in a local array called `posts`.
- Routes:
  - `GET /posts`: Renders all posts using `views/index.ejs`.
  - `GET /posts/new`: Renders a form for creating a new post (`views/new.ejs`).
  - `POST /posts`: Accepts form data, adds a new post to the array, then redirects to `/posts`.
  - `GET /posts/:id`: Renders a single post in detail (`views/show.ejs`).
- Views are in the `views/` folder and use EJS syntax. Styling is in `public/style.css`.
- Static files are served from `public/`.

## Developer Workflows
- **Start the server:** Run `node index.js` from the project root. The app listens on port 8080.
- **No automated tests** are present. The `test` script in `package.json` is a placeholder.
- **No build step** required; all code is interpreted directly by Node.js.
- **Debugging:** Use `console.log` statements in `index.js` for basic debugging.

## Project-Specific Conventions
- Posts are stored in-memory; restarting the server will reset all posts.
- Each post should have an `id`, `username`, and `content`. New posts created via the form do not get an `id` (potential bug).
- EJS templates expect a `post` or `posts` variable passed from the route handler.
- CSS classes: `.post` for post containers, `.user` for usernames.

## Integration Points & Dependencies
- Uses Express.js and EJS (see `index.js` for setup).
- No database, authentication, or external APIs.
- All dependencies are standard Node.js modules (see `package.json`).

## Patterns & Examples
- **Route Example:**
  ```js
  app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
  });
  ```
- **EJS Usage Example:**
  ```ejs
  <% for(post of posts){ %>
    <div class="post">
      <h3 class="user">@<%= post.username %></h3>
      <p><%= post.content %></p>
    </div>
  <% } %>
  ```

## Key Files
- `index.js`: Main application logic and routing
- `views/`: EJS templates for rendering pages
- `public/style.css`: Basic styling
- `package.json`: Project metadata and scripts

---

If any section is unclear or missing important details, please provide feedback so this guide can be improved for future AI agents.
