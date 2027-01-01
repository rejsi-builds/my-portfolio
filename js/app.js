function add(parent, tag, text, className) {
    const el = document.createElement(tag);
    if (text) {
        el.textContent = text;
    }
    if (className) {
        el.className = className;
    }
    parent.appendChild(el);
    return el;
}

function link(parent, text, href, className) {
    const a = add(parent, "a", text, className);
    a.href = href;
    if (href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener";
    }
    return a;
}

const byId = (id) => document.getElementById(id);

const SECTIONS = [
    ["", "Home"],
    ["projects", "Projects"],
    ["about", "About"],
    ["stack", "Stack"],
    ["experience", "Experience"],
    ["contact", "Contact"]
];
const ALL_TAGS = [...new Set(DATA.projects.flatMap((p) => p.tags.split(", ")))];
const LINKS = [
    ["GitHub", DATA.github],
    ["LinkedIn", DATA.linkedin],
    ["Email", DATA.email && "mailto:" + DATA.email],
    ["Resume", DATA.cv]
].filter((l) => l[1]);

function tagLinks(parent, list) {
    const box = add(parent, "div", "", "tags");
    list.forEach((t) => {
        link(box, t, "#/projects/tag/" + encodeURIComponent(t.toLowerCase()));
    });
}

function projectRows(parent, list) {
    const ul = add(parent, "ul", "", "rows");
    list.forEach((p) => {
        const a = link(add(ul, "li"), "", "#/projects/" + p.id);
        add(a, "strong", p.title);
        add(a, "span", p.text);
        add(a, "small", p.tags);
    });
}

// card with dates, title, place and bullet points (experience and education)
function timelineCard(parent, item) {
    const card = add(parent, "article", "", "card job");
    add(card, "small", item.dates);
    add(card, "h2", item.role);
    add(card, "h3", item.place);

    const list = add(card, "ul", "", "points");
    item.points.forEach((point) => {
        add(list, "li", point);
    });
}

// pages
const PAGES = {
    home(el) {
        add(el, "h1", DATA.name);
        add(el, "p", DATA.intro, "lead");
        const grid = add(el, "div", "", "grid");
        [
            ["about", "SENSORS", DATA.interests.map((i) => i.title).join(" · ")],
            ["stack", "KNOWLEDGE_BASE", "Education and stack"],
            ["projects", "ACTUATORS", DATA.projects.length + " projects, including a live demo"],
            ["experience", "SYSTEM_HISTORY", "Teaching, DevOps, QA and mentoring"],
            ["contact", "COMMS_UPLINK", "Get in touch"]
        ].forEach(([route, name, text]) => {
            const a = link(grid, "", "#/" + route);
            add(a, "strong", name);
            add(a, "span", text);
        });
    },

    projects(el, tag) {
        const list = tag
            ? DATA.projects.filter((p) => p.tags.toLowerCase().split(", ").includes(tag))
            : DATA.projects;
        add(el, "h1", "Projects");
        const filter = add(el, "div", "", "tags filter");
        link(filter, "All", "#/projects").classList.toggle("on", !tag);
        ALL_TAGS.forEach((t) => {
            const name = t.toLowerCase();
            const tagLink = link(filter, t, "#/projects/tag/" + encodeURIComponent(name));
            tagLink.classList.toggle("on", tag === name);
        });
        if (list.length) {
            projectRows(el, list);
        } else {
            add(el, "p", `No project uses "${tag}". Pick a tag above.`);
        }
    },

    project(el, p) {
        link(el, "All projects", "#/projects", "crumb");
        add(el, "h1", p.title);
        add(el, "p", p.text, "lead");
        tagLinks(el, p.tags.split(", "));

        if (p.flow) {
            add(el, "h2", "How data moves");
            const flow = add(el, "ol", "", "flow");
            p.flow.forEach((step) => {
                add(flow, "li", step);
            });
        }
        if (p.details) {
            add(el, "h2", "What it does");
            const ul = add(el, "ul", "", "facts");
            p.details.forEach((d) => {
                add(ul, "li", d);
            });
        }
        if (p.demo) {
            bloomDemo(el);
        }
        if (p.repo) {
            const actions = add(el, "div", "", "actions");
            link(actions, "Source code", p.repo, "button");
            if (p.live) {
                link(actions, "Live dashboard", p.live, "button");
            }
        }

        const i = DATA.projects.indexOf(p);
        const pager = add(el, "div", "", "pager");
        const prev = DATA.projects[i - 1];
        const next = DATA.projects[i + 1];
        if (prev) {
            link(pager, "Previous: " + prev.title, "#/projects/" + prev.id);
        }
        if (next) {
            link(pager, "Next: " + next.title, "#/projects/" + next.id, "next");
        }
    },

    about(el) {
        add(el, "h1", "About me");

        const bio = add(el, "div", "", "card bio");
        DATA.bio.split("\n\n").forEach((paragraph) => {
            add(bio, "p", paragraph);
        });

        add(el, "h2", "What I'm exploring");
        const cards = add(el, "div", "", "interests");
        DATA.interests.forEach((item) => {
            const card = add(cards, "article", "", "card");
            add(card, "h3", item.title);
            add(card, "p", item.text, "muted");
        });
    },

    stack(el) {
        add(el, "h1", "Education and stack");
        DATA.education.forEach((item) => {
            timelineCard(el, item);
        });
        add(el, "h2", "Tools I use");
        const dl = add(el, "dl");
        for (const [group, list] of Object.entries(DATA.stack)) {
            add(dl, "dt", group);
            const dd = add(dl, "dd");
            list.forEach((name) => {
                const chip = add(dd, "span", "", "skill");
                if (ICONS[name]) {
                    add(chip, "i").style.setProperty("--icon", `url("../assets/icons/${ICONS[name]}.svg")`);
                }
                add(chip, "span", name);
            });
        }
    },

    experience(el) {
        add(el, "h1", "Experience");
        DATA.experience.forEach((item) => {
            timelineCard(el, item);
        });
    },

    contact(el) {
        const head = add(el, "div", "", "page-head");
        add(head, "h1", "Contact");

        const row = add(head, "div", "", "actions");
        LINKS.forEach(([label, url]) => {
            link(row, label === "Email" ? DATA.email : label, url, "button");
        });

        add(
            el,
            "p",
            "I'm looking for an internship in software engineering or AI/ML. Send me a message.",
            "lead"
        );
        contactForm(el);
    }
};

// Sends through Web3Forms. Without a key it opens the visitor's email app instead.
function contactForm(el) {
    const form = add(el, "form", "", "contact");
    const field = (tag, name, label, type) => {
        const wrap = add(form, "label", label);
        const input = add(wrap, tag);
        input.name = name;
        input.required = true;
        if (type) {
            input.type = type;
        }
        if (tag === "textarea") {
            input.rows = 6;
        }
        return input;
    };
    const name = field("input", "name", "Your name");
    const email = field("input", "email", "Your email", "email");
    const message = field("textarea", "message", "Message");
    const send = add(form, "button", "Send message", "button solid");
    const status = add(form, "p", "", "muted");
    status.setAttribute("role", "status");

    form.onsubmit = async (e) => {
        e.preventDefault();
        if (!DATA.formKey) {
            const body = `${message.value}\n\n${name.value} (${email.value})`;
            location.href = `mailto:${DATA.email}?subject=Portfolio message&body=${encodeURIComponent(body)}`;
            return;
        }
        send.disabled = true;
        status.textContent = "Sending...";
        try {
            const data = new FormData(form);
            data.append("access_key", DATA.formKey);
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: data
            });
            if (!response.ok) {
                throw new Error();
            }
            form.reset();
            status.textContent = "Message sent. Thank you!";
        } catch {
            status.textContent = "The message didn't send. Please email me directly.";
        }
        send.disabled = false;
    };
}

function bloomDemo(el) {
    add(el, "h2", "Try it");
    add(el, "p", 'It can say "maybe" by mistake, but its "no" is always right.', "muted");

    const bits = add(el, "div", "", "bits");
    for (let i = 0; i < 64; i++) {
        add(bits, "i");
    }

    const row = add(el, "div", "", "actions");
    const input = add(row, "input");
    input.id = "word";
    input.placeholder = "Type a word";
    input.maxLength = 30;
    input.setAttribute("aria-label", "Word");

    const out = add(el, "p", "", "result");
    out.setAttribute("aria-live", "polite");
    const act = (action) => {
        Bloom.run(action, input.value);
        input.value = "";
        paintBloom();
    };

    add(row, "button", "Add", "button solid").onclick = () => act("add");
    add(row, "button", "Check", "button").onclick = () => act("check");

    input.onkeydown = (e) => {
        if (e.key === "Enter") {
            act("check");
        }
    };
    paintBloom();
}

function paintBloom() {
    const out = document.querySelector(".result");
    if (!out) {
        return;
    }
    const { bits, probe, message } = Bloom.view();
    document.querySelectorAll(".bits i").forEach((cell, i) => {
        const filled = bits[i] ? "set " : "";
        const probed = probe.includes(i) ? "probe" : "";
        cell.className = filled + probed;
    });
    out.textContent = message;
}

// router
function parse(hash) {
    const [page = "", a, b] = hash.replace(/^#\/?/, "").split("/");
    if (page === "projects" && a === "tag" && b) {
        return { page, arg: decodeURIComponent(b) };
    }

    if (page === "projects" && a) {
        const project = DATA.projects.find((p) => p.id === a);
        if (project) {
            return { page: "project", arg: project };
        }
    }
    return { page: PAGES[page] && page !== "project" ? page : "home" };
}

let firstRender = true;
function render() {
    const { page, arg } = parse(location.hash);
    const el = byId("page");
    el.textContent = "";
    PAGES[page](el, arg);
    document.body.dataset.page = page;
    document.title =
        (page === "home" ? "Agent Console" : el.querySelector("h1").textContent) + " | " + DATA.name;

    const section = page === "project" ? "projects" : page === "home" ? "" : page;
    byId("nav")
        .querySelectorAll("a")
        .forEach((a) => {
            a.toggleAttribute("aria-current", a.dataset.id === section);
        });
    scrollTo(0, 0);

    if (!firstRender && document.activeElement !== byId("cmd")) {
        el.focus({ preventScroll: true });
    }
    firstRender = false;
}

SECTIONS.forEach(([id, label]) => {
    link(byId("nav"), label, "#/" + id).dataset.id = id;
});
byId("skip").onclick = (e) => {
    e.preventDefault();
    byId("page").focus();
};

function tick() {
    byId("clock").textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/Tirane" });
}
tick();
setInterval(tick, 1000);

addEventListener("hashchange", render);
render();
