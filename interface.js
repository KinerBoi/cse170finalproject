
"use strict";

// ==========================================
// WEBSITE AND PHONE LAYOUTS
// ==========================================

let tecLayout = window.matchMedia(
    "(max-width: 600px)"
).matches ? "phone" : "website";

try {
    const storedLayout = localStorage.getItem(
        "tec-layout"
    );

    if (
        storedLayout === "website" ||
        storedLayout === "phone"
    ) {
        tecLayout = storedLayout;
    }
} catch {
    // Use the default layout.
}

function selectLayout(layout) {
    tecLayout = layout;

    try {
        localStorage.setItem("tec-layout", layout);
    } catch {
        // Continue without saving the preference.
    }

    render();
}

function layoutSelector() {
    return `
        <div class="layout-selector">

            <button
                type="button"
                data-layout="website"
                class="${tecLayout === "website" ? "selected-layout" : ""}"
                aria-pressed="${tecLayout === "website"}"
            >
                ${icon("monitor", 24)}
                Website
            </button>

            <button
                type="button"
                data-layout="phone"
                class="${tecLayout === "phone" ? "selected-layout" : ""}"
                aria-pressed="${tecLayout === "phone"}"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    aria-hidden="true"
                >
                    <rect
                        x="6"
                        y="2"
                        width="12"
                        height="20"
                        rx="3"
                    />

                    <path d="M10 18h4"/>
                </svg>

                Phone
            </button>

        </div>
    `;
}


// ==========================================
// CLEAN LOGIN SCREEN
// ==========================================

loginPage = function () {
    return `
        <main class="login">

            <section class="login-hero">

                ${logo()}

                <div class="hero-copy">

                    <h1>
                        Your computer.<br>
                        <span>Your time.</span>
                    </h1>

                </div>

            </section>

            <section class="login-form">

                <div>

                    <h1>Sign in</h1>

                    <p>UC San Diego student access</p>

                    <label class="field">
                        UCSD email

                        <input
                            type="email"
                            value="student@ucsd.edu"
                            readonly
                        >
                    </label>

                    <label class="field">
                        Password

                        <input
                            type="password"
                            value="sample-password"
                            readonly
                        >
                    </label>

                    ${button(
                        "Sign in " + icon("arrow", 18),
                        "signin",
                        "primary wide"
                    )}

                    <div class="login-layout-options">

                        <h3>Choose your layout</h3>

                        ${layoutSelector()}

                    </div>

                    <small class="login-disclaimer">
                        Class prototype · Sample account only
                    </small>

                </div>

            </section>

        </main>
    `;
};


// ==========================================
// CLEAN CLOCK AND PAGE HEADINGS
// ==========================================

clockText = function () {
    return new Date(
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
};

hoursText = function () {
    return "1 PM – 10 PM";
};

pageTitle = function (title) {
    return `
        <div class="pagehead">

            <h1>${escapeHTML(title)}</h1>

            <span
                class="live-clock"
                data-clock
            >
                ${clockText()}
            </span>

        </div>
    `;
};


// ==========================================
// SIMPLIFIED OCCUPANCY CARDS
// ==========================================

cafeMetrics = function (cafe) {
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
                    aria-label="Computer occupancy"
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
                    ${stats.occupied}/${stats.total} in use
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
    `;
};

cafeCard = function (cafe) {
    const open = isOpen(cafe.id);

    return `
        <section class="card cafe-card">

            <div class="cafe-heading">

                <h2>${cafe.name}</h2>

                <span
                    class="cafe-open-status
                    ${open ? "is-open" : ""}"
                >
                    ${open ? "Open" : "Closed"}
                </span>

            </div>

            ${cafeMetrics(cafe)}

            ${floorMap(cafe)}

        </section>
    `;
};


// ==========================================
// SIMPLIFIED FIND PAGE
// ==========================================

findPage = function () {
    return `
        ${pageTitle("Find a computer")}

        <section class="card dashboard-toolbar">

            <div class="filters">

                <label class="field">
                    Search

                    <input
                        id="search"
                        placeholder="Computer or game"
                        value="${escapeHTML(searchQuery)}"
                    >
                </label>

                <label class="field">
                    Status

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

                ${button(
                    "Clear",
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
};


// ==========================================
// UNIFIED BOOKING NAVIGATION
// ==========================================

// Both the Find map and the Book navigation
// now lead to the same booking interface.

const previousGo = go;

go = function (nextPage) {
    if (nextPage === "details") {
        bookAt(selected);
        return;
    }

    previousGo(nextPage);
};


// ==========================================
// COMPUTER INFORMATION
// ==========================================

function bookingComputerInfo(computer) {
    const status = currentStatus(computer);

    let checkinControl = "";

    if (hasActiveWalkIn(computer)) {
        checkinControl = button(
            "End session",
            "end-walkin",
            "secondary wide"
        );

    } else if (
        isOpen(computer.cafe) &&
        status !== "occupied"
    ) {
        checkinControl = button(
            "Check in",
            "walkin",
            "secondary wide"
        );
    }

    return `
        <section class="card computer-info">

            <div class="row">

                <div class="computer-heading">

                    <div class="iconbox">
                        ${icon("monitor", 27)}
                    </div>

                    <div>
                        <h2>${computer.id}</h2>

                        <small>
                            ${cafeName(computer)}
                        </small>
                    </div>

                </div>

                ${pill(status)}

            </div>

            <div class="featuregrid">

                ${feature(
                    "Displays",
                    computer.displays
                )}

                ${feature(
                    "System",
                    "Windows PC"
                )}

            </div>

            <div class="computer-location">

                ${icon("pin", 17)}

                <span>
                    ${escapeHTML(computer.location)}
                </span>

            </div>

            <h3 class="games-heading">
                Installed games
            </h3>

            <div class="games">

                ${computer.games.map(game => `
                    <div class="game">

                        ${icon("gamepad", 17)}

                        ${escapeHTML(game)}

                    </div>
                `).join("")}

            </div>

            ${
                checkinControl
                    ? `
                        <div class="checkin-control">
                            ${checkinControl}
                        </div>
                    `
                    : ""
            }

        </section>
    `;
}


// ==========================================
// LINEAR DAILY SCHEDULE
// ==========================================

function bookingTimeline(computer, date) {
    const hours = hoursFor(
        computer.cafe,
        date
    );

    if (!hours) {
        return `
            <div class="empty">
                Closed on this date.
            </div>
        `;
    }

    const blocks = blocksFor(
        computer,
        date,
        editing
    );

    const now = currentMinute();

    const rows = allTimes()
        .filter(start =>
            start >= hours.open &&
            start + 30 <= hours.close
        )
        .map(start => {

            const end = start + 30;

            const overlaps = blocks.filter(
                block =>
                    start < block.end &&
                    end > block.start
            );

            const current =
                date === today() &&
                start <= now &&
                now < end;

            const occupied =
                current &&
                overlaps.some(block =>
                    block.checkedIn &&
                    block.start <= now &&
                    now < block.end
                );

            const enabled = slotOK(
                computer,
                date,
                start,
                duration,
                editing
            );

            let status = "available";
            let label = "Available";

            if (dateTime(date, end) <= appNow()) {
                status = "elapsed";
                label = "Past";

            } else if (occupied) {
                status = "occupied";
                label = "In use";

            } else if (overlaps.length) {
                status = "reserved";
                label = "Reserved";

            } else if (
                dateTime(date, start) <= appNow()
            ) {
                status = "elapsed";
                label = "Started";

            } else if (!enabled) {
                status = "elapsed";
                label = "Too short";
            }

            const chosen =
                enabled &&
                bookingStart === start;

            return `
                <button
                    type="button"
                    class="schedule-row ${status}
                        ${chosen ? "chosen-row" : ""}
                        ${current ? "current-row" : ""}"
                    data-action="timeline-start:${start}"
                    ${enabled ? "" : "disabled"}
                    aria-pressed="${chosen}"
                >

                    <span class="schedule-time">
                        ${timeLabel(start)}
                    </span>

                    <span class="schedule-status">

                        <i></i>

                        ${chosen ? "Selected" : label}

                        ${
                            chosen
                                ? icon("check", 15)
                                : ""
                        }

                    </span>

                </button>
            `;
        });

    return `
        <div
            class="schedule-list"
            tabindex="0"
            aria-label="Daily computer availability"
        >
            ${rows.join("")}
        </div>
    `;
}


// ==========================================
// SHORTER RESERVATION SUMMARY
// ==========================================

reservationSummary = function (
    computer,
    date,
    start,
    length
) {
    const valid = Number.isFinite(start);

    const fields = [
        [
            "Computer",
            computer.id + " · " + cafeName(computer)
        ],

        [
            "Date",
            dateLabel(date)
        ],

        [
            "Time",

            valid
                ? timeLabel(start) +
                    " – " +
                    timeLabel(start + length)
                : "Select a time"
        ],

        [
            "Duration",
            length + " min"
        ]
    ];

    return `
        <div class="summary">

            ${fields.map(([label, value]) => `
                <div class="summary-line">

                    <span>${label}</span>

                    <strong>
                        ${escapeHTML(value)}
                    </strong>

                </div>
            `).join("")}

        </div>
    `;
};


// ==========================================
// ONE SHARED BOOKING PAGE
// ==========================================

bookingPage = function () {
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
                (editing ? "Reservations" : "Computer map"),

            editing
                ? "nav:reservations"
                : "nav:find",

            "quiet back"
        )}

        ${pageTitle(
            editing
                ? "Modify reservation"
                : "Book a computer"
        )}

        <div class="unified-booking">

            <div class="stack booking-left">

                <section class="card">

                    <label class="field">

                        Computer

                        <select id="computer">

                            ${computerOptions()}

                        </select>

                    </label>

                    <div class="booking-fields">

                        <label class="field">

                            Date

                            <input
                                type="date"
                                id="booking-date"
                                min="${today()}"
                                value="${bookingDate}"
                            >

                        </label>

                        <label class="field">

                            Duration

                            <select id="duration">

                                ${options(
                                    DURATIONS.map(value => [
                                        value,
                                        value + " minutes"
                                    ]),
                                    duration
                                )}

                            </select>

                        </label>

                    </div>

                </section>

                ${bookingComputerInfo(computer)}

            </div>

            <div class="stack booking-right">

                <section class="card">

                    <div class="row section-head">

                        <h2>Available times</h2>

                        <small>Pacific time</small>

                    </div>

                    ${bookingTimeline(
                        computer,
                        bookingDate
                    )}

                    ${
                        times.length === 0
                            ? `
                                <p class="schedule-message">
                                    No times available.
                                    Try another date or duration.
                                </p>
                            `
                            : ""
                    }

                </section>

                <section class="card booking-review">

                    <h2>Reservation</h2>

                    ${reservationSummary(
                        computer,
                        bookingDate,
                        canConfirm ? bookingStart : null,
                        duration
                    )}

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

                </section>

            </div>

        </div>
    `;
};


// ==========================================
// CLEAN RESERVATIONS PAGE
// ==========================================

reservationsPage = function () {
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
        ${pageTitle("My reservations")}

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
                                <section class="card empty">

                                    ${icon("calendar", 32)}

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

                                </section>
                            `
                    }

                </div>

            </div>

            <section class="card">

                <div class="row section-head">

                    <h2>Reminders</h2>

                    ${icon("bell", 22)}

                </div>

                <label class="switch">

                    <input
                        type="checkbox"
                        id="reminder"
                        ${reminder ? "checked" : ""}
                    >

                    Session reminders

                </label>

            </section>

        </div>
    `;
};


// ==========================================
// CLEAN APPLICATION RENDERING
// ==========================================

let previousScheduleKey = "";

render = function () {

    app.classList.toggle(
        "phone-layout",
        tecLayout === "phone"
    );

    if (page === "login") {
        previousScheduleKey = "";

        app.innerHTML = loginPage();

        return;
    }

    const scheduleKey =
        page === "book"
            ? selected + "|" + bookingDate
            : "";

    const oldSchedule = app.querySelector(
        ".schedule-list"
    );

    const oldScroll =
        oldSchedule &&
        scheduleKey === previousScheduleKey
            ? oldSchedule.scrollTop
            : null;

    const pages = {
        find: findPage,
        details: bookingPage,
        book: bookingPage,
        success: successPage,
        reservations: reservationsPage
    };

    const currentPage =
        pages[page] || findPage;

    app.innerHTML = `
        ${header()}

        <main class="shell">

            ${currentPage()}

        </main>
    `;

    const newSchedule = app.querySelector(
        ".schedule-list"
    );

    if (newSchedule) {

        if (oldScroll !== null) {
            newSchedule.scrollTop = oldScroll;

        } else {
            const chosen = newSchedule.querySelector(
                ".chosen-row"
            );

            if (chosen) {
                newSchedule.scrollTop =
                    chosen.offsetTop -
                    newSchedule.offsetTop -
                    48;
            }
        }
    }

    previousScheduleKey = scheduleKey;
};


// ==========================================
// ADDITIONAL INTERFACE EVENTS
// ==========================================

app.addEventListener("click", event => {
    const target = event.target.closest(
        "[data-layout]"
    );

    if (target) {
        selectLayout(target.dataset.layout);
    }
});

app.addEventListener("change", event => {
    if (event.target.id !== "booking-date") {
        return;
    }

    const date = event.target.value;

    if (!date || date < today()) {
        event.target.value = bookingDate;
        return;
    }

    bookingDate = date;

    calendarMonth = new Date(
        bookingDate + "T12:00:00Z"
    );

    chooseValidStart();

    error = "";

    render();
});


// ==========================================
// START UPDATED INTERFACE
// ==========================================

render();
