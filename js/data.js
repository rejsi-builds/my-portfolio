const DATA = {
    name: "Rejsi Haxhiaj",
    intro:
        "I enjoy understanding how things work, building software that solves real problems, and exploring what AI can make possible.",
    formKey: "", // free access key from web3forms.com
    bio: "Final-year Computer Engineering student at Epoka University with a strong interest in software engineering, artificial intelligence, and machine learning. Experienced in software development and full-stack web development, with proficiency in Java, Python, C/C#, JavaScript, HTML, and CSS, and working knowledge of SQL and Docker.\n\nGained practical experience in DevOps, CI/CD, and platform engineering during an internship at Raiffeisen Bank Albania, with exposure to real-world development and deployment workflows.\n\nCurrently seeking internship or entry-level opportunities in AI/ML, software engineering, or full-stack development, where I can apply my technical skills, continue learning, and gain practical industry experience.",
    email: "rejsihaxhiaj30@gmail.com",
    cv: "",
    github: "https://github.com/rejsi-builds",
    linkedin: "https://linkedin.com/in/rejsi-haxhiaj-061714416",
    projects: [
        {
            id: "skill-bridge",
            title: "SkillBridge",
            text: "Peer learning platform where Epoka University students learn skills from each other and teach their own.",
            tags: "JavaScript, HTML, CSS, C#, ASP.NET Core, SQLite",
            details: [
                "Team project for Epoka students, with a learning side and a teaching side",
                "I worked on the learning side: course dashboard, schedule, tasks and live webinars",
                "I built the ASP.NET Core endpoints for enrollment, lesson progress, submissions and reviews",
                "In progress: connecting the API to an EF Core and SQLite database and to the frontend"
            ],
            repo: "https://github.com/rejsi-builds/skill-bridge"
        },
        {
            id: "driver-stress",
            title: "Driver Stress Prediction",
            text: "Regression model that predicts a simulated driver stress index (0–100) from traffic and driver features, served in a Streamlit app.",
            tags: "Python, Machine Learning, Streamlit, Kaggle",
            flow: [
                "Traffic and driver inputs",
                "Linear Regression with interaction terms",
                "Streamlit app"
            ],
            details: [
                "Team project with Enso Lani for CEN 352 - Artificial Intelligence",
                "Trained on 35,000 instances with 6 input features",
                "Compared seven models with 5-fold cross-validation",
                "Final CV RMSE of 4.860, against about 16.3 for a mean-prediction baseline"
            ],
            repo: ""
        },
        {
            id: "som",
            title: "Customer Segmentation with SOM",
            text: "Grouping wholesale customers by spending patterns with a Self-Organizing Map and K-Means.",
            tags: "Python, SOM, Clustering, Jupyter",
            flow: ["Standardized spending data", "8 × 8 SOM", "K-Means on neuron weights"],
            details: [
                "440 customers and six product categories",
                "Found three customer groups",
                "Silhouette score of 0.5659, slightly above 0.5483 for direct K-Means"
            ],
            repo: ""
        },
        {
            id: "rbal-monitor",
            title: "RBAL Monitor",
            text: "DevOps dashboard that tracks the health of nine simulated banking services across DEV, UAT and PROD.",
            tags: "Java, JavaScript, Docker, GitHub Actions",
            flow: ["Push to main", "Docker build", "Smoke test", "GitHub release", "Redeploy container"],
            details: [
                "Shows cluster state as stable, degraded or critical, with filtering by environment",
                "Service details include CPU, RAM, uptime, response time and logs",
                "Mock services crash and recover at random, so the dashboard reacts like a real system",
                "CI/CD pipeline runs on a self-hosted Windows runner and reads release history from the GitHub API"
            ],
            repo: "https://github.com/rejsi-builds/rbal-monitor",
            live: "https://rejsi-builds.github.io/rbal-monitor/"
        },
        {
            id: "store",
            title: "Electronics Store Management System",
            text: "JavaFX desktop app for running an electronics store, with separate Admin, Manager and Cashier roles.",
            tags: "Java, JavaFX, OOP",
            details: [
                "Admin: manages staff accounts and roles, and searches employees",
                "Manager: restocks inventory, applies item or sector discounts, generates sales reports and finds the Employee of the Month",
                "Cashier: fills a cart, takes payment and prints the bill, while stock updates automatically",
                "Data is saved to files through a generic DAO class"
            ],
            repo: "https://github.com/rejsi-builds/zen-electronics"
        },
        {
            id: "hospital",
            title: "Hospital Management System",
            text: "Database-driven system for managing hospital data.",
            tags: "MS SQL Server, ERDPlus",
            repo: ""
        },
        {
            id: "bloom",
            title: "Bloom Filter",
            text: "The data structure implemented with a graphical interface.",
            tags: "Java, JavaFX",
            demo: true,
            repo: ""
        }
    ],
    experience: [
        {
            role: "Undergraduate Teaching Assistant",
            place: "Epoka University",
            dates: "Oct 2026 - Present",
            points: [
                "Supporting weekly Java OOP (CEN 215) labs alongside the lecturer",
                "Helping second-year Software Engineering students debug their code",
                "Guiding them in applying encapsulation, inheritance and polymorphism"
            ]
        },
        {
            role: "DevOps Engineer Intern",
            place: "Raiffeisen Bank Albania",
            dates: "Sep 2026 - Oct 2026",
            points: [
                "Built RBAL Monitor (Java, JavaScript, Docker, GitHub Actions) to track 9 simulated banking services across DEV, UAT and PROD",
                "Configured CI/CD pipelines on a self-hosted Windows runner",
                "Automated build and release workflows",
                "Troubleshot pipeline failures using runner logs"
            ]
        },
        {
            role: "Quality Assurance Tester",
            place: "Test IO",
            dates: "Jun 2026 - Aug 2026",
            points: [
                "Executed freelance functional and regression testing on web applications",
                "Authored test cases",
                "Filed reproducible bug reports to support issue resolution"
            ]
        },
        {
            role: "Student Mentor",
            place: "Epoka University",
            dates: "Mar 2025 - Jun 2025",
            points: [
                "Mentored students in 1-on-1 and group sessions for C Programming and Discrete Mathematics",
                "Strengthened analytical thinking and problem-solving skills"
            ]
        }
    ],
    interests: [
        {
            title: "AI & Machine Learning",
            text: "Building with AI agents, ML models, and intelligent automation."
        },
        {
            title: "Backend & Databases",
            text: "REST APIs, EF Core, SQL, and relational data modeling."
        },
        {
            title: "Software Engineering",
            text: "OOP, design patterns, data structures, and maintainable architecture."
        }
    ],
    education: [
        {
            role: "BSc Computer Engineering",
            place: "Epoka University",
            dates: "2024 - 2027",
            points: [
                "GPA 3.63/4.00",
                "100% Merit Scholarship recipient (3 consecutive years)",
                "Active member of GDSC and university programming clubs"
            ]
        }
    ],
    stack: {
        Languages: ["Java", "Python", "C", "C#", "JavaScript", "SQL"],
        Frontend: ["HTML", "CSS", "Bootstrap", "DOM Manipulation", "Fetch API"],
        Frameworks: ["JavaFX", "Spring Boot", "ASP.NET Core"],
        Backend: ["Entity Framework Core", "LINQ", "REST APIs", "JWT"],
        Databases: ["SQLite", "Microsoft SQL Server"]
    }
};

const ICONS = {
    Java: "java",
    Python: "python",
    C: "c",
    "C#": "csharp",
    JavaScript: "javascript",
    HTML: "html5",
    CSS: "css3",
    Bootstrap: "bootstrap",
    "Spring Boot": "spring",
    "ASP.NET Core": "dotnetcore",
    SQLite: "sqlite",
    "Microsoft SQL Server": "microsoftsqlserver"
};
