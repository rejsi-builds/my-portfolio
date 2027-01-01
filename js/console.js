const cmd = byId("cmd");
const results = byId("results");
const reply = byId("reply");

// everything the console can take you to. "keys" are extra words that find it, like filters
const INDEX = [
    ...DATA.projects.map((p) => ({
        label: p.id,
        hint: p.title,
        keys: `${p.title} ${p.text} ${p.tags}`,
        route: "projects/" + p.id
    })),
    { label: "projects", hint: "All projects", keys: "actuators work ls", route: "projects" },
    {
        label: "about",
        hint: "Who I am and what I'm exploring",
        keys: "whoami sensors interests bio",
        route: "about"
    },
    {
        label: "stack",
        hint: "Education and tools",
        keys: "knowledge base education gpa university coursework skills",
        route: "stack"
    },
    {
        label: "experience",
        hint: "Teaching and mentoring",
        keys: "system history teaching assistant mentor",
        route: "experience"
    },
    {
        label: "contact",
        hint: "Get in touch",
        keys: "comms uplink email hire internship",
        route: "contact"
    },
    ...ALL_TAGS.map((t) => ({
        label: t.toLowerCase(),
        hint: "Projects using " + t,
        keys: "grep",
        route: "projects/tag/" + encodeURIComponent(t.toLowerCase())
    })),
    ...LINKS.map(([name, url]) => ({
        label: name.toLowerCase(),
        hint: "Open " + name,
        keys: "link",
        url
    })),
    { label: "home", hint: "Start screen", keys: "cd", route: "" }
];
let matches = [];
let selected = 0;

function search(text) {
    const words = text
        .toLowerCase()
        .replace(/^(open|grep|cd) /, "")
        .split(" ")
        .filter(Boolean);
    if (!words.length) {
        return [];
    }
    const starts = (item) => (item.label.startsWith(words[0]) ? 0 : 1);
    return INDEX.filter((item) =>
        words.every((w) => `${item.label} ${item.keys}`.toLowerCase().includes(w))
    )
        .sort((a, b) => starts(a) - starts(b))
        .slice(0, 6);
}

function show(list) {
    matches = list;
    results.textContent = "";
    list.forEach((item, i) => {
        const b = add(add(results, "li"), "button", "", i === selected ? "on" : "");
        b.type = "button";
        add(b, "strong", item.label);
        add(b, "span", item.hint);
        b.onclick = () => open(item);
    });
}

function reset() {
    cmd.value = "";
    reply.textContent = "";
    selected = 0;
    show([]);
}

function open(item) {
    reset();
    cmd.blur();
    if (item.url) {
        window.open(item.url, "_blank", "noopener");
    } else {
        location.hash = "#/" + item.route;
    }
}

cmd.oninput = () => {
    selected = 0;
    reply.textContent = "";
    show(search(cmd.value));
};

byId("form").onsubmit = (e) => {
    e.preventDefault();
    const [verb, action, ...word] = cmd.value.trim().split(/\s+/);
    if (verb === "bloom" && (action === "add" || action === "check") && word.length) {
        const message = Bloom.run(action, word.join(" "));
        reset();
        reply.textContent = message;
        paintBloom();
    } else if (verb === "help") {
        reset();
        reply.textContent =
            "Type anything: a project, a technology, gpa, contact. Also: bloom add cat, bloom check dog.";
    } else if (matches[selected]) {
        open(matches[selected]);
    } else if (verb) {
        reply.textContent = `Nothing matches "${cmd.value}". Try java, projects or contact.`;
    }
};

cmd.onkeydown = (e) => {
    if (e.key === "Escape") {
        reset();
    } else if (!matches.length) {
        return;
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        selected = (selected + (e.key === "ArrowDown" ? 1 : matches.length - 1)) % matches.length;
        show(matches);
    } else if (e.key === "Tab" && !e.shiftKey && cmd.value !== matches[selected].label) {
        e.preventDefault();
        cmd.value = matches[selected].label;
    }
};

// [text on the chip, label of the console entry it opens]
const CHIPS = [
    ["whoami", "about"],
    ["projects", "projects"],
    ["bloom", "bloom"],
    ["java", "java"],
    ["contact", "contact"]
];

CHIPS.forEach(([text, target]) => {
    const chip = add(byId("chips"), "button", text);
    chip.type = "button";
    chip.onclick = () => {
        open(INDEX.find((item) => item.label === target));
    };
});

// Press / anywhere to jump to the console
addEventListener("keydown", (e) => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        cmd.focus();
    }
});

addEventListener("hashchange", () => {
    reset();
    render();
});
render();
