/* --- VECTOR SVG ICON LIBRARY (LUCIDE-STYLE, ZERO EMOJIS) --- */
function uiIcon(name, size) {
    const s = size || 14;
    const icons = {
        play: `<polygon points="5 3 19 12 5 21 5 3"></polygon>`,
        pause: `<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>`,
        check: `<polyline points="20 6 9 17 4 12"></polyline>`,
        calendar: `<rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>`,
        clock: `<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>`,
        zap: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>`,
        alert: `<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>`,
        briefcase: `<rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>`,
        user: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>`,
        lock: `<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>`,
        eye: `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>`,
        bookmark: `<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>`,
        x: `<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>`,
        plus: `<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>`
    };
    const path = icons[name] || icons.clock;
    return `<svg class="ui-ico" style="width:${s}px;height:${s}px;" viewBox="0 0 24 24">${path}</svg>`;
}

/* --- DATE UTILITIES --- */
function toISODate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function getRelativeDateISO(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return toISODate(d);
}

function formatDisplayDate(iso) {
    if (!iso) return "--";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

/* --- SEED DATA --- */
const DEFAULT_USERS = [
    {
        id: "USR-01",
        loginId: "founder",
        password: "Omni@2026",
        name: "Vikram Malhotra",
        role: "FOUNDER",
        title: "Founder & Managing Partner",
        desk: "Investment Banking",
        initials: "VM",
        presenceStatus: "ONLINE",
        active: true
    },
    {
        id: "USR-02",
        loginId: "manager",
        password: "Mgr@2026",
        name: "Priya Deshmukh",
        role: "MANAGER",
        title: "Senior Portfolio Manager",
        desk: "Investment Banking",
        initials: "PD",
        presenceStatus: "WORKING",
        active: true
    },
    {
        id: "USR-03",
        loginId: "hr.admin",
        password: "Hr@2026",
        name: "Neha Kulkarni",
        role: "HR",
        title: "Head of Human Resources",
        desk: "Operations & HR",
        initials: "NK",
        presenceStatus: "ONLINE",
        active: true
    },
    {
        id: "USR-04",
        loginId: "emp.alex",
        password: "Emp@123",
        name: "Alex Chen",
        role: "EMPLOYEE",
        title: "Senior M&A & Valuation Analyst",
        desk: "Investment Banking",
        initials: "AC",
        presenceStatus: "WORKING",
        active: true
    },
    {
        id: "USR-05",
        loginId: "emp.fatima",
        password: "Emp@123",
        name: "Fatima Noor",
        role: "EMPLOYEE",
        title: "Real Estate & Credit Specialist",
        desk: "Land & Real Estate Advisory",
        initials: "FN",
        presenceStatus: "WORKING",
        active: true
    },
    {
        id: "USR-06",
        loginId: "intern.rohan",
        password: "Int@123",
        name: "Rohan Mehta",
        role: "INTERN",
        title: "Investment Banking Intern",
        desk: "Investment Banking",
        initials: "RM",
        presenceStatus: "ONLINE",
        active: true
    },
    {
        id: "USR-07",
        loginId: "staff.aria",
        password: "Staff@123",
        name: "Aria Gomez",
        role: "OTHER",
        title: "Wealth Compliance Coordinator",
        desk: "Wealth & Risk Advisory",
        initials: "AG",
        presenceStatus: "AWAY",
        active: true
    }
];

function buildDefaultTasks() {
    return [
        {
            id: "TSK-301",
            borrower: "Project Falcon (₹120Cr Facility)",
            title: "LBO Debt Waterfall & Debt Service Coverage Model",
            desk: "Investment Banking",
            priority: "High",
            status: "IN_PROGRESS",
            assigneeId: "USR-04",
            plannedDate: getRelativeDateISO(0),
            dueDate: getRelativeDateISO(2),
            timeSlotStart: "10:00",
            timeSlotEnd: "12:30",
            estimatedSeconds: 6 * 3600,
            timeSpentSeconds: 5.2 * 3600,
            description: "Construct multi-tranche debt repayment waterfall including senior term loans and sponsor IRR sensitivity tables.",
            isTimerRunning: false
        },
        {
            id: "TSK-302",
            borrower: "Hyderabad SEZ Tech Park",
            title: "CRE Lease Rental Discounting & DSCR Stress Test",
            desk: "Land & Real Estate Advisory",
            priority: "High",
            status: "PENDING_EXTENSION",
            assigneeId: "USR-05",
            plannedDate: getRelativeDateISO(-1),
            dueDate: getRelativeDateISO(1),
            timeSlotStart: "14:00",
            timeSlotEnd: "16:30",
            estimatedSeconds: 4 * 3600,
            timeSpentSeconds: 4.8 * 3600,
            description: "Audit commercial tenant lease expiries and stress test debt coverage under +200bps floating rate shift.",
            isTimerRunning: false
        },
        {
            id: "TSK-303",
            borrower: "Horizon Family Office",
            title: "UHNI Portfolio Rebalancing & AIF Allocation Deck",
            desk: "Wealth & Risk Advisory",
            priority: "Medium",
            status: "YET_TO_START",
            autoStart: true,
            assigneeId: "USR-04",
            plannedDate: getRelativeDateISO(2),
            dueDate: getRelativeDateISO(5),
            timeSlotStart: "11:00",
            timeSlotEnd: "13:00",
            estimatedSeconds: 4.5 * 3600,
            timeSpentSeconds: 0,
            description: "Prepare quarterly asset allocation memorandum covering private credit AIFs and tax-efficient succession structures.",
            isTimerRunning: false
        },
        {
            id: "TSK-304",
            borrower: "Aerospace Systems Ltd",
            title: "Working Capital & Term Loan Credit Appraisal Memo",
            desk: "Retail Banking & Credit",
            priority: "High",
            status: "COMPLETED",
            assigneeId: "USR-07",
            plannedDate: getRelativeDateISO(-3),
            dueDate: getRelativeDateISO(-1),
            estimatedSeconds: 3.5 * 3600,
            timeSpentSeconds: 3.1 * 3600,
            description: "Complete KYC, beneficial ownership verification, and promoter net worth assessment prior to credit committee sign-off.",
            isTimerRunning: false
        },
        {
            id: "TSK-305",
            borrower: "Deccan Manufacturing Group",
            title: "Comparable Company Multiples & Sector Benchmarking",
            desk: "Investment Banking",
            priority: "Medium",
            status: "IN_PROGRESS",
            assigneeId: "USR-06",
            plannedDate: getRelativeDateISO(0),
            dueDate: getRelativeDateISO(3),
            timeSlotStart: "09:30",
            timeSlotEnd: "11:30",
            estimatedSeconds: 5 * 3600,
            timeSpentSeconds: 2.0 * 3600,
            description: "Compile EV/EBITDA and P/E trading multiples for mid-cap industrial peers for upcoming M&A pitchbook.",
            isTimerRunning: false
        },
        {
            id: "TSK-306",
            borrower: "Omni Growth Fund II",
            title: "Q4 Investor Onboarding & Compliance Checklist",
            desk: "Operations & HR",
            priority: "Low",
            status: "YET_TO_START",
            autoStart: true,
            assigneeId: "USR-06",
            plannedDate: getRelativeDateISO(4),
            dueDate: getRelativeDateISO(7),
            estimatedSeconds: 2.5 * 3600,
            timeSpentSeconds: 0,
            description: "Verify subscription agreements and update internal compliance tracker for new LP commitments.",
            isTimerRunning: false
        },
        {
            id: "TSK-307",
            borrower: "Metro Logistics Corridor",
            title: "Land Monetization & JV Structuring Feasibility Note",
            desk: "Land & Real Estate Advisory",
            priority: "High",
            status: "COMPLETED",
            assigneeId: "USR-05",
            plannedDate: getRelativeDateISO(-4),
            dueDate: getRelativeDateISO(-2),
            estimatedSeconds: 5 * 3600,
            timeSpentSeconds: 4.5 * 3600,
            description: "Evaluate joint development revenue share ratios and FSI utilization scenarios for 18-acre industrial parcel.",
            isTimerRunning: false
        },
        {
            id: "TSK-308",
            borrower: "Biopharma Horizon",
            title: "M&A Buy-Side Fairness Opinion & DCF Sensitivities",
            desk: "Investment Banking",
            priority: "High",
            status: "BACKLOG",
            assigneeId: "MARKET",
            plannedDate: getRelativeDateISO(1),
            dueDate: getRelativeDateISO(6),
            estimatedSeconds: 7 * 3600,
            timeSpentSeconds: 0,
            description: "Build 10-year DCF valuation, WACC matrix, and transaction comps for special committee review.",
            isTimerRunning: false
        },
        {
            id: "TSK-309",
            borrower: "Vertex Retail Ventures",
            title: "SME Credit Structuring & Collateral Audit",
            desk: "Retail Banking & Credit",
            priority: "Medium",
            status: "BACKLOG",
            assigneeId: "MARKET",
            plannedDate: getRelativeDateISO(3),
            dueDate: getRelativeDateISO(8),
            estimatedSeconds: 4 * 3600,
            timeSpentSeconds: 0,
            description: "Review receivables aging schedule and prepare credit sanction note for working capital enhancement.",
            isTimerRunning: false
        }
    ];
}

function buildDefaultExtensions() {
    return [
        {
            id: "EXT-501",
            taskId: "TSK-302",
            employeeId: "USR-05",
            additionalSeconds: 2 * 3600,
            reason: "Tenant submitted revised rent rolls with conditional fit-out waivers, requiring NOI sensitivity reconstruction.",
            status: "PENDING",
            createdAt: "2 hours ago"
        }
    ];
}

function buildDefaultPlanItems() {
    return [
        {
            id: "PLN-101",
            userId: "USR-04",
            date: getRelativeDateISO(0),
            title: "Client call: Project Falcon Debt Term Sheet walkthrough",
            desk: "Investment Banking"
        },
        {
            id: "PLN-102",
            userId: "USR-06",
            date: getRelativeDateISO(1),
            title: "Weekly mentor review with Priya Deshmukh",
            desk: "Investment Banking"
        }
    ];
}

function buildDefaultTimetable() {
    return [
        {
            id: "TT-201",
            userId: "USR-04",
            date: getRelativeDateISO(0),
            startTime: "13:00",
            endTime: "13:45",
            title: "Personal: Lunch & Mid-day Walk",
            category: "PERSONAL",
            priority: "Low",
            desk: "Personal",
            status: "YET_TO_START",
            isPrivate: false
        },
        {
            id: "TT-202",
            userId: "USR-04",
            date: getRelativeDateISO(1),
            startTime: "16:00",
            endTime: "17:30",
            title: "Financial Modeling Review with Manager",
            category: "WORK",
            priority: "High",
            desk: "Investment Banking",
            status: "YET_TO_START",
            isPrivate: false
        },
        {
            id: "TT-203",
            userId: "USR-05",
            date: getRelativeDateISO(0),
            startTime: "09:30",
            endTime: "11:00",
            title: "SEZ Site Valuation & Lease Audit",
            category: "WORK",
            priority: "High",
            desk: "Land & Real Estate Advisory",
            status: "IN_PROGRESS",
            isPrivate: false
        },
        {
            id: "TT-204",
            userId: "USR-06",
            date: getRelativeDateISO(0),
            startTime: "17:00",
            endTime: "18:00",
            title: "Personal: CFA Level 1 Practice Test",
            category: "PERSONAL",
            priority: "Medium",
            desk: "Personal",
            status: "YET_TO_START",
            isPrivate: false
        },
        {
            id: "TT-205",
            userId: "USR-07",
            date: getRelativeDateISO(0),
            startTime: "11:30",
            endTime: "13:00",
            title: "UHNI Portfolio KYC Screening Batch",
            category: "WORK",
            priority: "Medium",
            desk: "Wealth & Risk Advisory",
            status: "IN_PROGRESS",
            isPrivate: false
        }
    ];
}

function buildDefaultNotifications() {
    return [
        {
            id: "NTF-101",
            recipientId: "USR-04",
            title: "Task Assigned by Founder",
            message: "Vikram Malhotra (Founder) assigned 'UHNI Portfolio Rebalancing & AIF Allocation Deck' (Auto-Start scheduled for planned date).",
            taskId: "TSK-303",
            targetTab: "DEALS",
            createdAt: "Today, 09:30",
            read: false
        },
        {
            id: "NTF-102",
            recipientId: "USR-06",
            title: "Task In Process",
            message: "Priya Deshmukh (Manager) started 'Comparable Company Multiples & Sector Benchmarking' for your queue.",
            taskId: "TSK-305",
            targetTab: "DEALS",
            createdAt: "Today, 09:15",
            read: false
        },
        {
            id: "NTF-103",
            recipientId: "USR-01",
            title: "Extension Request Pending",
            message: "Fatima Noor requested +2h 0m on 'CRE Lease Rental Discounting & DSCR Stress Test'.",
            taskId: "TSK-302",
            targetTab: "EXTENSIONS",
            createdAt: "2 hours ago",
            read: false
        }
    ];
}

/* --- PERSISTENCE --- */
const STORAGE_KEY = "OMNI_FINCON_PORTAL_V1";

function loadSavedState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {
        console.warn("Storage read error", e);
    }
    return null;
}

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            currentUserId: state.currentUserId,
            users: state.users,
            tasks: state.tasks,
            extensions: state.extensions,
            planItems: state.planItems,
            timetableEntries: state.timetableEntries,
            notifications: state.notifications
        }));
    } catch (e) {
        console.warn("Storage write error", e);
    }
}

const saved = loadSavedState();
const todayNow = new Date();

function getMondayISO(dateObj) {
    const d = new Date(dateObj);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return toISODate(d);
}

let state = {
    currentUserId: saved ? saved.currentUserId : null,
    users: saved && Array.isArray(saved.users) ? saved.users : JSON.parse(JSON.stringify(DEFAULT_USERS)),
    tasks: saved && Array.isArray(saved.tasks) ? saved.tasks : buildDefaultTasks(),
    extensions: saved && Array.isArray(saved.extensions) ? saved.extensions : buildDefaultExtensions(),
    planItems: saved && Array.isArray(saved.planItems) ? saved.planItems : buildDefaultPlanItems(),
    timetableEntries: saved && Array.isArray(saved.timetableEntries) ? saved.timetableEntries : buildDefaultTimetable(),
    notifications: saved && Array.isArray(saved.notifications) ? saved.notifications : buildDefaultNotifications(),
    activeTab: "DASHBOARD",
    workChartRange: "WEEK",
    taskGroupMode: "GRID",
    timetableWeekStart: getMondayISO(todayNow),
    calYear: todayNow.getFullYear(),
    calMonth: todayNow.getMonth(),
    selectedDate: toISODate(todayNow),
    revealedPasswords: {},
    filters: {
        search: "",
        employeeId: "ALL",
        status: "ALL",
        priority: "ALL",
        desk: "ALL"
    }
};

/* --- ROLE & PERMISSION HELPERS --- */
function getCurrentUser() {
    return state.users.find(u => u.id === state.currentUserId) || null;
}

function getUserById(id) {
    return state.users.find(u => u.id === id) || {
        id: "UNKNOWN",
        name: "Unassigned",
        initials: "--",
        role: "OTHER",
        title: "Open Queue",
        desk: "General"
    };
}

function isExecutiveRole(role) {
    return role === "FOUNDER" || role === "MANAGER";
}

function canManageCredentials(role) {
    return role === "FOUNDER" || role === "MANAGER" || role === "HR";
}

function canAssignTasks(role) {
    return role === "FOUNDER" || role === "MANAGER";
}

function canViewReports(role) {
    return role === "FOUNDER" || role === "MANAGER" || role === "HR";
}

function getAllowedRolesToCreate(creatorRole) {
    if (creatorRole === "FOUNDER") return ["EMPLOYEE", "INTERN", "OTHER", "MANAGER", "HR", "FOUNDER"];
    if (creatorRole === "HR") return ["EMPLOYEE", "INTERN", "OTHER", "MANAGER"];
    if (creatorRole === "MANAGER") return ["EMPLOYEE", "INTERN", "OTHER"];
    return [];
}

function formatRoleLabel(role) {
    const map = {
        FOUNDER: "Founder",
        MANAGER: "Manager",
        HR: "HR",
        EMPLOYEE: "Employee",
        INTERN: "Intern",
        OTHER: "Other Personnel"
    };
    return map[role] || role;
}

function formatStatusLabel(status) {
    const map = {
        YET_TO_START: "Yet to Start",
        IN_PROGRESS: "In Process",
        PENDING_EXTENSION: "Pending Extension",
        COMPLETED: "Completed",
        BACKLOG: "Open Backlog"
    };
    return map[status] || status;
}

/* --- PRESENCE STATUS (ONLINE / WORKING / DO NOT DISTURB / AWAY) --- */
function getPresenceMeta(status) {
    const key = status || "ONLINE";
    const map = {
        ONLINE: { key: "ONLINE", label: "Online", dot: "#16a34a" },
        WORKING: { key: "WORKING", label: "Working", dot: "#1d4ed8" },
        DND: { key: "DND", label: "Do Not Disturb", dot: "#dc2626" },
        AWAY: { key: "AWAY", label: "Away", dot: "#d97706" }
    };
    return map[key] || map.ONLINE;
}

function renderPresenceBadge(status) {
    const meta = getPresenceMeta(status);
    return `<span class="presence-badge presence-${meta.key}"><span class="presence-dot" style="background:${meta.dot};"></span>${meta.label}</span>`;
}

function changeMyPresence(newStatus) {
    const user = getCurrentUser();
    if (!user) return;
    user.presenceStatus = newStatus;
    saveState();
    renderAll();
    const meta = getPresenceMeta(newStatus);
    showToast(`Status updated to ${meta.label}`);
}

function toggleTeamPresenceDropdown(event) {
    if (event) event.stopPropagation();
    const dd = document.getElementById("teamPresenceDropdown");
    if (!dd) return;
    const notifDd = document.getElementById("notifDropdown");
    if (notifDd) notifDd.classList.add("hidden");
    dd.classList.toggle("hidden");
    renderTeamPresenceUI();
}

function renderTeamPresenceUI() {
    const user = getCurrentUser();
    const mySel = document.getElementById("myPresenceSelect");
    if (mySel && user) {
        mySel.value = user.presenceStatus || "ONLINE";
    }

    const list = document.getElementById("teamPresenceList");
    if (!list) return;

    const activeUsers = state.users.filter(u => u.active);
    list.innerHTML = activeUsers.map(u => `
        <div style="padding:0.55rem 0.9rem; border-bottom:1px solid var(--border-subtle); display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <div style="display:flex; align-items:center; gap:0.5rem; min-width:0;">
                <div class="avatar-chip" style="width:24px; height:24px; font-size:0.64rem;">${escapeHTML(u.initials)}</div>
                <div style="min-width:0;">
                    <div style="font-size:0.78rem; font-weight:700; color:var(--navy-900); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHTML(u.name)}</div>
                    <div style="font-size:0.67rem; color:var(--text-muted);">${formatRoleLabel(u.role)} · ${escapeHTML(u.desk)}</div>
                </div>
            </div>
            ${renderPresenceBadge(u.presenceStatus)}
        </div>
    `).join("");

    const countEl = document.getElementById("teamOnlineCountBadge");
    if (countEl) {
        const availableCount = activeUsers.filter(u => (u.presenceStatus || "ONLINE") !== "DND").length;
        countEl.textContent = `${availableCount}/${activeUsers.length}`;
    }
}

/* --- FORMATTING & ESCAPING --- */
function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str).replace(/[&<>'"]/g, tag => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
    }[tag] || tag));
}

function formatHoursMinutes(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    return `${hrs}h ${mins}m`;
}

function formatStopwatch(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = Math.floor(s % 60);
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function getDeskBadgeClass(desk) {
    if (!desk) return "ops";
    if (desk.includes("Investment")) return "ib";
    if (desk.includes("Real Estate")) return "real-estate";
    if (desk.includes("Wealth")) return "wealth";
    if (desk.includes("Retail")) return "retail";
    return "ops";
}

function showToast(msg) {
    const el = document.getElementById("toastBanner");
    el.textContent = msg;
    el.style.display = "block";
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        el.style.display = "none";
    }, 3000);
}

/* --- AUTHENTICATION --- */
function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        btn.textContent = "Hide";
    } else {
        input.type = "password";
        btn.textContent = "Show";
    }
}

function fillDemoLogin(loginId, password) {
    document.getElementById("loginIdInput").value = loginId;
    document.getElementById("loginPasswordInput").value = password;
    document.getElementById("loginErrorBox").style.display = "none";
}

function getPortalPageForRole(role) {
    return canViewReports(role) ? "leadership.html" : "employee.html";
}

function getPageType() {
    return (document.body && document.body.getAttribute("data-page")) || "landing";
}

function setElHidden(id, hide) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", Boolean(hide));
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const loginId = document.getElementById("loginIdInput").value.trim().toLowerCase();
    const password = document.getElementById("loginPasswordInput").value;
    const errBox = document.getElementById("loginErrorBox");

    const matched = state.users.find(
        u => u.loginId.toLowerCase() === loginId && u.password === password
    );

    if (!matched) {
        errBox.textContent = "Invalid Login ID or Password. Please verify with HR, Manager, or Founder.";
        errBox.style.display = "block";
        return;
    }

    if (!matched.active) {
        errBox.textContent = "This account is currently suspended. Contact HR or Founder to reactivate.";
        errBox.style.display = "block";
        return;
    }

    errBox.style.display = "none";
    state.currentUserId = matched.id;
    state.activeTab = "DASHBOARD";
    runAutoStartEngine(true);
    saveState();
    window.location.href = getPortalPageForRole(matched.role);
}

function handleLogout() {
    // Pause any running timers before signing out
    state.tasks.forEach(t => { t.isTimerRunning = false; });
    state.currentUserId = null;
    state.revealedPasswords = {};
    saveState();
    window.location.href = "index.html";
}

function syncAuthView() {
    const pageType = getPageType();
    const user = getCurrentUser();

    if (pageType === "landing") {
        const activeBanner = document.getElementById("activeSessionBanner");
        const activeLabel = document.getElementById("activeSessionLabel");
        const activeBtn = document.getElementById("activeSessionGoBtn");
        if (activeBanner && user) {
            activeBanner.classList.remove("hidden");
            if (activeLabel) activeLabel.textContent = `${user.name} (${formatRoleLabel(user.role)})`;
            if (activeBtn) activeBtn.href = getPortalPageForRole(user.role);
        } else if (activeBanner) {
            activeBanner.classList.add("hidden");
        }
        return;
    }

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    if (pageType === "leadership" && !canViewReports(user.role)) {
        window.location.href = "employee.html";
        return;
    }

    if (pageType === "employee" && canViewReports(user.role)) {
        window.location.href = "leadership.html";
        return;
    }

    // Header user info
    const iniEl = document.getElementById("headerUserInitials");
    const nameEl = document.getElementById("headerUserName");
    const badge = document.getElementById("headerUserRoleBadge");
    const metaEl = document.getElementById("headerUserMeta");
    if (iniEl) iniEl.textContent = user.initials;
    if (nameEl) nameEl.textContent = user.name;
    if (badge) {
        badge.textContent = formatRoleLabel(user.role);
        badge.className = `role-badge role-${user.role}`;
    }
    if (metaEl) metaEl.textContent = `${user.title} · ${user.desk}`;
    const presSel = document.getElementById("myPresenceSelect");
    if (presSel) presSel.value = user.presenceStatus || "ONLINE";

    // Role-based control visibility (null-safe across separate pages)
    setElHidden("tabReports", !canViewReports(user.role));
    setElHidden("tabPersonnel", !canManageCredentials(user.role));
    setElHidden("btnResetDemo", !canManageCredentials(user.role));
    setElHidden("managerActions", !canAssignTasks(user.role));
    setElHidden("btnDashAssignTask", !canAssignTasks(user.role));
    setElHidden("dashScopeWrapper", !canViewReports(user.role));
    setElHidden("filterEmployeeWrap", !canViewReports(user.role));
    setElHidden("ttEmployeeFilterWrap", !canViewReports(user.role));
    setElHidden("btnGroupEmployee", !canViewReports(user.role));

    populatePersonnelDropdowns();
    runAutoStartEngine(false);
    switchTab(state.activeTab);
}

function populatePersonnelDropdowns() {
    const activeStaff = state.users.filter(u => u.active);
    const assignable = activeStaff;

    // Dashboard scope selector
    const dashSel = document.getElementById("dashEmployeeFilter");
    if (dashSel) {
        const prevDash = dashSel.value || "ALL";
        dashSel.innerHTML = '<option value="ALL">All Company Personnel</option>';
        activeStaff.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.id;
            opt.textContent = `${u.name} (${formatRoleLabel(u.role)})`;
            dashSel.appendChild(opt);
        });
        if ([...dashSel.options].some(o => o.value === prevDash)) dashSel.value = prevDash;
    }

    // Tasks filter selector
    const taskSel = document.getElementById("filterEmployee");
    if (taskSel) {
        const prevTask = taskSel.value || "ALL";
        taskSel.innerHTML = '<option value="ALL">All Personnel</option>';
        activeStaff.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.id;
            opt.textContent = `${u.name} (${formatRoleLabel(u.role)})`;
            taskSel.appendChild(opt);
        });
        if ([...taskSel.options].some(o => o.value === prevTask)) taskSel.value = prevTask;
    }

    // Reports personnel selector
    const repSel = document.getElementById("repFilterEmployee");
    if (repSel) {
        const prevRep = repSel.value || "ALL";
        repSel.innerHTML = '<option value="ALL">All Personnel</option>';
        state.users.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.id;
            opt.textContent = `${u.name} (${formatRoleLabel(u.role)})`;
            repSel.appendChild(opt);
        });
        if ([...repSel.options].some(o => o.value === prevRep)) repSel.value = prevRep;
    }

    // Create Task assignee selector
    const assignSel = document.getElementById("newTaskAssignee");
    if (assignSel) {
        assignSel.innerHTML = '<option value="MARKET">Put in Open Task Backlog (Unassigned)</option>';
        assignable.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.id;
            opt.textContent = `${u.name} (${formatRoleLabel(u.role)} - ${u.desk})`;
            assignSel.appendChild(opt);
        });
    }

    // Timetable filter & modal assignee selectors
    const ttFilter = document.getElementById("ttEmployeeFilter");
    if (ttFilter) {
        const prevTt = ttFilter.value || "ALL";
        ttFilter.innerHTML = '<option value="ALL">All Employees (Team Matrix)</option>';
        activeStaff.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.id;
            opt.textContent = `${u.name} (${formatRoleLabel(u.role)})`;
            ttFilter.appendChild(opt);
        });
        if ([...ttFilter.options].some(o => o.value === prevTt)) ttFilter.value = prevTt;
    }
    const ttAssign = document.getElementById("ttAssigneeSelect");
    if (ttAssign) {
        ttAssign.innerHTML = "";
        activeStaff.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u.id;
            opt.textContent = `${u.name} (${formatRoleLabel(u.role)})`;
            ttAssign.appendChild(opt);
        });
    }
}

/* --- TAB SWITCHING --- */
function switchTab(tab) {
    const user = getCurrentUser();
    if (!user) return;
    if (tab === "REPORTS" && !canViewReports(user.role)) tab = "DASHBOARD";
    if (tab === "PERSONNEL" && !canManageCredentials(user.role)) tab = "DASHBOARD";
    if (getPageType() === "employee" && tab === "DEALS") tab = "DASHBOARD";
    if (getPageType() === "leadership" && tab === "CALENDAR") tab = "DASHBOARD";

    state.activeTab = tab;
    const map = {
        DASHBOARD: ["tabDashboard", "viewDashboard"],
        CALENDAR: ["tabCalendar", "viewCalendar"],
        DEALS: ["tabDeals", "viewDeals"],
        TIMETABLE: ["tabTimetable", "viewTimetable"],
        MARKETPLACE: ["tabMarketplace", "viewMarketplace"],
        EXTENSIONS: ["tabExtensions", "viewExtensions"],
        REPORTS: ["tabReports", "viewReports"],
        PERSONNEL: ["tabPersonnel", "viewPersonnel"]
    };

    Object.keys(map).forEach(k => {
        const [tabId, viewId] = map[k];
        const tabEl = document.getElementById(tabId);
        const viewEl = document.getElementById(viewId);
        if (tabEl) tabEl.classList.toggle("active", k === tab);
        if (viewEl) viewEl.classList.toggle("hidden", k !== tab);
    });

    updateTopbarPageTitle(tab);
    const sb = document.getElementById("appSidebar");
    if (sb) sb.classList.remove("open");
    renderAll();
}

function updateTopbarPageTitle(tab) {
    const titleEl = document.getElementById("topbarTitle");
    const subEl = document.getElementById("topbarSub");
    if (!titleEl) return;
    const isEmp = getPageType() === "employee";
    const titles = {
        DASHBOARD: isEmp
            ? ["Dashboard & My Tasks", "Summary metrics, working-hours trends, and execution queue"]
            : ["Executive Dashboard", "Company-wide metrics, ongoing work, and team schedule"],
        CALENDAR: ["Calendar & Planner", "Monthly schedule and personal daily planning"],
        DEALS: ["Team Tasks & Ongoing", "Track tasks by employee, priority, status, and desk"],
        TIMETABLE: isEmp
            ? ["My Timetable", "Weekly time-slot plan for work and personal tasks"]
            : ["All Employees Timetable", "Read-only weekly team schedule overview"],
        MARKETPLACE: ["Open Task Backlog", "Unassigned deliverables available to claim"],
        EXTENSIONS: isEmp
            ? ["My Extension Requests", "Track submitted benchmark time extension requests"]
            : ["Extension Approvals", "Review and approve analyst time extension requests"],
        REPORTS: ["Employee Work Reports", "Team performance analytics, completion rates, and CSV export"],
        PERSONNEL: ["Team & Login Credentials", "Provision Login IDs, passwords, and access status"]
    };
    const pair = titles[tab] || ["OMNI Fincon", "Workstream Portal"];
    titleEl.textContent = pair[0];
    if (subEl) subEl.textContent = pair[1];
}

function toggleMobileSidebar() {
    const sb = document.getElementById("appSidebar");
    if (sb) sb.classList.toggle("open");
}

/* --- NOTIFICATIONS & AUTO-START ENGINE --- */
function formatNotifTime() {
    return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function pushNotification(recipientId, title, message, taskId, targetTab) {
    if (!recipientId || recipientId === "MARKET") return;
    const notif = {
        id: "NTF-" + Date.now() + "-" + Math.floor(Math.random() * 900),
        recipientId,
        title,
        message,
        taskId: taskId || null,
        targetTab: targetTab || "DEALS",
        createdAt: "Today, " + formatNotifTime(),
        read: false
    };
    state.notifications.unshift(notif);

    const current = getCurrentUser();
    if (current && current.id === recipientId) {
        showToast(`${title}: ${message}`);
        if (typeof Notification !== "undefined" && Notification.permission === "granted") {
            try {
                new Notification(`OMNI Fincon — ${title}`, { body: message });
            } catch (err) {
                // Ignore browser notification errors in restricted contexts
            }
        }
    }
}

function notifyLeadership(title, message, taskId, targetTab) {
    state.users
        .filter(u => u.active && (u.role === "FOUNDER" || u.role === "MANAGER"))
        .forEach(leader => pushNotification(leader.id, title, message, taskId, targetTab));
}

function runAutoStartEngine(quiet) {
    const todayISO = toISODate(new Date());
    const current = getCurrentUser();
    let autoStartedCount = 0;

    state.tasks.forEach(task => {
        if (
            task.assigneeId !== "MARKET" &&
            task.status === "YET_TO_START" &&
            task.autoStart !== false &&
            task.plannedDate &&
            task.plannedDate <= todayISO
        ) {
            task.status = "IN_PROGRESS";
            task.autoStartedAt = new Date().toISOString();
            if (current && current.id === task.assigneeId) {
                state.tasks.forEach(other => {
                    if (other.id !== task.id && other.assigneeId === current.id) other.isTimerRunning = false;
                });
                task.isTimerRunning = true;
            }
            pushNotification(
                task.assigneeId,
                "Task Auto-Started",
                `Scheduled task "${task.title}" started automatically for ${formatDisplayDate(task.plannedDate)}.`,
                task.id,
                "DEALS"
            );
            autoStartedCount += 1;
        }
    });

    if (autoStartedCount > 0) {
        saveState();
        if (!quiet) {
            renderAll();
        }
    }
    return autoStartedCount;
}

function toggleNotificationsDropdown(event) {
    if (event) event.stopPropagation();
    const dd = document.getElementById("notifDropdown");
    dd.classList.toggle("hidden");
    renderNotificationsUI();
}

function renderNotificationsUI() {
    const user = getCurrentUser();
    if (!user) return;
    const myNotifs = state.notifications.filter(n => n.recipientId === user.id);
    const unread = myNotifs.filter(n => !n.read).length;

    const badge = document.getElementById("notifUnreadBadge");
    badge.textContent = unread;
    badge.classList.toggle("hidden", unread === 0);

    const btnDesktop = document.getElementById("btnEnableBrowserNotif");
    if (btnDesktop) {
        if (typeof Notification === "undefined") {
            btnDesktop.classList.add("hidden");
        } else if (Notification.permission === "granted") {
            btnDesktop.textContent = "Alerts Active";
        }
    }

    const list = document.getElementById("notifList");
    if (myNotifs.length === 0) {
        list.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--text-muted); font-size:0.8rem;">No notifications yet.</div>`;
        return;
    }

    list.innerHTML = myNotifs.map(n => `
        <div class="notif-item ${n.read ? '' : 'unread'}" onclick="handleNotificationClick('${n.id}')">
            <div class="notif-dot"></div>
            <div style="flex:1;">
                <div style="display:flex; justify-content:space-between; gap:0.5rem; font-size:0.78rem; font-weight:700; color:var(--navy-900);">
                    <span>${escapeHTML(n.title)}</span>
                    <span style="font-size:0.68rem; font-weight:500; color:var(--text-subtle);">${escapeHTML(n.createdAt)}</span>
                </div>
                <div style="font-size:0.76rem; color:var(--text-muted); margin-top:0.2rem; line-height:1.35;">${escapeHTML(n.message)}</div>
            </div>
        </div>
    `).join("");
}

function handleNotificationClick(notifId) {
    const notif = state.notifications.find(n => n.id === notifId);
    if (!notif) return;
    notif.read = true;
    document.getElementById("notifDropdown").classList.add("hidden");
    saveState();
    switchTab(notif.targetTab || "DEALS");
}

function markAllNotificationsRead() {
    const user = getCurrentUser();
    if (!user) return;
    state.notifications.forEach(n => {
        if (n.recipientId === user.id) n.read = true;
    });
    saveState();
    renderNotificationsUI();
}

function requestBrowserNotifications() {
    if (typeof Notification === "undefined") {
        showToast("Browser notifications are not supported in this browser");
        return;
    }
    Notification.requestPermission().then(perm => {
        renderNotificationsUI();
        showToast(perm === "granted" ? "Desktop popup notifications enabled" : "Browser notification permission not granted");
    });
}

/* --- LIVE STOPWATCH TICKER --- */
let tickerInterval = null;
let autoCheckCounter = 0;
function startTicker() {
    if (tickerInterval) clearInterval(tickerInterval);
    tickerInterval = setInterval(() => {
        autoCheckCounter += 1;
        if (autoCheckCounter % 5 === 0 && getCurrentUser()) {
            runAutoStartEngine(false);
        }
        let changed = false;
        state.tasks.forEach(t => {
            if (t.isTimerRunning) {
                t.timeSpentSeconds += 1;
                changed = true;
            }
        });
        if (changed) {
            state.tasks.forEach(t => {
                if (t.isTimerRunning) {
                    const sw = document.getElementById(`stopwatch-${t.id}`);
                    if (sw) sw.textContent = formatStopwatch(t.timeSpentSeconds);
                    updateVarianceDOM(t);
                }
            });
            updateTabBadges();
            if (state.activeTab === "DASHBOARD") {
                renderDashboardMetricsOnly();
                renderWorkHoursChart();
            }
        }
    }, 1000);
}

function updateVarianceDOM(task) {
    const pct = Math.min(100, Math.round((task.timeSpentSeconds / task.estimatedSeconds) * 100));
    const bar = document.getElementById(`bar-${task.id}`);
    const ratio = document.getElementById(`ratio-${task.id}`);
    const text = document.getElementById(`vartext-${task.id}`);

    if (bar) {
        bar.style.width = pct + "%";
        bar.className = "variance-bar " + (pct < 85 ? "status-green" : pct <= 100 ? "status-amber" : "status-red");
    }
    if (ratio) ratio.textContent = `${pct}% Consumed`;
    if (text) {
        const swVal = formatStopwatch(task.timeSpentSeconds);
        let msg = "";
        if (task.timeSpentSeconds > task.estimatedSeconds) {
            const over = formatHoursMinutes(task.timeSpentSeconds - task.estimatedSeconds);
            text.className = "variance-status-text red";
            msg = `<span>${uiIcon("alert", 13)} Exceeded (+${over} overrun)</span>`;
        } else if (pct >= 85) {
            text.className = "variance-status-text amber";
            msg = `<span>${uiIcon("zap", 13)} Approaching Target</span>`;
        } else {
            text.className = "variance-status-text green";
            msg = `<span>${uiIcon("check", 13)} Within Target</span>`;
        }
        text.innerHTML = `${msg}<span class="text-mono" id="stopwatch-${task.id}" style="font-weight:700;">${swVal}</span>`;
    }
}

/* --- MASTER RENDER --- */
function renderAll() {
    if (!getCurrentUser()) return;
    updateTabBadges();
    renderTeamPresenceUI();
    renderNotificationsUI();
    renderDashboardAndCalendar();
    renderDealsTab();
    renderTimetableTab();
    renderMarketplaceTab();
    renderExtensionsTab();
    renderReportsTab();
    renderPersonnelTab();
    saveState();
}

function updateTabBadges() {
    const user = getCurrentUser();
    if (!user) return;
    const assigned = state.tasks.filter(t => t.assigneeId !== "MARKET");
    const myOrAllAssigned = isExecutiveRole(user.role) || user.role === "HR"
        ? assigned
        : assigned.filter(t => t.assigneeId === user.id);

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt("badgeAssignedCount", myOrAllAssigned.length);
    const ttCount = canViewReports(user.role)
        ? state.timetableEntries.length
        : state.timetableEntries.filter(e => e.userId === user.id).length;
    setTxt("badgeTimetableCount", ttCount);
    setTxt("badgeMarketCount", state.tasks.filter(t => t.assigneeId === "MARKET").length);
    setTxt("badgeExtensionCount", state.extensions.filter(e => e.status === "PENDING").length);
    setTxt("badgePersonnelCount", state.users.length);
}

/* --- TAB 1: DASHBOARD & CALENDAR --- */
function getDashboardScopedTasks() {
    const user = getCurrentUser();
    let tasks = state.tasks.filter(t => t.assigneeId !== "MARKET");
    if (canViewReports(user.role)) {
        const dashSel = document.getElementById("dashEmployeeFilter");
        const scope = dashSel ? dashSel.value : "ALL";
        if (scope && scope !== "ALL") {
            tasks = tasks.filter(t => t.assigneeId === scope);
        }
    } else {
        tasks = tasks.filter(t => t.assigneeId === user.id);
    }
    return tasks;
}

function renderDashboardMetricsOnly() {
    const tasks = getDashboardScopedTasks();
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "COMPLETED").length;
    const inProcess = tasks.filter(t => t.status === "IN_PROGRESS").length;
    const yetToStart = tasks.filter(t => t.status === "YET_TO_START").length;
    const pendingExt = tasks.filter(t => t.status === "PENDING_EXTENSION").length;

    const totalAct = tasks.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;
    const totalEst = tasks.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
    const compPct = total ? Math.round((completed / total) * 100) : 0;

    document.getElementById("dashTotalTasks").textContent = total;
    document.getElementById("dashCompletedCount").textContent = completed;
    document.getElementById("dashCompletedPct").textContent = `${compPct}% completion rate`;
    document.getElementById("dashInProcessCount").textContent = inProcess;
    document.getElementById("dashYetToStartCount").textContent = yetToStart;
    document.getElementById("dashPendingExtCount").textContent = pendingExt;
    document.getElementById("dashHoursRatio").textContent = `${totalAct.toFixed(1)}h / ${totalEst.toFixed(1)}h`;

    document.getElementById("legComp").textContent = completed;
    document.getElementById("legProg").textContent = inProcess;
    document.getElementById("legYet").textContent = yetToStart;
    document.getElementById("legExt").textContent = pendingExt;
    document.getElementById("dashStatusSummaryText").textContent = `${total} assigned tasks (${compPct}% completed)`;

    const stack = document.getElementById("dashStatusStackBar");
    if (total === 0) {
        stack.innerHTML = "";
    } else {
        stack.innerHTML = `
  <div class="stack-seg-completed" style="width:${(completed / total) * 100}%"></div>
  <div class="stack-seg-progress" style="width:${(inProcess / total) * 100}%"></div>
  <div class="stack-seg-yettostart" style="width:${(yetToStart / total) * 100}%"></div>
  <div class="stack-seg-extension" style="width:${(pendingExt / total) * 100}%"></div>
`;
    }
}

function renderDashboardAndCalendar() {
    const user = getCurrentUser();
    if (!user) return;

    document.getElementById("dashWelcomeTitle").textContent = `Welcome, ${user.name} (${formatRoleLabel(user.role)})`;
    document.getElementById("dashWelcomeSub").textContent = canViewReports(user.role)
        ? "Executive Dashboard & Team Calendar — monitor company-wide task statuses, plans, and schedules."
        : "Your Personal Dashboard & Calendar — track Completed, In Process, and Yet to Start tasks and plan daily work.";

    renderDashboardMetricsOnly();
    renderOngoingStrip();
    renderWorkHoursChart();
    renderCalendarGrid();
    renderDayPlanner();
}

/* --- WORK HOURS LINE CHART (WEEK / MONTH / YEAR / 5 YEARS) --- */
let __lastChartPoints = [];

function setWorkChartRange(range) {
    state.workChartRange = range;
    ["WEEK", "MONTH", "YEAR", "5YEARS"].forEach(r => {
        const btn = document.getElementById(`btnChart_${r}`);
        if (btn) btn.classList.toggle("active", r === range);
    });
    renderWorkHoursChart();
}

function getDeterministicBaseline(seedStr, idx, baseHours) {
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
        hash = ((hash << 5) - hash + seedStr.charCodeAt(i)) | 0;
    }
    const factor = ((Math.abs(hash + idx * 31) % 21) - 10) / 100; // -10% to +10%
    return Math.max(1, Number((baseHours * (1 + factor)).toFixed(1)));
}

function buildWorkChartSeries(tasks, user, range) {
    const now = new Date();
    const todayYear = now.getFullYear();
    const todayMonth = now.getMonth();
    const seed = user ? user.id : "TEAM";
    const scale = user && user.role === "INTERN" ? 0.65 : 1;

    if (range === "WEEK") {
        const weekDates = getWeekDatesISO(getMondayISO(now));
        const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
        return weekDates.map((iso, i) => {
            const matching = tasks.filter(t => {
                if (t.plannedDate === iso) return true;
                if ((!t.plannedDate || !weekDates.includes(t.plannedDate)) && t.dueDate === iso) return true;
                return false;
            });
            const est = matching.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
            const act = matching.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;
            return {
                label: dayLabels[i],
                subLabel: formatDisplayDate(iso),
                estimated: Number(est.toFixed(1)),
                actual: Number(act.toFixed(1))
            };
        });
    }

    if (range === "MONTH") {
        const curDay = now.getDate();
        const curWeekIdx = Math.min(4, Math.floor((curDay - 1) / 7));
        const weekNames = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"];
        return weekNames.map((wLabel, wIdx) => {
            const matching = tasks.filter(t => {
                const ref = t.plannedDate || t.dueDate;
                if (!ref) return false;
                const p = ref.split("-");
                if (Number(p[0]) !== todayYear || Number(p[1]) - 1 !== todayMonth) return false;
                const day = Number(p[2]);
                return Math.min(4, Math.floor((day - 1) / 7)) === wIdx;
            });
            const liveEst = matching.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
            const liveAct = matching.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;

            if (wIdx < curWeekIdx && liveEst === 0 && liveAct === 0) {
                const baseEst = getDeterministicBaseline(seed + "M", wIdx, 36 * scale);
                const baseAct = getDeterministicBaseline(seed + "MA", wIdx, 34 * scale);
                return { label: wLabel, subLabel: `${wLabel} (Logged)`, estimated: baseEst, actual: baseAct };
            }
            return {
                label: wLabel,
                subLabel: wIdx === curWeekIdx ? `${wLabel} (Current)` : wLabel,
                estimated: Number(liveEst.toFixed(1)),
                actual: Number(liveAct.toFixed(1))
            };
        });
    }

    if (range === "YEAR") {
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        return monthNames.map((mLabel, mIdx) => {
            const matching = tasks.filter(t => {
                const ref = t.plannedDate || t.dueDate;
                if (!ref) return false;
                const p = ref.split("-");
                return Number(p[0]) === todayYear && (Number(p[1]) - 1) === mIdx;
            });
            const liveEst = matching.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
            const liveAct = matching.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;

            if (mIdx < todayMonth) {
                const baseEst = getDeterministicBaseline(seed + "Y", mIdx, 155 * scale);
                const baseAct = getDeterministicBaseline(seed + "YA", mIdx, 148 * scale);
                return {
                    label: mLabel,
                    subLabel: `${mLabel} ${todayYear}`,
                    estimated: Number((baseEst + liveEst).toFixed(1)),
                    actual: Number((baseAct + liveAct).toFixed(1))
                };
            }
            return {
                label: mLabel,
                subLabel: `${mLabel} ${todayYear}`,
                estimated: Number(liveEst.toFixed(1)),
                actual: Number(liveAct.toFixed(1))
            };
        });
    }

    // 5YEARS
    const years = [todayYear - 4, todayYear - 3, todayYear - 2, todayYear - 1, todayYear];
    return years.map((yr, yIdx) => {
        const matching = tasks.filter(t => {
            const ref = t.plannedDate || t.dueDate;
            return ref && Number(ref.split("-")[0]) === yr;
        });
        const liveEst = matching.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
        const liveAct = matching.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;
        if (yr < todayYear) {
            const baseEst = getDeterministicBaseline(seed + "5Y", yIdx, 1820 * scale);
            const baseAct = getDeterministicBaseline(seed + "5YA", yIdx, 1760 * scale);
            return {
                label: String(yr),
                subLabel: `FY ${yr}`,
                estimated: Number((baseEst + liveEst).toFixed(1)),
                actual: Number((baseAct + liveAct).toFixed(1))
            };
        }
        const ytdMonths = Math.max(1, todayMonth);
        const ytdEst = Number(((ytdMonths * 150 * scale) + liveEst).toFixed(1));
        const ytdAct = Number(((ytdMonths * 144 * scale) + liveAct).toFixed(1));
        return {
            label: String(yr),
            subLabel: `FY ${yr} (YTD)`,
            estimated: ytdEst,
            actual: ytdAct
        };
    });
}

function renderWorkHoursChart() {
    const svgEl = document.getElementById("workHoursSvg");
    const summaryEl = document.getElementById("workChartSummary");
    if (!svgEl || !summaryEl) return;

    const user = getCurrentUser();
    const tasks = getDashboardScopedTasks();
    const range = state.workChartRange || "WEEK";
    const points = buildWorkChartSeries(tasks, user, range);
    __lastChartPoints = points;

    const totalEst = points.reduce((s, p) => s + p.estimated, 0);
    const totalAct = points.reduce((s, p) => s + p.actual, 0);
    const diff = totalAct - totalEst;
    const rangeName = range === "WEEK" ? "This Week" : range === "MONTH" ? "This Month" : range === "YEAR" ? "This Year" : "5 Years";

    summaryEl.innerHTML = `
        <span class="chart-kpi-chip">${uiIcon("clock", 13)} Working Hours (${rangeName}): <strong>${totalAct.toFixed(1)}h</strong></span>
        <span class="chart-kpi-chip" style="border-left:3px solid #6d28d9;">Estimated Work: <strong>${totalEst.toFixed(1)}h</strong></span>
        <span class="chart-kpi-chip" style="border-left:3px solid #1d4ed8;">Actual Work: <strong>${totalAct.toFixed(1)}h</strong></span>
        <span class="chart-kpi-chip" style="color:${diff > 0.1 ? '#b42318' : '#15803d'};">
            Variance: <strong>${diff > 0.1 ? `+${diff.toFixed(1)}h Over` : `${Math.abs(diff).toFixed(1)}h Saved`}</strong>
        </span>
    `;

    const W = 760;
    const H = 205;
    const padL = 44;
    const padR = 20;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxVal = Math.max(4, ...points.map(p => Math.max(p.estimated, p.actual))) * 1.15;
    const stepX = points.length > 1 ? plotW / (points.length - 1) : plotW;
    const getX = i => padL + (points.length > 1 ? i * stepX : plotW / 2);
    const getY = val => padT + plotH - ((val / maxVal) * plotH);

    // Grid lines (4 ticks)
    let gridHtml = "";
    for (let t = 0; t <= 4; t++) {
        const val = (maxVal / 4) * t;
        const y = getY(val);
        gridHtml += `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3,3" />
            <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748b" font-family="ui-monospace, monospace">${val >= 100 ? Math.round(val) : val.toFixed(0)}h</text>
        `;
    }

    const estPath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(p.estimated).toFixed(1)}`).join(" ");
    const actPath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(p.actual).toFixed(1)}`).join(" ");
    const areaPath = `${actPath} L ${getX(points.length - 1).toFixed(1)} ${(padT + plotH).toFixed(1)} L ${getX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    const xLabels = points.map((p, i) => `
        <text x="${getX(i)}" y="${H - 8}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">${escapeHTML(p.label)}</text>
    `).join("");

    const dotsHtml = points.map((p, i) => {
        const x = getX(i);
        const yEst = getY(p.estimated);
        const yAct = getY(p.actual);
        return `
            <circle cx="${x}" cy="${yEst}" r="4" fill="#ffffff" stroke="#6d28d9" stroke-width="2"
                onmouseenter="showChartPointTooltip(${i})" onmouseleave="clearChartPointTooltip()">
                <title>${escapeHTML(p.subLabel)} — Estimated: ${p.estimated}h | Actual: ${p.actual}h</title>
            </circle>
            <circle cx="${x}" cy="${yAct}" r="4.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.5"
                onmouseenter="showChartPointTooltip(${i})" onmouseleave="clearChartPointTooltip()">
                <title>${escapeHTML(p.subLabel)} — Actual: ${p.actual}h | Estimated: ${p.estimated}h</title>
            </circle>
        `;
    }).join("");

    svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svgEl.innerHTML = `
        <defs>
            <linearGradient id="actualAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0284c7" stop-opacity="0.22"/>
                <stop offset="100%" stop-color="#0284c7" stop-opacity="0.01"/>
            </linearGradient>
        </defs>
        ${gridHtml}
        <path d="${areaPath}" fill="url(#actualAreaGrad)" />
        <path d="${estPath}" fill="none" stroke="#6d28d9" stroke-width="2.2" stroke-dasharray="5,4" />
        <path d="${actPath}" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        ${xLabels}
        ${dotsHtml}
    `;
}

function showChartPointTooltip(idx) {
    const pt = __lastChartPoints[idx];
    const el = document.getElementById("chartHoverReadout");
    if (!pt || !el) return;
    const diff = pt.actual - pt.estimated;
    el.innerHTML = `
        <span><strong>${escapeHTML(pt.subLabel)}:</strong> Actual <strong style="color:#0284c7;">${pt.actual.toFixed(1)}h</strong> · Estimated <strong style="color:#6d28d9;">${pt.estimated.toFixed(1)}h</strong></span>
        <span style="font-weight:700; color:${diff > 0.05 ? '#b91c1c' : '#15803d'};">
            ${diff > 0.05 ? `+${diff.toFixed(1)}h Over Estimate` : `${Math.abs(diff).toFixed(1)}h Within Estimate`}
        </span>
    `;
}

function clearChartPointTooltip() {
    const el = document.getElementById("chartHoverReadout");
    if (el) {
        el.innerHTML = `<span>Hover over any data point to inspect Estimated vs. Actual hours.</span><span>Solid Blue: Actual Work · Dashed Purple: Estimated Work</span>`;
    }
}

function renderOngoingStrip() {
    const user = getCurrentUser();
    const strip = document.getElementById("dashOngoingStrip");
    const cardsEl = document.getElementById("dashOngoingCards");
    const titleEl = document.getElementById("dashOngoingTitle");
    if (!user || !strip) return;

    const ongoing = getDashboardScopedTasks().filter(t => t.status === "IN_PROGRESS");
    if (ongoing.length === 0) {
        strip.classList.add("hidden");
        return;
    }

    strip.classList.remove("hidden");
    titleEl.textContent = canViewReports(user.role)
        ? `Ongoing Tasks Across Team (${ongoing.length})`
        : `Your Ongoing Tasks (${ongoing.length})`;

    cardsEl.innerHTML = ongoing.map(t => {
        const emp = getUserById(t.assigneeId);
        return `
            <div class="ongoing-mini-card" onclick="openOngoingTasksTab('${t.assigneeId}')">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.2rem;">
                    <span class="badge-priority ${t.priority}">${t.priority}</span>
                    <span class="text-mono" style="font-size:0.7rem; font-weight:700; color:${t.isTimerRunning ? '#15803d' : '#1d4ed8'};">
                        ${t.isTimerRunning ? 'LIVE · ' : ''}${formatHoursMinutes(t.timeSpentSeconds)} / ${formatHoursMinutes(t.estimatedSeconds)}
                    </span>
                </div>
                <div style="font-size:0.79rem; font-weight:600; color:var(--text-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHTML(t.title)}">
                    ${escapeHTML(t.title)}
                </div>
                <div style="font-size:0.71rem; color:var(--text-tertiary); margin-top:0.18rem; display:flex; align-items:center; gap:0.3rem;">
                    ${uiIcon("user", 12)} ${escapeHTML(emp.name)} (${formatRoleLabel(emp.role)})
                </div>
            </div>
        `;
    }).join("");
}

function openOngoingTasksTab(empId) {
    const statusSel = document.getElementById("filterStatus");
    if (statusSel) statusSel.value = "IN_PROGRESS";
    state.filters.status = "IN_PROGRESS";
    if (empId && canViewReports(getCurrentUser().role)) {
        const empSel = document.getElementById("filterEmployee");
        if (empSel) empSel.value = empId;
        state.filters.employeeId = empId;
    }
    if (getPageType() === "employee") {
        switchTab("DASHBOARD");
        const sec = document.getElementById("tasksSection");
        if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth" });
    } else {
        switchTab("DEALS");
    }
}

function shiftCalendarMonth(delta) {
    state.calMonth += delta;
    if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear += 1;
    } else if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear -= 1;
    }
    renderCalendarGrid();
}

function goToToday() {
    const now = new Date();
    state.calYear = now.getFullYear();
    state.calMonth = now.getMonth();
    state.selectedDate = toISODate(now);
    renderCalendarGrid();
    renderDayPlanner();
}

function selectCalendarDate(isoDate) {
    state.selectedDate = isoDate;
    renderCalendarGrid();
    renderDayPlanner();
}

function renderCalendarGrid() {
    const year = state.calYear;
    const month = state.calMonth;
    const monthLabel = new Date(year, month, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
    document.getElementById("calendarMonthLabel").textContent = monthLabel;

    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const tasks = getDashboardScopedTasks();
    const user = getCurrentUser();
    const dashSel = document.getElementById("dashEmployeeFilter");
    const scope = canViewReports(user.role) && dashSel ? dashSel.value : user.id;
    const scopedPlans = scope === "ALL"
        ? state.planItems
        : state.planItems.filter(p => p.userId === scope);

    const todayISO = toISODate(new Date());
    const cells = [];

    // Leading previous month days
    for (let i = firstDayIdx - 1; i >= 0; i--) {
        const dayNum = daysInPrevMonth - i;
        const d = new Date(year, month - 1, dayNum);
        cells.push({ iso: toISODate(d), dayNum, otherMonth: true });
    }
    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push({ iso: toISODate(new Date(year, month, d)), dayNum: d, otherMonth: false });
    }
    // Trailing days to complete 42 cells (6 rows)
    let nextDay = 1;
    while (cells.length < 42) {
        const d = new Date(year, month + 1, nextDay++);
        cells.push({ iso: toISODate(d), dayNum: d.getDate(), otherMonth: true });
    }

    const grid = document.getElementById("calendarDaysGrid");
    grid.innerHTML = cells.map(c => {
        const dayTasks = tasks.filter(t => t.plannedDate === c.iso || t.dueDate === c.iso);
        const dayPlans = scopedPlans.filter(p => p.date === c.iso);
        const totalItems = dayTasks.length + dayPlans.length;

        const pillsHTML = [
            ...dayTasks.slice(0, 2).map(t =>
                `<div class="cal-pill ${t.status}" title="${escapeHTML(t.title)} (${formatStatusLabel(t.status)})">${escapeHTML(t.title)}</div>`
            ),
            ...dayPlans.slice(0, Math.max(0, 2 - dayTasks.length)).map(p =>
                `<div class="cal-pill PLAN_NOTE" title="Plan: ${escapeHTML(p.title)}">${escapeHTML(p.title)}</div>`
            )
        ].join("");

        const overflowHTML = totalItems > 2
            ? `<div style="font-size:0.62rem; color:var(--text-muted); font-weight:700;">+${totalItems - 2} more</div>`
            : "";

        const cls = [
            "cal-cell",
            c.otherMonth ? "other-month" : "",
            c.iso === todayISO ? "today" : "",
            c.iso === state.selectedDate ? "selected" : ""
        ].filter(Boolean).join(" ");

        return `
  <div class="${cls}" onclick="selectCalendarDate('${c.iso}')">
    <div class="cal-day-num">
      <span>${c.dayNum}</span>
      ${totalItems > 0 ? `<span class="cal-day-count">${totalItems}</span>` : ""}
    </div>
    ${pillsHTML}
    ${overflowHTML}
  </div>
`;
    }).join("");
}

function renderDayPlanner() {
    const iso = state.selectedDate;
    const formatted = formatDisplayDate(iso);
    document.getElementById("selectedDateLabel").textContent = formatted;
    document.getElementById("planFormDateSpan").textContent = formatted;

    const user = getCurrentUser();
    const tasks = getDashboardScopedTasks().filter(t => t.plannedDate === iso || t.dueDate === iso);
    const dashSel = document.getElementById("dashEmployeeFilter");
    const scope = canViewReports(user.role) && dashSel ? dashSel.value : user.id;
    const plans = (scope === "ALL" ? state.planItems : state.planItems.filter(p => p.userId === scope))
        .filter(p => p.date === iso);

    const list = document.getElementById("dayScheduleList");
    if (tasks.length === 0 && plans.length === 0) {
        list.innerHTML = `<div class="empty-state" style="padding:1.3rem;"><h3>No tasks planned for ${formatted}</h3><p style="font-size:0.78rem;">Use the planner below to schedule a task or reminder on this day.</p></div>`;
        return;
    }

    const taskCards = tasks.map(t => {
        const assignee = getUserById(t.assigneeId);
        const isOwner = t.assigneeId === user.id || isExecutiveRole(user.role);
        let statusPill = "";
        if (t.status === "COMPLETED") statusPill = '<span class="pill-status pill-completed">Completed</span>';
        else if (t.status === "YET_TO_START") statusPill = '<span class="pill-status pill-yettostart">Yet to Start</span>';
        else if (t.status === "PENDING_EXTENSION") statusPill = '<span class="pill-status pill-pending">Pending Ext.</span>';
        else statusPill = '<span class="pill-status pill-inprogress">In Process</span>';

        const dateTag = t.plannedDate === iso && t.dueDate === iso
            ? "Planned & Due"
            : t.dueDate === iso ? "Due Date" : "Planned Start";

        return `
  <div class="day-planner-item">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.3rem;">
      <strong style="font-size:0.82rem; color:var(--navy-900);">${escapeHTML(t.title)}</strong>
      ${statusPill}
    </div>
    <div style="font-size:0.72rem; color:var(--text-muted); margin-bottom:0.5rem;">
      ${escapeHTML(t.borrower)} · <strong>${dateTag}</strong> · ${escapeHTML(assignee.name)}
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; flex-wrap:wrap;">
      <span class="text-mono" style="font-size:0.72rem; color:var(--text-muted);">
        ${formatHoursMinutes(t.timeSpentSeconds)} / ${formatHoursMinutes(t.estimatedSeconds)}
      </span>
      ${isOwner && t.status !== "COMPLETED" ? `
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          ${t.status === "YET_TO_START"
                    ? `<button class="btn btn-primary btn-sm" onclick="startTask('${t.id}')">${uiIcon("play", 12)} ${t.assigneeId === user.id ? 'Start Task' : 'Start for Employee'}</button>`
                    : `<button class="btn btn-sm ${t.isTimerRunning ? 'timer-live' : 'btn-secondary'}" onclick="toggleTimer('${t.id}')">${t.isTimerRunning ? `${uiIcon("pause", 12)} Pause` : `${uiIcon("play", 12)} Log Work`}</button>`
                }
          <button class="btn btn-success btn-sm" onclick="markComplete('${t.id}')">${uiIcon("check", 12)} Done</button>
        </div>
      ` : ""}
    </div>
  </div>
`;
    }).join("");

    const planCards = plans.map(p => {
        const owner = getUserById(p.userId);
        return `
  <div class="day-planner-item" style="border-left:3px solid #6941c6; background:#f9f5ff;">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
      <strong style="font-size:0.8rem; color:#53389e; display:inline-flex; align-items:center; gap:0.35rem;">${uiIcon("bookmark", 13)} ${escapeHTML(p.title)}</strong>
      <button class="btn btn-secondary btn-xs" onclick="deletePlanItem('${p.id}')" title="Remove plan item">${uiIcon("x", 11)}</button>
    </div>
    <div style="font-size:0.72rem; color:#7e22ce; margin-top:0.2rem;">
      Personal Plan · ${escapeHTML(p.desk)} · ${escapeHTML(owner.name)}
    </div>
  </div>
`;
    }).join("");

    list.innerHTML = taskCards + planCards;
}

function handleAddPlanItem(e) {
    e.preventDefault();
    const user = getCurrentUser();
    const title = document.getElementById("planTitleInput").value.trim();
    const type = document.getElementById("planTypeSelect").value;
    const desk = document.getElementById("planDeskSelect").value;
    if (!title) return;

    if (type === "TASK") {
        const newTask = {
            id: "TSK-" + Math.floor(100 + Math.random() * 900),
            borrower: "Planned Workstream",
            title: title,
            desk: desk,
            priority: "Medium",
            status: "YET_TO_START",
            assigneeId: user.id,
            plannedDate: state.selectedDate,
            dueDate: state.selectedDate,
            estimatedSeconds: 2 * 3600,
            timeSpentSeconds: 0,
            description: `Scheduled via Calendar Planner for ${formatDisplayDate(state.selectedDate)}.`,
            isTimerRunning: false
        };
        state.tasks.unshift(newTask);
        showToast("Planned task added to calendar & your workstream");
    } else {
        state.planItems.unshift({
            id: "PLN-" + Math.floor(100 + Math.random() * 900),
            userId: user.id,
            date: state.selectedDate,
            title: title,
            desk: desk
        });
        showToast("Calendar plan reminder saved");
    }

    document.getElementById("planTitleInput").value = "";
    renderAll();
}

function deletePlanItem(planId) {
    state.planItems = state.planItems.filter(p => p.id !== planId);
    renderAll();
}

/* --- TAB 2: TASKS & WORKSTREAMS (GRID, EMPLOYEE-WISE & PRIORITY-WISE) --- */
function setTaskGroupMode(mode) {
    const user = getCurrentUser();
    if (mode === "EMPLOYEE" && !canViewReports(user.role)) mode = "GRID";
    state.taskGroupMode = mode;
    const gBtn = document.getElementById("btnGroupGrid");
    const eBtn = document.getElementById("btnGroupEmployee");
    const pBtn = document.getElementById("btnGroupPriority");
    if (gBtn) gBtn.classList.toggle("active", mode === "GRID");
    if (eBtn) eBtn.classList.toggle("active", mode === "EMPLOYEE");
    if (pBtn) pBtn.classList.toggle("active", mode === "PRIORITY");
    renderDealsTab();
}

function handleFilterChange() {
    const sEl = document.getElementById("searchInput");
    const eEl = document.getElementById("filterEmployee");
    const stEl = document.getElementById("filterStatus");
    const prEl = document.getElementById("filterPriority");
    const dEl = document.getElementById("filterDesk");
    state.filters.search = sEl ? sEl.value.trim().toLowerCase() : "";
    state.filters.employeeId = eEl ? eEl.value : "ALL";
    state.filters.status = stEl ? stEl.value : "ALL";
    state.filters.priority = prEl ? prEl.value : "ALL";
    state.filters.desk = dEl ? dEl.value : "ALL";
    renderDealsTab();
}

function renderDealsTab() {
    const user = getCurrentUser();
    const grid = document.getElementById("tasksGrid");
    const groupedEl = document.getElementById("tasksGroupedContainer");
    const empty = document.getElementById("tasksEmpty");

    let filtered = state.tasks.filter(t => t.assigneeId !== "MARKET");

    if (!canViewReports(user.role)) {
        filtered = filtered.filter(t => t.assigneeId === user.id);
    } else if (state.filters.employeeId !== "ALL") {
        filtered = filtered.filter(t => t.assigneeId === state.filters.employeeId);
    }

    if (state.filters.status !== "ALL") {
        filtered = filtered.filter(t => t.status === state.filters.status);
    }
    if (state.filters.priority !== "ALL") {
        filtered = filtered.filter(t => t.priority === state.filters.priority);
    }
    if (state.filters.desk !== "ALL") {
        filtered = filtered.filter(t => t.desk === state.filters.desk);
    }
    if (state.filters.search) {
        const q = state.filters.search;
        filtered = filtered.filter(t =>
            t.title.toLowerCase().includes(q) ||
            t.borrower.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q)
        );
    }

    if (filtered.length === 0) {
        grid.innerHTML = "";
        groupedEl.innerHTML = "";
        grid.classList.add("hidden");
        groupedEl.classList.add("hidden");
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");

    if (state.taskGroupMode === "EMPLOYEE" && canViewReports(user.role)) {
        grid.classList.add("hidden");
        groupedEl.classList.remove("hidden");

        const byEmp = {};
        filtered.forEach(t => {
            if (!byEmp[t.assigneeId]) byEmp[t.assigneeId] = [];
            byEmp[t.assigneeId].push(t);
        });

        groupedEl.innerHTML = Object.keys(byEmp).map(empId => {
            const emp = getUserById(empId);
            const list = byEmp[empId];
            const ongoing = list.filter(x => x.status === "IN_PROGRESS").length;
            const yet = list.filter(x => x.status === "YET_TO_START").length;
            const comp = list.filter(x => x.status === "COMPLETED").length;

            return `
                <div class="group-section">
                    <div class="group-header">
                        <div style="display:flex; align-items:center; gap:0.6rem;">
                            <div class="avatar-chip">${escapeHTML(emp.initials)}</div>
                            <div>
                                <strong style="font-size:0.9rem; color:var(--navy-900);">${escapeHTML(emp.name)}</strong>
                                <span class="role-badge role-${emp.role}" style="margin-left:0.35rem;">${formatRoleLabel(emp.role)}</span>
                                ${renderPresenceBadge(emp.presenceStatus)}
                                <span style="font-size:0.74rem; color:var(--text-muted); margin-left:0.4rem;">${escapeHTML(emp.desk)}</span>
                            </div>
                        </div>
                        <div style="display:flex; gap:0.45rem; font-size:0.74rem; font-weight:700;">
                            <span class="pill-status pill-inprogress">Ongoing: ${ongoing}</span>
                            <span class="pill-status pill-yettostart">Yet to Start: ${yet}</span>
                            <span class="pill-status pill-completed">Completed: ${comp}</span>
                        </div>
                    </div>
                    <div class="task-grid">${list.map(t => createTaskCardHTML(t)).join("")}</div>
                </div>
            `;
        }).join("");
        return;
    }

    if (state.taskGroupMode === "PRIORITY") {
        grid.classList.add("hidden");
        groupedEl.classList.remove("hidden");

        const tiers = ["High", "Medium", "Low"];
        groupedEl.innerHTML = tiers.map(prio => {
            const list = filtered.filter(t => t.priority === prio);
            if (list.length === 0) return "";
            const ongoing = list.filter(x => x.status === "IN_PROGRESS").length;
            const yet = list.filter(x => x.status === "YET_TO_START").length;
            return `
                <div class="group-section">
                    <div class="group-header priority-${prio}">
                        <div style="display:flex; align-items:center; gap:0.5rem;">
                            <span class="badge-priority ${prio}" style="font-size:0.76rem;">${prio} Priority</span>
                            <strong style="font-size:0.86rem; color:var(--navy-900);">${list.length} Task(s)</strong>
                        </div>
                        <div style="display:flex; gap:0.45rem; font-size:0.74rem;">
                            <span class="pill-status pill-inprogress">Ongoing: ${ongoing}</span>
                            <span class="pill-status pill-yettostart">Yet to Start: ${yet}</span>
                        </div>
                    </div>
                    <div class="task-grid">${list.map(t => createTaskCardHTML(t)).join("")}</div>
                </div>
            `;
        }).join("");
        return;
    }

    groupedEl.classList.add("hidden");
    grid.classList.remove("hidden");
    grid.innerHTML = filtered.map(t => createTaskCardHTML(t)).join("");
}

/* --- TAB 2B: WEEKLY TIMETABLE (WORK & PERSONAL) --- */
function getWeekDatesISO(mondayISO) {
    const parts = mondayISO.split("-");
    const base = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(base);
        d.setDate(base.getDate() + i);
        days.push(toISODate(d));
    }
    return days;
}

function shiftTimetableWeek(deltaWeeks) {
    const parts = state.timetableWeekStart.split("-");
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() + (deltaWeeks * 7));
    state.timetableWeekStart = toISODate(d);
    renderTimetableTab();
}

function resetTimetableWeek() {
    state.timetableWeekStart = getMondayISO(new Date());
    renderTimetableTab();
}

function getTimetableItemsForUser(userId, viewer) {
    const prioFilter = document.getElementById("ttPriorityFilter").value;
    const catFilter = document.getElementById("ttCategoryFilter").value;
    const isSelf = viewer.id === userId;

    const fromEntries = state.timetableEntries
        .filter(e => e.userId === userId)
        .map(e => ({
            source: "ENTRY",
            id: e.id,
            userId: e.userId,
            date: e.date,
            startTime: e.startTime || "09:00",
            endTime: e.endTime || "10:00",
            title: (e.isPrivate && !isSelf) ? "Personal Block (Private)" : e.title,
            category: e.category || "PERSONAL",
            priority: e.priority || "Medium",
            status: e.status || "YET_TO_START",
            isPrivate: Boolean(e.isPrivate)
        }));

    const fromTasks = state.tasks
        .filter(t => t.assigneeId === userId && t.plannedDate)
        .map(t => ({
            source: "TASK",
            id: t.id,
            userId: t.assigneeId,
            date: t.plannedDate,
            startTime: t.timeSlotStart || "10:00",
            endTime: t.timeSlotEnd || "11:30",
            title: t.title,
            category: "WORK",
            priority: t.priority || "Medium",
            status: t.status,
            isPrivate: false
        }));

    return [...fromEntries, ...fromTasks]
        .filter(item => prioFilter === "ALL" || item.priority === prioFilter)
        .filter(item => catFilter === "ALL" || item.category === catFilter)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

function renderTimetableSlotCard(item, canEdit) {
    let cls = "tt-slot-card ";
    if (item.category === "PERSONAL") cls += "personal";
    else if (item.status === "COMPLETED") cls += "completed";
    else if (item.status === "IN_PROGRESS" || item.status === "PENDING_EXTENSION") cls += "ongoing";
    else cls += "yettostart";

    const statusText = item.status === "COMPLETED" ? "Done" : item.status === "IN_PROGRESS" ? "Ongoing" : "Queued";
    const actionHtml = canEdit ? `
        <div style="display:flex; gap:0.25rem; margin-top:0.25rem;">
            ${item.source === "ENTRY"
                ? `<button class="btn btn-secondary btn-xs" onclick="cycleTimetableStatus('${item.id}')">${statusText}</button>
                   <button class="btn btn-secondary btn-xs" onclick="deleteTimetableEntry('${item.id}')" title="Delete slot">${uiIcon("x", 11)}</button>`
                : `<button class="btn btn-secondary btn-xs" onclick="switchTab('DEALS')">${statusText}</button>`
            }
        </div>
    ` : `<span style="font-size:0.65rem; color:var(--text-tertiary);">${statusText}</span>`;

    return `
        <div class="${cls}">
            <div class="tt-time-badge">
                <span>${escapeHTML(item.startTime)}–${escapeHTML(item.endTime)}</span>
                <span class="badge-priority ${item.priority}" style="font-size:0.6rem; padding:0.05rem 0.3rem;">${item.priority}</span>
            </div>
            <div style="font-weight:600; color:var(--text-primary); line-height:1.25;">
                ${item.isPrivate ? `${uiIcon("lock", 11)} ` : ""}${escapeHTML(item.title)}
            </div>
            ${actionHtml}
        </div>
    `;
}

function renderTimetableTab() {
    const user = getCurrentUser();
    const container = document.getElementById("timetableContainer");
    if (!user || !container) return;

    const weekDays = getWeekDatesISO(state.timetableWeekStart);
    document.getElementById("timetableWeekLabel").textContent =
        `${formatDisplayDate(weekDays[0])} – ${formatDisplayDate(weekDays[6])}`;

    const dayHeaders = weekDays.map(iso => {
        const p = iso.split("-");
        const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
        const dayName = d.toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short" });
        const isToday = iso === toISODate(new Date());
        return { iso, label: dayName, isToday };
    });

    const empFilter = canViewReports(user.role)
        ? document.getElementById("ttEmployeeFilter").value
        : user.id;

    if (canViewReports(user.role) && empFilter === "ALL") {
        // Manager / Founder All-Employees Weekly Timetable Matrix
        const staff = state.users.filter(u => u.active);
        container.innerHTML = `
            <div class="timetable-wrap">
                <table class="timetable-table">
                    <thead>
                        <tr>
                            <th style="min-width:165px;">Employee / Personnel</th>
                            ${dayHeaders.map(dh => `
                                <th style="${dh.isToday ? 'background:#fffbeb; color:#92400e;' : ''}">
                                    ${dh.label} ${dh.isToday ? "• Today" : ""}
                                </th>
                            `).join("")}
                        </tr>
                    </thead>
                    <tbody>
                        ${staff.map(emp => {
                            const items = getTimetableItemsForUser(emp.id, user);
                            return `
                                <tr>
                                    <td>
                                        <div style="font-weight:700; font-size:0.8rem;">${escapeHTML(emp.name)}</div>
                                        <div style="font-size:0.68rem; color:var(--text-muted); margin-bottom:0.2rem;">${formatRoleLabel(emp.role)} · ${escapeHTML(emp.desk)}</div>
                                        ${renderPresenceBadge(emp.presenceStatus)}
                                    </td>
                                    ${dayHeaders.map(dh => {
                                        const dayItems = items.filter(it => it.date === dh.iso);
                                        return `
                                            <td style="${dh.isToday ? 'background:#fffdf5;' : ''}">
                                                ${dayItems.length === 0
                                                    ? `<span style="font-size:0.68rem; color:#cbd5e1;">—</span>`
                                                    : dayItems.map(it => renderTimetableSlotCard(it, emp.id === user.id)).join("")
                                                }
                                            </td>
                                        `;
                                    }).join("")}
                                </tr>
                            `;
                        }).join("")}
                    </tbody>
                </table>
            </div>
        `;
        return;
    }

    // Single Employee / Personal Weekly Timetable
    const targetUserId = empFilter === "ALL" ? user.id : empFilter;
    const targetUser = getUserById(targetUserId);
    const items = getTimetableItemsForUser(targetUserId, user);
    const canEdit = targetUserId === user.id;

    container.innerHTML = `
        <div class="panel-card" style="padding:0.75rem 1rem; margin-bottom:0.75rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
            <div>
                <strong style="font-size:0.9rem; color:var(--navy-900);">${escapeHTML(targetUser.name)}'s Weekly Timetable</strong>
                <span class="role-badge role-${targetUser.role}" style="margin-left:0.4rem;">${formatRoleLabel(targetUser.role)}</span>
                ${!canEdit ? `<span class="pill-status pill-pending" style="margin-left:0.45rem;">${uiIcon("eye", 11)} Read-Only</span>` : ""}
            </div>
            <span style="font-size:0.75rem; color:var(--text-muted);">${items.length} scheduled slot(s) across work &amp; personal tasks</span>
        </div>
        <div class="timetable-wrap">
            <table class="timetable-table">
                <thead>
                    <tr>
                        ${dayHeaders.map(dh => `
                            <th style="${dh.isToday ? 'background:#fffbeb; color:#92400e;' : ''}">
                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                    <span>${dh.label}</span>
                                    ${canEdit ? `<button class="btn btn-secondary btn-sm" style="padding:0.1rem 0.35rem; font-size:0.65rem;" onclick="openTimetableModal('${dh.iso}', '${targetUserId}')">+ Add</button>` : ""}
                                </div>
                            </th>
                        `).join("")}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        ${dayHeaders.map(dh => {
                            const dayItems = items.filter(it => it.date === dh.iso);
                            return `
                                <td style="min-height:220px; ${dh.isToday ? 'background:#fffdf5;' : ''}">
                                    ${dayItems.length === 0
                                        ? `<div style="font-size:0.72rem; color:var(--text-subtle); padding:0.75rem 0; text-align:center;">No slots</div>`
                                        : dayItems.map(it => renderTimetableSlotCard(it, canEdit)).join("")
                                    }
                                </td>
                            `;
                        }).join("")}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function openTimetableModal(dateISO, targetUserId) {
    const user = getCurrentUser();
    if (!user) return;
    if (targetUserId && targetUserId !== user.id) {
        showToast("Only the employee can edit their own timetable (Read-Only view).");
        return;
    }
    populatePersonnelDropdowns();
    document.getElementById("ttDateInput").value = dateISO || toISODate(new Date());
    const assignGroup = document.getElementById("ttAssigneeGroup");
    const assignSel = document.getElementById("ttAssigneeSelect");
    if (assignGroup) assignGroup.classList.add("hidden");
    if (assignSel) assignSel.value = user.id;
    toggleTimetableCategoryFields();
    document.getElementById("modalTimetable").classList.add("active");
}

function toggleTimetableCategoryFields() {
    const cat = document.getElementById("ttCategorySelect").value;
    document.getElementById("ttDeskGroup").classList.toggle("hidden", cat === "PERSONAL");
    document.getElementById("ttPrivateWrap").classList.toggle("hidden", cat !== "PERSONAL");
}

function handleTimetableSubmit(e) {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) return;
    const category = document.getElementById("ttCategorySelect").value;
    const priority = document.getElementById("ttPrioritySelect").value;
    const title = document.getElementById("ttTitleInput").value.trim();
    const date = document.getElementById("ttDateInput").value;
    const startTime = document.getElementById("ttStartTimeInput").value;
    const endTime = document.getElementById("ttEndTimeInput").value;
    const desk = document.getElementById("ttDeskSelect").value;
    const status = document.getElementById("ttStatusSelect").value;
    const isPrivate = document.getElementById("ttPrivateCheck").checked;
    // Timetable slots can only be created by/for the logged-in user themselves
    const targetUserId = user.id;

    if (category === "WORK") {
        const newTask = {
            id: "TSK-" + Math.floor(100 + Math.random() * 900),
            borrower: targetUserId === user.id ? "Self-Scheduled Timetable" : "Assigned via Timetable",
            title,
            desk,
            priority,
            status,
            autoStart: true,
            assigneeId: targetUserId,
            plannedDate: date,
            dueDate: date,
            timeSlotStart: startTime,
            timeSlotEnd: endTime,
            estimatedSeconds: 2 * 3600,
            timeSpentSeconds: 0,
            description: `Scheduled on Timetable (${startTime} – ${endTime}).`,
            isTimerRunning: status === "IN_PROGRESS" && targetUserId === user.id
        };
        state.tasks.unshift(newTask);
        if (targetUserId !== user.id) {
            pushNotification(
                targetUserId,
                `Timetable Task Assigned`,
                `${user.name} scheduled "${title}" on ${formatDisplayDate(date)} (${startTime}–${endTime}).`,
                newTask.id,
                "TIMETABLE"
            );
        }
        showToast("Work task added to Timetable & Tasks list");
    } else {
        state.timetableEntries.unshift({
            id: "TT-" + Math.floor(100 + Math.random() * 900),
            userId: targetUserId,
            date,
            startTime,
            endTime,
            title,
            category: "PERSONAL",
            priority,
            desk: "Personal",
            status,
            isPrivate
        });
        showToast("Personal task added to your Timetable");
    }

    closeModal("modalTimetable");
    document.getElementById("timetableForm").reset();
    renderAll();
}

function cycleTimetableStatus(entryId) {
    const user = getCurrentUser();
    const entry = state.timetableEntries.find(e => e.id === entryId);
    if (!entry || !user || entry.userId !== user.id) {
        showToast("Only the employee can edit their own timetable.");
        return;
    }
    const order = ["YET_TO_START", "IN_PROGRESS", "COMPLETED"];
    const nextIdx = (order.indexOf(entry.status) + 1) % order.length;
    entry.status = order[nextIdx];
    renderAll();
}

function deleteTimetableEntry(entryId) {
    const user = getCurrentUser();
    const entry = state.timetableEntries.find(e => e.id === entryId);
    if (!entry || !user || entry.userId !== user.id) {
        showToast("Only the employee can remove items from their own timetable.");
        return;
    }
    state.timetableEntries = state.timetableEntries.filter(e => e.id !== entryId);
    renderAll();
}

function createTaskCardHTML(t) {
    const user = getCurrentUser();
    const emp = getUserById(t.assigneeId);
    const isMine = user.id === t.assigneeId;
    const pct = Math.min(100, Math.round((t.timeSpentSeconds / t.estimatedSeconds) * 100));
    const statusColor = pct < 85 ? "status-green" : pct <= 100 ? "status-amber" : "status-red";
    const isOvertime = t.timeSpentSeconds > t.estimatedSeconds;
    const overTimeStr = isOvertime ? formatHoursMinutes(t.timeSpentSeconds - t.estimatedSeconds) : null;

    let statusBadge = "";
    if (t.status === "COMPLETED") statusBadge = '<span class="pill-status pill-completed">Completed</span>';
    else if (t.status === "YET_TO_START") statusBadge = '<span class="pill-status pill-yettostart">Yet to Start</span>';
    else if (t.status === "PENDING_EXTENSION") statusBadge = '<span class="pill-status pill-pending">Extension Pending</span>';
    else statusBadge = '<span class="pill-status pill-inprogress">In Process</span>';

    return `
<div class="task-card">
  <div>
    <div class="task-header">
      <span class="task-category ${getDeskBadgeClass(t.desk)}">${escapeHTML(t.desk)}</span>
      <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
        <span class="badge-priority ${t.priority}">${t.priority}</span>
        ${statusBadge}
      </div>
    </div>

    <div class="task-title">${escapeHTML(t.title)}</div>
    <div class="task-borrower">${uiIcon("briefcase", 12)} ${escapeHTML(t.borrower)}</div>
    <div class="task-dates-row">
      <span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("calendar", 12)} Plan: <strong>${formatDisplayDate(t.plannedDate)}</strong></span>
      <span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("clock", 12)} Due: <strong>${formatDisplayDate(t.dueDate)}</strong></span>
      ${t.status === "YET_TO_START"
            ? `<span class="auto-start-tag ${t.autoStart === false ? 'off' : ''}">${t.autoStart === false ? 'Auto-Start Off' : `${uiIcon("zap", 11)} Auto-Start On`}</span>`
            : t.autoStartedAt
                ? `<span class="auto-start-tag">${uiIcon("zap", 11)} Auto-Started</span>`
                : ""}
    </div>
    <div class="task-desc" title="${escapeHTML(t.description)}">${escapeHTML(t.description)}</div>

    <div class="variance-container">
      <div class="variance-meta">
        <span>Target: <strong>${formatHoursMinutes(t.estimatedSeconds)}</strong></span>
        <span id="ratio-${t.id}">${pct}% Consumed</span>
      </div>
      <div class="variance-progress">
        <div id="bar-${t.id}" class="variance-bar ${statusColor}" style="width: ${pct}%;"></div>
      </div>
      <div id="vartext-${t.id}" class="variance-status-text ${pct < 85 ? 'green' : pct <= 100 ? 'amber' : 'red'}">
        ${isOvertime
            ? `<span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("alert", 12)} Exceeded (+${overTimeStr} overrun)</span>`
            : pct >= 85
                ? `<span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("zap", 12)} Approaching Target</span>`
                : `<span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("check", 12)} Within Target</span>`}
        <span class="text-mono" id="stopwatch-${t.id}" style="font-weight:700;">${formatStopwatch(t.timeSpentSeconds)}</span>
      </div>
    </div>
  </div>

  <div class="task-footer">
    <div class="assignee-info">
      <div class="avatar-chip">${escapeHTML(emp.initials)}</div>
      <div>
        <div class="assignee-name" style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
          <span>${escapeHTML(emp.name)}</span>
          ${renderPresenceBadge(emp.presenceStatus)}
        </div>
        <div style="font-size:0.68rem; color:var(--text-muted);">${formatRoleLabel(emp.role)}</div>
      </div>
    </div>
    <div class="action-row">
      ${renderTaskCardButtons(t, isMine, user.role)}
    </div>
  </div>
</div>
      `;
}

function renderTaskCardButtons(t, isMine, currentUserRole) {
    if (t.status === "COMPLETED") {
        return `<span style="font-size:0.74rem; color:var(--success); font-weight:600; display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("check", 13)} Completed</span>`;
    }

    const buttons = [];
    if (isMine || isExecutiveRole(currentUserRole)) {
        buttons.push(`<button class="btn btn-sm btn-secondary" onclick="openScheduleDateModal('${t.id}')" title="Plan / Reschedule dates">${uiIcon("calendar", 12)} Date</button>`);
        if (t.status === "YET_TO_START") {
            buttons.push(`<button class="btn btn-sm btn-secondary" onclick="toggleTaskAutoStart('${t.id}')" title="Toggle automatic start on planned date">${uiIcon("zap", 12)} ${t.autoStart === false ? 'Auto-Start Off' : 'Auto-Start'}</button>`);
        }
    }

    if (isMine) {
        if (t.status === "YET_TO_START") {
            buttons.push(`<button class="btn btn-sm btn-primary" onclick="startTask('${t.id}')">${uiIcon("play", 12)} Start Task</button>`);
        } else {
            buttons.push(`
    <button class="btn btn-sm ${t.isTimerRunning ? 'timer-live' : 'btn-secondary'}" onclick="toggleTimer('${t.id}')">
      ${t.isTimerRunning ? `${uiIcon("pause", 12)} Pause` : `${uiIcon("play", 12)} Log Work`}
    </button>
  `);
            buttons.push(`<button class="btn btn-sm btn-secondary" onclick="openExtensionModal('${t.id}')">${uiIcon("plus", 12)} Time</button>`);
        }
        buttons.push(`<button class="btn btn-sm btn-success" onclick="markComplete('${t.id}')">${uiIcon("check", 12)} Done</button>`);
    } else if (canAssignTasks(currentUserRole)) {
        if (t.status === "YET_TO_START") {
            buttons.push(`<button class="btn btn-sm btn-primary" onclick="startTask('${t.id}')">${uiIcon("play", 12)} Start for Employee</button>`);
        }
        buttons.push(`<button class="btn btn-sm btn-secondary" onclick="openExtensionModal('${t.id}')">Add Hours</button>`);
        buttons.push(`<button class="btn btn-sm btn-secondary" onclick="reassignToMarket('${t.id}')">Move to Backlog</button>`);
    }

    return buttons.join("");
}

/* --- TAB 3: MARKETPLACE --- */
function renderMarketplaceTab() {
    const grid = document.getElementById("marketGrid");
    const empty = document.getElementById("marketEmpty");
    const marketTasks = state.tasks.filter(t => t.assigneeId === "MARKET");

    if (marketTasks.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = marketTasks.map(t => `
<div class="task-card" style="border-top:3px solid #10b981;">
  <div>
    <div class="task-header">
      <span class="task-category ${getDeskBadgeClass(t.desk)}">${escapeHTML(t.desk)}</span>
      <span class="badge-priority ${t.priority}">${t.priority}</span>
    </div>
    <div class="task-title">${escapeHTML(t.title)}</div>
    <div class="task-borrower">${uiIcon("briefcase", 12)} ${escapeHTML(t.borrower)}</div>
    <div class="task-dates-row">
      <span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("calendar", 12)} Start: <strong>${formatDisplayDate(t.plannedDate)}</strong></span>
      <span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("clock", 12)} Due: <strong>${formatDisplayDate(t.dueDate)}</strong></span>
    </div>
    <div class="task-desc" title="${escapeHTML(t.description)}">${escapeHTML(t.description)}</div>
    <div style="background:var(--surface-muted); border:1px solid var(--border); border-radius:var(--radius-sm); padding:0.55rem 0.7rem; font-size:0.75rem; margin-bottom:0.85rem;">
      <strong>Allocated Benchmark:</strong> ${formatHoursMinutes(t.estimatedSeconds)}
    </div>
  </div>
  <div class="task-footer">
    <span class="pill-status pill-approved">Unassigned</span>
    <button class="btn btn-primary btn-sm" onclick="claimMarketTask('${t.id}')">Claim Assignment</button>
  </div>
</div>
      `).join("");
}

/* --- TAB 4: EXTENSIONS --- */
function renderExtensionsTab() {
    const user = getCurrentUser();
    const tbody = document.getElementById("extensionTableBody");
    const empty = document.getElementById("extensionsEmpty");

    const visible = canAssignTasks(user.role)
        ? state.extensions
        : state.extensions.filter(e => e.employeeId === user.id);

    if (visible.length === 0) {
        tbody.innerHTML = "";
        empty.classList.remove("hidden");
        return;
    }

    empty.classList.add("hidden");
    tbody.innerHTML = visible.map(ext => {
        const task = state.tasks.find(t => t.id === ext.taskId);
        const emp = getUserById(ext.employeeId);
        const isPending = ext.status === "PENDING";

        let statusPill = '<span class="pill-status pill-pending">Pending Review</span>';
        if (ext.status === "APPROVED") statusPill = '<span class="pill-status pill-approved">Approved</span>';
        else if (ext.status === "REJECTED") statusPill = '<span class="pill-status pill-rejected">Declined</span>';

        return `
  <tr>
    <td>
      <div style="font-weight:700;">${task ? escapeHTML(task.title) : "Unknown Task"}</div>
      <div style="font-size:0.72rem; color:var(--text-muted);">${task ? escapeHTML(task.borrower) : ""}</div>
    </td>
    <td>
      <div style="font-weight:600;">${escapeHTML(emp.name)}</div>
      <div style="font-size:0.7rem; color:var(--text-muted);">${formatRoleLabel(emp.role)}</div>
    </td>
    <td class="text-mono">${task ? formatHoursMinutes(task.estimatedSeconds) : "--"}</td>
    <td class="text-mono" style="font-weight:700; color:#b45309;">+${formatHoursMinutes(ext.additionalSeconds)}</td>
    <td style="max-width:260px; font-size:0.78rem;">${escapeHTML(ext.reason)}</td>
    <td>${statusPill}</td>
    <td>
      ${isPending && canAssignTasks(user.role) ? `
        <div style="display:flex; gap:0.35rem;">
          <button class="btn btn-success btn-sm" onclick="approveExtension('${ext.id}')">Approve</button>
          <button class="btn btn-danger btn-sm" onclick="rejectExtension('${ext.id}')">Decline</button>
        </div>
      ` : `<span style="font-size:0.72rem; color:var(--text-subtle);">${isPending ? "Awaiting Manager/Founder" : "Decision logged"}</span>`}
    </td>
  </tr>
`;
    }).join("");
}

/* --- TAB 5: MANAGER & FOUNDER REPORTS --- */
function getFilteredReportTasks() {
    const empId = document.getElementById("repFilterEmployee").value;
    const roleType = document.getElementById("repFilterRole").value;
    const status = document.getElementById("repFilterStatus").value;
    const desk = document.getElementById("repFilterDesk").value;

    return state.tasks.filter(t => {
        if (t.assigneeId === "MARKET") return false;
        const assignee = getUserById(t.assigneeId);
        if (empId !== "ALL" && t.assigneeId !== empId) return false;
        if (roleType !== "ALL" && assignee.role !== roleType) return false;
        if (status !== "ALL" && t.status !== status) return false;
        if (desk !== "ALL" && t.desk !== desk) return false;
        return true;
    });
}

function renderReportsTab() {
    const user = getCurrentUser();
    const ribbon = document.getElementById("reportsKpiRibbon");
    if (!user || !canViewReports(user.role) || !ribbon) return;

    const tasks = getFilteredReportTasks();
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "COMPLETED").length;
    const inProcess = tasks.filter(t => t.status === "IN_PROGRESS").length;
    const yetToStart = tasks.filter(t => t.status === "YET_TO_START").length;
    const pendingExt = tasks.filter(t => t.status === "PENDING_EXTENSION").length;
    const overruns = tasks.filter(t => t.timeSpentSeconds > t.estimatedSeconds).length;

    const totalEstHrs = tasks.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
    const totalActHrs = tasks.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;
    const compRate = total ? Math.round((completed / total) * 100) : 0;

    document.getElementById("reportsKpiRibbon").innerHTML = `
<div class="metric-card completed">
  <div>
    <div class="label">Completion Rate</div>
    <div class="val" style="color:#15803d;">${compRate}%</div>
    <div class="sub">${completed} of ${total} tasks done</div>
  </div>
</div>
<div class="metric-card inprocess">
  <div>
    <div class="label">In Process</div>
    <div class="val" style="color:#0369a1;">${inProcess}</div>
    <div class="sub">${yetToStart} Yet to Start</div>
  </div>
</div>
<div class="metric-card hours">
  <div>
    <div class="label">Total Hours Logged</div>
    <div class="val text-mono">${totalActHrs.toFixed(1)}h</div>
    <div class="sub">vs ${totalEstHrs.toFixed(1)}h target</div>
  </div>
</div>
<div class="metric-card extension">
  <div>
    <div class="label">Benchmark Overruns</div>
    <div class="val" style="color:${overruns > 0 ? '#b91c1c' : '#15803d'};">${overruns}</div>
    <div class="sub">${pendingExt} pending extensions</div>
  </div>
</div>
      `;

    // Desk bars
    const desks = ["Investment Banking", "Wealth & Risk Advisory", "Land & Real Estate Advisory", "Retail Banking & Credit", "Operations & HR"];
    document.getElementById("reportDeskBars").innerHTML = desks.map(d => {
        const dt = tasks.filter(t => t.desk === d);
        const dc = dt.filter(t => t.status === "COMPLETED").length;
        const pct = dt.length ? Math.round((dc / dt.length) * 100) : 0;
        return `
  <div class="bar-row">
    <div class="bar-row-label">
      <span>${d}</span>
      <span>${dc}/${dt.length} completed (${pct}%)</span>
    </div>
    <div class="bar-track"><div class="bar-fill" style="width:${dt.length ? Math.max(pct, 6) : 0}%"></div></div>
  </div>
`;
    }).join("");

    // Status bars
    const statuses = [
        { key: "COMPLETED", label: "Completed", color: "#16a34a", count: completed },
        { key: "IN_PROGRESS", label: "In Process", color: "#0284c7", count: inProcess },
        { key: "YET_TO_START", label: "Yet to Start", color: "#6366f1", count: yetToStart },
        { key: "PENDING_EXTENSION", label: "Pending Extension", color: "#f59e0b", count: pendingExt }
    ];
    document.getElementById("reportStatusBars").innerHTML = statuses.map(s => {
        const pct = total ? Math.round((s.count / total) * 100) : 0;
        return `
  <div class="bar-row">
    <div class="bar-row-label">
      <span>${s.label}</span>
      <span>${s.count} tasks (${pct}%)</span>
    </div>
    <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${s.color};"></div></div>
  </div>
`;
    }).join("");

    // Personnel Summary Table
    const roleFilter = document.getElementById("repFilterRole").value;
    const empFilter = document.getElementById("repFilterEmployee").value;
    const reportUsers = state.users.filter(u => {
        if (empFilter !== "ALL" && u.id !== empFilter) return false;
        if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
        return true;
    });

    document.getElementById("reportPersonnelBody").innerHTML = reportUsers.map(u => {
        const ut = tasks.filter(t => t.assigneeId === u.id);
        const c = ut.filter(t => t.status === "COMPLETED").length;
        const p = ut.filter(t => t.status === "IN_PROGRESS").length;
        const y = ut.filter(t => t.status === "YET_TO_START").length;
        const pe = ut.filter(t => t.status === "PENDING_EXTENSION").length;
        const est = ut.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
        const act = ut.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;
        const diff = act - est;
        const pct = ut.length ? Math.round((c / ut.length) * 100) : 0;

        return `
  <tr>
    <td>
      <div style="font-weight:700;">${escapeHTML(u.name)}</div>
      <div style="font-size:0.7rem; color:var(--text-muted); margin-bottom:0.15rem;">${escapeHTML(u.title)}</div>
      ${renderPresenceBadge(u.presenceStatus)}
    </td>
    <td><span class="role-badge role-${u.role}">${formatRoleLabel(u.role)}</span></td>
    <td>${escapeHTML(u.desk)}</td>
    <td><strong>${ut.length}</strong></td>
    <td style="color:#15803d; font-weight:700;">${c}</td>
    <td style="color:#0369a1; font-weight:700;">${p}</td>
    <td style="color:#4338ca; font-weight:700;">${y}</td>
    <td style="color:#b45309; font-weight:700;">${pe}</td>
    <td class="text-mono">${est.toFixed(1)}h</td>
    <td class="text-mono">${act.toFixed(1)}h</td>
    <td class="text-mono" style="color:${diff > 0.05 ? '#b91c1c' : '#15803d'}; font-weight:700;">
      ${diff > 0.05 ? `+${diff.toFixed(1)}h Over` : `${Math.abs(diff).toFixed(1)}h Saved`}
    </td>
    <td><strong>${pct}%</strong></td>
  </tr>
`;
    }).join("");

    // Detailed Task Log
    document.getElementById("reportTaskCountLabel").textContent = `${tasks.length} tasks matching filters`;
    document.getElementById("reportDetailedTasksBody").innerHTML = tasks.length === 0
        ? `<tr><td colspan="8" style="text-align:center; color:var(--text-muted);">No tasks match the selected report filters.</td></tr>`
        : tasks.map(t => {
            const emp = getUserById(t.assigneeId);
            return `
      <tr>
        <td>
          <div style="font-weight:700;">${escapeHTML(t.title)}</div>
          <div style="font-size:0.72rem; color:var(--text-muted);">${escapeHTML(t.borrower)}</div>
        </td>
        <td>${escapeHTML(emp.name)} <span style="font-size:0.7rem; color:var(--text-muted);">(${formatRoleLabel(emp.role)})</span></td>
        <td>${escapeHTML(t.desk)}</td>
        <td>${formatDisplayDate(t.plannedDate)}</td>
        <td>${formatDisplayDate(t.dueDate)}</td>
        <td><strong>${formatStatusLabel(t.status)}</strong></td>
        <td class="text-mono">${formatHoursMinutes(t.estimatedSeconds)}</td>
        <td class="text-mono">${formatHoursMinutes(t.timeSpentSeconds)}</td>
      </tr>
    `;
        }).join("");
}

function exportReportsCSV() {
    const tasks = getFilteredReportTasks();
    const headers = ["Task ID", "Client/Initiative", "Task Deliverable", "Assignee", "Role", "Desk", "Status", "Planned Date", "Due Date", "Target Hours", "Actual Hours"];
    const rows = tasks.map(t => {
        const emp = getUserById(t.assigneeId);
        return [
            t.id,
            t.borrower,
            t.title,
            emp.name,
            formatRoleLabel(emp.role),
            t.desk,
            formatStatusLabel(t.status),
            t.plannedDate || "",
            t.dueDate || "",
            (t.estimatedSeconds / 3600).toFixed(2),
            (t.timeSpentSeconds / 3600).toFixed(2)
        ].map(val => `"${String(val).replace(/"/g, '""')}"`).join(",");
    });

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `OMNI-Fincon-Work-Report-${toISODate(new Date())}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("CSV work report downloaded");
}

/* --- TAB 6: TEAM & LOGIN CREDENTIALS --- */
function renderPersonnelTab() {
    const user = getCurrentUser();
    const tbody = document.getElementById("personnelTableBody");
    if (!user || !canManageCredentials(user.role) || !tbody) return;

    const q = (document.getElementById("credSearchInput").value || "").trim().toLowerCase();
    const roleFilter = document.getElementById("credRoleFilter").value;

    const filtered = state.users.filter(u => {
        if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
        if (q) {
            return u.name.toLowerCase().includes(q) ||
                u.loginId.toLowerCase().includes(q) ||
                u.title.toLowerCase().includes(q) ||
                u.desk.toLowerCase().includes(q);
        }
        return true;
    });

    const allowedTargets = getAllowedRolesToCreate(user.role);

    document.getElementById("personnelTableBody").innerHTML = filtered.map(u => {
        const ut = state.tasks.filter(t => t.assigneeId === u.id);
        const c = ut.filter(t => t.status === "COMPLETED").length;
        const p = ut.filter(t => t.status === "IN_PROGRESS" || t.status === "PENDING_EXTENSION").length;
        const y = ut.filter(t => t.status === "YET_TO_START").length;
        const canEditTarget = allowedTargets.includes(u.role);
        const isRevealed = Boolean(state.revealedPasswords[u.id]);

        return `
  <tr>
    <td>
      <div style="display:flex; align-items:center; gap:0.55rem;">
        <div class="avatar-chip">${escapeHTML(u.initials)}</div>
        <div>
          <div style="font-weight:700;">${escapeHTML(u.name)}</div>
          <div style="font-size:0.72rem; color:var(--text-muted);">${escapeHTML(u.title)}</div>
          <div style="margin-top:0.15rem;">${renderPresenceBadge(u.presenceStatus)}</div>
        </div>
      </div>
    </td>
    <td><span class="role-badge role-${u.role}">${formatRoleLabel(u.role)}</span></td>
    <td>${escapeHTML(u.desk)}</td>
    <td class="text-mono" style="font-weight:700;">${escapeHTML(u.loginId)}</td>
    <td class="text-mono">
      ${canEditTarget ? `
        <span>${isRevealed ? escapeHTML(u.password) : "••••••••"}</span>
        <button class="btn btn-secondary btn-sm" style="margin-left:0.35rem;" onclick="toggleRevealUserPw('${u.id}')">${isRevealed ? "Hide" : "Show"}</button>
      ` : `<span style="color:var(--text-subtle);">Protected</span>`}
    </td>
    <td class="text-mono">${c} / ${p} / ${y}</td>
    <td>
      <span class="pill-status ${u.active ? 'pill-approved' : 'pill-rejected'}">${u.active ? "Active" : "Suspended"}</span>
    </td>
    <td>
      ${canEditTarget ? `
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="openEditUserModal('${u.id}')">Edit / Reset PW</button>
          <button class="btn btn-secondary btn-sm" onclick="copyUserCreds('${u.id}')">Copy Login</button>
          ${u.id !== user.id ? `
            <button class="btn ${u.active ? 'btn-danger' : 'btn-success'} btn-sm" onclick="toggleUserActive('${u.id}')">
              ${u.active ? "Suspend" : "Activate"}
            </button>
          ` : ""}
        </div>
      ` : `<span style="font-size:0.72rem; color:var(--text-subtle);">Executive Account</span>`}
    </td>
  </tr>
`;
    }).join("");
}

function toggleRevealUserPw(userId) {
    state.revealedPasswords[userId] = !state.revealedPasswords[userId];
    renderPersonnelTab();
}

function copyUserCreds(userId) {
    const u = state.users.find(x => x.id === userId);
    if (!u) return;
    const text = `OMNI Fincon Portal Login\nName: ${u.name} (${formatRoleLabel(u.role)})\nLogin ID: ${u.loginId}\nPassword: ${u.password}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(`Copied credentials for ${u.loginId}`));
    } else {
        showToast(`ID: ${u.loginId} | PW: ${u.password}`);
    }
}

function toggleUserActive(userId) {
    const current = getCurrentUser();
    if (userId === current.id) return;
    const target = state.users.find(u => u.id === userId);
    if (!target) return;
    target.active = !target.active;
    saveState();
    renderPersonnelTab();
    populatePersonnelDropdowns();
    showToast(`${target.name} is now ${target.active ? "Active" : "Suspended"}`);
}

function populateRoleSelectForCreator(selectedRole) {
    const user = getCurrentUser();
    const allowed = getAllowedRolesToCreate(user.role);
    const sel = document.getElementById("userRoleSelect");
    sel.innerHTML = allowed.map(r => `<option value="${r}">${formatRoleLabel(r)}</option>`).join("");
    if (selectedRole && allowed.includes(selectedRole)) sel.value = selectedRole;
}

function openCreateUserModal() {
    document.getElementById("userModalTitle").textContent = "Create Personnel Login ID & Password";
    document.getElementById("editUserId").value = "";
    document.getElementById("userCredsForm").reset();
    document.getElementById("userFormError").style.display = "none";
    populateRoleSelectForCreator("EMPLOYEE");
    generateRandomPassword();
    document.getElementById("modalUserCreds").classList.add("active");
}

function openEditUserModal(userId) {
    const target = state.users.find(u => u.id === userId);
    if (!target) return;
    document.getElementById("userModalTitle").textContent = `Edit Account: ${target.name}`;
    document.getElementById("editUserId").value = target.id;
    document.getElementById("userFormError").style.display = "none";
    populateRoleSelectForCreator(target.role);
    document.getElementById("userFullName").value = target.name;
    document.getElementById("userJobTitle").value = target.title;
    document.getElementById("userDeskSelect").value = target.desk;
    document.getElementById("userLoginId").value = target.loginId;
    document.getElementById("userPassword").value = target.password;
    document.getElementById("userStatusSelect").value = target.active ? "ACTIVE" : "INACTIVE";
    document.getElementById("modalUserCreds").classList.add("active");
}

function generateRandomPassword() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    let pw = "Omni#";
    for (let i = 0; i < 5; i++) pw += chars[Math.floor(Math.random() * chars.length)];
    document.getElementById("userPassword").value = pw;
}

function handleUserCredsSubmit(e) {
    e.preventDefault();
    const editId = document.getElementById("editUserId").value;
    const name = document.getElementById("userFullName").value.trim();
    const role = document.getElementById("userRoleSelect").value;
    const title = document.getElementById("userJobTitle").value.trim();
    const desk = document.getElementById("userDeskSelect").value;
    const loginId = document.getElementById("userLoginId").value.trim().toLowerCase();
    const password = document.getElementById("userPassword").value;
    const active = document.getElementById("userStatusSelect").value === "ACTIVE";
    const errBox = document.getElementById("userFormError");

    if (password.length < 5) {
        errBox.textContent = "Password must be at least 5 characters.";
        errBox.style.display = "block";
        return;
    }

    const duplicate = state.users.find(u => u.loginId.toLowerCase() === loginId && u.id !== editId);
    if (duplicate) {
        errBox.textContent = `Login ID "${loginId}" is already assigned to ${duplicate.name}. Choose a unique ID.`;
        errBox.style.display = "block";
        return;
    }

    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "OF";

    if (editId) {
        const existing = state.users.find(u => u.id === editId);
        if (existing) {
            existing.name = name;
            existing.role = role;
            existing.title = title;
            existing.desk = desk;
            existing.loginId = loginId;
            existing.password = password;
            existing.active = active;
            existing.initials = initials;
        }
        showToast(`Updated credentials for ${name} (${loginId})`);
    } else {
        const newUser = {
            id: "USR-" + Math.floor(100 + Math.random() * 900),
            loginId,
            password,
            name,
            role,
            title,
            desk,
            initials,
            presenceStatus: "ONLINE",
            active
        };
        state.users.push(newUser);
        showToast(`Created ${formatRoleLabel(role)} account: ${loginId}`);
    }

    closeModal("modalUserCreds");
    populatePersonnelDropdowns();
    renderAll();
}

/* --- OWN PASSWORD CHANGE --- */
function openMyPasswordModal() {
    document.getElementById("myPwError").style.display = "none";
    document.getElementById("myCurrentPw").value = "";
    document.getElementById("myNewPw").value = "";
    document.getElementById("modalMyPassword").classList.add("active");
}

function handleMyPasswordSubmit(e) {
    e.preventDefault();
    const user = getCurrentUser();
    const cur = document.getElementById("myCurrentPw").value;
    const next = document.getElementById("myNewPw").value;
    const err = document.getElementById("myPwError");

    if (cur !== user.password) {
        err.textContent = "Current password does not match.";
        err.style.display = "block";
        return;
    }
    user.password = next;
    saveState();
    closeModal("modalMyPassword");
    showToast("Your password has been updated");
}

/* --- TASK LIFECYCLE ACTIONS --- */
function toggleTaskAutoStart(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    task.autoStart = task.autoStart === false;
    showToast(task.autoStart ? "Auto-Start enabled for planned date" : "Auto-Start turned off");
    runAutoStartEngine(false);
    renderAll();
}

function startTask(taskId) {
    const actor = getCurrentUser();
    const task = state.tasks.find(t => t.id === taskId);
    if (!task || !actor) return;

    const isStartedByLeadership = task.assigneeId !== actor.id && isExecutiveRole(actor.role);
    state.tasks.forEach(t => {
        if (t.id !== taskId && t.assigneeId === task.assigneeId) t.isTimerRunning = false;
    });
    task.status = "IN_PROGRESS";
    task.isTimerRunning = true;
    const assigneeUser = state.users.find(u => u.id === task.assigneeId);
    if (assigneeUser && assigneeUser.presenceStatus !== "DND") {
        assigneeUser.presenceStatus = "WORKING";
    }

    if (isStartedByLeadership) {
        const assignee = getUserById(task.assigneeId);
        pushNotification(
            task.assigneeId,
            `Task Started by ${formatRoleLabel(actor.role)}`,
            `${actor.name} (${formatRoleLabel(actor.role)}) started your task "${task.title}" — now In Process.`,
            task.id,
            "DEALS"
        );
        showToast(`Started task for ${assignee.name} & sent notification`);
    } else {
        pushNotification(
            task.assigneeId,
            "Task Started",
            `Your task "${task.title}" is now In Process.`,
            task.id,
            "DEALS"
        );
        showToast(`Started "${task.title}"`);
    }

    renderAll();
}

function toggleTimer(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    state.tasks.forEach(t => {
        if (t.id !== taskId && t.isTimerRunning) t.isTimerRunning = false;
    });
    task.isTimerRunning = !task.isTimerRunning;
    if (task.status === "YET_TO_START") task.status = "IN_PROGRESS";
    if (task.isTimerRunning) {
        const assigneeUser = state.users.find(u => u.id === task.assigneeId);
        if (assigneeUser && assigneeUser.presenceStatus !== "DND") {
            assigneeUser.presenceStatus = "WORKING";
        }
    }
    renderAll();
}

function markComplete(taskId) {
    const actor = getCurrentUser();
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    task.isTimerRunning = false;
    task.status = "COMPLETED";
    if (actor && !isExecutiveRole(actor.role)) {
        notifyLeadership(
            "Task Completed",
            `${actor.name} completed "${task.title}".`,
            task.id,
            "REPORTS"
        );
    }
    renderAll();
    showToast("Task marked as Completed");
}

function claimMarketTask(taskId) {
    const user = getCurrentUser();
    const task = state.tasks.find(t => t.id === taskId);
    if (!task || !user) return;
    task.assigneeId = user.id;
    task.status = "YET_TO_START";
    showToast(`Claimed "${task.title}" into your task queue`);
    switchTab("DEALS");
}

function reassignToMarket(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    task.isTimerRunning = false;
    task.assigneeId = "MARKET";
    task.status = "BACKLOG";
    renderAll();
}

/* --- CREATE TASK MODAL --- */
function openCreateTaskModal() {
    populatePersonnelDropdowns();
    document.getElementById("newTaskPlannedDate").value = state.selectedDate || toISODate(new Date());
    document.getElementById("newTaskDueDate").value = getRelativeDateISO(3);
    document.getElementById("newTaskAutoStart").checked = true;
    document.getElementById("modalCreateTask").classList.add("active");
}

function handleCreateTaskSubmit(e) {
    e.preventDefault();
    const actor = getCurrentUser();
    const borrower = document.getElementById("newTaskBorrower").value.trim();
    const title = document.getElementById("newTaskTitle").value.trim();
    const desk = document.getElementById("newTaskDesk").value;
    const priority = document.getElementById("newTaskPriority").value;
    const plannedDate = document.getElementById("newTaskPlannedDate").value;
    const dueDate = document.getElementById("newTaskDueDate").value;
    const tsStartEl = document.getElementById("newTaskTimeStart");
    const tsEndEl = document.getElementById("newTaskTimeEnd");
    const timeSlotStart = tsStartEl ? (tsStartEl.value || "10:00") : "10:00";
    const timeSlotEnd = tsEndEl ? (tsEndEl.value || "12:00") : "12:00";
    const initialStatus = document.getElementById("newTaskStatus").value;
    const assigneeId = document.getElementById("newTaskAssignee").value;
    const autoStart = document.getElementById("newTaskAutoStart").checked;
    const hours = parseInt(document.getElementById("newTaskEstHours").value || "0", 10);
    const minutes = parseInt(document.getElementById("newTaskEstMinutes").value || "0", 10);
    const description = document.getElementById("newTaskDescription").value.trim();

    const totalSec = (hours * 3600) + (minutes * 60);
    const isAssigned = assigneeId !== "MARKET";
    const newTask = {
        id: "TSK-" + Math.floor(100 + Math.random() * 900),
        borrower,
        title,
        desk,
        priority,
        status: !isAssigned ? "BACKLOG" : initialStatus,
        autoStart,
        assigneeId,
        plannedDate,
        dueDate,
        timeSlotStart,
        timeSlotEnd,
        estimatedSeconds: totalSec > 0 ? totalSec : 3600,
        timeSpentSeconds: 0,
        description: description || "OMNI Fincon advisory workstream deliverable.",
        isTimerRunning: isAssigned && initialStatus === "IN_PROGRESS"
    };

    state.tasks.unshift(newTask);

    if (isAssigned && actor) {
        if (initialStatus === "IN_PROGRESS") {
            pushNotification(
                assigneeId,
                `Task Started by ${formatRoleLabel(actor.role)}`,
                `${actor.name} assigned & immediately started "${title}".`,
                newTask.id,
                "DEALS"
            );
        } else {
            pushNotification(
                assigneeId,
                `New Task Assigned`,
                `${actor.name} (${formatRoleLabel(actor.role)}) assigned "${title}" (Planned: ${formatDisplayDate(plannedDate)}${autoStart ? ', Auto-Start enabled' : ''}).`,
                newTask.id,
                "DEALS"
            );
        }
    }

    closeModal("modalCreateTask");
    document.getElementById("createTaskForm").reset();
    runAutoStartEngine(true);
    showToast("New task dispatched & employee notified");
    renderAll();
}

/* --- SCHEDULE DATE MODAL --- */
function openScheduleDateModal(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    document.getElementById("schedTaskId").value = task.id;
    document.getElementById("schedTaskName").textContent = task.title;
    document.getElementById("schedPlannedDate").value = task.plannedDate || toISODate(new Date());
    document.getElementById("schedDueDate").value = task.dueDate || toISODate(new Date());
    document.getElementById("modalScheduleDate").classList.add("active");
}

function handleScheduleDateSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("schedTaskId").value;
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;
    task.plannedDate = document.getElementById("schedPlannedDate").value;
    task.dueDate = document.getElementById("schedDueDate").value;
    closeModal("modalScheduleDate");
    showToast("Task schedule dates updated");
    renderAll();
}

/* --- EXTENSION REQUESTS --- */
function openExtensionModal(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    document.getElementById("extTaskId").value = task.id;
    document.getElementById("extTaskTitle").textContent = task.title;
    document.getElementById("extTaskTimes").textContent = `Current Benchmark: ${formatHoursMinutes(task.estimatedSeconds)} | Logged: ${formatHoursMinutes(task.timeSpentSeconds)}`;
    document.getElementById("modalExtension").classList.add("active");
}

function handleExtensionSubmit(e) {
    e.preventDefault();
    const user = getCurrentUser();
    const taskId = document.getElementById("extTaskId").value;
    const hours = parseInt(document.getElementById("extHours").value || "0", 10);
    const minutes = parseInt(document.getElementById("extMinutes").value || "0", 10);
    const reason = document.getElementById("extReason").value.trim();

    const addSec = (hours * 3600) + (minutes * 60);
    if (addSec <= 0) return;

    const task = state.tasks.find(t => t.id === taskId);
    if (canAssignTasks(user.role)) {
        if (task) task.estimatedSeconds += addSec;
        closeModal("modalExtension");
        document.getElementById("extensionForm").reset();
        showToast("Benchmark hours adjusted");
        renderAll();
        return;
    }

    state.extensions.unshift({
        id: "EXT-" + Math.floor(100 + Math.random() * 900),
        taskId,
        employeeId: task ? task.assigneeId : user.id,
        additionalSeconds: addSec,
        reason,
        status: "PENDING",
        createdAt: "Just now"
    });
    if (task) task.status = "PENDING_EXTENSION";

    notifyLeadership(
        "Extension Requested",
        `${user.name} requested +${hours}h ${minutes}m on "${task ? task.title : taskId}".`,
        taskId,
        "EXTENSIONS"
    );

    closeModal("modalExtension");
    document.getElementById("extensionForm").reset();
    showToast("Extension request sent to Manager & Founder");
    switchTab("EXTENSIONS");
}

function approveExtension(extId) {
    const actor = getCurrentUser();
    const ext = state.extensions.find(e => e.id === extId);
    if (!ext) return;
    const task = state.tasks.find(t => t.id === ext.taskId);
    if (task) {
        task.estimatedSeconds += ext.additionalSeconds;
        task.status = "IN_PROGRESS";
    }
    ext.status = "APPROVED";
    pushNotification(
        ext.employeeId,
        "Extension Approved",
        `${actor ? actor.name : "Leadership"} approved +${formatHoursMinutes(ext.additionalSeconds)} for "${task ? task.title : "your task"}".`,
        ext.taskId,
        "DEALS"
    );
    showToast("Extension approved");
    renderAll();
}

function rejectExtension(extId) {
    const actor = getCurrentUser();
    const ext = state.extensions.find(e => e.id === extId);
    if (!ext) return;
    const task = state.tasks.find(t => t.id === ext.taskId);
    if (task && task.status === "PENDING_EXTENSION") {
        task.status = "IN_PROGRESS";
    }
    ext.status = "REJECTED";
    pushNotification(
        ext.employeeId,
        "Extension Declined",
        `${actor ? actor.name : "Leadership"} declined the extension request for "${task ? task.title : "your task"}".`,
        ext.taskId,
        "EXTENSIONS"
    );
    showToast("Extension declined");
    renderAll();
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
}

function resetDemoData() {
    const current = getCurrentUser();
    state.users = JSON.parse(JSON.stringify(DEFAULT_USERS));
    state.tasks = buildDefaultTasks();
    state.extensions = buildDefaultExtensions();
    state.planItems = buildDefaultPlanItems();
    state.timetableEntries = buildDefaultTimetable();
    state.notifications = buildDefaultNotifications();
    if (current) {
        const stillExists = state.users.find(u => u.id === current.id);
        state.currentUserId = stillExists ? stillExists.id : "USR-01";
    }
    saveState();
    populatePersonnelDropdowns();
    renderAll();
    showToast("Demo data restored to OMNI Fincon defaults");
}

/* --- BOOTSTRAP --- */
document.addEventListener("click", function () {
    const dd = document.getElementById("notifDropdown");
    if (dd && !dd.classList.contains("hidden")) {
        dd.classList.add("hidden");
    }
    const presDd = document.getElementById("teamPresenceDropdown");
    if (presDd && !presDd.classList.contains("hidden")) {
        presDd.classList.add("hidden");
    }
});

window.onload = function () {
    syncAuthView();
    if (getPageType() !== "landing" && getCurrentUser()) {
        startTicker();
    }
};
