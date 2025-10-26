import express from 'express';
import { v4 as uuidv4 } from "uuid";
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// --- ES Module Fix for __dirname ---
// The following lines recreate __filename and __dirname in ES module environments
 const __filename = fileURLToPath(import.meta.url);
 const __dirname = dirname(__filename);
// // --- End Fix ---

const port = 8080;
const app = express();

// Middleware to parse incoming request bodies
app.use(express.urlencoded({ extended: true }));

// Setup view engine (EJS) and views path using the defined __dirname
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

// Setup static file serving (e.g., CSS, JS)
app.use(express.static(path.join(__dirname, "public")));

// --- Dummy Data ---
let posts = [
    {
        id: uuidv4(),
        username: "Kuldeep",
        content: "This is my first post"
    },
    {
        id: uuidv4(),
        username: "Satyam",
        content: "mein hu bona h meri pehli post"
    },
    {
        id: uuidv4(),
        username: "Roshan",
        content: "mera naam hai pakhandi"
    }
];

// --- Routes ---

// GET /posts - Index: lists all posts
app.get("/posts", (req, res) => {
    // Renders the EJS template located at views/index.ejs
    res.render("index.ejs", { posts });
});

// GET /posts/new - New: form to create a new post
app.get("/posts/new", (req, res) => {
    // Renders the EJS template located at views/new.ejs
    res.render("new.ejs");
});

// POST /posts - Create: handles form submission and creates a new post
app.post("/posts", (req, res) => {
    // Extracts username and content from the POST request body
    let { username, content } = req.body;
    // Adds a new post with a unique ID
    posts.push({ id: uuidv4(), username, content });
    
    // Redirects the user back to the index page (GET /posts)
    res.redirect("/posts");
    console.log(req.body);
});

// GET /posts/:id - Show: displays details of a specific post
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    
    // Handle case where post is not found
    if (!post) {
        return res.status(404).send("<h1>404 Not Found: The requested post does not exist.</h1>");
    }

    // Renders the EJS template located at views/show.ejs
    res.render("show.ejs", { post });
    console.log(id);
});


// Start the server
app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
});
