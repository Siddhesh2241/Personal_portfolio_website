const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const fs = require("fs-extra");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json());

// Data paths
const DATA_DIR = path.join(__dirname, "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const CONTACTS_FILE = path.join(DATA_DIR, "contacts.json");

// Ensure data directory and files exist
async function initData() {
    try {
        await fs.ensureDir(DATA_DIR);
        const projectsExists = await fs.pathExists(PROJECTS_FILE);
        if (!projectsExists) {
            await fs.writeJson(PROJECTS_FILE, [
                {
                    id: 1,
                    title: "Pharma Sales Dashboard",
                    tech: ["Power BI", "SQL", "Excel"],
                    description: "Interactive dashboard for tracking pharmaceutical sales trends and representative performance.",
                    link: "https://github.com/siddhesh-nikam/pharma-dashboard"
                },
                {
                    id: 2,
                    title: "Clinical Trial Data Analysis",
                    tech: ["Python", "Pandas", "Scikit-Learn"],
                    description: "Predictive modeling for patient recruitment success in clinical trials using historical data.",
                    link: "https://github.com/siddhesh-nikam/clinical-analysis"
                }
            ], { spaces: 2 });
        }
        
        const contactsExists = await fs.pathExists(CONTACTS_FILE);
        if (!contactsExists) {
            await fs.writeJson(CONTACTS_FILE, [], { spaces: 2 });
        }
    } catch (err) {
        console.error("Error initializing data:", err);
    }
}

initData();

// Routes
app.get("/api/projects", async (req, res) => {
    try {
        const projects = await fs.readJson(PROJECTS_FILE);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: "Error fetching projects" });
    }
});

app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const contacts = await fs.readJson(CONTACTS_FILE);
        const newContact = {
            id: Date.now(),
            name,
            email,
            message,
            date: new Date().toISOString()
        };
        
        contacts.push(newContact);
        await fs.writeJson(CONTACTS_FILE, contacts, { spaces: 2 });

        res.status(201).json({ message: "Contact form submitted successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Error saving contact information" });
    }
});

app.get("/", (req, res) => {
    res.send("Portfolio Backend API is running...");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
