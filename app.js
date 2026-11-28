
"use strict";

// ==========================================
// APPLICATION SETUP
// ==========================================

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

const DEMO_MODE = new URLSearchParams(
    window.location.search
).get("demo") !== "0";

const STORAGE_KEY = DEMO_MODE
    ? "tec-cafe-demonstration-v6"
    : "tec-cafe-v1";

const TIME_ZONE = "America/Los_Angeles";

const OPEN = 13 * 60;
const CLOSE = 22 * 60;

const DURATIONS = [30, 60, 90, 120];


// ==========================================
// ICONS
// ==========================================

const icons = {
    monitor: `
        <rect x="3" y="4" width="18" height="13" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
    `,

    pin: `
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
        <circle cx="12" cy="10" r="2.5"/>
    `,

    check: `<path d="m5 12 4 4L19 6"/>`,

    arrow: `<path d="M5 12h14m-7-7 7 7-7 7"/>`,

    back: `<path d="M19 12H5m7 7-7-7 7-7"/>`,

    calendar: `
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M7 3v4m10-4v4M3 11h18"/>
    `,

    clock: `
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v5l3 2"/>
    `,

    search: `
        <circle cx="10.5" cy="10.5" r="6.5"/>
        <path d="m16 16 5 5"/>
    `,

    list: `
        <path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>
    `,

    gamepad: `
        <rect x="3" y="6" width="18" height="12" rx="5"/>
        <path d="M7 12h4M9 10v4M16 10h.01M18 13h.01"/>
    `,

    refresh: `
        <path d="M20 8a8 8 0 1 0 1 7M20 3v5h-5"/>
    `,

    bell: `
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>
    `,

    users: `
        <circle cx="9" cy="8" r="3"/>
        <path d="M3 20v-2a6 6 0 0 1 12 0v2"/>
        <path d="M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5"/>
    `
};

function icon(name, size = 20) {
    return `
        <svg
            width="${size}"
            height="${size}"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            ${icons[name] || ""}
        </svg>
    `;
}


// ==========================================
// TEC CAFE LOCATIONS
// ==========================================

const cafes = [
    {
        id: "tec1",
        name: "TEC 1",
        waitlist: 2
    },
    {
        id: "tec2",
        name: "TEC 2",
        waitlist: 4
    }
];


// ==========================================
// TEC 1 AND TEC 2 COMPUTERS
// ==========================================

// All computer data is simulated.
//
// Schedule blocks use minutes after midnight.
// checkedIn: true means physically in use
// during the scheduled session.

const computers = [
    {
        id: "TEC-11",
        cafe: "tec1",
        location: "TEC 1 · North wall, seat 1",
        displays: "Single monitor",

        games: [
            "Valorant",
            "League of Legends",
            "Overwatch 2"
        ],

        blocks: [
            { start: 780, end: 900, checkedIn: true },
            { start: 1080, end: 1170, checkedIn: false }
        ]
    },

    {
        id: "TEC-12",
        cafe: "tec1",
        location: "TEC 1 · North wall, seat 2",
        displays: "Dual monitors",

        games: [
            "Valorant",
            "Counter-Strike 2",
            "Minecraft",
            "Rocket League"
        ],

        blocks: [
            { start: 960, end: 1020, checkedIn: false },
            { start: 1200, end: 1260, checkedIn: false }
        ]
    },

    {
        id: "TEC-13",
        cafe: "tec1",
        location: "TEC 1 · North wall, seat 3",
        displays: "Single monitor",

        games: [
            "League of Legends",
            "Valorant",
            "Teamfight Tactics"
        ],

        blocks: [
            { start: 780, end: 900, checkedIn: false },
            { start: 1050, end: 1170, checkedIn: false }
        ]
    },

    {
        id: "TEC-14",
        cafe: "tec1",
        location: "TEC 1 · South row, seat 1",
        displays: "Single monitor",

        games: [
            "Minecraft",
            "Rocket League",
            "Fortnite"
        ],

        blocks: [
            { start: 1020, end: 1080, checkedIn: false }
        ]
    },

    {
        id: "TEC-15",
        cafe: "tec1",
        location: "TEC 1 · South row, seat 2",
        displays: "Dual monitors",

        games: [
            "Overwatch 2",
            "Counter-Strike 2",
            "Fortnite",
            "Valorant"
        ],

        blocks: [
            { start: 780, end: 930, checkedIn: true },
            { start: 1140, end: 1260, checkedIn: false }
        ]
    },

    {
        id: "TEC-16",
        cafe: "tec1",
        location: "TEC 1 · South row, seat 3",
        displays: "Dual monitors",

        games: [
            "Minecraft",
            "League of Legends",
            "Rocket League",
            "Fortnite"
        ],

        blocks: [
            { start: 1080, end: 1140, checkedIn: false }
        ]
    },


    // ======================================
    // TEC 2 COMPUTERS
    // ======================================

    {
        id: "TEC-21",
        cafe: "tec2",
        location: "TEC 2 · North wall, seat 1",
        displays: "Dual monitors",

        games: [
            "Valorant",
            "Counter-Strike 2",
            "Overwatch 2",
            "Apex Legends"
        ],

        blocks: [
            { start: 780, end: 960, checkedIn: true },
            { start: 1080, end: 1200, checkedIn: false }
        ]
    },

    {
        id: "TEC-22",
        cafe: "tec2",
        location: "TEC 2 · North wall, seat 2",
        displays: "Dual monitors",

        games: [
            "Valorant",
            "League of Legends",
            "Counter-Strike 2",
            "Fortnite"
        ],

        blocks: [
            { start: 780, end: 990, checkedIn: true },
            { start: 1200, end: 1320, checkedIn: false }
        ]
    },

    {
        id: "TEC-23",
        cafe: "tec2",
        location: "TEC 2 · North wall, seat 3",
        displays: "Single monitor",

        games: [
            "Minecraft",
            "Rocket League",
            "Teamfight Tactics"
        ],

        blocks: [
            { start: 960, end: 1050, checkedIn: false }
        ]
    },

    {
        id: "TEC-24",
        cafe: "tec2",
        location: "TEC 2 · South row, seat 1",
        displays: "Single monitor",

        games: [
            "Fortnite",
            "Overwatch 2",
            "Minecraft"
        ],

        blocks: [
            { start: 780, end: 900, checkedIn: false },
            { start: 1140, end: 1260, checkedIn: false }
        ]
    },

    {
        id: "TEC-25",
        cafe: "tec2",
        location: "TEC 2 · South row, seat 2",
        displays: "Dual monitors",

        games: [
            "Valorant",
            "Apex Legends",
            "Counter-Strike 2",
            "Rocket League"
        ],

        blocks: [
            { start: 780, end: 930, checkedIn: true },
            { start: 1020, end: 1110, checkedIn: false }
        ]
    },

    {
        id: "TEC-26",
        cafe: "tec2",
        location: "TEC 2 · South row, seat 3",
        displays: "Dual monitors",

        games: [
            "League of Legends",
            "Minecraft",
            "Fortnite",
            "Overwatch 2"
        ],

        blocks: [
            { start: 780, end: 960, checkedIn: true },
            { start: 1200, end: 1290, checkedIn: false }
        ]
    }
];


// ==========================================
// PACIFIC TIME AND DEMONSTRATION CLOCK
// ==========================================

const pacificFormatter = new Intl.DateTimeFormat(
    "en-US",
    {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }
);

function pacificParts(timestamp) {
    return Object.fromEntries(
        pacificFormatter
            .formatToParts(new Date(timestamp))
            .filter(part => part.type !== "literal")
            .map(part => [
                part.type,
                Number(part.value)
            ])
    );
}

function partsToDate(parts) {
    return [
        parts.year,
        String(parts.month).padStart(2, "0"),
        String(parts.day).padStart(2, "0")
    ].join("-");
}

// Convert Pacific wall-clock time to an
// absolute timestamp, accounting for DST.

function dateTime(date, minutes) {
    const [year, month, day] =
        date.split("-").map(Number);

    const target = Date.UTC(
        year,
        month - 1,
        day,
        0,
        minutes
    );

    let guess = target;

    for (let i = 0; i < 3; i++) {
        const p = pacificParts(guess);

        const represented = Date.UTC(
            p.year,
            p.month - 1,
            p.day,
            p.hour,
            p.minute,
            p.second
        );

        guess += target - represented;
    }

    return guess;
}

// Normal mode uses the actual device clock.
//
// Demonstration mode starts at 2:15 PM Pacific
// on today's date and progresses normally.

const realStartedAt = Date.now();

const demoDate = partsToDate(
    pacificParts(realStartedAt)
);

const demoAnchor = dateTime(
    demoDate,
    14 * 60 + 15
);

function appNow() {
    if (!DEMO_MODE) {
        return Date.now();
    }

    return demoAnchor +
        (Date.now() - realStartedAt);
}

function today() {
    return partsToDate(
        pacificParts(appNow())
    );
}

function currentMinute() {
    const p = pacificParts(appNow());

    return (
        p.hour * 60 +
        p.minute +
        p.second / 60
    );
}

function shiftDate(date, amount) {
    const value = new Date(date + "T12:00:00Z");

    value.setUTCDate(
        value.getUTCDate() + amount
    );

    return value.toISOString().slice(0, 10);
}

function dateLabel(date) {
    return new Date(
        date + "T12:00:00Z"
    ).toLocaleDateString("en-US", {
        timeZone: "UTC",
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

function timeLabel(minutes) {
    const hour = Math.floor(minutes / 60);
    const minute = Math.floor(minutes % 60);

    return (
        (hour % 12 || 12) +
        ":" +
        String(minute).padStart(2, "0") +
        (hour >= 12 ? " PM" : " AM")
    );
}

function clockText() {
    const formatted = new Date(
        appNow()
    ).toLocaleString("en-US", {
        timeZone: TIME_ZONE,
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short"
    });

    return DEMO_MODE
        ? "Simulated · " + formatted
        : formatted;
}

function hoursFor(cafeId, date = today()) {
    // Presentation mode always simulates
    // regular operating hours.

    if (DEMO_MODE) {
        return {
            open: OPEN,
            close: CLOSE
        };
    }

    // Published Fall 2026 special hours.

    const exceptions = {
        tec1: {
            "2026-11-25": null,
            "2026-11-26": null,
            "2026-11-27": null,
            "2026-11-28": null
        },

        tec2: {
            "2026-11-21": {
                open: 780,
                close: 960
            },

            "2026-11-25": {
                open: 780,
                close: 1020
            },

            "2026-11-26": null,
            "2026-11-27": null
        }
    };

    const special = exceptions[cafeId] || {};

    if (
        Object.prototype.hasOwnProperty.call(
            special,
            date
        )
    ) {
        return special[date];
    }

    return {
        open: OPEN,
        close: CLOSE
    };
}

function isOpen(cafeId = null) {
    if (cafeId === null) {
        return cafes.some(
            cafe => isOpen(cafe.id)
        );
    }

    const hours = hoursFor(cafeId);

    if (!hours) {
        return false;
    }

    const minute = currentMinute();

    return (
        minute >= hours.open &&
        minute < hours.close
    );
}

function allTimes() {
    return Array.from(
        { length: (CLOSE - OPEN) / 30 },
        (_, i) => OPEN + i * 30
    );
}


// ==========================================
// LOCAL STORAGE
// ==========================================

// Presentation and normal modes have separate
// reservations and walk-in data.

function loadStorage() {
    try {
        return JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || {};
    } catch {
        return {};
    }
}

const saved = loadStorage();

let reservations = Array.isArray(saved.reservations)
    ? saved.reservations
    : [];

let walkins = Array.isArray(saved.walkins)
    ? saved.walkins
    : [];

let reminder = saved.reminder !== false;
let signedIn = Boolean(saved.signed);

function saveStorage() {
    try {
        localStorage.setItem(
            STORAGE_KEY,

            JSON.stringify({
                reservations,
                walkins,
                reminder,
                signed: signedIn
            })
        );
    } catch {
        // The prototype can still run
        // without local storage.
    }
}


// ==========================================
// APPLICATION STATE
// ==========================================

let page = signedIn ? "find" : "login";

let selected = "TEC-12";

let searchQuery = "";
let statusFilter = "all";

let detailDate = today();
let bookingDate = today();
let bookingStart = null;

let duration = 60;
let editing = null;
let receipt = null;

let reservationTab = "upcoming";
let error = "";

let calendarMonth = new Date(
    today() + "T12:00:00Z"
);

function selectedPC() {
    return computers.find(
        computer => computer.id === selected
    ) || computers[0];
}

function cafeName(computer) {
    return cafes.find(
        cafe => cafe.id === computer.cafe
    )?.name || "TEC Café";
}


// ==========================================
// SCHEDULING LOGIC
// ==========================================

function activeReservation(reservation) {
    return reservation.status === "confirmed";
}

function upcomingReservation(reservation) {
    return activeReservation(reservation) &&
        dateTime(
            reservation.date,
            reservation.start + reservation.duration
        ) > appNow();
}

function blocksFor(computer, date, exclude = null) {
    // Sample schedules repeat every day.

    const sampleBlocks = computer.blocks.map(
        block => ({
            ...block,
            sample: true
        })
    );

    const userBlocks = reservations
        .filter(reservation =>
            activeReservation(reservation) &&
            reservation.pc === computer.id &&
            reservation.date === date &&
            reservation.id !== exclude
        )
        .map(reservation => ({
            start: reservation.start,

            end: reservation.start +
                reservation.duration,

            checkedIn: false,
            sample: false
        }));

    const walkinBlocks = walkins
        .filter(walkin =>
            walkin.pc === computer.id &&
            walkin.date === date
        )
        .map(walkin => ({
            start: walkin.start,
            end: walkin.end,
            checkedIn: true
        }));

    return [
        ...sampleBlocks,
        ...userBlocks,
        ...walkinBlocks
    ];
}

function currentStatus(computer) {
    if (!isOpen(computer.cafe)) {
        return "available";
    }

    const now = currentMinute();

    const currentBlocks = blocksFor(
        computer,
        today()
    ).filter(block =>
        block.start <= now &&
        now < block.end
    );

    // Occupied means physically in use.

    if (
        currentBlocks.some(
            block => block.checkedIn
        )
    ) {
        return "occupied";
    }

    // Reserved means booked but not
    // physically in use.

    if (currentBlocks.length > 0) {
        return "reserved";
    }

    return "available";
}

function slotOK(
    computer,
    date,
    start,
    length,
    exclude = null
) {
    if (
        !Number.isFinite(start) ||
        start % 30 !== 0 ||
        !DURATIONS.includes(length)
    ) {
        return false;
    }

    const hours = hoursFor(computer.cafe, date);

    if (
        !hours ||
        start < hours.open ||
        start + length > hours.close
    ) {
        return false;
    }

    // Reject times that have already passed.

    if (dateTime(date, start) <= appNow()) {
        return false;
    }

    // Occupied and reserved computers may still
    // be booked for future, non-overlapping times.

    return !blocksFor(
        computer,
        date,
        exclude
    ).some(block =>
        start < block.end &&
        start + length > block.start
    );
}

function freeTimes(
    computer,
    date,
    length,
    exclude = null
) {
    return allTimes().filter(start =>
        slotOK(
            computer,
            date,
            start,
            length,
            exclude
        )
    );
}

function chooseValidStart() {
    const times = freeTimes(
        selectedPC(),
        bookingDate,
        duration,
        editing
    );

    if (!times.includes(bookingStart)) {
        bookingStart = times[0] ?? null;
    }
}


// ==========================================
// WALK-IN PRIORITY
// ==========================================

function walkIn(computer) {
    if (!isOpen(computer.cafe)) {
        showToast("The café is currently closed.");
        return;
    }

    if (currentStatus(computer) === "occupied") {
        showToast("This computer is currently in use.");
        return;
    }

    const now = currentMinute();
    const date = today();

    const blocks = blocksFor(computer, date);

    const currentBlocks = blocks.filter(
        block =>
            block.start <= now &&
            now < block.end
    );

    const futureBlocks = blocks.filter(
        block => block.start > now
    );

    // Walk-ins receive priority whenever a
    // computer is physically idle.

    const end = Math.min(
        now + 30,
        hoursFor(computer.cafe, date).close,
        ...currentBlocks.map(block => block.end),
        ...futureBlocks.map(block => block.start)
    );

    if (end <= now) {
        showToast("No walk-in time is available.");
        return;
    }

    walkins.push({
        pc: computer.id,
        date,
        start: now,
        end
    });

    saveStorage();
    render();

    showToast("Walk-in check-in successful.");
}

function endWalkIn(computer) {
    const now = currentMinute();

    walkins = walkins.filter(walkin =>
        !(
            walkin.pc === computer.id &&
            walkin.date === today() &&
            walkin.start <= now &&
            now < walkin.end
        )
    );

    saveStorage();
    render();

    showToast("Walk-in session ended.");
}

function hasActiveWalkIn(computer) {
    const now = currentMinute();

    return walkins.some(walkin =>
        walkin.pc === computer.id &&
        walkin.date === today() &&
        walkin.start <= now &&
        now < walkin.end
    );
}


// ==========================================
// GENERAL UI HELPERS
// ==========================================

function escapeHTML(value) {
    const characters = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value).replace(
        /[&<>"']/g,
        character => characters[character]
    );
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() +
        value.slice(1);
}

function button(
    text,
    action,
    classes = "primary",
    disabled = false
) {
    return `
        <button
            type="button"
            class="btn ${classes}"
            data-action="${escapeHTML(action)}"
            ${disabled ? "disabled" : ""}
        >
            ${text}
        </button>
    `;
}

function pill(status) {
    return `
        <span class="pill ${status}">
            ${capitalize(status)}
        </span>
    `;
}

function options(items, current) {
    return items.map(([value, label]) => `
        <option
            value="${escapeHTML(value)}"
            ${
                String(value) === String(current)
                    ? "selected"
                    : ""
            }
        >
            ${escapeHTML(label)}
        </option>
    `).join("");
}

function showToast(message) {
    toast.textContent = message;
    toast.className = "toast";
    toast.hidden = false;

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.hidden = true;
    }, 2800);
}

function go(nextPage) {
    page = nextPage;
    error = "";

    render();

    window.scrollTo(0, 0);
}

function logo() {
    return `
        <div class="brand">
            <div class="brandmark">
                ${icon("monitor", 24)}
            </div>

            <div>
                <strong>TEC Café</strong>
                <small>Computer Hub</small>
            </div>
        </div>
    `;
}

function hoursText() {
    return (
        (DEMO_MODE ? "Presentation mode" : "Live clock") +
        " · " +
        (
            isOpen()
                ? "Open now"
                : "Currently closed"
        )
    );
}

function pageTitle(title, description) {
    return `
        <div class="pagehead">

            <div>
                <div class="eyebrow">
                    UC San Diego · TEC Café
                </div>

                <h1>${title}</h1>
                <p>${description}</p>
            </div>

            <div class="live-meta">
                <span class="live-clock" data-clock>
                    ${clockText()}
                </span>

                <span class="tag" data-hours>
                    ${hoursText()}
                </span>
            </div>

        </div>
    `;
}

function demoBanner() {
    if (!DEMO_MODE) {
        return "";
    }

    return `
        <div class="demo-banner">
            <div>
                <strong>Presentation mode</strong>
                · Simulated daytime activity
            </div>

            <a href="?demo=0&v=6">
                Use current time
            </a>
        </div>
    `;
}


// ==========================================
// NAVIGATION
// ==========================================

function header() {
    const navigation = [
        ["find", "Find", "search"],
        ["book", "Book", "calendar"],
        ["reservations", "Reservations", "list"]
    ];

    return `
        <header class="header">

            <div class="header-inner">

                ${logo()}

                <nav class="nav" aria-label="Main navigation">

                    ${navigation.map(
                        ([target, title, symbol]) => {

                        const active =
                            page === target ||
                            (
                                target === "find" &&
                                page === "details"
                            ) ||
                            (
                                target === "book" &&
                                page === "success"
                            );

                        return `
                            <button
                                data-action="nav:${target}"
                                class="${active ? "active" : ""}"
                            >
                                ${icon(symbol, 16)}
                                ${title}
                            </button>
                        `;
                    }).join("")}

                </nav>

                <div class="account">

                    <div class="avatar">UC</div>

                    ${button(
                        "Sign out",
                        "signout",
                        "quiet"
                    )}

                </div>

            </div>

        </header>
    `;
}


// ==========================================
// LOGIN PAGE
// ==========================================

function loginPage() {
    return `
        <main class="login">

            <section class="login-hero">

                ${logo()}

                <div class="hero-copy">

                    <div class="eyebrow">
                        UC San Diego · Student spaces
                    </div>

                    <h1>
                        Your computer.<br>
                        <span>Your time.</span>
                    </h1>

                    <p>
                        Find a gaming station and
                        reserve your next session.
                    </p>

                </div>

                <small>
                    CSE 170 · Interactive prototype
                </small>

            </section>

            <section class="login-form">

                <div>
                    <div class="eyebrow">
                        Student access
                    </div>

                    <h1>Welcome back.</h1>

                    <p>Sign in to TEC Café.</p>

                    <label class="field">

                        Demo account

                        <input
                            value="student@ucsd.edu"
                            readonly
                        >

                    </label>

                    ${button(
                        "Enter demo " + icon("arrow", 18),
                        "signin",
                        "primary wide"
                    )}

                    <p class="fine">
                        No real UCSD credentials required.
                    </p>

                    <div style="margin-top:12px">
                        <a
                            class="btn secondary wide"
                            href="${
                                DEMO_MODE
                                    ? "?demo=0&v=6"
                                    : "?demo=1&v=6"
                            }"
                        >
                            ${
                                DEMO_MODE
                                    ? "Switch to current time"
                                    : "Launch presentation mode"
                            }
                        </a>
                    </div>

                    ${
                        DEMO_MODE
                            ? `
                                <p class="fine">
                                    Simulated time starts
                                    at 2:15 PM Pacific.
                                </p>
                            `
                            : ""
                    }

                </div>

            </section>

        </main>
    `;
}


// ==========================================
// SEARCH AND FILTERING
// ==========================================

function matchesFilter(computer) {
    const query = searchQuery
        .trim()
        .toLowerCase();

    const matchesSearch =
        !query ||
        computer.id.toLowerCase().includes(query) ||
        cafeName(computer).toLowerCase().includes(query) ||
        computer.games.some(game =>
            game.toLowerCase().includes(query)
        );

    const matchesStatus =
        statusFilter === "all" ||
        currentStatus(computer) === statusFilter;

    return matchesSearch && matchesStatus;
}

function mapLegend() {
    return `
        <div class="legend">

            <span class="available">
                <i></i> Available
            </span>

            <span class="occupied">
                <i></i> Occupied
            </span>

            <span class="reserved">
                <i></i> Reserved
            </span>

        </div>
    `;
}


// ==========================================
// CAFE STATISTICS
// ==========================================

function cafeComputers(cafe) {
    return computers.filter(
        computer => computer.cafe === cafe.id
    );
}

function cafeStats(cafe) {
    const stations = cafeComputers(cafe);

    const statuses = stations.map(currentStatus);

    const available = statuses.filter(
        status => status === "available"
    ).length;

    const occupied = statuses.filter(
        status => status === "occupied"
    ).length;

    const reserved = statuses.filter(
        status => status === "reserved"
    ).length;

    // Occupancy measures physical usage,
    // rather than the number of reservations.

    const occupancy = stations.length
        ? Math.round(
            occupied / stations.length * 100
        )
        : 0;

    return {
        available,
        occupied,
        reserved,
        occupancy,
        total: stations.length,

        waitlist: isOpen(cafe.id) ? cafe.waitlist : 0
    };
}


// ==========================================
// OCCUPANCY AND WAITLIST UI
// ==========================================

function cafeMetrics(cafe) {
    const stats = cafeStats(cafe);

    const occupancyColor =
        stats.occupancy >= 80
            ? "var(--red)"
            : stats.occupancy >= 50
                ? "var(--gold)"
                : "var(--green)";

    return `
        <div class="cafe-metrics">

            <div class="cafe-metric">

                <small>Occupancy</small>

                <strong style="color:${occupancyColor}">
                    ${stats.occupancy}%
                </strong>

                <div
                    class="occupancy-track"
                    role="progressbar"
                    aria-label="Physical occupancy"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="${stats.occupancy}"
                >

                    <div
                        class="occupancy-fill"
                        style="
                            width:${stats.occupancy}%;
                            background:${occupancyColor};
                        "
                    ></div>

                </div>

                <small>
                    ${stats.occupied} of
                    ${stats.total} computers in use
                </small>

            </div>

            <div class="cafe-metric">

                <small>Waitlist</small>

                <strong>${stats.waitlist}</strong>

                <div class="waitlist-label">
                    ${icon("users", 16)}
                    Students waiting
                </div>

            </div>

        </div>

        <div class="cafe-status-summary">

            <span class="available">
                <i></i>
                ${stats.available} available
            </span>

            <span class="occupied">
                <i></i>
                ${stats.occupied} occupied
            </span>

            <span class="reserved">
                <i></i>
                ${stats.reserved} reserved
            </span>

        </div>
    `;
}


// ==========================================
// INDIVIDUAL CAFE MAP
// ==========================================

function floorMap(cafe) {
    const stations = cafeComputers(cafe);

    return `
        <div class="floor">

            <div class="floor-label">
                North wall / windows
            </div>

            <div class="windows"></div>

            <div class="stations">

                ${stations.map((computer, index) => {

                    const status =
                        currentStatus(computer);

                    return `
                        ${
                            index === 3
                                ? '<div class="aisle"></div>'
                                : ""
                        }

                        <button
                            class="station ${status}"
                            data-action="pc:${computer.id}"
                            ${
                                !matchesFilter(computer)
                                    ? "disabled"
                                    : ""
                            }
                            aria-label="${computer.id}, ${status}"
                        >

                            ${icon("monitor", 28)}

                            <strong>
                                ${computer.id}
                            </strong>

                            <small>
                                ${capitalize(status)}
                            </small>

                        </button>
                    `;
                }).join("")}

            </div>

            <div class="floor-bottom">
                <span>↑ Entrance</span>
                <span>Café counter</span>
            </div>

        </div>

        ${
            stations.some(matchesFilter)
                ? ""
                : `
                    <p class="no-matches">
                        No matching computers here.
                    </p>
                `
        }
    `;
}


// ==========================================
// CAFE DASHBOARD CARDS
// ==========================================

function cafeCard(cafe) {
    return `
        <section class="card cafe-card">

            <div class="cafe-heading">

                <div>
                    <div class="eyebrow">
                        Gaming lounge
                    </div>

                    <h2>${cafe.name}</h2>
                </div>

                <span
                    class="cafe-open-status
                    ${isOpen(cafe.id) ? "is-open" : ""}"
                >
                    ${isOpen(cafe.id) ? "Open" : "Closed"}
                </span>

            </div>

            ${cafeMetrics(cafe)}

            ${floorMap(cafe)}

        </section>
    `;
}

function cafesHTML() {
    return cafes.map(cafeCard).join("");
}


// ==========================================
// MAIN DASHBOARD
// ==========================================

function findPage() {
    return `
        ${pageTitle(
            "Find a computer",
            "Explore both TEC Café locations."
        )}

        ${demoBanner()}

        <section class="card dashboard-toolbar">

            <div class="filters">

                <label class="field">

                    Search by computer or game

                    <input
                        id="search"
                        placeholder="e.g. TEC-21 or Valorant"
                        value="${escapeHTML(searchQuery)}"
                    >

                </label>

                <label class="field">

                    Current status

                    <select id="status-filter">

                        ${options([
                            ["all", "All computers"],
                            ["available", "Available"],
                            ["occupied", "Occupied"],
                            ["reserved", "Reserved"]
                        ], statusFilter)}

                    </select>

                </label>

            </div>

            <div class="toolbar-actions">

                ${
                    !DEMO_MODE
                        ? `
                            <a
                                class="btn quiet"
                                href="?demo=1&v=6"
                            >
                                Presentation mode
                            </a>
                        `
                        : ""
                }

                ${button(
                    "Clear filters",
                    "clear",
                    "quiet"
                )}

                ${button(
                    icon("refresh", 16) + " Refresh",
                    "refresh",
                    "quiet"
                )}

            </div>

        </section>

        <div id="closed-notice">
            ${closedNotice()}
        </div>

        <div class="cafe-grid" id="map">
            ${cafesHTML()}
        </div>

        <div class="dashboard-legend">
            ${mapLegend()}
        </div>
    `;
}

function closedNotice() {
    return !isOpen()
        ? `
            <div class="note" style="margin-bottom:18px">

                ${icon("clock", 18)}

                Both cafés are currently closed.
                Future reservations are still available.

            </div>
        `
        : "";
}

function refreshMap() {
    const map = document.querySelector("#map");

    const notice = document.querySelector(
        "#closed-notice"
    );

    if (map) {
        map.innerHTML = cafesHTML();
    }

    if (notice) {
        notice.innerHTML = closedNotice();
    }
}


// ==========================================
// DAILY AVAILABILITY TIMELINE
// ==========================================

function timelineLegend() {
    return `
        <div class="legend">

            <span class="available">
                <i></i> Free
            </span>

            <span class="reserved">
                <i></i> Booked
            </span>

            <span class="occupied">
                <i></i> In use now
            </span>

            <span class="elapsed">
                <i></i> Past / started
            </span>

        </div>
    `;
}

function timeline(
    computer,
    date,
    bookingMode = false
) {
    const exclude = bookingMode ? editing : null;

    const blocks = blocksFor(
        computer,
        date,
        exclude
    );

    const now = currentMinute();

    return `
        <div class="timeline">

            ${allTimes().map(start => {

                const end = start + 30;

                const overlapping = blocks.filter(
                    block =>
                        start < block.end &&
                        end > block.start
                );

                const past =
                    dateTime(date, end) <= appNow();

                const nowSlot =
                    date === today() &&
                    start <= now &&
                    now < end;

                const physicallyOccupied =
                    nowSlot &&
                    overlapping.some(block =>
                        block.checkedIn &&
                        block.start <= now &&
                        now < block.end
                    );

                let status = "available";
                let label = "Free";

                const hours = hoursFor(computer.cafe, date);

                if (
                    !hours ||
                    start < hours.open ||
                    end > hours.close
                ) {
                    status = "elapsed";
                    label = "Closed";
                } else if (past) {
                    status = "elapsed";
                    label = "Past";

                } else if (physicallyOccupied) {
                    status = "occupied";
                    label = "In use";

                } else if (overlapping.length) {
                    status = "reserved";
                    label = "Booked";

                } else if (
                    dateTime(date, start) <= appNow()
                ) {
                    status = "elapsed";
                    label = "Started";
                }

                const enabled = slotOK(
                    computer,
                    date,
                    start,
                    bookingMode ? duration : 30,
                    exclude
                );

                if (
                    bookingMode &&
                    status === "available" &&
                    !enabled
                ) {
                    label = "Too short";
                }

                const chosen =
                    bookingMode &&
                    bookingStart === start;

                const action = bookingMode
                    ? "timeline-start"
                    : "timeline-book";

                return `
                    <button
                        class="timeline-slot ${status}
                            ${nowSlot ? "now-slot" : ""}
                            ${chosen ? "chosen-slot" : ""}"
                        data-action="${action}:${start}"
                        ${enabled ? "" : "disabled"}
                        aria-label="${timeLabel(start)}, ${label}"
                    >

                        <strong>${timeLabel(start)}</strong>

                        <small>${label}</small>

                    </button>
                `;
            }).join("")}

        </div>

        ${timelineLegend()}
    `;
}


// ==========================================
// WORKSTATION DETAILS
// ==========================================

function feature(label, value) {
    return `
        <div class="feature">

            <small>${label}</small>

            <strong>${value}</strong>

        </div>
    `;
}

function detailsPage() {
    const computer = selectedPC();
    const status = currentStatus(computer);

    const statusDescriptions = {
        available:
            "No one is currently using this computer.",

        occupied:
            "Someone is physically using this computer.",

        reserved:
            "Booked but not currently in use. Walk-ins have priority."
    };

    let walkinButton = "";

    if (hasActiveWalkIn(computer)) {
        walkinButton = button(
            "End walk-in session",
            "end-walkin",
            "secondary wide"
        );

    } else if (
        isOpen(computer.cafe) &&
        status !== "occupied"
    ) {
        walkinButton = button(
            "Simulate in-person check-in",
            "walkin",
            "secondary wide"
        );
    }

    return `
        ${button(
            icon("back", 16) + " All computers",
            "nav:find",
            "quiet back"
        )}

        ${pageTitle(
            computer.id,
            computer.location
        )}

        <div class="grid">

            <div class="stack">

                <section class="card">

                    <div class="row">

                        <div class="iconbox">
                            ${icon("monitor", 28)}
                        </div>

                        ${pill(status)}

                    </div>

                    <h2 style="margin-top:16px">
                        Windows gaming desktop
                    </h2>

                    <p
                        class="muted"
                        style="margin-top:7px;font-size:12px"
                    >
                        ${
                            isOpen(computer.cafe)
                                ? statusDescriptions[status]
                                : "The café is closed. Future booking is available."
                        }
                    </p>

                    <div class="featuregrid">

                        ${feature(
                            "Location",
                            cafeName(computer)
                        )}

                        ${feature(
                            "Displays",
                            computer.displays
                        )}

                        ${feature(
                            "Connections",
                            "USB-A · Headphone jack"
                        )}

                        ${feature(
                            "Input",
                            "Keyboard & mouse"
                        )}

                    </div>

                    <div class="note">

                        ${icon("pin", 18)}

                        <div>
                            <strong>Where to find it</strong>
                            <p>${computer.location}</p>
                        </div>

                    </div>

                    ${
                        walkinButton
                            ? `
                                <div style="margin-top:15px">
                                    ${walkinButton}
                                </div>
                            `
                            : ""
                    }

                </section>

                <section class="card">

                    <div class="row">

                        <h2>Available games</h2>

                        <small>
                            ${computer.games.length} installed
                        </small>

                    </div>

                    <div class="games">

                        ${computer.games.map(game => `
                            <div class="game">

                                ${icon("gamepad", 18)}

                                ${escapeHTML(game)}

                            </div>
                        `).join("")}

                    </div>

                </section>

            </div>

            <section class="card">

                <div class="section-head">

                    <h2>Daily availability</h2>

                    <p>
                        Select a free time.
                        1 PM – 10 PM Pacific.
                    </p>

                </div>

                <div class="date-nav">

                    <button
                        class="date-arrow"
                        data-action="detail-day:-1"
                        aria-label="Previous day"
                        ${
                            detailDate <= today()
                                ? "disabled"
                                : ""
                        }
                    >
                        ‹
                    </button>

                    <strong>
                        ${dateLabel(detailDate)}
                    </strong>

                    <button
                        class="date-arrow"
                        data-action="detail-day:1"
                        aria-label="Next day"
                    >
                        ›
                    </button>

                </div>

                ${timeline(computer, detailDate)}

                <div style="margin-top:20px">

                    ${button(
                        "Book another time " + icon("arrow", 17),
                        "bookpc",
                        "primary wide"
                    )}

                </div>

            </section>

        </div>
    `;
}


// ==========================================
// RESERVATION CALENDAR
// ==========================================

function calendar() {
    const year = calendarMonth.getUTCFullYear();
    const month = calendarMonth.getUTCMonth();

    const days = new Date(
        Date.UTC(year, month + 1, 0)
    ).getUTCDate();

    const weekday = new Date(
        Date.UTC(year, month, 1)
    ).getUTCDay();

    const offset = (weekday + 6) % 7;

    const monthLabel =
        calendarMonth.toLocaleDateString("en-US", {
            timeZone: "UTC",
            month: "long",
            year: "numeric"
        });

    const firstDay = new Date(
        Date.UTC(year, month, 1)
    ).toISOString().slice(0, 10);

    const currentMonth = today().slice(0, 7);

    return `
        <div class="date-nav">

            <button
                class="date-arrow"
                data-action="month:-1"
                aria-label="Previous month"
                ${
                    firstDay.slice(0, 7) <= currentMonth
                        ? "disabled"
                        : ""
                }
            >
                ‹
            </button>

            <strong>${monthLabel}</strong>

            <button
                class="date-arrow"
                data-action="month:1"
                aria-label="Next month"
            >
                ›
            </button>

        </div>

        <div class="calendar">

            ${["M", "T", "W", "T", "F", "S", "S"]
                .map(day => `<span>${day}</span>`)
                .join("")}

            ${"<span></span>".repeat(offset)}

            ${Array.from(
                { length: days },
                (_, i) => {

                const date = new Date(
                    Date.UTC(year, month, i + 1)
                ).toISOString().slice(0, 10);

                return `
                    <button
                        data-action="date:${date}"
                        class="${
                            bookingDate === date
                                ? "chosen"
                                : ""
                        }"
                        ${date < today() ? "disabled" : ""}
                        aria-label="${dateLabel(date)}"
                        aria-pressed="${bookingDate === date}"
                    >
                        ${i + 1}
                    </button>
                `;
            }).join("")}

        </div>
    `;
}

function bookAt(
    id,
    start = null,
    date = null,
    length = 60
) {
    selected = id;
    bookingDate = date || today();
    bookingStart = start;

    duration = length;
    editing = null;

    chooseValidStart();

    // If no explicit date was selected and
    // today is full, find the next available day.

    if (!date && bookingStart === null) {
        for (let i = 0; i < 7; i++) {
            bookingDate = shiftDate(
                bookingDate,
                1
            );

            chooseValidStart();

            if (bookingStart !== null) {
                break;
            }
        }
    }

    calendarMonth = new Date(
        bookingDate + "T12:00:00Z"
    );

    go("book");
}

function reservationSummary(
    computer,
    date,
    start,
    length
) {
    const valid = Number.isFinite(start);

    const fields = [
        ["Café", cafeName(computer)],
        ["Workstation", computer.id],
        ["Location", computer.location],
        ["Date", dateLabel(date)],

        [
            "Time",
            valid
                ? timeLabel(start) + " – " +
                    timeLabel(start + length)
                : "No time selected"
        ],

        ["Duration", length + " minutes"]
    ];

    return `
        <div class="summary">

            ${fields.map(([label, value]) => `
                <div class="summary-line">

                    <span>${label}</span>

                    <strong>${escapeHTML(value)}</strong>

                </div>
            `).join("")}

        </div>
    `;
}


// ==========================================
// COMPUTER SELECTOR
// ==========================================

function computerOptions() {
    return cafes.map(cafe => `
        <optgroup label="${cafe.name}">

            ${options(
                cafeComputers(cafe).map(computer => [
                    computer.id,
                    computer.id + " · " + computer.displays
                ]),
                selected
            )}

        </optgroup>
    `).join("");
}


// ==========================================
// BOOKING PAGE
// ==========================================

function bookingPage() {
    const computer = selectedPC();

    const times = freeTimes(
        computer,
        bookingDate,
        duration,
        editing
    );

    const canConfirm = slotOK(
        computer,
        bookingDate,
        bookingStart,
        duration,
        editing
    );

    return `
        ${button(
            icon("back", 16) +
            (
                editing
                    ? "My reservations"
                    : "Computer details"
            ),

            editing
                ? "nav:reservations"
                : "pc:" + computer.id,

            "quiet back"
        )}

        ${pageTitle(
            editing ? "Modify booking" : "Book a computer",
            "Choose a date and an available time."
        )}

        <div class="grid">

            <div class="stack">

                <section class="card">

                    <label class="field">

                        Workstation

                        <select id="computer">
                            ${computerOptions()}
                        </select>

                    </label>

                    <h2 style="margin-top:20px">
                        Reservation date
                    </h2>

                    ${calendar()}

                    <div class="formgrid">

                        <label class="field">

                            Start time

                            <select
                                id="start-time"
                                ${times.length ? "" : "disabled"}
                            >

                                ${
                                    times.length
                                        ? `
                                            <option
                                                value=""
                                                ${
                                                    bookingStart === null
                                                        ? "selected"
                                                        : ""
                                                }
                                                disabled
                                            >
                                                Select a time
                                            </option>

                                            ${options(
                                                times.map(time => [
                                                    time,
                                                    timeLabel(time)
                                                ]),
                                                bookingStart
                                            )}
                                        `
                                        : `
                                            <option>
                                                No free times
                                            </option>
                                        `
                                }

                            </select>

                        </label>

                        <label class="field">

                            Duration

                            <select id="duration">

                                ${options(
                                    DURATIONS.map(time => [
                                        time,
                                        time + " minutes"
                                    ]),
                                    duration
                                )}

                            </select>

                        </label>

                    </div>

                </section>

                <section class="card">

                    <div class="section-head">

                        <h2>Daily availability</h2>

                        <p>
                            Free slots must fit your
                            selected session length.
                        </p>

                    </div>

                    ${timeline(
                        computer,
                        bookingDate,
                        true
                    )}

                </section>

            </div>

            <section class="card">

                <h2>Review your session</h2>

                ${reservationSummary(
                    computer,
                    bookingDate,
                    bookingStart,
                    duration
                )}

                ${
                    !times.length
                        ? `
                            <div
                                class="note"
                                style="margin-bottom:15px"
                            >
                                No sessions of this length
                                are available. Choose another
                                date or a shorter duration.
                            </div>
                        `
                        : ""
                }

                ${
                    error
                        ? `
                            <div class="error" role="alert">
                                ${escapeHTML(error)}
                            </div>
                        `
                        : ""
                }

                ${button(
                    editing
                        ? "Save changes"
                        : "Confirm reservation",

                    "confirm",
                    "primary wide",
                    !canConfirm
                )}

                <div class="note" style="margin-top:16px">

                    ${icon("clock", 18)}

                    <div>
                        Reservations use Pacific time.
                        Walk-in students have priority
                        when a station is idle.
                    </div>

                </div>

            </section>

        </div>
    `;
}


// ==========================================
// CONFIRM RESERVATION
// ==========================================

function confirmReservation() {
    const computer = selectedPC();

    if (!slotOK(
        computer,
        bookingDate,
        bookingStart,
        duration,
        editing
    )) {
        error =
            "That time is no longer available. " +
            "Please select another session.";

        bookingStart = null;
        render();

        return;
    }

    const reservation = {
        id: editing ||
            "TEC-" +
            Date.now().toString(36).toUpperCase(),

        pc: computer.id,
        cafe: computer.cafe,
        date: bookingDate,
        start: bookingStart,
        duration: duration,
        status: "confirmed"
    };

    reservations = reservations.filter(
        item => item.id !== reservation.id
    );

    reservations.push(reservation);

    receipt = reservation;
    editing = null;

    saveStorage();

    go("success");
}


// ==========================================
// CONFIRMATION PAGE
// ==========================================

function successPage() {
    if (!receipt) {
        return findPage();
    }

    const computer = computers.find(
        c => c.id === receipt.pc
    );

    return `
        <section class="card success">

            <div class="success-icon">

                ${icon("check", 40)}

            </div>

            <div class="eyebrow">
                You're all set
            </div>

            <h1>Reservation confirmed.</h1>

            <p class="muted">
                Reference: ${escapeHTML(receipt.id)}
            </p>

            ${reservationSummary(
                computer,
                receipt.date,
                receipt.start,
                receipt.duration
            )}

            <div class="stack">

                ${button(
                    "View my reservations " +
                    icon("arrow", 17),

                    "nav:reservations",
                    "primary wide"
                )}

                ${button(
                    "Find another computer",
                    "nav:find",
                    "secondary wide"
                )}

            </div>

        </section>
    `;
}


// ==========================================
// RESERVATION CARDS
// ==========================================

function reservationCard(reservation) {
    const computer = computers.find(
        c => c.id === reservation.pc
    );

    if (!computer) {
        return "";
    }

    const upcoming =
        upcomingReservation(reservation);

    const hasStarted =
        dateTime(
            reservation.date,
            reservation.start
        ) <= appNow();

    const status = upcoming
        ? hasStarted
            ? "Session active"
            : "Confirmed"
        : reservation.status === "cancelled"
            ? "Cancelled"
            : "Completed";

    return `
        <section class="card">

            <div class="row">

                <div>

                    <div class="eyebrow">
                        ${escapeHTML(reservation.id)}
                    </div>

                    <h2>${computer.id}</h2>

                    <small>${cafeName(computer)}</small>

                </div>

                <span
                    class="pill
                    ${upcoming ? "available" : "elapsed"}"
                >
                    ${status}
                </span>

            </div>

            ${reservationSummary(
                computer,
                reservation.date,
                reservation.start,
                reservation.duration
            )}

            ${
                upcoming
                    ? `
                        <div class="row">

                            ${button(
                                "Modify booking",
                                "edit:" + reservation.id,
                                "secondary",
                                hasStarted
                            )}

                            ${button(
                                "Cancel",
                                "cancel:" + reservation.id,
                                "quiet danger"
                            )}

                        </div>
                    `
                    : ""
            }

        </section>
    `;
}


// ==========================================
// MY RESERVATIONS PAGE
// ==========================================

function reservationsPage() {
    const upcoming = reservations.filter(
        upcomingReservation
    );

    const history = reservations.filter(
        reservation =>
            !upcomingReservation(reservation)
    );

    const items = reservationTab === "upcoming"
        ? upcoming
        : history;

    items.sort((a, b) =>
        dateTime(a.date, a.start) -
        dateTime(b.date, b.start)
    );

    if (reservationTab === "history") {
        items.reverse();
    }

    return `
        ${pageTitle(
            "My reservations",
            "Manage your sessions at TEC 1 and TEC 2."
        )}

        <div class="grid">

            <div>

                <div class="tabs">

                    <button
                        data-action="tab:upcoming"
                        class="${
                            reservationTab === "upcoming"
                                ? "active"
                                : ""
                        }"
                    >
                        Upcoming (${upcoming.length})
                    </button>

                    <button
                        data-action="tab:history"
                        class="${
                            reservationTab === "history"
                                ? "active"
                                : ""
                        }"
                    >
                        History (${history.length})
                    </button>

                </div>

                <div class="stack">

                    ${
                        items.length
                            ? items.map(reservationCard).join("")
                            : `
                                <div class="card empty">

                                    ${icon("calendar", 35)}

                                    <h3>
                                        ${
                                            reservationTab === "upcoming"
                                                ? "No upcoming reservations"
                                                : "No reservation history"
                                        }
                                    </h3>

                                    ${button(
                                        "Find a computer",
                                        "nav:find",
                                        "secondary"
                                    )}

                                </div>
                            `
                    }

                </div>

            </div>

            <section class="card">

                <div class="row section-head">

                    <div>
                        <h2>Reminders</h2>

                        <p>
                            15 minutes before your session
                        </p>
                    </div>

                    ${icon("bell", 23)}

                </div>

                <label class="switch">

                    <input
                        id="reminder"
                        type="checkbox"
                        ${reminder ? "checked" : ""}
                    >

                    Enable email reminders

                </label>

                <p
                    class="muted"
                    style="margin-top:14px;font-size:12px"
                >
                    Reminder preferences are simulated.
                </p>

                <div style="margin-top:20px">

                    ${button(
                        "Reset demo data",
                        "reset",
                        "quiet danger"
                    )}

                </div>

            </section>

        </div>
    `;
}


// ==========================================
// MODIFY AND CANCEL RESERVATIONS
// ==========================================

function editReservation(id) {
    const reservation = reservations.find(
        item => item.id === id
    );

    if (
        !reservation ||
        !upcomingReservation(reservation) ||
        dateTime(
            reservation.date,
            reservation.start
        ) <= appNow()
    ) {
        return;
    }

    selected = reservation.pc;
    bookingDate = reservation.date;
    bookingStart = reservation.start;

    duration = reservation.duration;
    editing = reservation.id;

    calendarMonth = new Date(
        bookingDate + "T12:00:00Z"
    );

    chooseValidStart();

    go("book");
}

function cancelReservation(id) {
    const reservation = reservations.find(
        item => item.id === id
    );

    if (
        !reservation ||
        !upcomingReservation(reservation)
    ) {
        return;
    }

    if (!window.confirm("Cancel this reservation?")) {
        return;
    }

    reservation.status = "cancelled";

    saveStorage();
    render();

    showToast("Reservation cancelled.");
}


// ==========================================
// APPLICATION RENDERING
// ==========================================

function render() {
    if (page === "login") {
        app.innerHTML = loginPage();
        return;
    }

    const pages = {
        find: findPage,
        details: detailsPage,
        book: bookingPage,
        success: successPage,
        reservations: reservationsPage
    };

    const currentPage = pages[page] || findPage;

    app.innerHTML = `
        ${header()}

        <main class="shell">

            ${currentPage()}

            <footer class="footer">

                <span>TEC Café · CSE 170</span>

                <a href="${
                    DEMO_MODE
                        ? "?demo=0&v=6"
                        : "?demo=1&v=6"
                }">
                    ${
                        DEMO_MODE
                            ? "Switch to current time"
                            : "Presentation mode"
                    }
                </a>

                <span>
                    Interactive prototype · Version 6
                </span>

            </footer>

        </main>
    `;
}


// ==========================================
// SEARCH EVENTS
// ==========================================

app.addEventListener("input", event => {
    if (event.target.id === "search") {
        searchQuery = event.target.value;

        refreshMap();
    }
});


// ==========================================
// FORM EVENTS
// ==========================================

app.addEventListener("change", event => {
    const target = event.target;

    switch (target.id) {

        case "status-filter":
            statusFilter = target.value;
            refreshMap();
            break;

        case "computer":
            selected = target.value;
            chooseValidStart();
            error = "";
            render();
            break;

        case "start-time":
            bookingStart = target.value
                ? Number(target.value)
                : null;

            error = "";
            render();
            break;

        case "duration":
            duration = Number(target.value);
            chooseValidStart();
            error = "";
            render();
            break;

        case "reminder":
            reminder = target.checked;
            saveStorage();
            showToast("Reminder preference saved.");
            break;
    }
});


// ==========================================
// BUTTON EVENTS
// ==========================================

app.addEventListener("click", event => {
    const target = event.target.closest(
        "[data-action]"
    );

    if (!target || target.disabled) {
        return;
    }

    const [action, value] =
        target.dataset.action.split(":");

    switch (action) {

        case "signin":
            signedIn = true;
            saveStorage();
            go("find");
            break;

        case "signout":
            signedIn = false;
            saveStorage();
            go("login");
            break;

        case "nav":
            if (value === "book") {
                bookAt(selected);
            } else {
                if (value === "reservations") {
                    reservationTab = "upcoming";
                }

                go(value);
            }

            break;

        case "refresh":
            refreshMap();
            updateClock();
            showToast("Both café locations refreshed.");
            break;

        case "clear":
            searchQuery = "";
            statusFilter = "all";
            render();
            break;

        case "pc":
            selected = value;
            detailDate = today();
            go("details");
            break;

        case "detail-day": {
            const nextDate = shiftDate(
                detailDate,
                Number(value)
            );

            if (nextDate >= today()) {
                detailDate = nextDate;
                render();
            }

            break;
        }

        case "timeline-book":
            bookAt(
                selected,
                Number(value),
                detailDate,
                30
            );

            break;

        case "timeline-start":
            bookingStart = Number(value);
            error = "";
            render();
            break;

        case "bookpc":
            bookAt(
                selected,
                null,
                detailDate,
                60
            );

            break;

        case "month":
            calendarMonth = new Date(
                Date.UTC(
                    calendarMonth.getUTCFullYear(),
                    calendarMonth.getUTCMonth() +
                        Number(value),
                    1
                )
            );

            render();
            break;

        case "date":
            bookingDate = value;
            chooseValidStart();
            error = "";
            render();
            break;

        case "confirm":
            confirmReservation();
            break;

        case "walkin":
            walkIn(selectedPC());
            break;

        case "end-walkin":
            endWalkIn(selectedPC());
            break;

        case "tab":
            reservationTab = value;
            render();
            break;

        case "edit":
            editReservation(value);
            break;

        case "cancel":
            cancelReservation(value);
            break;

        case "reset":
            if (
                window.confirm(
                    "Clear all demo reservations and walk-ins?"
                )
            ) {
                reservations = [];
                walkins = [];
                reminder = true;
                receipt = null;
                editing = null;
                reservationTab = "upcoming";

                saveStorage();

                go("reservations");

                showToast("Demo data reset.");
            }

            break;
    }
});


// ==========================================
// LIVE CLOCK
// ==========================================

function updateClock() {
    document.querySelectorAll("[data-clock]")
        .forEach(element => {
            element.textContent = clockText();
        });

    document.querySelectorAll("[data-hours]")
        .forEach(element => {
            element.textContent = hoursText();
        });
}

setInterval(updateClock, 1000);


// ==========================================
// AUTOMATIC STATUS REFRESH
// ==========================================

setInterval(() => {
    const focused = document.activeElement;

    const usingControl =
        focused &&
        ["INPUT", "SELECT", "BUTTON"]
            .includes(focused.tagName);

    if (page === "find") {

        // Refresh both café maps without
        // replacing the search input.

        if (
            !focused ||
            !focused.closest("#map")
        ) {
            refreshMap();
        }
    }

    if (page === "details" && !usingControl) {

        if (detailDate < today()) {
            detailDate = today();
        }

        render();
    }

    if (page === "book" && !usingControl) {

        if (
            bookingStart !== null &&
            !slotOK(
                selectedPC(),
                bookingDate,
                bookingStart,
                duration,
                editing
            )
        ) {
            bookingStart = null;

            error =
                "Select a currently available time.";
        }

        render();
    }

    if (page === "reservations" && !usingControl) {
        render();
    }

}, 30000);


// ==========================================
// START APPLICATION
// ==========================================

render();
