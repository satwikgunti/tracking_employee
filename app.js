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
        plus: `<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>`,
        chevronRight: `<polyline points="9 18 15 12 9 6"></polyline>`,
        chevronDown: `<polyline points="6 9 12 15 18 9"></polyline>`,
        external: `<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>`,
        sheet: `<rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line><line x1="9" y1="3" x2="9" y2="21"></line>`,
        trash: `<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>`,
        undo: `<path d="M3 7v6h6"></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path>`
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
    },
    {
        id: "USR-08",
        loginId: "emp.manish",
        password: "Emp@123",
        name: "Manish Verma",
        role: "EMPLOYEE",
        title: "Senior Real Estate Credit Lead",
        desk: "Land & Real Estate Advisory",
        initials: "MV",
        presenceStatus: "WORKING",
        active: true
    },
    {
        id: "USR-09",
        loginId: "emp.ankush",
        password: "Emp@123",
        name: "Ankush Sharma",
        role: "EMPLOYEE",
        title: "Structured Finance Associate",
        desk: "Investment Banking",
        initials: "AS",
        presenceStatus: "ONLINE",
        active: true
    },
    {
        id: "USR-10",
        loginId: "emp.punith",
        password: "Emp@123",
        name: "Punith Reddy",
        role: "EMPLOYEE",
        title: "Corporate Advisory Analyst",
        desk: "Retail Banking & Credit",
        initials: "PR",
        presenceStatus: "ONLINE",
        active: true
    }
];

function buildDefaultTasks() {
    return [
        {
            id: "TSK-301",
            client: "Project Falcon",
            borrower: "Project Falcon (₹120Cr Facility)",
            dealType: "Structured Debt",
            title: "LBO Debt Waterfall & Debt Service Coverage Model",
            subTopic: "Senior Tranche & IRR Sensitivity",
            desk: "Investment Banking",
            priority: "High",
            status: "IN_PROGRESS",
            assigneeId: "USR-04",
            meetingDate: getRelativeDateISO(-2),
            plannedDate: getRelativeDateISO(0),
            dueDate: getRelativeDateISO(2),
            timeSlotStart: "10:00",
            timeSlotEnd: "12:30",
            estimatedSeconds: 28 * 3600,
            timeSpentSeconds: 14.5 * 3600,
            lastLoggedDate: getRelativeDateISO(0),
            description: "Construct multi-tranche debt repayment waterfall including senior term loans and sponsor IRR sensitivity tables.",
            reasoning: "Awaiting final pricing grid sign-off from syndicate desk.",
            currentActivity: "Validating senior tranche debt waterfall formulas & DSCR covenant ratios (FY26–30)",
            activityUpdatedAt: "10:25 AM",
            followUps: [
                { date: getRelativeDateISO(-1), status: "In Progress", note: "Debt waterfall drafted; reviewing DSCR covenants.", author: "Alex Chen" }
            ],
            isTimerRunning: true
        },
        {
            id: "TSK-302",
            client: "Poulumi",
            borrower: "Poulumi · Florique",
            dealType: "Florique",
            title: "Rating Agency Appointment & Renewal Compliance Files",
            subTopic: "Rating Agency - Files to be maintained for subsequent renewal",
            desk: "Land & Real Estate Advisory",
            priority: "High",
            status: "PENDING_EXTENSION",
            assigneeId: "USR-05",
            meetingDate: getRelativeDateISO(-3),
            plannedDate: getRelativeDateISO(-1),
            dueDate: getRelativeDateISO(0),
            dueTime: "16:30",
            timeSlotStart: "14:00",
            timeSlotEnd: "16:30",
            estimatedSeconds: 4 * 3600,
            timeSpentSeconds: 4.8 * 3600,
            lastLoggedDate: getRelativeDateISO(-2),
            description: "Decide Chennai vs Hyderabad for the rating agency appointment (post-disbursement item) and audit updated tenant lease expiries.",
            reasoning: "Pending revised rent roll & rating mandate confirmation from client.",
            currentActivity: "Cross-checking revised Chennai vs Hyderabad tenant rent rolls & fit-out waivers",
            activityUpdatedAt: "2 days ago",
            followUps: [
                { date: getRelativeDateISO(-2), status: "Open", note: "Parth to confirm agency office location by Thursday.", author: "Fatima Noor" },
                { date: getRelativeDateISO(-2), status: "Open", note: "Requested benchmark hours extension for lease sensitivity.", author: "Fatima Noor" }
            ],
            isTimerRunning: false
        },
        {
            id: "TSK-303",
            client: "Horizon Family Office",
            borrower: "Horizon Family Office",
            dealType: "Wealth & AIF",
            title: "UHNI Portfolio Rebalancing & AIF Allocation Deck",
            subTopic: "Private Credit AIF & Succession Structure",
            desk: "Wealth & Risk Advisory",
            priority: "Medium",
            status: "YET_TO_START",
            autoStart: true,
            assigneeId: "USR-04",
            meetingDate: getRelativeDateISO(-1),
            plannedDate: getRelativeDateISO(2),
            dueDate: getRelativeDateISO(5),
            timeSlotStart: "11:00",
            timeSlotEnd: "13:00",
            estimatedSeconds: 19 * 3600,
            timeSpentSeconds: 0,
            description: "Prepare quarterly asset allocation memorandum covering private credit AIFs and tax-efficient succession structures.",
            reasoning: "Scheduled for Q4 portfolio committee meeting.",
            followUps: [],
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
            client: "Deccan Manufacturing Group",
            borrower: "Deccan Manufacturing Group",
            dealType: "M&A Advisory",
            title: "Comparable Company Multiples & Sector Benchmarking",
            subTopic: "Mid-Cap Industrial Peer Comps",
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
            currentActivity: "Pulling LTM EV/EBITDA & P/E multiples for 8 listed mid-cap industrial peers",
            activityUpdatedAt: "09:50 AM",
            followUps: [
                { date: getRelativeDateISO(0), status: "In Progress", note: "Shortlisted 8 comparable companies; cleaning FY25 EBITDA margins.", author: "Rohan Mehta" }
            ],
            isTimerRunning: false
        },
        {
            id: "TSK-310",
            client: "Meridian Private Wealth",
            borrower: "Meridian Private Wealth",
            dealType: "Wealth & AIF",
            title: "UHNI Client KYC Refresh & Risk Profiling Audit",
            subTopic: "SEBI AIF Investor Compliance",
            desk: "Wealth & Risk Advisory",
            priority: "Medium",
            status: "IN_PROGRESS",
            assigneeId: "USR-07",
            plannedDate: getRelativeDateISO(0),
            dueDate: getRelativeDateISO(0),
            dueTime: "17:30",
            timeSlotStart: "11:30",
            timeSlotEnd: "13:00",
            estimatedSeconds: 3 * 3600,
            timeSpentSeconds: 1.1 * 3600,
            description: "Verify updated KYC declarations, FATCA forms, and risk tolerance questionnaires for 12 UHNI family accounts.",
            currentActivity: "Reviewing FATCA declarations & accredited investor certificates for batch #2",
            activityUpdatedAt: "09:40 AM",
            followUps: [
                { date: getRelativeDateISO(0), status: "In Progress", note: "7 of 12 family office KYC dossiers verified.", author: "Aria Gomez" }
            ],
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
            client: "Vertex",
            borrower: "Vertex Retail Ventures",
            dealType: "Working Capital",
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
        },
        {
            id: "TSK-311",
            client: "Sri Aditya Homes",
            borrower: "Sri Aditya Homes",
            dealType: "Project Finance",
            title: "Escrow Cashflow & Construction Milestone Appraisal",
            subTopic: "Phase II Disbursement Tranche",
            desk: "Land & Real Estate Advisory",
            priority: "High",
            status: "IN_PROGRESS",
            assigneeId: "USR-09",
            plannedDate: getRelativeDateISO(0),
            dueDate: getRelativeDateISO(2),
            dueTime: "18:00",
            timeSlotStart: "11:00",
            timeSlotEnd: "13:00",
            estimatedSeconds: 8 * 3600,
            timeSpentSeconds: 3.2 * 3600,
            lastLoggedDate: getRelativeDateISO(0),
            description: "Verify lender engineer certification and update escrow waterfall projections for Phase II tranche release.",
            currentActivity: "Reconciling RERA escrow drawdown schedule with lender engineer certificate",
            activityUpdatedAt: "10:05 AM",
            followUps: [
                { date: getRelativeDateISO(0), status: "In Progress", note: "Checked contractor bills; drafting disbursement note.", author: "Ankush Sharma" }
            ],
            isTimerRunning: false
        },
        {
            id: "TSK-312",
            client: "Yula",
            borrower: "Yula",
            dealType: "Working Capital",
            title: "Term Sheet Negotiation & Sanction Compliance",
            subTopic: "Working Capital Enhancement",
            desk: "Retail Banking & Credit",
            priority: "Medium",
            status: "IN_PROGRESS",
            assigneeId: "USR-10",
            plannedDate: getRelativeDateISO(0),
            dueDate: getRelativeDateISO(3),
            dueTime: "17:00",
            timeSlotStart: "14:00",
            timeSlotEnd: "16:00",
            estimatedSeconds: 6 * 3600,
            timeSpentSeconds: 2.1 * 3600,
            lastLoggedDate: getRelativeDateISO(0),
            description: "Coordinate bank sanction terms and covenant matrix with promoter finance controller.",
            currentActivity: "Reviewing interest spread & stock statement covenant clauses with bank RM",
            activityUpdatedAt: "09:55 AM",
            followUps: [],
            isTimerRunning: false
        },
        {
            id: "TSK-313",
            client: "Poulumi",
            borrower: "Poulumi · Florique",
            dealType: "Florique",
            title: "Post-Disbursement Security Perfection & ROC Filing",
            subTopic: "CHG-1 & Mortgage Deed Tracking",
            desk: "Land & Real Estate Advisory",
            priority: "High",
            status: "IN_PROGRESS",
            assigneeId: "USR-08",
            plannedDate: getRelativeDateISO(-1),
            dueDate: getRelativeDateISO(0),
            dueTime: "15:30",
            timeSlotStart: "10:00",
            timeSlotEnd: "12:00",
            estimatedSeconds: 10 * 3600,
            timeSpentSeconds: 6.4 * 3600,
            lastLoggedDate: getRelativeDateISO(0),
            description: "Ensure CHG-1 filing acknowledgment and title deed deposit confirmation are archived for lender audit.",
            currentActivity: "Verifying SRN receipt & notarized memorandum of entry with legal counsel",
            activityUpdatedAt: "10:18 AM",
            followUps: [],
            isTimerRunning: false
        },
        {
            id: "TSK-314",
            client: "Greenmark",
            borrower: "Greenmark",
            dealType: "Structured Debt",
            title: "Revised Financial Projections & DSCR Sensitivity Pack",
            subTopic: "Lender Pre-Sanction Queries",
            desk: "Investment Banking",
            priority: "High",
            status: "IN_PROGRESS",
            assigneeId: "USR-09",
            plannedDate: getRelativeDateISO(-3),
            dueDate: getRelativeDateISO(-1),
            dueTime: "18:00",
            timeSlotStart: "15:00",
            timeSlotEnd: "17:00",
            estimatedSeconds: 8 * 3600,
            timeSpentSeconds: 5.5 * 3600,
            lastLoggedDate: getRelativeDateISO(-1),
            description: "Address lender credit queries on FY27 occupancy assumptions and submit updated DSCR table.",
            currentActivity: "Updating occupancy stress scenarios per credit committee feedback",
            activityUpdatedAt: "Yesterday",
            followUps: [],
            isTimerRunning: false
        }
    ];
}

function buildDefaultClientsOwnership() {
    return [
        { id: "CLI-01", sno: 1, clientName: "Poulumi", ownerId: "USR-08", ownerName: "Manish Verma" },
        { id: "CLI-02", sno: 2, clientName: "Sri Aditya Homes", ownerId: "USR-09", ownerName: "Ankush Sharma" },
        { id: "CLI-03", sno: 3, clientName: "Greenmark", ownerId: "USR-09", ownerName: "Ankush Sharma" },
        { id: "CLI-04", sno: 4, clientName: "Yula", ownerId: "USR-10", ownerName: "Punith Reddy" },
        { id: "CLI-05", sno: 5, clientName: "Dev Infra", ownerId: "", ownerName: "" },
        { id: "CLI-06", sno: 6, clientName: "Vertex", ownerId: "", ownerName: "" },
        { id: "CLI-07", sno: 7, clientName: "Radhe", ownerId: "", ownerName: "" }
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

function buildDefaultCalendarEvents() {
    return [
        {
            id: "CAL-101",
            userId: "USR-01",
            title: "Investment Committee & Deal Pipeline Review",
            category: "MEETING",
            startDate: getRelativeDateISO(0),
            endDate: getRelativeDateISO(0),
            startTime: "11:00",
            endTime: "12:00",
            allDay: false,
            repeat: "WEEKLY",
            alert: "15M",
            location: "Boardroom A · Mumbai HQ",
            notes: "Weekly portfolio review with Founders, Managers, and Deal Leads.",
            shared: true
        },
        {
            id: "CAL-102",
            userId: "USR-04",
            title: "Project Falcon Lender Call",
            category: "WORK",
            startDate: getRelativeDateISO(0),
            endDate: getRelativeDateISO(0),
            startTime: "15:00",
            endTime: "16:00",
            allDay: false,
            repeat: "NONE",
            alert: "15M",
            location: "Google Meet",
            notes: "Walk through senior tranche debt waterfall.",
            shared: false
        },
        {
            id: "CAL-103",
            userId: "USR-05",
            title: "Florique Rating Agency Submission Cutoff",
            category: "DEADLINE",
            startDate: getRelativeDateISO(1),
            endDate: getRelativeDateISO(1),
            startTime: "17:00",
            endTime: "18:00",
            allDay: false,
            repeat: "NONE",
            alert: "1H",
            location: "Chennai / Hyderabad Compliance",
            notes: "Final submission for post-disbursement renewal.",
            shared: true
        },
        {
            id: "CAL-104",
            userId: "USR-04",
            title: "Personal: Evening Run & CFA Prep",
            category: "PERSONAL",
            startDate: getRelativeDateISO(1),
            endDate: getRelativeDateISO(1),
            startTime: "18:30",
            endTime: "19:30",
            allDay: false,
            repeat: "NONE",
            alert: "NONE",
            location: "Personal",
            notes: "Private evening routine.",
            shared: false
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
            calendarEvents: state.calendarEvents,
            deletedTasks: state.deletedTasks,
            clientsOwnership: state.clientsOwnership,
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
    tasks: (saved && Array.isArray(saved.tasks) ? saved.tasks : buildDefaultTasks()).map(normalizeTaskRecord),
    extensions: saved && Array.isArray(saved.extensions) ? saved.extensions : buildDefaultExtensions(),
    planItems: saved && Array.isArray(saved.planItems) ? saved.planItems : buildDefaultPlanItems(),
    calendarEvents: saved && Array.isArray(saved.calendarEvents) ? saved.calendarEvents : buildDefaultCalendarEvents(),
    deletedTasks: saved && Array.isArray(saved.deletedTasks) ? saved.deletedTasks : [],
    clientsOwnership: saved && Array.isArray(saved.clientsOwnership) ? saved.clientsOwnership : buildDefaultClientsOwnership(),
    showDeletedTrash: false,
    timetableEntries: saved && Array.isArray(saved.timetableEntries) ? saved.timetableEntries : buildDefaultTimetable(),
    notifications: saved && Array.isArray(saved.notifications) ? saved.notifications : buildDefaultNotifications(),
    activeTab: "DASHBOARD",
    workChartRange: "WEEK",
    taskGroupMode: "LIST",
    appleCalView: "MONTH",
    calSearchQuery: "",
    calEnabledCategories: {
        WORK: true,
        MEETING: true,
        DEADLINE: true,
        PERSONAL: true
    },
    expandedTaskIds: {},
    expandedWorkloadIds: {},
    workloadSort: { key: null, dir: "asc" },
    reportPersonnelSort: { key: null, dir: "asc" },
    reportTaskSort: { key: null, dir: "asc" },
    excelModalRows: [],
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

function normalizeTaskRecord(t) {
    if (!t) return t;
    t.client = t.client || t.borrower || "General Client";
    t.borrower = t.borrower || t.client;
    t.dealType = t.dealType || t.desk || "General Advisory";
    t.subTopic = t.subTopic || "";
    t.reasoning = t.reasoning || "";
    t.meetingDate = t.meetingDate || t.plannedDate || "";
    t.dueTime = t.dueTime || t.timeSlotEnd || "18:00";
    t.followUps = Array.isArray(t.followUps) ? t.followUps : [];
    t.currentActivity = t.currentActivity || "";
    t.activityUpdatedAt = t.activityUpdatedAt || "";
    t.lastLoggedDate = t.lastLoggedDate || "";
    return t;
}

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
        WORKING: { key: "WORKING", label: "Working", dot: "#2563eb" },
        DND: { key: "DND", label: "Do Not Disturb", dot: "#dc2626" },
        AWAY: { key: "AWAY", label: "Away", dot: "#d97706" }
    };
    return map[key] || map.ONLINE;
}

function renderPresenceDot(status) {
    const meta = getPresenceMeta(status);
    return `<span class="presence-dot" style="background:${meta.dot}; display:inline-block; vertical-align:middle;" title="${meta.label}"></span>`;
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

function showToast(msg, actionLabel, onAction) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.innerHTML = "";
    const txt = document.createElement("span");
    txt.textContent = msg;
    el.appendChild(txt);

    if (actionLabel && typeof onAction === "function") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-primary btn-xs";
        btn.style.marginLeft = "0.7rem";
        btn.textContent = actionLabel;
        btn.onclick = function () {
            el.style.display = "none";
            onAction();
        };
        el.appendChild(btn);
        el.style.display = "flex";
        el.style.alignItems = "center";
    } else {
        el.style.display = "block";
    }

    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
        el.style.display = "none";
    }, actionLabel ? 7000 : 3000);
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
    setElHidden("btnGroupSheet", !isExecutiveRole(user.role));
    setElHidden("btnExcelEntry", !isExecutiveRole(user.role));
    setElHidden("dashScopeWrapper", !canViewReports(user.role));
    setElHidden("filterEmployeeWrap", !canViewReports(user.role));
    setElHidden("ttEmployeeFilterWrap", !canViewReports(user.role));
    setElHidden("btnGroupEmployee", !canViewReports(user.role));
    if (state.taskGroupMode === "SHEET" && !isExecutiveRole(user.role)) {
        state.taskGroupMode = "LIST";
    }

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
        repSel.innerHTML = '<option value="ALL">All Assignees</option><option value="MARKET">Unassigned (Open Backlog)</option>';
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

    // Client suggestions datalist & new client owner selector
    const clientDatalist = document.getElementById("clientSuggestions");
    if (clientDatalist) {
        const names = (state.clientsOwnership || []).map(c => c.clientName).filter(Boolean);
        clientDatalist.innerHTML = [...new Set(names)].map(n => `<option value="${escapeHTML(n)}">`).join("");
    }
    const newCliOwner = document.getElementById("newClientOwnerSelect");
    if (newCliOwner) {
        newCliOwner.innerHTML = '<option value="">Unassigned (Open)</option>' + activeStaff.map(u =>
            `<option value="${u.id}">${escapeHTML(u.name)} (${formatRoleLabel(u.role)})</option>`
        ).join("");
    }
}

/* --- TAB SWITCHING --- */
function switchTab(tab) {
    const user = getCurrentUser();
    if (!user) return;
    if ((tab === "REPORTS" || tab === "WORKLOAD" || tab === "CLIENTS") && !canViewReports(user.role)) tab = "DASHBOARD";
    if (tab === "PERSONNEL" && !canManageCredentials(user.role)) tab = "DASHBOARD";
    if (getPageType() === "employee" && tab === "DEALS") tab = "DASHBOARD";

    state.activeTab = tab;
    const map = {
        DASHBOARD: ["tabDashboard", "viewDashboard"],
        WORKLOAD: ["tabWorkload", "viewWorkload"],
        CLIENTS: ["tabClients", "viewClients"],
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
            : ["Executive Overview", "Company-wide KPIs, personnel workload, and ongoing team tasks"],
        WORKLOAD: ["Team Workload & Live Activity", "Individual capacity, active assignments, and what each person is doing right now"],
        CLIENTS: ["Clients with Omni Currently", "Client allocation, ownership registry, and mandate tracking"],
        CALENDAR: ["Calendar", "Apple-style Day, Week, Month & Year calendar — add, edit, and manage events"],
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
                    const swVal = formatStopwatch(t.timeSpentSeconds);
                    const sw = document.getElementById(`stopwatch-${t.id}`);
                    if (sw) sw.textContent = swVal;
                    const swExp = document.getElementById(`stopwatch-exp-${t.id}`);
                    if (swExp) swExp.textContent = swVal;
                    const swWl = document.getElementById(`wl-stopwatch-${t.id}`);
                    if (swWl) swWl.textContent = swVal;
                    const swRep = document.getElementById(`rep-stopwatch-${t.id}`);
                    if (swRep) swRep.textContent = swVal;
                    const swEmpLive = document.getElementById("empLiveStopwatch");
                    if (swEmpLive && swEmpLive.getAttribute("data-task-id") === t.id) {
                        swEmpLive.textContent = swVal;
                    }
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
    const cls = "variance-bar " + (pct < 85 ? "status-green" : pct <= 100 ? "status-amber" : "status-red");
    const bar = document.getElementById(`bar-${task.id}`);
    const barExp = document.getElementById(`bar-exp-${task.id}`);
    const ratio = document.getElementById(`ratio-${task.id}`);
    const ratioExp = document.getElementById(`ratio-exp-${task.id}`);
    const text = document.getElementById(`vartext-${task.id}`);

    if (bar) { bar.style.width = pct + "%"; bar.className = cls; }
    if (barExp) { barExp.style.width = pct + "%"; barExp.className = cls; }
    if (ratio) ratio.textContent = `${pct}%`;
    if (ratioExp) ratioExp.textContent = `${pct}% Consumed`;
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
        text.innerHTML = `${msg}<span class="text-mono" id="stopwatch-exp-${task.id}" style="font-weight:700;">${swVal}</span>`;
    }
}

/* --- MASTER RENDER --- */
function renderAll() {
    if (!getCurrentUser()) return;
    updateTabBadges();
    renderTeamPresenceUI();
    renderNotificationsUI();
    renderDashboardAndCalendar();
    renderWorkloadTab();
    renderClientsTab();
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
    const activeStaff = state.users.filter(u => u.active && u.role !== "FOUNDER");
    const workingNow = activeStaff.filter(u =>
        state.tasks.some(t => t.assigneeId === u.id && (t.isTimerRunning || t.status === "IN_PROGRESS"))
    ).length;
    setTxt("badgeWorkloadCount", `${workingNow}/${activeStaff.length}`);
    const allClients = state.clientsOwnership || [];
    const allocatedClients = allClients.filter(c => c.ownerId || c.ownerName).length;
    setTxt("badgeClientsCount", `${allocatedClients}/${allClients.length}`);
    setTxt("badgeCalendarCount", getCalendarEventsForScope(user).length);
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
        ? "Executive Overview — company-wide KPIs, desk workload, and ongoing tasks."
        : "Personal Dashboard & My Tasks — track working hours and daily execution.";

    renderDashboardMetricsOnly();
    renderOverviewAttentionPanel();
    renderOngoingStrip();
    renderOverviewTodayDeadlines();
    renderEmployeeLiveFocusCard();
    renderWorkHoursChart();
    renderOverviewCards();
    renderOverviewWorkloadTable();
    renderOverviewClientsTable();
    renderAppleCalendar();
}

/* --- IMPROVEMENT #1: ATTENTION REQUIRED CARD --- */
function scrollToTodayDeadlines() {
    const el = document.getElementById("overviewTodayDeadlinesPanel");
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function daysBetweenISO(isoA, isoB) {
    if (!isoA || !isoB) return 0;
    const d1 = parseISODate(isoA);
    const d2 = parseISODate(isoB);
    return Math.floor((d2.getTime() - d1.getTime()) / (24 * 3600 * 1000));
}

function renderOverviewAttentionPanel() {
    const panel = document.getElementById("overviewAttentionPanel");
    const user = getCurrentUser();
    if (!panel || !user || !canViewReports(user.role)) return;

    const todayISO = toISODate(new Date());
    const scopedTasks = getDashboardScopedTasks();
    const overdue = scopedTasks.filter(t => t.dueDate && t.dueDate < todayISO && t.status !== "COMPLETED");
    const dueToday = scopedTasks.filter(t => t.dueDate === todayISO && t.status !== "COMPLETED");
    const pendingExts = state.extensions.filter(e => e.status === "PENDING");

    const alerts = [];

    if (overdue.length > 0) {
        alerts.push({
            sev: "red",
            text: `${overdue.length} ${overdue.length === 1 ? "task" : "tasks"} overdue`,
            actionLabel: "Inspect",
            onclick: "scrollToTodayDeadlines()"
        });
    }

    if (dueToday.length > 0) {
        alerts.push({
            sev: "amber",
            text: `${dueToday.length} ${dueToday.length === 1 ? "task" : "tasks"} due today`,
            actionLabel: "View",
            onclick: "scrollToTodayDeadlines()"
        });
    }

    if (pendingExts.length > 0) {
        alerts.push({
            sev: "red",
            text: `${pendingExts.length} pending extension ${pendingExts.length === 1 ? "request" : "requests"}`,
            actionLabel: "Review",
            onclick: "switchTab('EXTENSIONS')"
        });
    }

    const scopeEl = document.getElementById("dashEmployeeFilter");
    const scope = scopeEl ? scopeEl.value : "ALL";
    let staff = state.users.filter(u => u.active && u.role !== "FOUNDER");
    if (scope && scope !== "ALL") staff = staff.filter(u => u.id === scope);

    staff.forEach(emp => {
        const wl = computePersonnelWorkload(emp);
        if (wl.loadPct >= 95) {
            alerts.push({
                sev: wl.loadPct > 100 ? "red" : "amber",
                text: `${emp.name} utilization ${wl.loadPct}%`,
                actionLabel: "Balance",
                onclick: "switchTab('WORKLOAD')"
            });
        }

        // Check days since last logged work or follow-up
        const empTasks = state.tasks.filter(t => t.assigneeId === emp.id);
        const hasLive = empTasks.some(t => t.isTimerRunning);
        if (!hasLive) {
            const dates = [];
            empTasks.forEach(t => {
                if (t.lastLoggedDate) dates.push(t.lastLoggedDate);
                if (Array.isArray(t.followUps)) {
                    t.followUps.forEach(f => { if (f.date) dates.push(f.date); });
                }
            });
            dates.sort();
            const latestDate = dates.length > 0 ? dates[dates.length - 1] : null;
            const daysIdle = latestDate ? daysBetweenISO(latestDate, todayISO) : 0;
            if (empTasks.some(t => t.status !== "COMPLETED") && latestDate && daysIdle >= 2) {
                alerts.push({
                    sev: "amber",
                    text: `${emp.name} has no logged task for ${daysIdle} days`,
                    actionLabel: "Check",
                    onclick: `inspectEmployeeTasks('${emp.id}')`
                });
            }
        }
    });

    const unallocatedClients = (state.clientsOwnership || []).filter(c => !c.ownerId && !c.ownerName);
    if (unallocatedClients.length > 0) {
        alerts.push({
            sev: "amber",
            text: `${unallocatedClients.length} Omni client${unallocatedClients.length === 1 ? "" : "s"} awaiting ownership`,
            actionLabel: "Allocate",
            onclick: "switchTab('CLIENTS')"
        });
    }

    if (alerts.length === 0) {
        panel.className = "attention-card all-clear";
        panel.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:0.5rem;">
              <span class="presence-dot" style="background:#15803d; width:9px; height:9px;"></span>
              <strong style="font-size:0.9rem; color:var(--text-primary);">Attention Required</strong>
            </div>
            <span class="pill-status pill-completed">All Clear — No overdue tasks or overloads</span>
          </div>
        `;
        return;
    }

    panel.className = "attention-card";
    panel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span class="attention-dot red"></span>
          <strong style="font-size:0.92rem; color:var(--text-primary);">Attention Required</strong>
          <span class="pill-status pill-rejected">${alerts.length} action item${alerts.length === 1 ? "" : "s"}</span>
        </div>
        <span style="font-size:0.72rem; color:var(--text-tertiary);">Click any alert to inspect or resolve immediately</span>
      </div>
      <div class="attention-list">
        ${alerts.map(a => `
          <div class="attention-item sev-${a.sev}" onclick="${a.onclick}">
            <div style="display:flex; align-items:center; gap:0.55rem; min-width:0;">
              <span class="attention-dot ${a.sev}"></span>
              <span style="line-height:1.3;">${escapeHTML(a.text)}</span>
            </div>
            <span class="btn btn-secondary btn-xs" style="flex-shrink:0;">${escapeHTML(a.actionLabel)}</span>
          </div>
        `).join("")}
      </div>
    `;
}

/* --- CLIENTS WITH OMNI CURRENTLY & ALLOCATION - OWNERSHIP --- */
function getClientOwnerLabel(clientRec) {
    if (clientRec.ownerId) {
        const u = state.users.find(x => x.id === clientRec.ownerId);
        if (u) return u.name;
    }
    return clientRec.ownerName || "";
}

function renderOverviewClientsTable() {
    const wrap = document.getElementById("overviewClientsTableWrap");
    const user = getCurrentUser();
    if (!wrap || !user || !canViewReports(user.role)) return;

    const list = state.clientsOwnership || [];
    if (list.length === 0) {
        wrap.innerHTML = `<div style="font-size:0.8rem; color:var(--text-tertiary);">No client mandates recorded yet.</div>`;
        return;
    }

    wrap.innerHTML = `
      <div class="table-container" style="box-shadow:none;">
        <table>
          <thead>
            <tr>
              <th style="width:64px;">S No</th>
              <th>Clients with Omni currently</th>
              <th>Allocation - Ownership</th>
              <th>Active Tasks</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((c, idx) => {
                const ownerLabel = getClientOwnerLabel(c);
                const cLower = (c.clientName || "").toLowerCase();
                const linked = state.tasks.filter(t =>
                    (t.client || t.borrower || "").toLowerCase().includes(cLower) && t.status !== "COMPLETED"
                );
                return `
                  <tr>
                    <td class="text-mono" style="font-weight:700;">${idx + 1}</td>
                    <td style="font-weight:700; color:var(--text-primary);">${escapeHTML(c.clientName)}</td>
                    <td>
                      ${ownerLabel
                        ? `<span class="pill-status pill-approved">${escapeHTML(ownerLabel)}</span>`
                        : `<span class="pill-status pill-pending">Unallocated</span>`}
                    </td>
                    <td class="text-mono">${linked.length} active</td>
                    <td style="text-align:right;">
                      <button type="button" class="btn btn-secondary btn-xs" onclick="assignTaskForClient('${c.id}')">+ Assign Task</button>
                    </td>
                  </tr>
                `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
}

function renderClientsTab() {
    const tbody = document.getElementById("clientsOwnershipTableBody");
    const user = getCurrentUser();
    if (!tbody || !user || !canViewReports(user.role)) return;

    const q = (document.getElementById("clientSearchInput") ? document.getElementById("clientSearchInput").value : "").trim().toLowerCase();
    const filterMode = document.getElementById("clientOwnerFilter") ? document.getElementById("clientOwnerFilter").value : "ALL";
    const activeStaff = state.users.filter(u => u.active);
    const list = state.clientsOwnership || [];

    const filtered = list.filter(c => {
        const ownerLabel = getClientOwnerLabel(c);
        const isAlloc = Boolean(ownerLabel);
        if (filterMode === "ALLOCATED" && !isAlloc) return false;
        if (filterMode === "UNALLOCATED" && isAlloc) return false;
        if (q) {
            return (c.clientName || "").toLowerCase().includes(q) || ownerLabel.toLowerCase().includes(q);
        }
        return true;
    });

    const pill = document.getElementById("clientsSummaryPill");
    if (pill) {
        const allocCount = list.filter(c => Boolean(getClientOwnerLabel(c))).length;
        pill.textContent = `${allocCount} allocated · ${list.length - allocCount} unallocated`;
    }

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-tertiary);">No clients match the current filter.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map((c, idx) => {
        const ownerLabel = getClientOwnerLabel(c);
        const cLower = (c.clientName || "").toLowerCase();
        const linkedActive = state.tasks.filter(t =>
            (t.client || t.borrower || "").toLowerCase().includes(cLower) && t.status !== "COMPLETED"
        ).length;

        return `
          <tr>
            <td class="text-mono" style="font-weight:700;">${c.sno || idx + 1}</td>
            <td style="font-weight:700; color:var(--text-primary);">${escapeHTML(c.clientName)}</td>
            <td style="min-width:210px;">
              <select class="filter-select" style="width:100%;" onchange="updateClientOwnershipOwner('${c.id}', this.value)">
                <option value="">— Unallocated —</option>
                ${activeStaff.map(u => `<option value="${u.id}" ${u.id === c.ownerId ? 'selected' : ''}>${escapeHTML(u.name)} (${formatRoleLabel(u.role)})</option>`).join("")}
              </select>
            </td>
            <td class="text-mono">${linkedActive} active</td>
            <td>
              ${ownerLabel
                ? `<span class="pill-status pill-approved">Owned by ${escapeHTML(ownerLabel)}</span>`
                : `<span class="pill-status pill-pending">Needs Owner</span>`}
            </td>
            <td style="text-align:right; white-space:nowrap;">
              <div style="display:inline-flex; gap:0.35rem;">
                <button type="button" class="btn btn-primary btn-xs" onclick="assignTaskForClient('${c.id}')">+ Assign Task</button>
                <button type="button" class="btn btn-icon-danger" onclick="deleteClientOwnership('${c.id}')" title="Remove client">${uiIcon("trash", 12)}</button>
              </div>
            </td>
          </tr>
        `;
    }).join("");
}

function updateClientOwnershipOwner(clientId, ownerId) {
    const rec = (state.clientsOwnership || []).find(c => c.id === clientId);
    if (!rec) return;
    if (!ownerId) {
        rec.ownerId = "";
        rec.ownerName = "";
        showToast(`Cleared ownership for ${rec.clientName}`);
    } else {
        const u = state.users.find(x => x.id === ownerId);
        rec.ownerId = ownerId;
        rec.ownerName = u ? u.name : "";
        showToast(`${rec.clientName} allocated to ${rec.ownerName}`);
    }
    renderAll();
}

function handleAddClientOwnership(e) {
    e.preventDefault();
    const nameInp = document.getElementById("newClientNameInput");
    const ownerSel = document.getElementById("newClientOwnerSelect");
    const clientName = (nameInp ? nameInp.value : "").trim();
    const ownerId = ownerSel ? ownerSel.value : "";
    if (!clientName) return;

    const u = ownerId ? state.users.find(x => x.id === ownerId) : null;
    if (!Array.isArray(state.clientsOwnership)) state.clientsOwnership = [];
    const nextSno = state.clientsOwnership.length + 1;
    state.clientsOwnership.push({
        id: "CLI-" + Date.now().toString().slice(-4),
        sno: nextSno,
        clientName,
        ownerId: u ? u.id : "",
        ownerName: u ? u.name : ""
    });
    if (nameInp) nameInp.value = "";
    populatePersonnelDropdowns();
    showToast(`Added client "${clientName}"`);
    renderAll();
}

function deleteClientOwnership(clientId) {
    state.clientsOwnership = (state.clientsOwnership || []).filter(c => c.id !== clientId);
    state.clientsOwnership.forEach((c, idx) => { c.sno = idx + 1; });
    populatePersonnelDropdowns();
    showToast("Client removed from ownership table");
    renderAll();
}

function assignTaskForClient(clientId) {
    const rec = (state.clientsOwnership || []).find(c => c.id === clientId);
    if (!rec) return;
    openCreateTaskModal(rec.ownerId || null, rec.clientName);
}

/* --- IMPROVEMENT #4: WORKLOAD BALANCER (TIMETABLE CAPACITY & RECOMMENDED ASSIGNEE) --- */
function computeWeeklyAvailableCapacity(emp, weekDates) {
    const capHrs = emp.weeklyCapacityHours || (emp.role === "INTERN" ? 25 : 40);
    const weekSet = new Set(weekDates || getWeekDatesISO(state.timetableWeekStart));

    // Active task hours scheduled in this week (or overlapping this week)
    const weekStart = weekDates[0];
    const weekEnd = weekDates[weekDates.length - 1];
    const weekTasks = state.tasks.filter(t => {
        if (t.assigneeId !== emp.id || t.status === "COMPLETED") return false;
        const p = t.plannedDate || t.dueDate;
        const d = t.dueDate || t.plannedDate;
        if (!p && !d) return true;
        return (p <= weekEnd && d >= weekStart);
    });
    const taskHrs = weekTasks.reduce((s, t) => s + Math.max(0, (t.estimatedSeconds || 0) - (t.timeSpentSeconds || 0)), 0) / 3600;

    // Additional WORK timetable entries (not tasks) in this week
    const ttWorkEntries = state.timetableEntries.filter(e =>
        e.userId === emp.id && e.category === "WORK" && e.status !== "COMPLETED" && weekSet.has(e.date)
    );
    const ttHrs = ttWorkEntries.reduce((s, e) => {
        const sp = String(e.startTime || "10:00").split(":");
        const ep = String(e.endTime || "11:00").split(":");
        const mins = (Number(ep[0]) * 60 + Number(ep[1])) - (Number(sp[0]) * 60 + Number(sp[1]));
        return s + Math.max(0.5, mins / 60);
    }, 0);

    const usedHrs = taskHrs + ttHrs;
    const freeHrs = Math.max(0, Number((capHrs - usedHrs).toFixed(1)));
    return { emp, capHrs, usedHrs: Number(usedHrs.toFixed(1)), freeHrs };
}

function renderTimetableCapacityPanel() {
    const panel = document.getElementById("timetableCapacityPanel");
    const user = getCurrentUser();
    if (!panel || !user || !canViewReports(user.role)) return;

    const weekDates = getWeekDatesISO(state.timetableWeekStart);
    const activeStaff = state.users.filter(u => u.active && u.role !== "FOUNDER");
    const capacities = activeStaff
        .map(emp => computeWeeklyAvailableCapacity(emp, weekDates))
        .sort((a, b) => b.freeHrs - a.freeHrs);

    const best = capacities[0];
    panel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <strong style="font-size:0.86rem; color:var(--text-primary);">Available Capacity (Workload Balancer)</strong>
          ${best ? `<span class="pill-status pill-approved">Recommended Next Assignee: ${escapeHTML(best.emp.name)} (${best.freeHrs} hrs free)</span>` : ""}
        </div>
        <span style="font-size:0.72rem; color:var(--text-tertiary);">Free hours remaining for selected week</span>
      </div>
      <div class="capacity-balancer-grid">
        ${capacities.map(c => {
            const cls = c.freeHrs >= 8 ? "free" : c.freeHrs > 0 ? "tight" : "full";
            const firstName = (c.emp.name || "").split(" ")[0];
            return `
              <div class="capacity-chip ${cls}">
                <span><strong>${escapeHTML(firstName)}</strong> → <strong class="text-mono">${c.freeHrs} hrs free</strong></span>
                <button type="button" class="btn btn-secondary btn-xs" onclick="openCreateTaskModal('${c.emp.id}')" title="Assign task to ${escapeHTML(c.emp.name)}">+ Assign</button>
              </div>
            `;
        }).join("")}
      </div>
    `;
}

function getRecommendedAssignee(desk, neededHours) {
    const staff = state.users.filter(u => u.active && u.role !== "FOUNDER");
    if (staff.length === 0) return null;

    const scored = staff.map(emp => {
        const wl = computePersonnelWorkload(emp);
        const freeHrs = Math.max(0, Number((wl.weeklyCapacityHrs - wl.activeTargetHrs).toFixed(1)));
        const deskMatch = desk && emp.desk === desk ? 1 : 0;
        const fitsNeed = freeHrs >= (neededHours || 1) ? 1 : 0;
        return { emp, wl, freeHrs, deskMatch, fitsNeed };
    });

    scored.sort((a, b) => {
        if (b.fitsNeed !== a.fitsNeed) return b.fitsNeed - a.fitsNeed;
        if (b.deskMatch !== a.deskMatch) return b.deskMatch - a.deskMatch;
        return b.freeHrs - a.freeHrs;
    });

    return scored[0];
}

function updateRecommendedAssigneeBanner() {
    const banner = document.getElementById("recommendedAssigneeBanner");
    if (!banner) return;
    const deskEl = document.getElementById("newTaskDesk");
    const hEl = document.getElementById("newTaskEstHours");
    const mEl = document.getElementById("newTaskEstMinutes");
    const assignEl = document.getElementById("newTaskAssignee");

    const desk = deskEl ? deskEl.value : "";
    const hours = Number(hEl ? hEl.value : 4) + (Number(mEl ? mEl.value : 0) / 60);
    const rec = getRecommendedAssignee(desk, hours);
    if (!rec) {
        banner.classList.add("hidden");
        return;
    }

    const alreadySelected = assignEl && assignEl.value === rec.emp.id;
    banner.classList.remove("hidden");
    banner.innerHTML = `
      <div>
        <strong>Recommended Assignee:</strong> ${escapeHTML(rec.emp.name)}
        <span style="color:var(--text-secondary);">(${formatRoleLabel(rec.emp.role)} · ${rec.freeHrs} hrs free · ${escapeHTML(rec.emp.desk)})</span>
      </div>
      ${alreadySelected
        ? `<span class="pill-status pill-approved">Selected</span>`
        : `<button type="button" class="btn btn-primary btn-xs" onclick="selectRecommendedAssignee('${rec.emp.id}')">Select ${escapeHTML(rec.emp.name.split(" ")[0])}</button>`}
    `;
}

function selectRecommendedAssignee(userId) {
    const assignEl = document.getElementById("newTaskAssignee");
    if (assignEl) {
        assignEl.value = userId;
        updateRecommendedAssigneeBanner();
    }
}

function renderOverviewTodayDeadlines() {
    const wrap = document.getElementById("overviewTodayDeadlinesWrap");
    const dateBadge = document.getElementById("todayDeadlinesDateBadge");
    const countBadge = document.getElementById("todayDeadlinesCountBadge");
    const user = getCurrentUser();
    if (!wrap || !user) return;

    const todayISO = toISODate(new Date());
    if (dateBadge) dateBadge.textContent = formatDisplayDate(todayISO);

    const scopedTasks = getDashboardScopedTasks();
    const dueTodayTasks = scopedTasks
        .filter(t => t.dueDate === todayISO)
        .sort((a, b) => {
            if (a.status === "COMPLETED" && b.status !== "COMPLETED") return 1;
            if (a.status !== "COMPLETED" && b.status === "COMPLETED") return -1;
            return (a.dueTime || "18:00").localeCompare(b.dueTime || "18:00");
        });

    const overdueTasks = scopedTasks
        .filter(t => t.dueDate && t.dueDate < todayISO && t.status !== "COMPLETED")
        .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""));

    const todayCalDeadlines = getUnifiedCalendarItemsForDate(todayISO)
        .filter(ev => ev.kind === "EVENT" && ev.category === "DEADLINE");

    const pendingTodayCount = dueTodayTasks.filter(t => t.status !== "COMPLETED").length + todayCalDeadlines.length;
    if (countBadge) {
        if (overdueTasks.length > 0) {
            countBadge.textContent = `${pendingTodayCount} due today · ${overdueTasks.length} overdue`;
            countBadge.className = "pill-status pill-rejected";
        } else if (pendingTodayCount > 0) {
            countBadge.textContent = `${pendingTodayCount} due today`;
            countBadge.className = "pill-status pill-pending";
        } else {
            countBadge.textContent = dueTodayTasks.length > 0 ? "All today's deadlines done" : "0 due today";
            countBadge.className = "pill-status pill-completed";
        }
    }

    const allRows = [
        ...overdueTasks.map(t => ({ type: "TASK", task: t, isOverdue: true })),
        ...dueTodayTasks.map(t => ({ type: "TASK", task: t, isOverdue: false })),
        ...todayCalDeadlines.map(ev => ({ type: "EVENT", ev }))
    ];

    if (allRows.length === 0) {
        wrap.innerHTML = `<div style="font-size:0.8rem; color:var(--text-tertiary); padding:0.4rem 0;">No deadlines due today. Upcoming deliverables are tracked in the Calendar Snapshot below.</div>`;
        return;
    }

    wrap.innerHTML = `
      <div class="table-container" style="box-shadow:none;">
        <table>
          <thead>
            <tr>
              <th>Due Time</th>
              <th>Deadline / Deliverable</th>
              <th>Assignee</th>
              <th>Exact Current Activity</th>
              <th>Status &amp; Progress</th>
              <th style="text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${allRows.map(row => {
                if (row.type === "EVENT") {
                    const ev = row.ev;
                    return `
                      <tr>
                        <td class="text-mono" style="white-space:nowrap; font-weight:700; color:#dc2626;">
                          ${ev.allDay ? "All Day" : escapeHTML(ev.startTime || "18:00")}
                          <div style="font-size:0.67rem; font-weight:600; color:var(--text-tertiary);">Calendar Cutoff</div>
                        </td>
                        <td>
                          <div style="font-weight:700; color:var(--text-primary);">${escapeHTML(ev.title)}</div>
                          <div style="font-size:0.71rem; color:var(--text-tertiary);">${escapeHTML(ev.location || "Calendar Deadline")}</div>
                        </td>
                        <td><span class="pill-status pill-rejected">Milestone</span></td>
                        <td style="font-size:0.76rem; color:var(--text-secondary);">${escapeHTML(ev.notes || "Scheduled deadline event")}</td>
                        <td><span class="pill-status pill-pending">Due Today</span></td>
                        <td style="text-align:right;">
                          <button type="button" class="btn btn-secondary btn-xs" onclick="openCalendarEventModal('${ev.id}')">Open</button>
                        </td>
                      </tr>
                    `;
                }

                const t = row.task;
                const emp = getUserById(t.assigneeId);
                const est = t.estimatedSeconds || 3600;
                const spent = t.timeSpentSeconds || 0;
                const pct = Math.min(100, Math.round((spent / est) * 100));
                const activity = t.currentActivity || (t.followUps && t.followUps[0] && t.followUps[0].note) || t.reasoning || "";

                return `
                  <tr style="${row.isOverdue ? 'background:#fef2f2;' : ''}">
                    <td class="text-mono" style="white-space:nowrap;">
                      <div style="font-weight:700; color:${row.isOverdue ? '#dc2626' : (t.status === 'COMPLETED' ? '#15803d' : '#b45309')};">
                        ${row.isOverdue ? formatDisplayDate(t.dueDate) : (t.dueTime || t.timeSlotEnd || "18:00")}
                      </div>
                      <div style="font-size:0.67rem; font-weight:600; color:${row.isOverdue ? '#dc2626' : 'var(--text-tertiary)'};">
                        ${row.isOverdue ? "Overdue" : "Due Today"}
                      </div>
                    </td>
                    <td style="max-width:260px;">
                      <div style="font-weight:700; color:var(--text-primary);">${escapeHTML(t.title)}</div>
                      <div style="font-size:0.71rem; color:var(--text-tertiary);">
                        <span class="badge-priority ${t.priority}" style="font-size:0.62rem; padding:0.05rem 0.32rem;">${t.priority}</span>
                        ${escapeHTML(t.client || t.borrower)} · ${escapeHTML(t.dealType || t.desk)}
                      </div>
                    </td>
                    <td style="white-space:nowrap;">
                      <div style="display:flex; align-items:center; gap:0.4rem;">
                        <div class="avatar-chip" style="width:24px; height:24px; font-size:0.62rem;">${escapeHTML(emp.initials)}</div>
                        <div>
                          <div style="font-weight:600; font-size:0.78rem;">${escapeHTML(emp.name)} ${renderPresenceDot(emp.presenceStatus)}</div>
                          <div style="font-size:0.67rem; color:var(--text-tertiary);">${formatRoleLabel(emp.role)}</div>
                        </div>
                      </div>
                    </td>
                    <td style="max-width:250px;">
                      ${activity
                        ? `<div style="font-size:0.76rem; color:var(--text-primary); line-height:1.35;">${escapeHTML(activity)}</div>`
                        : `<span style="font-size:0.73rem; color:var(--text-tertiary); font-style:italic;">No activity note posted</span>`}
                    </td>
                    <td style="white-space:nowrap;">
                      <div style="margin-bottom:0.2rem;">${getTaskStatusBadgeHTML(t.status)}</div>
                      <div class="text-mono" style="font-size:0.7rem; color:var(--text-secondary);">
                        ${formatHoursMinutes(spent)} / ${formatHoursMinutes(est)} (${pct}%)
                      </div>
                    </td>
                    <td style="text-align:right; white-space:nowrap;">
                      <button type="button" class="btn btn-secondary btn-xs" onclick="openTaskIframeModal('${t.id}')">Detail</button>
                    </td>
                  </tr>
                `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
}

/* --- PERSONNEL WORKLOAD & LIVE ACTIVITY ENGINE --- */
function computePersonnelWorkload(emp) {
    const allTasks = state.tasks.filter(t => t.assigneeId === emp.id);
    const inProgress = allTasks.filter(t => t.status === "IN_PROGRESS");
    const pendingExt = allTasks.filter(t => t.status === "PENDING_EXTENSION");
    const yetToStart = allTasks.filter(t => t.status === "YET_TO_START");
    const completed = allTasks.filter(t => t.status === "COMPLETED");
    const activeTasks = [...inProgress, ...pendingExt, ...yetToStart];

    const weeklyCapacityHrs = emp.weeklyCapacityHours || (emp.role === "INTERN" ? 25 : 40);
    const activeTargetHrs = activeTasks.reduce((s, t) => s + (t.estimatedSeconds || 0), 0) / 3600;
    const activeLoggedHrs = activeTasks.reduce((s, t) => s + (t.timeSpentSeconds || 0), 0) / 3600;
    const totalLoggedHrs = allTasks.reduce((s, t) => s + (t.timeSpentSeconds || 0), 0) / 3600;
    const overrunCount = activeTasks.filter(t => t.timeSpentSeconds > t.estimatedSeconds).length;

    const loadPct = Math.round((activeTargetHrs / Math.max(1, weeklyCapacityHrs)) * 100);
    let loadTier = { key: "LIGHT", label: "Available", color: "#2563eb" };
    if (loadPct > 100 || activeTasks.length >= 5 || (overrunCount > 0 && loadPct >= 90)) {
        loadTier = { key: "OVERLOADED", label: "Overloaded", color: "#dc2626" };
    } else if (loadPct >= 75 || activeTasks.length >= 3) {
        loadTier = { key: "HIGH", label: "High Load", color: "#d97706" };
    } else if (loadPct >= 35 || activeTasks.length >= 1) {
        loadTier = { key: "BALANCED", label: "Balanced", color: "#15803d" };
    }

    const runningTask = allTasks.find(t => t.isTimerRunning);
    const currentTask = runningTask || inProgress[0] || pendingExt[0] || yetToStart[0] || null;
    const todayISO = toISODate(new Date());
    const todaySlots = state.timetableEntries.filter(e => e.userId === emp.id && e.date === todayISO);
    const activeSlot = todaySlots.find(e => e.status === "IN_PROGRESS") || todaySlots[0] || null;

    let exactActivity = "";
    let activityTime = "";
    if (currentTask) {
        exactActivity = currentTask.currentActivity
            || (currentTask.followUps && currentTask.followUps[0] && currentTask.followUps[0].note)
            || currentTask.subTopic
            || currentTask.description
            || "";
        activityTime = currentTask.activityUpdatedAt
            || (currentTask.followUps && currentTask.followUps[0] && currentTask.followUps[0].date)
            || "";
    } else if (activeSlot) {
        exactActivity = activeSlot.isPrivate ? "Personal Block (Private)" : activeSlot.title;
        activityTime = `${activeSlot.startTime}–${activeSlot.endTime}`;
    }

    return {
        emp,
        allTasks,
        activeTasks,
        inProgress,
        pendingExt,
        yetToStart,
        completed,
        weeklyCapacityHrs,
        activeTargetHrs,
        activeLoggedHrs,
        totalLoggedHrs,
        overrunCount,
        loadPct,
        loadTier,
        runningTask,
        currentTask,
        activeSlot,
        exactActivity,
        activityTime
    };
}

function renderOverviewWorkloadTable() {
    const wrap = document.getElementById("overviewWorkloadTableWrap");
    const user = getCurrentUser();
    if (!wrap || !user || !canViewReports(user.role)) return;

    const scopeEl = document.getElementById("dashEmployeeFilter");
    const scope = scopeEl ? scopeEl.value : "ALL";
    let staff = state.users.filter(u => u.active && u.role !== "FOUNDER");
    if (scope && scope !== "ALL") {
        staff = staff.filter(u => u.id === scope);
    }

    if (staff.length === 0) {
        wrap.innerHTML = `<div style="font-size:0.8rem; color:var(--text-tertiary);">No active personnel in selected scope.</div>`;
        return;
    }

    const rows = staff.map(emp => {
        const wl = computePersonnelWorkload(emp);
        const barW = Math.min(100, wl.loadPct);
        const taskHtml = wl.currentTask
            ? `<div style="font-weight:600; color:var(--text-primary); font-size:0.8rem; line-height:1.3;">
                 ${wl.runningTask ? `<span class="pill-status pill-inprogress" style="margin-right:0.3rem; font-size:0.62rem;">LIVE</span>` : ""}
                 ${escapeHTML(wl.currentTask.title)}
               </div>
               <div style="font-size:0.71rem; color:var(--text-tertiary); margin-top:0.15rem;">
                 ${escapeHTML(wl.currentTask.client || wl.currentTask.borrower)} · ${formatStatusLabel(wl.currentTask.status)}
               </div>`
            : `<span style="font-size:0.77rem; color:var(--text-tertiary);">No active task assigned</span>`;

        const exactHtml = wl.exactActivity
            ? `<div style="font-size:0.78rem; color:var(--text-primary); line-height:1.4;">${escapeHTML(wl.exactActivity)}</div>
               ${wl.activityTime ? `<div style="font-size:0.67rem; color:var(--text-tertiary); margin-top:0.15rem;">Updated: ${escapeHTML(wl.activityTime)}</div>` : ""}`
            : `<span style="font-size:0.75rem; color:var(--text-tertiary); font-style:italic;">Awaiting live activity update</span>`;

        return `
          <tr>
            <td>
              <div style="display:flex; align-items:center; gap:0.5rem;">
                <div class="avatar-chip">${escapeHTML(emp.initials)}</div>
                <div>
                  <div style="font-weight:700; font-size:0.81rem; color:var(--text-primary);">${escapeHTML(emp.name)}</div>
                  <div style="display:flex; align-items:center; gap:0.3rem; margin-top:0.15rem; flex-wrap:wrap;">
                    <span class="role-badge role-${emp.role}">${formatRoleLabel(emp.role)}</span>
                    ${renderPresenceBadge(emp.presenceStatus)}
                  </div>
                </div>
              </div>
            </td>
            <td style="min-width:160px;">
              <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.72rem; margin-bottom:0.25rem;">
                <span class="load-tier-pill load-${wl.loadTier.key}">${wl.loadTier.label} (${wl.loadPct}%)</span>
                <span class="text-mono" style="color:var(--text-tertiary);">${wl.activeTargetHrs.toFixed(1)}h / ${wl.weeklyCapacityHrs}h</span>
              </div>
              <div class="variance-progress" style="height:6px; margin-bottom:0.2rem;">
                <div class="variance-bar" style="width:${barW}%; background:${wl.loadTier.color};"></div>
              </div>
              <div style="font-size:0.68rem; color:var(--text-tertiary);">
                ${wl.activeTasks.length} active (${wl.inProgress.length} ongoing · ${wl.yetToStart.length} queued)
              </div>
            </td>
            <td style="max-width:250px;">${taskHtml}</td>
            <td style="max-width:280px;">${exactHtml}</td>
            <td style="text-align:right; white-space:nowrap;">
              <div style="display:inline-flex; gap:0.35rem;">
                ${wl.currentTask ? `<button type="button" class="btn btn-secondary btn-xs" onclick="openTaskIframeModal('${wl.currentTask.id}')">Detail</button>` : ""}
                <button type="button" class="btn btn-primary btn-xs" onclick="openCreateTaskModal('${emp.id}')">+ Assign</button>
              </div>
            </td>
          </tr>
        `;
    }).join("");

    wrap.innerHTML = `
      <div class="table-container" style="box-shadow:none;">
        <table>
          <thead>
            <tr>
              <th>Personnel</th>
              <th>Workload &amp; Capacity</th>
              <th>Current Task</th>
              <th>What Exactly They Are Doing</th>
              <th style="text-align:right;">Actions</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
}

function toggleWorkloadTasksExpand(userId) {
    state.expandedWorkloadIds[userId] = !state.expandedWorkloadIds[userId];
    renderWorkloadTab();
}

function inspectEmployeeTasks(userId) {
    const sel = document.getElementById("filterEmployee");
    if (sel) sel.value = userId;
    state.filters.employeeId = userId;
    switchTab("DEALS");
}

function reassignTaskToEmployee(taskId, newAssigneeId) {
    const actor = getCurrentUser();
    const task = state.tasks.find(t => t.id === taskId);
    if (!task || !actor || !isExecutiveRole(actor.role)) return;
    if (task.assigneeId === newAssigneeId) return;

    task.isTimerRunning = false;
    task.assigneeId = newAssigneeId;
    if (newAssigneeId === "MARKET") {
        task.status = "BACKLOG";
        showToast(`Moved "${task.title}" to Open Backlog`);
    } else {
        if (task.status === "BACKLOG") task.status = "YET_TO_START";
        const target = getUserById(newAssigneeId);
        pushNotification(
            newAssigneeId,
            `Task Reassigned by ${formatRoleLabel(actor.role)}`,
            `${actor.name} reassigned "${task.title}" to your queue.`,
            task.id,
            "DEALS"
        );
        showToast(`Reassigned "${task.title}" to ${target.name}`);
    }
    renderAll();
}

function toggleWorkloadSort(key) {
    const s = state.workloadSort;
    if (s.key === key) {
        s.dir = s.dir === "asc" ? "desc" : "asc";
    } else {
        s.key = key;
        s.dir = (key === "workload" || key === "tasks") ? "desc" : "asc";
    }
    renderWorkloadTab();
}

function renderWorkloadTab() {
    const user = getCurrentUser();
    const grid = document.getElementById("workloadCardsGrid");
    const kpiEl = document.getElementById("workloadKpiRibbon");
    const emptyEl = document.getElementById("workloadEmpty");
    if (!user || !canViewReports(user.role) || !grid || !kpiEl) return;

    const wlSearchEl = document.getElementById("wlSearchInput");
    const wlRoleEl = document.getElementById("wlRoleFilter");
    const wlLoadEl = document.getElementById("wlLoadFilter");
    const wlDeskEl = document.getElementById("wlDeskFilter");
    const searchQ = (wlSearchEl ? wlSearchEl.value : "").trim().toLowerCase();
    const roleFilter = wlRoleEl ? wlRoleEl.value : "ALL";
    const loadFilter = wlLoadEl ? wlLoadEl.value : "ALL";
    const deskFilter = wlDeskEl ? wlDeskEl.value : "ALL";

    const allPersonnel = state.users
        .filter(u => u.active && u.role !== "FOUNDER")
        .map(computePersonnelWorkload);

    const workingLiveCount = allPersonnel.filter(w => w.runningTask || w.inProgress.length > 0).length;
    const overloadedCount = allPersonnel.filter(w => w.loadTier.key === "OVERLOADED" || w.loadTier.key === "HIGH").length;
    const availableCount = allPersonnel.filter(w => w.loadTier.key === "LIGHT" || w.loadTier.key === "BALANCED").length;

    kpiEl.innerHTML = `
      <div class="metric-card">
        <div class="label">Active Personnel</div>
        <div class="val">${allPersonnel.length}</div>
        <div class="sub">Tracked team members</div>
      </div>
      <div class="metric-card">
        <div class="label"><span class="presence-dot" style="background:#2563eb;"></span> Working Right Now</div>
        <div class="val">${workingLiveCount}</div>
        <div class="sub">With ongoing / live tasks</div>
      </div>
      <div class="metric-card">
        <div class="label"><span class="presence-dot" style="background:#dc2626;"></span> Heavy / Overloaded</div>
        <div class="val">${overloadedCount}</div>
        <div class="sub">High or &gt;100% capacity</div>
      </div>
      <div class="metric-card">
        <div class="label"><span class="presence-dot" style="background:#15803d;"></span> Available Capacity</div>
        <div class="val">${availableCount}</div>
        <div class="sub">Balanced or ready for tasks</div>
      </div>
      <div class="metric-card">
        <div class="label">Total Active Queue</div>
        <div class="val">${allPersonnel.reduce((s, w) => s + w.activeTasks.length, 0)}</div>
        <div class="sub">Open assigned tasks</div>
      </div>
      <div class="metric-card">
        <div class="label">Total Allocated Hrs</div>
        <div class="val text-mono">${allPersonnel.reduce((s, w) => s + w.activeTargetHrs, 0).toFixed(1)}h</div>
        <div class="sub">Active benchmark workload</div>
      </div>
    `;

    const filtered = allPersonnel.filter(w => {
        if (roleFilter !== "ALL" && w.emp.role !== roleFilter) return false;
        if (loadFilter !== "ALL" && w.loadTier.key !== loadFilter) return false;
        if (deskFilter !== "ALL" && w.emp.desk !== deskFilter) return false;
        if (searchQ) {
            const blob = [
                w.emp.name,
                w.emp.title,
                w.emp.desk,
                w.exactActivity,
                w.currentTask ? w.currentTask.title : "",
                w.currentTask ? (w.currentTask.client || w.currentTask.borrower) : "",
                ...w.activeTasks.map(t => `${t.title} ${t.client || t.borrower} ${t.currentActivity || ""}`)
            ].join(" ").toLowerCase();
            if (!blob.includes(searchQ)) return false;
        }
        return true;
    });

    if (filtered.length === 0) {
        grid.innerHTML = "";
        if (emptyEl) emptyEl.classList.remove("hidden");
        return;
    }
    if (emptyEl) emptyEl.classList.add("hidden");

    const activeStaff = state.users.filter(u => u.active);
    const wSort = state.workloadSort || { key: null, dir: "asc" };
    if (wSort.key) {
        const mult = wSort.dir === "asc" ? 1 : -1;
        filtered.sort((a, b) => {
            if (wSort.key === "name") return (a.emp.name || "").localeCompare(b.emp.name || "") * mult;
            if (wSort.key === "roleDesk") {
                return `${formatRoleLabel(a.emp.role)} ${a.emp.desk}`.localeCompare(`${formatRoleLabel(b.emp.role)} ${b.emp.desk}`) * mult;
            }
            if (wSort.key === "workload") return (a.loadPct - b.loadPct) * mult;
            if (wSort.key === "tasks") return (a.activeTasks.length - b.activeTasks.length) * mult;
            if (wSort.key === "taskNow") {
                return (a.currentTask ? a.currentTask.title : "").localeCompare(b.currentTask ? b.currentTask.title : "") * mult;
            }
            if (wSort.key === "doing") return (a.exactActivity || "").localeCompare(b.exactActivity || "") * mult;
            return 0;
        });
    }

    const wlInd = key => {
        const isAct = wSort.key === key;
        return `<span class="sort-ind">${isAct ? (wSort.dir === "asc" ? "▲" : "▼") : "↕"}</span>`;
    };
    const wlCls = key => `th-sortable${wSort.key === key ? " sort-active" : ""}`;

    grid.innerHTML = `
      <div class="task-list-wrap">
        <table class="task-list-table" style="min-width:1120px;">
          <colgroup>
            <col style="width:42px;">
            <col style="width:185px;">
            <col style="width:140px;">
            <col style="width:165px;">
            <col style="width:135px;">
            <col style="width:225px;">
            <col style="width:255px;">
            <col style="width:175px;">
          </colgroup>
          <thead>
            <tr>
              <th style="text-align:center;"></th>
              <th class="${wlCls('name')}" onclick="toggleWorkloadSort('name')">Personnel${wlInd('name')}</th>
              <th class="${wlCls('roleDesk')}" onclick="toggleWorkloadSort('roleDesk')">Role &amp; Desk${wlInd('roleDesk')}</th>
              <th class="${wlCls('workload')}" onclick="toggleWorkloadSort('workload')">Workload${wlInd('workload')}</th>
              <th class="${wlCls('tasks')}" onclick="toggleWorkloadSort('tasks')">Queue Status${wlInd('tasks')}</th>
              <th class="${wlCls('taskNow')}" onclick="toggleWorkloadSort('taskNow')">Current Task${wlInd('taskNow')}</th>
              <th class="${wlCls('doing')}" onclick="toggleWorkloadSort('doing')">What Exactly They Are Doing${wlInd('doing')}</th>
              <th class="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(w => {
                const emp = w.emp;
                const barW = Math.min(100, w.loadPct);
                const isExpanded = Boolean(state.expandedWorkloadIds[emp.id]);
                const cur = w.currentTask;
                const recentSteps = cur && Array.isArray(cur.followUps) ? cur.followUps.slice(0, 2) : [];

                return `
                  <tr class="task-list-row ${isExpanded ? 'is-expanded' : ''}">
                    <td style="text-align:center;">
                      <button type="button" class="task-expand-btn" onclick="toggleWorkloadTasksExpand('${emp.id}')" title="${isExpanded ? 'Collapse tasks' : 'Expand all tasks'}">
                        ${isExpanded ? uiIcon("chevronDown", 13) : uiIcon("chevronRight", 13)}
                      </button>
                    </td>
                    <td>
                      <div style="display:flex; align-items:center; gap:0.5rem;">
                        <div class="avatar-chip" style="width:28px; height:28px; font-size:0.68rem;">${escapeHTML(emp.initials)}</div>
                        <div style="min-width:0;">
                          <div style="font-weight:700; font-size:0.82rem; color:var(--text-primary);">${escapeHTML(emp.name)}</div>
                          <div style="font-size:0.69rem; color:var(--text-tertiary); margin-bottom:0.15rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHTML(emp.title)}</div>
                          ${renderPresenceBadge(emp.presenceStatus)}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div><span class="role-badge role-${emp.role}">${formatRoleLabel(emp.role)}</span></div>
                      <div style="font-size:0.72rem; color:var(--text-tertiary); margin-top:0.2rem;">${escapeHTML(emp.desk)}</div>
                    </td>
                    <td>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.35rem; margin-bottom:0.25rem;">
                        <span class="load-tier-pill load-${w.loadTier.key}">${w.loadTier.label} · ${w.loadPct}%</span>
                      </div>
                      <div class="variance-progress" style="height:6px; margin-bottom:0.22rem;">
                        <div class="variance-bar" style="width:${barW}%; background:${w.loadTier.color};"></div>
                      </div>
                      <div class="text-mono" style="font-size:0.69rem; color:var(--text-tertiary);">
                        ${w.activeTargetHrs.toFixed(1)}h / ${w.weeklyCapacityHrs}h cap · ${w.activeLoggedHrs.toFixed(1)}h logged
                      </div>
                    </td>
                    <td style="font-size:0.72rem; white-space:nowrap;">
                      <div><strong>${w.activeTasks.length}</strong> active · <strong>${w.completed.length}</strong> done</div>
                      <div style="color:var(--text-tertiary); margin-top:0.15rem;">
                        ${w.inProgress.length} ongoing · ${w.yetToStart.length} queued${w.pendingExt.length ? ` · ${w.pendingExt.length} ext` : ""}
                      </div>
                      ${w.overrunCount ? `<div style="color:#dc2626; font-weight:600; margin-top:0.1rem;">${w.overrunCount} overrun</div>` : ""}
                    </td>
                    <td>
                      ${cur ? `
                        <div style="display:flex; align-items:center; gap:0.3rem; flex-wrap:wrap; margin-bottom:0.15rem;">
                          ${w.runningTask ? `<span class="pill-status pill-inprogress" style="font-size:0.62rem;">LIVE</span>` : getTaskStatusBadgeHTML(cur.status)}
                          <span class="text-mono" id="wl-stopwatch-${cur.id}" style="font-size:0.71rem; font-weight:700; color:${w.runningTask ? '#15803d' : 'var(--text-secondary)'};">
                            ${formatStopwatch(cur.timeSpentSeconds)}
                          </span>
                        </div>
                        <div style="font-weight:600; font-size:0.8rem; color:var(--text-primary); line-height:1.3;">${escapeHTML(cur.title)}</div>
                        <div style="font-size:0.7rem; color:var(--text-tertiary); margin-top:0.12rem;">
                          ${escapeHTML(cur.client || cur.borrower)} · Due ${formatDisplayDate(cur.dueDate)}
                        </div>
                      ` : `
                        <div style="font-size:0.76rem; color:var(--text-tertiary);">
                          ${w.activeSlot
                            ? `Timetable: <strong>${escapeHTML(w.exactActivity)}</strong> (${escapeHTML(w.activeSlot.startTime)}–${escapeHTML(w.activeSlot.endTime)})`
                            : "No active work task queued"}
                        </div>
                      `}
                    </td>
                    <td>
                      ${w.exactActivity ? `
                        <div style="font-size:0.78rem; color:var(--text-primary); line-height:1.38; border-left:2.5px solid var(--accent); padding-left:0.5rem;">
                          ${escapeHTML(w.exactActivity)}
                        </div>
                        ${w.activityTime ? `<div style="font-size:0.67rem; color:var(--text-tertiary); margin-top:0.18rem; padding-left:0.55rem;">Updated ${escapeHTML(w.activityTime)}</div>` : ""}
                      ` : `<span style="font-size:0.74rem; color:var(--text-tertiary); font-style:italic;">No live activity note posted</span>`}
                    </td>
                    <td class="col-actions">
                      <div class="task-actions-group">
                        ${cur ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openTaskIframeModal('${cur.id}')" title="Open active task detail">${uiIcon("external", 12)} Detail</button>` : ""}
                        <button type="button" class="btn btn-secondary btn-sm" onclick="inspectEmployeeTasks('${emp.id}')" title="View in Team Tasks">Queue</button>
                        <button type="button" class="btn btn-primary btn-sm" onclick="openCreateTaskModal('${emp.id}')">+ Assign</button>
                      </div>
                    </td>
                  </tr>
                  ${isExpanded ? `
                    <tr class="task-expand-row">
                      <td colspan="8">
                        <div class="task-expand-box">
                          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.6rem;">
                            <strong style="font-size:0.82rem; color:var(--text-primary);">All Assigned Tasks for ${escapeHTML(emp.name)} (${w.allTasks.length})</strong>
                            ${recentSteps.length > 0 ? `<span style="font-size:0.72rem; color:var(--text-tertiary);">Latest update: ${escapeHTML(recentSteps[0].date)} — ${escapeHTML(recentSteps[0].note)}</span>` : ""}
                          </div>
                          ${w.allTasks.length === 0
                            ? `<div style="font-size:0.77rem; color:var(--text-tertiary);">No tasks assigned to ${escapeHTML(emp.name)}.</div>`
                            : `<div style="display:flex; flex-direction:column; gap:0.42rem;">
                                ${w.allTasks.map(t => `
                                  <div class="workload-queue-item">
                                    <div style="min-width:0; flex:1;">
                                      <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                                        ${getTaskStatusBadgeHTML(t.status)}
                                        <span class="badge-priority ${t.priority}">${t.priority}</span>
                                        <strong style="color:var(--text-primary);">${escapeHTML(t.title)}</strong>
                                      </div>
                                      <div style="font-size:0.7rem; color:var(--text-tertiary); margin-top:0.18rem;">
                                        ${escapeHTML(t.client || t.borrower)} · Due ${formatDisplayDate(t.dueDate)} · <span class="text-mono">${formatHoursMinutes(t.timeSpentSeconds)} / ${formatHoursMinutes(t.estimatedSeconds)}</span>
                                      </div>
                                      ${t.currentActivity ? `<div style="font-size:0.72rem; color:var(--accent-hover); margin-top:0.16rem;">Doing: ${escapeHTML(t.currentActivity)}</div>` : ""}
                                    </div>
                                    <div style="display:flex; align-items:center; gap:0.35rem;">
                                      ${isExecutiveRole(user.role) && t.status !== "COMPLETED" ? `
                                        <select class="filter-select" style="height:26px; font-size:0.71rem; padding:0 0.4rem;" onchange="reassignTaskToEmployee('${t.id}', this.value)" title="Reassign task to balance workload">
                                          ${activeStaff.map(u => `<option value="${u.id}" ${u.id === emp.id ? 'selected' : ''}>${escapeHTML(u.name)}</option>`).join("")}
                                          <option value="MARKET">Move to Open Backlog</option>
                                        </select>
                                      ` : ""}
                                      <button type="button" class="btn btn-secondary btn-xs" onclick="openTaskIframeModal('${t.id}')">Detail</button>
                                    </div>
                                  </div>
                                `).join("")}
                              </div>`}
                        </div>
                      </td>
                    </tr>
                  ` : ""}
                `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
}

/* --- EMPLOYEE LIVE WORK PULSE ("WHAT EXACTLY AM I DOING RIGHT NOW?") --- */
function renderEmployeeLiveFocusCard() {
    const card = document.getElementById("employeeLiveFocusCard");
    const user = getCurrentUser();
    if (!card || !user || canViewReports(user.role)) return;

    const activeTasks = state.tasks.filter(
        t => t.assigneeId === user.id && t.status !== "COMPLETED"
    );
    if (activeTasks.length === 0) {
        card.classList.add("hidden");
        return;
    }

    card.classList.remove("hidden");
    const runningTask = activeTasks.find(t => t.isTimerRunning);
    const selectedId = state.liveFocusTaskId && activeTasks.some(t => t.id === state.liveFocusTaskId)
        ? state.liveFocusTaskId
        : (runningTask || activeTasks.find(t => t.status === "IN_PROGRESS") || activeTasks[0]).id;
    state.liveFocusTaskId = selectedId;

    const focusTask = activeTasks.find(t => t.id === selectedId) || activeTasks[0];
    const isRunning = Boolean(focusTask.isTimerRunning);

    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:0.45rem;">
          <span class="live-pulse-dot"></span>
          <strong style="font-size:0.88rem; color:var(--text-primary);">Live Work Pulse — What I'm Doing Right Now</strong>
          <span style="font-size:0.73rem; color:var(--text-tertiary);">Visible live to Founder &amp; Manager</span>
        </div>
        <div style="display:flex; align-items:center; gap:0.45rem;">
          <span id="empLiveStopwatch" data-task-id="${focusTask.id}" class="text-mono" style="font-size:0.82rem; font-weight:700; color:${isRunning ? '#15803d' : 'var(--text-secondary)'};">
            ${formatStopwatch(focusTask.timeSpentSeconds)}
          </span>
          ${focusTask.status === "YET_TO_START"
            ? `<button type="button" class="btn btn-primary btn-xs" onclick="startTask('${focusTask.id}')">${uiIcon("play", 11)} Start Task</button>`
            : `<button type="button" class="btn ${isRunning ? 'timer-live' : 'btn-secondary'} btn-xs" onclick="toggleTimer('${focusTask.id}')">${isRunning ? `${uiIcon("pause", 11)} Pause` : `${uiIcon("play", 11)} Start Timer`}</button>`}
        </div>
      </div>

      <form onsubmit="submitEmployeeLiveActivity(event)" class="live-focus-form">
        <div>
          <label style="display:block; font-size:0.71rem; font-weight:600; color:var(--text-tertiary); margin-bottom:0.22rem;">Active Task</label>
          <select id="empLiveTaskSelect" class="filter-select" style="width:100%;" onchange="handleLiveFocusTaskChange(this.value)">
            ${activeTasks.map(t => `
              <option value="${t.id}" ${t.id === focusTask.id ? 'selected' : ''}>
                ${t.isTimerRunning ? '● ' : ''}${escapeHTML(t.title)} (${escapeHTML(t.client || t.borrower)})
              </option>
            `).join("")}
          </select>
        </div>
        <div>
          <label style="display:block; font-size:0.71rem; font-weight:600; color:var(--text-tertiary); margin-bottom:0.22rem;">
            Exact Step / Work in Progress ${focusTask.activityUpdatedAt ? `· Last updated ${escapeHTML(focusTask.activityUpdatedAt)}` : ""}
          </label>
          <input type="text" id="empLiveActivityInput" class="filter-input" style="width:100%;" value="${escapeHTML(focusTask.currentActivity || "")}" required placeholder="e.g. Auditing FY25 EBITDA margins for Deccan peers...">
        </div>
        <button type="submit" class="btn btn-primary btn-sm" style="height:32px;">Update Live Activity</button>
      </form>
    `;
}

function handleLiveFocusTaskChange(taskId) {
    state.liveFocusTaskId = taskId;
    renderEmployeeLiveFocusCard();
}

function submitEmployeeLiveActivity(e) {
    e.preventDefault();
    const user = getCurrentUser();
    const sel = document.getElementById("empLiveTaskSelect");
    const inp = document.getElementById("empLiveActivityInput");
    if (!user || !sel || !inp) return;

    const task = state.tasks.find(t => t.id === sel.value);
    const text = inp.value.trim();
    if (!task || !text) return;

    const nowTime = formatNotifTime();
    task.currentActivity = text;
    task.activityUpdatedAt = nowTime;
    task.lastLoggedDate = toISODate(new Date());
    if (task.status === "YET_TO_START") {
        task.status = "IN_PROGRESS";
    }
    state.tasks.forEach(t => {
        if (t.assigneeId === user.id && t.id !== task.id) t.isTimerRunning = false;
    });
    task.isTimerRunning = true;
    if (user.presenceStatus !== "DND") {
        user.presenceStatus = "WORKING";
    }

    if (!Array.isArray(task.followUps)) task.followUps = [];
    task.followUps.unshift({
        date: toISODate(new Date()),
        status: "Live Activity",
        note: text,
        author: user.name
    });

    showToast("Live activity updated for Founder & Manager");
    renderAll();
}

function renderOverviewCards() {
    const deskWrap = document.getElementById("overviewDeskBreakdown");
    const upWrap = document.getElementById("overviewUpcomingList");
    if (!deskWrap && !upWrap) return;

    const tasks = getDashboardScopedTasks();
    if (deskWrap) {
        const desks = [
            "Investment Banking",
            "Wealth & Risk Advisory",
            "Land & Real Estate Advisory",
            "Retail Banking & Credit",
            "Operations & HR"
        ];
        const total = tasks.length || 1;
        deskWrap.innerHTML = desks.map(desk => {
            const list = tasks.filter(t => t.desk === desk);
            const active = list.filter(t => t.status !== "COMPLETED").length;
            const pct = Math.round((list.length / total) * 100);
            return `
              <div class="overview-desk-row">
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
                  <strong style="color:var(--text-primary);">${escapeHTML(desk)}</strong>
                  <span style="font-size:0.74rem; color:var(--text-tertiary);">${list.length} task(s) · ${active} active</span>
                </div>
                <div class="variance-progress" style="height:6px;">
                  <div class="variance-bar status-green" style="width:${pct}%; background:var(--brand-600);"></div>
                </div>
              </div>
            `;
        }).join("");
    }

    if (upWrap) {
        const todayISO = toISODate(new Date());
        const items = getUnifiedCalendarItemsForRange(todayISO, getRelativeDateISO(14)).slice(0, 5);
        if (items.length === 0) {
            upWrap.innerHTML = `<div class="empty-state" style="padding:1.2rem;"><h3>No upcoming schedule in next 14 days</h3><p>Open Calendar to add meetings, deadlines, or team events.</p></div>`;
        } else {
            upWrap.innerHTML = items.map(ev => `
              <div class="apple-agenda-item" style="margin-bottom:0.45rem; border-left-color:${getCalCatColor(ev.category)};" onclick="switchTab('CALENDAR')">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <strong style="color:var(--text-primary);">${escapeHTML(ev.title)}</strong>
                  <span style="font-size:0.69rem; color:var(--text-tertiary);">${formatDisplayDate(ev.date)}${ev.allDay ? " · All Day" : ev.startTime ? " · " + ev.startTime : ""}</span>
                </div>
                <div style="font-size:0.71rem; color:var(--text-secondary); margin-top:0.15rem;">
                  ${escapeHTML(getCalCatLabel(ev.category))}${ev.location ? " · " + escapeHTML(ev.location) : ""}
                </div>
              </div>
            `).join("");
        }
    }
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
        <span class="chart-kpi-chip" style="border-left:3px solid #0f172a;">Estimated Work: <strong>${totalEst.toFixed(1)}h</strong></span>
        <span class="chart-kpi-chip" style="border-left:3px solid #2563eb;">Actual Work: <strong>${totalAct.toFixed(1)}h</strong></span>
        <span class="chart-kpi-chip" style="color:${diff > 0.1 ? '#dc2626' : '#15803d'};">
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
            <circle cx="${x}" cy="${yEst}" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="2"
                onmouseenter="showChartPointTooltip(${i})" onmouseleave="clearChartPointTooltip()">
                <title>${escapeHTML(p.subLabel)} — Estimated: ${p.estimated}h | Actual: ${p.actual}h</title>
            </circle>
            <circle cx="${x}" cy="${yAct}" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"
                onmouseenter="showChartPointTooltip(${i})" onmouseleave="clearChartPointTooltip()">
                <title>${escapeHTML(p.subLabel)} — Actual: ${p.actual}h | Estimated: ${p.estimated}h</title>
            </circle>
        `;
    }).join("");

    svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svgEl.innerHTML = `
        <defs>
            <linearGradient id="actualAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2563eb" stop-opacity="0.18"/>
                <stop offset="100%" stop-color="#2563eb" stop-opacity="0.01"/>
            </linearGradient>
        </defs>
        ${gridHtml}
        <path d="${areaPath}" fill="url(#actualAreaGrad)" />
        <path d="${estPath}" fill="none" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,4" />
        <path d="${actPath}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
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
        <span><strong>${escapeHTML(pt.subLabel)}:</strong> Actual <strong style="color:#2563eb;">${pt.actual.toFixed(1)}h</strong> · Estimated <strong style="color:#0f172a;">${pt.estimated.toFixed(1)}h</strong></span>
        <span style="font-weight:700; color:${diff > 0.05 ? '#dc2626' : '#15803d'};">
            ${diff > 0.05 ? `+${diff.toFixed(1)}h Over Estimate` : `${Math.abs(diff).toFixed(1)}h Within Estimate`}
        </span>
    `;
}

function clearChartPointTooltip() {
    const el = document.getElementById("chartHoverReadout");
    if (el) {
        el.innerHTML = `<span>Hover over any data point to inspect Estimated vs. Actual hours.</span><span>Solid Blue: Actual Work · Dashed Black: Estimated Work</span>`;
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

/* --- APPLE CALENDAR ENGINE (DAY / WEEK / MONTH / YEAR + ADD / EDIT / MANAGE EVENTS) --- */
const CAL_CATEGORY_META = {
    WORK: { label: "Work & Deals", color: "#2563eb" },
    MEETING: { label: "Meetings", color: "#059669" },
    DEADLINE: { label: "Deadlines", color: "#dc2626" },
    PERSONAL: { label: "Personal", color: "#0f172a" }
};

function getCalCatColor(cat) {
    return (CAL_CATEGORY_META[cat] && CAL_CATEGORY_META[cat].color) || "#2563eb";
}

function getCalCatLabel(cat) {
    return (CAL_CATEGORY_META[cat] && CAL_CATEGORY_META[cat].label) || "Work & Deals";
}

function getCalendarEventsForScope(user) {
    if (!user) return [];
    const dashSel = document.getElementById("dashEmployeeFilter");
    const scope = canViewReports(user.role) && dashSel ? dashSel.value : user.id;
    return (state.calendarEvents || []).filter(ev => {
        if (scope === "ALL") return ev.category !== "PERSONAL" || ev.userId === user.id;
        return ev.userId === scope || (ev.shared && ev.category !== "PERSONAL");
    });
}

function parseISODate(iso) {
    const p = String(iso || "").split("-");
    return new Date(Number(p[0] || 2026), Number(p[1] || 1) - 1, Number(p[2] || 1));
}

function eventMatchesDateISO(ev, targetISO) {
    const sISO = ev.startDate;
    const eISO = ev.endDate || ev.startDate;
    if (!sISO) return false;
    if (targetISO >= sISO && targetISO <= eISO) return true;
    if (!ev.repeat || ev.repeat === "NONE" || targetISO < sISO) return false;

    const startD = parseISODate(sISO);
    const targetD = parseISODate(targetISO);
    if (ev.repeat === "DAILY") return targetD >= startD;
    if (ev.repeat === "WEEKLY") return targetD.getDay() === startD.getDay();
    if (ev.repeat === "MONTHLY") return targetD.getDate() === startD.getDate();
    return false;
}

function getUnifiedCalendarItemsForDate(iso) {
    const user = getCurrentUser();
    if (!user) return [];
    const enabled = state.calEnabledCategories || { WORK: true, MEETING: true, DEADLINE: true, PERSONAL: true };
    const q = (state.calSearchQuery || "").trim().toLowerCase();
    const out = [];

    // 1. Custom Calendar Events
    getCalendarEventsForScope(user).forEach(ev => {
        if (!enabled[ev.category]) return;
        if (!eventMatchesDateISO(ev, iso)) return;
        out.push({
            kind: "EVENT",
            id: ev.id,
            title: ev.title,
            category: ev.category || "WORK",
            date: iso,
            startTime: ev.allDay ? "" : (ev.startTime || "10:00"),
            endTime: ev.allDay ? "" : (ev.endTime || "11:00"),
            allDay: Boolean(ev.allDay),
            location: ev.location || "",
            notes: ev.notes || "",
            repeat: ev.repeat || "NONE",
            canEdit: ev.userId === user.id || isExecutiveRole(user.role)
        });
    });

    // 2. Work Tasks (Planned Start & Due Dates)
    const tasks = getDashboardScopedTasks();
    tasks.forEach(t => {
        if (t.plannedDate === iso && enabled.WORK) {
            out.push({
                kind: "TASK",
                id: t.id,
                title: t.title,
                category: "WORK",
                date: iso,
                startTime: t.timeSlotStart || "10:00",
                endTime: t.timeSlotEnd || "11:30",
                allDay: false,
                location: `${t.client || t.borrower} · ${t.dealType || t.desk}`,
                notes: t.description || "",
                status: t.status
            });
        }
        if (t.dueDate === iso && t.dueDate !== t.plannedDate && enabled.DEADLINE) {
            out.push({
                kind: "TASK",
                id: t.id,
                title: `Due: ${t.title}`,
                category: "DEADLINE",
                date: iso,
                startTime: t.dueTime || "18:00",
                endTime: t.dueTime || "18:30",
                allDay: false,
                location: `${t.client || t.borrower}`,
                notes: t.description || "",
                status: t.status
            });
        }
    });

    // 3. Legacy Plan Items
    const dashSel = document.getElementById("dashEmployeeFilter");
    const scope = canViewReports(user.role) && dashSel ? dashSel.value : user.id;
    (state.planItems || [])
        .filter(p => p.date === iso && (scope === "ALL" || p.userId === scope))
        .forEach(p => {
            if (!enabled.PERSONAL) return;
            out.push({
                kind: "PLAN",
                id: p.id,
                title: p.title,
                category: "PERSONAL",
                date: iso,
                startTime: "",
                endTime: "",
                allDay: true,
                location: p.desk || "Personal",
                notes: ""
            });
        });

    const filtered = q
        ? out.filter(item =>
            (item.title || "").toLowerCase().includes(q) ||
            (item.location || "").toLowerCase().includes(q)
        )
        : out;

    return filtered.sort((a, b) => {
        if (a.allDay && !b.allDay) return -1;
        if (!a.allDay && b.allDay) return 1;
        return (a.startTime || "").localeCompare(b.startTime || "");
    });
}

function getUnifiedCalendarItemsForRange(startISO, endISO) {
    const items = [];
    let cur = parseISODate(startISO);
    const end = parseISODate(endISO);
    while (cur <= end) {
        const iso = toISODate(cur);
        getUnifiedCalendarItemsForDate(iso).forEach(ev => items.push(ev));
        cur.setDate(cur.getDate() + 1);
    }
    return items;
}

function setAppleCalView(view) {
    state.appleCalView = view;
    renderAppleCalendar();
}

function shiftAppleCalendar(delta) {
    const sel = parseISODate(state.selectedDate || toISODate(new Date()));
    if (state.appleCalView === "DAY") {
        sel.setDate(sel.getDate() + delta);
        state.selectedDate = toISODate(sel);
        state.calYear = sel.getFullYear();
        state.calMonth = sel.getMonth();
    } else if (state.appleCalView === "WEEK") {
        sel.setDate(sel.getDate() + delta * 7);
        state.selectedDate = toISODate(sel);
        state.calYear = sel.getFullYear();
        state.calMonth = sel.getMonth();
    } else if (state.appleCalView === "YEAR") {
        state.calYear += delta;
    } else {
        state.calMonth += delta;
        if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
        else if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
    }
    renderAppleCalendar();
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
    renderAppleCalendar();
}

function goToToday() {
    const now = new Date();
    state.calYear = now.getFullYear();
    state.calMonth = now.getMonth();
    state.selectedDate = toISODate(now);
    renderAppleCalendar();
}

function selectCalendarDate(isoDate) {
    state.selectedDate = isoDate;
    const d = parseISODate(isoDate);
    state.calYear = d.getFullYear();
    state.calMonth = d.getMonth();
    renderAppleCalendar();
}

function toggleCalCategoryFilter(cat) {
    state.calEnabledCategories[cat] = !state.calEnabledCategories[cat];
    renderAppleCalendar();
}

function handleCalSearch(val) {
    state.calSearchQuery = val || "";
    renderAppleCalendar();
}

function getAppleCalHeaderTitle() {
    const sel = parseISODate(state.selectedDate || toISODate(new Date()));
    if (state.appleCalView === "YEAR") return String(state.calYear);
    if (state.appleCalView === "DAY") {
        return sel.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }
    if (state.appleCalView === "WEEK") {
        const sun = new Date(sel);
        sun.setDate(sel.getDate() - sel.getDay());
        const sat = new Date(sun);
        sat.setDate(sun.getDate() + 6);
        const sLabel = sun.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
        const eLabel = sat.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
        return `${sLabel} – ${eLabel}`;
    }
    return new Date(state.calYear, state.calMonth, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

function buildMiniMonthCellsHTML(year, month, clickableJumpMonth) {
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const todayISO = toISODate(new Date());
    const cells = [];

    for (let i = firstDayIdx - 1; i >= 0; i--) {
        const d = new Date(year, month - 1, daysInPrev - i);
        cells.push({ iso: toISODate(d), num: d.getDate(), other: true });
    }
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push({ iso: toISODate(new Date(year, month, d)), num: d, other: false });
    }
    let nextD = 1;
    while (cells.length < 42) {
        const d = new Date(year, month + 1, nextD++);
        cells.push({ iso: toISODate(d), num: d.getDate(), other: true });
    }

    const dows = ["S", "M", "T", "W", "T", "F", "S"].map(d => `<div class="apple-mini-dow">${d}</div>`).join("");
    const dayHTML = cells.map(c => {
        const hasEvents = !c.other && getUnifiedCalendarItemsForDate(c.iso).length > 0;
        const cls = [
            "apple-mini-day",
            c.other ? "other" : "",
            c.iso === todayISO ? "today" : "",
            c.iso === state.selectedDate ? "selected" : ""
        ].filter(Boolean).join(" ");
        const clickHandler = clickableJumpMonth
            ? `event.stopPropagation(); state.selectedDate='${c.iso}'; state.calYear=${year}; state.calMonth=${month}; setAppleCalView('DAY');`
            : `selectCalendarDate('${c.iso}')`;
        return `<div class="${cls}" onclick="${clickHandler}">${c.num}${hasEvents ? `<span class="apple-mini-dot"></span>` : ""}</div>`;
    }).join("");

    return `<div class="apple-mini-grid">${dows}${dayHTML}</div>`;
}

function handleCalendarItemClick(event, kind, id) {
    if (event) event.stopPropagation();
    if (kind === "EVENT") {
        openCalendarEventModal(id);
    } else if (kind === "TASK") {
        openTaskIframeModal(id);
    } else if (kind === "PLAN") {
        if (confirm("Remove this personal reminder from Calendar?")) {
            deletePlanItem(id);
        }
    }
}

function renderAppleMonthView() {
    const year = state.calYear;
    const month = state.calMonth;
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const todayISO = toISODate(new Date());

    const cells = [];
    for (let i = firstDayIdx - 1; i >= 0; i--) {
        const d = new Date(year, month - 1, daysInPrev - i);
        cells.push({ iso: toISODate(d), num: d.getDate(), other: true, dayOfWeek: d.getDay() });
    }
    for (let d = 1; d <= daysInMonth; d++) {
        const dt = new Date(year, month, d);
        cells.push({ iso: toISODate(dt), num: d, other: false, dayOfWeek: dt.getDay() });
    }
    let nextD = 1;
    while (cells.length < 42) {
        const d = new Date(year, month + 1, nextD++);
        cells.push({ iso: toISODate(d), num: d.getDate(), other: true, dayOfWeek: d.getDay() });
    }

    const dowRow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
        .map(d => `<div class="apple-month-dow">${d}</div>`).join("");

    const cellsHTML = cells.map(c => {
        const items = getUnifiedCalendarItemsForDate(c.iso);
        const pills = items.slice(0, 3).map(item => `
          <div class="apple-ev-pill apple-ev-${item.category}"
               onclick="handleCalendarItemClick(event, '${item.kind}', '${item.id}')"
               title="${escapeHTML(item.title)}${item.startTime ? ' (' + item.startTime + ')' : ''}">
            ${item.startTime && !item.allDay ? `<strong>${escapeHTML(item.startTime)}</strong> ` : ""}${escapeHTML(item.title)}
          </div>
        `).join("");
        const more = items.length > 3
            ? `<div style="font-size:0.65rem; font-weight:700; color:var(--text-tertiary); padding-left:2px;">+${items.length - 3} more</div>`
            : "";

        const cls = [
            "apple-month-cell",
            (c.dayOfWeek === 0 || c.dayOfWeek === 6) ? "weekend" : "",
            c.other ? "other" : "",
            c.iso === state.selectedDate ? "selected" : ""
        ].filter(Boolean).join(" ");

        return `
          <div class="${cls}" onclick="selectCalendarDate('${c.iso}')" ondblclick="openCalendarEventModal(null, '${c.iso}')">
            <div class="apple-month-cell-head">
              <button type="button" class="apple-cell-add-btn" onclick="event.stopPropagation(); openCalendarEventModal(null, '${c.iso}')" title="Add event on ${c.iso}">+</button>
              <span class="apple-day-badge ${c.iso === todayISO ? 'today' : ''}">${c.num}</span>
            </div>
            ${pills}
            ${more}
          </div>
        `;
    }).join("");

    return `
      <div class="apple-month-dow-row">${dowRow}</div>
      <div class="apple-month-grid">${cellsHTML}</div>
    `;
}

function renderAppleWeekOrDayView(isDay) {
    const sel = parseISODate(state.selectedDate || toISODate(new Date()));
    const todayISO = toISODate(new Date());
    const nowHour = new Date().getHours();
    const dates = [];
    if (isDay) {
        dates.push(new Date(sel));
    } else {
        const sun = new Date(sel);
        sun.setDate(sel.getDate() - sel.getDay());
        for (let i = 0; i < 7; i++) {
            const d = new Date(sun);
            d.setDate(sun.getDate() + i);
            dates.push(d);
        }
    }

    const headCols = dates.map(d => {
        const iso = toISODate(d);
        const dow = d.toLocaleDateString("en-IN", { weekday: "short" });
        return `<div class="apple-week-col-hdr ${iso === todayISO ? 'today' : ''}" onclick="selectCalendarDate('${iso}')" style="cursor:pointer;">${dow}<span class="day-circle">${d.getDate()}</span></div>`;
    }).join("");

    const allDayCols = dates.map(d => {
        const iso = toISODate(d);
        const allDayItems = getUnifiedCalendarItemsForDate(iso).filter(it => it.allDay);
        return `
          <div class="apple-hour-slot" onclick="openCalendarEventModal(null, '${iso}')">
            ${allDayItems.map(item => `
              <div class="apple-ev-pill apple-ev-${item.category}" onclick="handleCalendarItemClick(event, '${item.kind}', '${item.id}')">${escapeHTML(item.title)}</div>
            `).join("")}
          </div>
        `;
    }).join("");

    const hours = [];
    for (let h = 7; h <= 21; h++) hours.push(h);

    const rowsHTML = hours.map(h => {
        const hPad = String(h).padStart(2, "0");
        const slotCols = dates.map(d => {
            const iso = toISODate(d);
            const items = getUnifiedCalendarItemsForDate(iso).filter(it => !it.allDay && String(it.startTime || "10:00").startsWith(hPad + ":"));
            const nowLine = iso === todayISO && h === nowHour ? `<div class="apple-now-line"></div>` : "";
            return `
              <div class="apple-hour-slot" onclick="openCalendarEventModal(null, '${iso}', '${hPad}:00')">
                ${nowLine}
                ${items.map(item => `
                  <div class="apple-ev-pill apple-ev-${item.category}" onclick="handleCalendarItemClick(event, '${item.kind}', '${item.id}')" title="${escapeHTML(item.title)}">
                    <strong>${escapeHTML(item.startTime)}</strong> ${escapeHTML(item.title)}
                  </div>
                `).join("")}
              </div>
            `;
        }).join("");

        return `
          <div class="${isDay ? 'apple-day-hour-row' : 'apple-hour-row'}">
            <div class="apple-hour-label">${hPad}:00</div>
            ${slotCols}
          </div>
        `;
    }).join("");

    return `
      <div class="apple-week-wrap">
        <div class="${isDay ? '' : 'apple-week-table'}">
          <div class="${isDay ? 'apple-day-head' : 'apple-week-head'}">
            <div class="apple-hour-label" style="padding:0.5rem 0.4rem;">GMT+5:30</div>
            ${headCols}
          </div>
          <div class="${isDay ? 'apple-day-hour-row' : 'apple-allday-row'}">
            <div class="apple-hour-label">all-day</div>
            ${allDayCols}
          </div>
          ${rowsHTML}
        </div>
      </div>
    `;
}

function renderAppleYearView() {
    const months = [];
    for (let m = 0; m < 12; m++) {
        const label = new Date(state.calYear, m, 1).toLocaleDateString("en-IN", { month: "long" });
        months.push(`
          <div class="apple-year-month-card" onclick="state.calMonth=${m}; setAppleCalView('MONTH');">
            <div class="apple-year-month-title">${label}</div>
            ${buildMiniMonthCellsHTML(state.calYear, m, true)}
          </div>
        `);
    }
    return `<div class="apple-year-grid">${months.join("")}</div>`;
}

function renderAppleCalendar() {
    const root = document.getElementById("appleCalendarApp");
    if (!root) return;

    const selectedItems = getUnifiedCalendarItemsForDate(state.selectedDate);
    const miniMonthLabel = new Date(state.calYear, state.calMonth, 1).toLocaleDateString("en-IN", { month: "short", year: "numeric" });

    let stageHTML = "";
    if (state.appleCalView === "DAY") stageHTML = renderAppleWeekOrDayView(true);
    else if (state.appleCalView === "WEEK") stageHTML = renderAppleWeekOrDayView(false);
    else if (state.appleCalView === "YEAR") stageHTML = renderAppleYearView();
    else stageHTML = renderAppleMonthView();

    const catKeys = ["WORK", "MEETING", "DEADLINE", "PERSONAL"];
    const catListHTML = catKeys.map(k => {
        const meta = CAL_CATEGORY_META[k];
        const on = state.calEnabledCategories[k] !== false;
        return `
          <div class="apple-cal-cat-item" onclick="toggleCalCategoryFilter('${k}')">
            <div class="apple-cal-cat-left">
              <span class="apple-cat-check" style="background:${on ? meta.color : '#cbd5e1'};">${on ? "✓" : ""}</span>
              <span>${meta.label}</span>
            </div>
          </div>
        `;
    }).join("");

    const agendaHTML = selectedItems.length === 0
        ? `<div style="font-size:0.74rem; color:var(--text-tertiary);">No events on this day.</div>`
        : selectedItems.map(item => `
            <div class="apple-agenda-item" style="border-left-color:${getCalCatColor(item.category)};" onclick="handleCalendarItemClick(event, '${item.kind}', '${item.id}')">
              <div style="font-weight:600; color:var(--text-primary);">${escapeHTML(item.title)}</div>
              <div style="font-size:0.69rem; color:var(--text-tertiary); margin-top:2px;">
                ${item.allDay ? "All Day" : `${escapeHTML(item.startTime || "")}${item.endTime ? " – " + escapeHTML(item.endTime) : ""}`}
                ${item.location ? " · " + escapeHTML(item.location) : ""}
              </div>
            </div>
          `).join("");

    root.innerHTML = `
      <div class="apple-cal-shell">
        <div class="apple-cal-toolbar">
          <div class="apple-cal-toolbar-left">
            <button type="button" class="btn btn-primary btn-sm" onclick="openCalendarEventModal(null, state.selectedDate)">+ New Event</button>
            <div class="apple-cal-nav-group">
              <button type="button" class="apple-cal-nav-btn" onclick="shiftAppleCalendar(-1)">&lt;</button>
              <button type="button" class="apple-cal-nav-btn" onclick="goToToday()">Today</button>
              <button type="button" class="apple-cal-nav-btn" onclick="shiftAppleCalendar(1)">&gt;</button>
            </div>
            <div class="apple-cal-title">${getAppleCalHeaderTitle()}</div>
          </div>

          <div class="apple-cal-segmented">
            ${["DAY", "WEEK", "MONTH", "YEAR"].map(v => `
              <button type="button" class="apple-seg-btn ${state.appleCalView === v ? 'active' : ''}" onclick="setAppleCalView('${v}')">
                ${v.charAt(0) + v.slice(1).toLowerCase()}
              </button>
            `).join("")}
          </div>

          <input type="text" class="apple-cal-search" value="${escapeHTML(state.calSearchQuery)}" placeholder="Search calendar..." oninput="handleCalSearch(this.value)">
        </div>

        <div class="apple-cal-body">
          <aside class="apple-cal-sidebar">
            <div class="apple-mini-cal">
              <div class="apple-mini-head">
                <span>${miniMonthLabel}</span>
                <div style="display:flex; gap:0.2rem;">
                  <button type="button" class="btn btn-ghost btn-xs" onclick="shiftCalendarMonth(-1)">&lt;</button>
                  <button type="button" class="btn btn-ghost btn-xs" onclick="shiftCalendarMonth(1)">&gt;</button>
                </div>
              </div>
              ${buildMiniMonthCellsHTML(state.calYear, state.calMonth, false)}
            </div>

            <div>
              <div class="apple-cal-section-title">My Calendars</div>
              ${catListHTML}
            </div>

            <div class="apple-agenda-card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                <strong style="font-size:0.75rem; color:var(--text-primary);">${formatDisplayDate(state.selectedDate)}</strong>
                <button type="button" class="btn btn-secondary btn-xs" onclick="openCalendarEventModal(null, state.selectedDate)">+ Add</button>
              </div>
              ${agendaHTML}
            </div>
          </aside>

          <div class="apple-cal-stage">
            ${stageHTML}
          </div>
        </div>
      </div>
    `;
}

function renderCalendarGrid() { renderAppleCalendar(); }
function renderDayPlanner() { renderAppleCalendar(); }

function toggleCalEventAllDay() {
    const allDay = document.getElementById("calEvAllDay").checked;
    document.getElementById("calEvStartTimeWrap").style.display = allDay ? "none" : "block";
    document.getElementById("calEvEndTimeWrap").style.display = allDay ? "none" : "block";
}

function openCalendarEventModal(editId, prefillDate, prefillHour) {
    const modal = document.getElementById("modalCalEvent");
    if (!modal) return;
    const titleEl = document.getElementById("calEvModalTitle");
    const saveBtn = document.getElementById("btnSaveCalEv");
    const delBtn = document.getElementById("btnDeleteCalEv");
    const taskWrap = document.getElementById("calEvCreateTaskWrap");

    if (editId) {
        const ev = (state.calendarEvents || []).find(x => x.id === editId);
        if (!ev) return;
        document.getElementById("calEvEditId").value = ev.id;
        document.getElementById("calEvTitle").value = ev.title || "";
        document.getElementById("calEvCategory").value = ev.category || "WORK";
        document.getElementById("calEvAllDay").checked = Boolean(ev.allDay);
        document.getElementById("calEvStartDate").value = ev.startDate || toISODate(new Date());
        document.getElementById("calEvEndDate").value = ev.endDate || ev.startDate || toISODate(new Date());
        document.getElementById("calEvStartTime").value = ev.startTime || "10:00";
        document.getElementById("calEvEndTime").value = ev.endTime || "11:00";
        document.getElementById("calEvRepeat").value = ev.repeat || "NONE";
        document.getElementById("calEvAlert").value = ev.alert || "15M";
        document.getElementById("calEvLocation").value = ev.location || "";
        document.getElementById("calEvNotes").value = ev.notes || "";
        if (titleEl) titleEl.textContent = "Edit Calendar Event";
        if (saveBtn) saveBtn.textContent = "Save Changes";
        if (delBtn) delBtn.classList.remove("hidden");
        if (taskWrap) taskWrap.classList.add("hidden");
    } else {
        const d = prefillDate || state.selectedDate || toISODate(new Date());
        const st = prefillHour || "10:00";
        const endH = String(Math.min(23, Number(st.split(":")[0]) + 1)).padStart(2, "0") + ":00";
        document.getElementById("calEventForm").reset();
        document.getElementById("calEvEditId").value = "";
        document.getElementById("calEvCategory").value = "WORK";
        document.getElementById("calEvAllDay").checked = false;
        document.getElementById("calEvStartDate").value = d;
        document.getElementById("calEvEndDate").value = d;
        document.getElementById("calEvStartTime").value = st;
        document.getElementById("calEvEndTime").value = endH;
        document.getElementById("calEvRepeat").value = "NONE";
        document.getElementById("calEvAlert").value = "15M";
        document.getElementById("calEvAlsoTask").checked = false;
        if (titleEl) titleEl.textContent = "New Calendar Event";
        if (saveBtn) saveBtn.textContent = "Add Event";
        if (delBtn) delBtn.classList.add("hidden");
        if (taskWrap) taskWrap.classList.remove("hidden");
    }
    toggleCalEventAllDay();
    modal.classList.add("active");
}

function handleCalendarEventSubmit(e) {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) return;
    const editId = document.getElementById("calEvEditId").value;
    const title = document.getElementById("calEvTitle").value.trim();
    const category = document.getElementById("calEvCategory").value;
    const allDay = document.getElementById("calEvAllDay").checked;
    const startDate = document.getElementById("calEvStartDate").value;
    const endDate = document.getElementById("calEvEndDate").value || startDate;
    const startTime = document.getElementById("calEvStartTime").value || "10:00";
    const endTime = document.getElementById("calEvEndTime").value || "11:00";
    const repeat = document.getElementById("calEvRepeat").value;
    const alert = document.getElementById("calEvAlert").value;
    const location = document.getElementById("calEvLocation").value.trim();
    const notes = document.getElementById("calEvNotes").value.trim();
    const alsoTask = document.getElementById("calEvAlsoTask").checked;
    if (!title) return;

    if (editId) {
        const existing = (state.calendarEvents || []).find(x => x.id === editId);
        if (existing) {
            existing.title = title;
            existing.category = category;
            existing.allDay = allDay;
            existing.startDate = startDate;
            existing.endDate = endDate;
            existing.startTime = startTime;
            existing.endTime = endTime;
            existing.repeat = repeat;
            existing.alert = alert;
            existing.location = location;
            existing.notes = notes;
            existing.shared = category !== "PERSONAL" && isExecutiveRole(user.role);
        }
        showToast("Calendar event updated");
    } else {
        const newEv = {
            id: "CAL-" + Date.now().toString().slice(-4),
            userId: user.id,
            title,
            category,
            startDate,
            endDate,
            startTime,
            endTime,
            allDay,
            repeat,
            alert,
            location,
            notes,
            shared: category !== "PERSONAL" && isExecutiveRole(user.role)
        };
        state.calendarEvents.unshift(newEv);

        if (alsoTask) {
            state.tasks.unshift(normalizeTaskRecord({
                id: "TSK-" + Math.floor(100 + Math.random() * 900),
                client: location || "Calendar Schedule",
                borrower: location || "Calendar Schedule",
                dealType: getCalCatLabel(category),
                title,
                desk: user.desk || "Investment Banking",
                priority: category === "DEADLINE" ? "High" : "Medium",
                status: "YET_TO_START",
                assigneeId: user.id,
                plannedDate: startDate,
                dueDate: endDate,
                dueTime: endTime,
                timeSlotStart: startTime,
                timeSlotEnd: endTime,
                estimatedSeconds: 2 * 3600,
                timeSpentSeconds: 0,
                description: notes || `Scheduled via Calendar (${startDate})`,
                isTimerRunning: false
            }));
        }
        showToast("Event added to Calendar");
    }

    state.selectedDate = startDate;
    const dt = parseISODate(startDate);
    state.calYear = dt.getFullYear();
    state.calMonth = dt.getMonth();

    closeModal("modalCalEvent");
    renderAll();
}

function deleteCurrentCalendarEvent() {
    const editId = document.getElementById("calEvEditId").value;
    if (!editId) return;
    state.calendarEvents = (state.calendarEvents || []).filter(e => e.id !== editId);
    closeModal("modalCalEvent");
    showToast("Calendar event removed");
    renderAll();
}

function deletePlanItem(planId) {
    state.planItems = state.planItems.filter(p => p.id !== planId);
    renderAll();
}

/* --- TAB 2: TASKS & WORKSTREAMS (EXPANDABLE LIST, EXCEL SHEET, EMPLOYEE & PRIORITY) --- */
function setTaskGroupMode(mode) {
    const user = getCurrentUser();
    if (mode === "GRID") mode = "LIST";
    if (mode === "EMPLOYEE" && !canViewReports(user.role)) mode = "LIST";
    if (mode === "SHEET" && !isExecutiveRole(user.role)) mode = "LIST";
    state.taskGroupMode = mode;
    const gBtn = document.getElementById("btnGroupGrid");
    const sBtn = document.getElementById("btnGroupSheet");
    const eBtn = document.getElementById("btnGroupEmployee");
    const cBtn = document.getElementById("btnGroupClient");
    const pBtn = document.getElementById("btnGroupPriority");
    if (gBtn) gBtn.classList.toggle("active", mode === "LIST");
    if (sBtn) sBtn.classList.toggle("active", mode === "SHEET");
    if (eBtn) eBtn.classList.toggle("active", mode === "EMPLOYEE");
    if (cBtn) cBtn.classList.toggle("active", mode === "CLIENT");
    if (pBtn) pBtn.classList.toggle("active", mode === "PRIORITY");
    renderDealsTab();
}

function toggleTaskExpand(taskId) {
    state.expandedTaskIds[taskId] = !state.expandedTaskIds[taskId];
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
    renderDeletedTasksBar();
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
            (t.title || "").toLowerCase().includes(q) ||
            (t.borrower || "").toLowerCase().includes(q) ||
            (t.client || "").toLowerCase().includes(q) ||
            (t.dealType || "").toLowerCase().includes(q) ||
            (t.subTopic || "").toLowerCase().includes(q) ||
            (t.description || "").toLowerCase().includes(q)
        );
    }

    if (state.taskGroupMode === "SHEET" && isExecutiveRole(user.role)) {
        groupedEl.classList.add("hidden");
        empty.classList.add("hidden");
        grid.classList.remove("hidden");
        grid.innerHTML = createExcelSheetListHTML(filtered);
        return;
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
                    <div class="task-list-container">${createTaskListTableHTML(list)}</div>
                </div>
            `;
        }).join("");
        return;
    }

    if (state.taskGroupMode === "CLIENT") {
        grid.classList.add("hidden");
        groupedEl.classList.remove("hidden");

        const byClient = {};
        filtered.forEach(t => {
            const rawName = (t.client || t.borrower || "General Client").trim();
            const key = rawName.toLowerCase();
            if (!byClient[key]) byClient[key] = { name: rawName, tasks: [] };
            byClient[key].tasks.push(t);
        });

        const sortedKeys = Object.keys(byClient).sort((a, b) =>
            byClient[a].name.localeCompare(byClient[b].name)
        );

        groupedEl.innerHTML = sortedKeys.map(key => {
            const group = byClient[key];
            const list = group.tasks;
            const ongoing = list.filter(x => x.status === "IN_PROGRESS").length;
            const yet = list.filter(x => x.status === "YET_TO_START").length;
            const comp = list.filter(x => x.status === "COMPLETED").length;
            const dealTypes = [...new Set(list.map(x => x.dealType || x.desk).filter(Boolean))];
            const initials = group.name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "CL";

            return `
                <div class="group-section">
                    <div class="group-header">
                        <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                            <div class="avatar-chip">${escapeHTML(initials)}</div>
                            <div>
                                <strong style="font-size:0.9rem; color:var(--navy-900);">${escapeHTML(group.name)}</strong>
                                <span style="font-size:0.74rem; color:var(--text-muted); margin-left:0.45rem;">${list.length} Task(s)</span>
                                ${dealTypes.slice(0, 3).map(dt => `<span class="task-category" style="margin-left:0.35rem;">${escapeHTML(dt)}</span>`).join("")}
                            </div>
                        </div>
                        <div style="display:flex; gap:0.45rem; font-size:0.74rem; font-weight:700; flex-wrap:wrap;">
                            <span class="pill-status pill-inprogress">Ongoing: ${ongoing}</span>
                            <span class="pill-status pill-yettostart">Yet to Start: ${yet}</span>
                            <span class="pill-status pill-completed">Completed: ${comp}</span>
                        </div>
                    </div>
                    <div class="task-list-container">${createTaskListTableHTML(list)}</div>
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
                    <div class="task-list-container">${createTaskListTableHTML(list)}</div>
                </div>
            `;
        }).join("");
        return;
    }

    groupedEl.classList.add("hidden");
    grid.classList.remove("hidden");
    grid.innerHTML = createTaskListTableHTML(filtered);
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

    renderTimetableCapacityPanel();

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
                                <th style="${dh.isToday ? 'background:#eff6ff; color:#1d4ed8;' : ''}">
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
                                            <td style="${dh.isToday ? 'background:#f8fafc;' : ''}">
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
                            <th style="${dh.isToday ? 'background:#eff6ff; color:#1d4ed8;' : ''}">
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
                                <td style="min-height:220px; ${dh.isToday ? 'background:#f8fafc;' : ''}">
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

function getTaskStatusBadgeHTML(status) {
    if (status === "COMPLETED") return '<span class="pill-status pill-completed">Completed</span>';
    if (status === "YET_TO_START") return '<span class="pill-status pill-yettostart">Yet to Start</span>';
    if (status === "PENDING_EXTENSION") return '<span class="pill-status pill-pending">Extension Pending</span>';
    if (status === "BACKLOG") return '<span class="pill-status pill-approved">Open Backlog</span>';
    return '<span class="pill-status pill-inprogress">In Process</span>';
}

function createTaskExpandRowHTML(t, user, emp, isMine, colSpan) {
    const est = t.estimatedSeconds || 3600;
    const spent = t.timeSpentSeconds || 0;
    const pct = Math.min(100, Math.round((spent / est) * 100));
    const statusColor = pct < 85 ? "status-green" : pct <= 100 ? "status-amber" : "status-red";
    const isOvertime = spent > est;
    const overTimeStr = isOvertime ? formatHoursMinutes(spent - est) : null;
    const followUps = Array.isArray(t.followUps) ? t.followUps : [];

    return `
<tr class="task-expand-row">
  <td colspan="${colSpan}">
    <div class="task-expand-box">
      <div class="task-expand-grid">
        <div>
          <div class="task-expand-meta">
            <div class="task-expand-meta-item">
              <div class="task-expand-meta-label">Client / Deal</div>
              <div class="task-expand-meta-val">${escapeHTML(t.client || t.borrower)}</div>
            </div>
            <div class="task-expand-meta-item">
              <div class="task-expand-meta-label">Deal Type</div>
              <div class="task-expand-meta-val">${escapeHTML(t.dealType || t.desk)}</div>
            </div>
            <div class="task-expand-meta-item">
              <div class="task-expand-meta-label">Planned / Due</div>
              <div class="task-expand-meta-val">${formatDisplayDate(t.plannedDate)} ${t.timeSlotStart || ""} → ${formatDisplayDate(t.dueDate)} ${t.dueTime || ""}</div>
            </div>
          </div>

          <div style="font-size:0.81rem; color:var(--text-secondary); line-height:1.5; margin-bottom:0.6rem;">
            <strong style="color:var(--text-primary);">Scope / Action Item:</strong> ${escapeHTML(t.description || "No description provided.")}
          </div>
          ${t.currentActivity ? `
            <div style="font-size:0.78rem; color:var(--text-primary); background:#eff6ff; border:1px solid var(--accent-border); border-left:3px solid var(--accent); border-radius:4px; padding:0.45rem 0.65rem; margin-bottom:0.6rem;">
              <strong style="color:var(--accent-hover);">Doing Right Now:</strong> ${escapeHTML(t.currentActivity)}
              ${t.activityUpdatedAt ? `<span style="font-size:0.69rem; color:var(--text-tertiary); margin-left:0.45rem;">(Updated ${escapeHTML(t.activityUpdatedAt)})</span>` : ""}
            </div>
          ` : ""}
          ${t.reasoning ? `
            <div style="font-size:0.78rem; color:var(--text-secondary); background:var(--surface-muted); border:1px solid var(--border-subtle); border-radius:4px; padding:0.45rem 0.65rem; margin-bottom:0.6rem;">
              <strong>Reasoning / Why Open:</strong> ${escapeHTML(t.reasoning)}
            </div>
          ` : ""}

          <div class="task-inline-followups">
            <div style="font-size:0.73rem; font-weight:700; color:var(--text-primary); margin-bottom:0.4rem;">
              Dated Action Updates (${followUps.length})
            </div>
            ${followUps.slice(0, 3).map(f => `
              <div class="task-followup-chip">
                <strong>${escapeHTML(f.date)}</strong> · <span style="font-weight:600;">${escapeHTML(f.status || "Open")}</span> — ${escapeHTML(f.note)}
              </div>
            `).join("") || `<div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:0.45rem;">No follow-up notes yet.</div>`}
            <form onsubmit="addQuickFollowUp(event, '${t.id}')" style="display:flex; gap:0.4rem; margin-top:0.45rem; flex-wrap:wrap;">
              <input type="text" id="quickFu-${t.id}" class="excel-cell-input" style="flex:1; min-width:200px;" required placeholder="Add quick dated follow-up note...">
              <button type="submit" class="btn btn-secondary btn-sm">Add Update</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="openTaskIframeModal('${t.id}')">${uiIcon("external", 12)} Open Full Detail (Iframe)</button>
            </form>
          </div>
        </div>

        <div>
          <div class="variance-container" style="margin-bottom:0.75rem;">
            <div class="variance-meta">
              <span>Target: <strong>${formatHoursMinutes(est)}</strong></span>
              <span id="ratio-exp-${t.id}">${pct}% Consumed</span>
            </div>
            <div class="variance-progress">
              <div id="bar-exp-${t.id}" class="variance-bar ${statusColor}" style="width:${pct}%;"></div>
            </div>
            <div id="vartext-${t.id}" class="variance-status-text ${pct < 85 ? 'green' : pct <= 100 ? 'amber' : 'red'}">
              ${isOvertime
                ? `<span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("alert", 12)} Exceeded (+${overTimeStr} overrun)</span>`
                : pct >= 85
                    ? `<span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("zap", 12)} Approaching Target</span>`
                    : `<span style="display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("check", 12)} Within Target</span>`}
              <span class="text-mono" id="stopwatch-exp-${t.id}" style="font-weight:700;">${formatStopwatch(spent)}</span>
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.75rem;">
            <div class="avatar-chip">${escapeHTML(emp.initials)}</div>
            <div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--text-primary); display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
                <span>${escapeHTML(emp.name)}</span>
                ${renderPresenceBadge(emp.presenceStatus)}
              </div>
              <div style="font-size:0.7rem; color:var(--text-muted);">${formatRoleLabel(emp.role)} · ${escapeHTML(t.desk)}</div>
            </div>
          </div>

          <div class="action-row" style="flex-wrap:wrap;">
            ${renderTaskCardButtons(t, isMine, user.role)}
          </div>
        </div>
      </div>
    </div>
  </td>
</tr>
    `;
}

function createTaskListTableHTML(tasks) {
    const user = getCurrentUser();
    return `
<div class="task-list-wrap">
  <table class="task-list-table">
    <colgroup>
      <col style="width:42px;">
      <col style="width:130px;">
      <col style="width:125px;">
      <col style="width:230px;">
      <col style="width:148px;">
      <col style="width:82px;">
      <col style="width:118px;">
      <col style="width:112px;">
      <col style="width:115px;">
      <col style="width:152px;">
    </colgroup>
    <thead>
      <tr>
        <th style="text-align:center;"></th>
        <th>Client</th>
        <th>Deal Type</th>
        <th>Task / Action Item</th>
        <th>Owner</th>
        <th>Priority</th>
        <th>Timeline</th>
        <th>Logged / Target</th>
        <th>Status</th>
        <th class="col-actions">Actions</th>
      </tr>
    </thead>
    <tbody>
      ${tasks.map(t => {
        const emp = getUserById(t.assigneeId);
        const isMine = user.id === t.assigneeId;
        const isExpanded = Boolean(state.expandedTaskIds[t.id]);
        const est = t.estimatedSeconds || 3600;
        const spent = t.timeSpentSeconds || 0;
        const pct = Math.min(100, Math.round((spent / est) * 100));
        const barCls = pct < 85 ? "status-green" : pct <= 100 ? "status-amber" : "status-red";
        const statusBadge = getTaskStatusBadgeHTML(t.status);

        return `
          <tr class="task-list-row ${isExpanded ? 'is-expanded' : ''}">
            <td style="text-align:center;">
              <button type="button" class="task-expand-btn" onclick="toggleTaskExpand('${t.id}')" title="${isExpanded ? 'Collapse details' : 'Expand details'}">
                ${isExpanded ? uiIcon("chevronDown", 13) : uiIcon("chevronRight", 13)}
              </button>
            </td>
            <td>
              <div class="task-list-client" title="${escapeHTML(t.client || t.borrower)}">${escapeHTML(t.client || t.borrower)}</div>
              <div style="font-size:0.68rem; color:var(--text-muted); font-family:ui-monospace,monospace;">${escapeHTML(t.id)}</div>
            </td>
            <td>
              <span class="task-category ${getDeskBadgeClass(t.desk)}" title="${escapeHTML(t.dealType || t.desk)}">${escapeHTML(t.dealType || t.desk)}</span>
            </td>
            <td>
              <div class="task-list-title" title="${escapeHTML(t.title)}">${escapeHTML(t.title)}</div>
              <div class="task-list-sub" title="${escapeHTML(t.subTopic || t.description)}">${escapeHTML(t.subTopic || t.description)}</div>
            </td>
            <td>
              <div class="task-owner-cell">
                <div class="avatar-chip" style="width:24px; height:24px; font-size:0.62rem; background:var(--surface-subtle); color:var(--text-primary); border:1px solid var(--border);">${escapeHTML(emp.initials)}</div>
                <div style="min-width:0; display:flex; align-items:center; gap:0.35rem;">
                  <div class="task-owner-name" title="${escapeHTML(emp.name)}">${escapeHTML(emp.name)}</div>
                  ${renderPresenceDot(emp.presenceStatus)}
                </div>
              </div>
            </td>
            <td><span class="badge-priority ${t.priority}">${t.priority}</span></td>
            <td style="white-space:nowrap; font-size:0.75rem;">
              <div style="font-weight:600;">${formatDisplayDate(t.dueDate)}${t.dueTime ? ` <span style="color:var(--text-tertiary); font-weight:500;">${escapeHTML(t.dueTime)}</span>` : ""}</div>
              <div style="font-size:0.68rem; color:var(--text-tertiary);">Plan: ${formatDisplayDate(t.plannedDate)}${t.timeSlotStart ? ` ${escapeHTML(t.timeSlotStart)}` : ""}</div>
            </td>
            <td>
              <div class="task-row-progress">
                <div class="task-row-progress-meta">
                  <span class="text-mono" id="stopwatch-${t.id}">${formatStopwatch(spent)}</span>
                  <span id="ratio-${t.id}">${pct}%</span>
                </div>
                <div class="variance-progress" style="height:5px;">
                  <div id="bar-${t.id}" class="variance-bar ${barCls}" style="width:${pct}%;"></div>
                </div>
              </div>
            </td>
            <td>${statusBadge}</td>
            <td class="col-actions">
              <div class="task-actions-group">
                ${t.status !== "COMPLETED" && isMine ? `
                  ${t.status === "YET_TO_START"
                    ? `<button class="btn btn-sm btn-primary" onclick="startTask('${t.id}')">${uiIcon("play", 11)} Start</button>`
                    : `<button class="btn btn-sm ${t.isTimerRunning ? 'timer-live' : 'btn-secondary'}" onclick="toggleTimer('${t.id}')" title="${t.isTimerRunning ? 'Pause' : 'Resume'}">${t.isTimerRunning ? uiIcon("pause", 11) : uiIcon("play", 11)}</button>`}
                ` : (t.status === "YET_TO_START" && canAssignTasks(user.role)
                    ? `<button class="btn btn-sm btn-primary" onclick="startTask('${t.id}')" title="Start for Employee">${uiIcon("play", 11)}</button>`
                    : "")}
                <button type="button" class="btn btn-sm btn-secondary" onclick="openTaskIframeModal('${t.id}')" title="Open in detail iframe page">${uiIcon("external", 12)} Detail</button>
                ${isExecutiveRole(user.role)
                    ? `<button type="button" class="btn btn-icon-danger" onclick="deleteTask('${t.id}')" title="Delete task (can undo)" aria-label="Delete task">${uiIcon("trash", 13)}</button>`
                    : ""}
              </div>
            </td>
          </tr>
          ${isExpanded ? createTaskExpandRowHTML(t, user, emp, isMine, 10) : ""}
        `;
      }).join("")}
    </tbody>
  </table>
</div>
    `;
}

function createExcelSheetListHTML(tasks) {
    const user = getCurrentUser();
    if (!isExecutiveRole(user.role)) return createTaskListTableHTML(tasks);

    const activeStaff = state.users.filter(u => u.active);
    const ownerOpts = `<option value="MARKET">Backlog</option>` + activeStaff.map(u =>
        `<option value="${u.id}">${escapeHTML(u.name)} (${formatRoleLabel(u.role)})</option>`
    ).join("");

    return `
<div class="excel-sheet-banner">
  <div>
    <strong>Founder &amp; Manager Action Sheet</strong> · Spreadsheet view structured as <strong>Client | Deal Type | Task</strong> (expand rows or open in Iframe detail page)
  </div>
  <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
    <button type="button" class="btn btn-secondary btn-sm" onclick="openExcelSheetModal()">Bulk Excel Entry</button>
    <button type="button" class="btn btn-secondary btn-sm" onclick="exportExcelSheetCSV()">Export CSV</button>
  </div>
</div>
<div class="task-list-wrap">
  <table class="excel-sheet-table">
    <colgroup>
      <col style="width:40px;">
      <col style="width:42px;">
      <col style="width:130px;">
      <col style="width:125px;">
      <col style="width:240px;">
      <col style="width:130px;">
      <col style="width:210px;">
      <col style="width:88px;">
      <col style="width:115px;">
      <col style="width:142px;">
    </colgroup>
    <thead>
      <tr>
        <th style="text-align:center;">#</th>
        <th style="text-align:center;">Exp</th>
        <th>Client</th>
        <th>Deal Type</th>
        <th>Task / Action Item</th>
        <th>Owner</th>
        <th>Timeline (Due &amp; Time)</th>
        <th>Priority</th>
        <th>Current Status</th>
        <th class="col-actions">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr class="excel-quick-row">
        <td class="excel-row-num">+</td>
        <td style="text-align:center; font-size:0.7rem; color:var(--brand-700); font-weight:700;">NEW</td>
        <td><input type="text" id="quickExcelClient" class="excel-cell-input" placeholder="Client name..."></td>
        <td><input type="text" id="quickExcelDealType" list="dealTypeSuggestions" class="excel-cell-input" placeholder="Deal type (e.g. Florique)"></td>
        <td><input type="text" id="quickExcelTask" class="excel-cell-input" placeholder="Task / Action item..."></td>
        <td>
          <select id="quickExcelOwner" class="excel-cell-input">${ownerOpts}</select>
        </td>
        <td>
          <div style="display:flex; gap:0.3rem; align-items:center;">
            <input type="date" id="quickExcelDue" class="excel-cell-input" value="${getRelativeDateISO(3)}">
            <input type="time" id="quickExcelDueTime" class="excel-cell-input" style="min-width:92px;" value="18:00">
          </div>
        </td>
        <td>
          <select id="quickExcelPriority" class="excel-cell-input">
            <option value="High">High</option>
            <option value="Medium" selected>Medium</option>
            <option value="Low">Low</option>
          </select>
        </td>
        <td colspan="2">
          <button type="button" class="btn btn-primary btn-sm" style="width:100%;" onclick="addQuickExcelRow()">+ Add Sheet Row</button>
        </td>
      </tr>
      ${tasks.map((t, idx) => {
        const emp = getUserById(t.assigneeId);
        const isMine = user.id === t.assigneeId;
        const isExpanded = Boolean(state.expandedTaskIds[t.id]);
        return `
          <tr class="task-list-row ${isExpanded ? 'is-expanded' : ''}">
            <td class="excel-row-num">${idx + 1}</td>
            <td style="text-align:center;">
              <button type="button" class="task-expand-btn" onclick="toggleTaskExpand('${t.id}')" title="${isExpanded ? 'Collapse row' : 'Expand row'}">
                ${isExpanded ? uiIcon("chevronDown", 12) : uiIcon("chevronRight", 12)}
              </button>
            </td>
            <td style="font-weight:700; color:var(--navy-900);">${escapeHTML(t.client || t.borrower)}</td>
            <td><span class="task-category ${getDeskBadgeClass(t.desk)}">${escapeHTML(t.dealType || t.desk)}</span></td>
            <td>
              <div style="font-weight:600;">${escapeHTML(t.title)}</div>
              ${t.subTopic ? `<div style="font-size:0.71rem; color:var(--text-tertiary);">${escapeHTML(t.subTopic)}</div>` : ""}
            </td>
            <td>${escapeHTML(emp.name)}</td>
            <td style="white-space:nowrap;">${formatDisplayDate(t.dueDate)}${t.dueTime ? ` · ${escapeHTML(t.dueTime)}` : ""}</td>
            <td><span class="badge-priority ${t.priority}">${t.priority}</span></td>
            <td>${getTaskStatusBadgeHTML(t.status)}</td>
            <td class="col-actions">
              <div class="task-actions-group">
                ${t.status === "YET_TO_START" ? `<button type="button" class="btn btn-primary btn-sm" onclick="startTask('${t.id}')" title="Start">${uiIcon("play", 11)}</button>` : ""}
                <button type="button" class="btn btn-secondary btn-sm" onclick="openTaskIframeModal('${t.id}')" title="Open full detail">${uiIcon("external", 12)} Detail</button>
                <button type="button" class="btn btn-icon-danger" onclick="deleteTask('${t.id}')" title="Delete row (can undo)" aria-label="Delete task">${uiIcon("trash", 13)}</button>
              </div>
            </td>
          </tr>
          ${isExpanded ? createTaskExpandRowHTML(t, user, emp, isMine, 10) : ""}
        `;
      }).join("")}
    </tbody>
  </table>
</div>
    `;
}

function addQuickFollowUp(e, taskId) {
    e.preventDefault();
    const user = getCurrentUser();
    const task = state.tasks.find(t => t.id === taskId);
    const inp = document.getElementById(`quickFu-${taskId}`);
    if (!task || !inp) return;
    const note = inp.value.trim();
    if (!note) return;
    if (!Array.isArray(task.followUps)) task.followUps = [];
    task.followUps.unshift({
        date: toISODate(new Date()),
        status: formatStatusLabel(task.status),
        note,
        author: user ? user.name : "Team"
    });
    if (task.status === "IN_PROGRESS" || !task.currentActivity) {
        task.currentActivity = note;
        task.activityUpdatedAt = formatNotifTime();
    }
    inp.value = "";
    saveState();
    renderAll();
    showToast("Action update added");
}

function createTaskCardHTML(t) {
    const user = getCurrentUser();
    const emp = getUserById(t.assigneeId);
    const isMine = user.id === t.assigneeId;
    const pct = Math.min(100, Math.round((t.timeSpentSeconds / t.estimatedSeconds) * 100));
    const statusColor = pct < 85 ? "status-green" : pct <= 100 ? "status-amber" : "status-red";
    const isOvertime = t.timeSpentSeconds > t.estimatedSeconds;
    const overTimeStr = isOvertime ? formatHoursMinutes(t.timeSpentSeconds - t.estimatedSeconds) : null;
    const statusBadge = getTaskStatusBadgeHTML(t.status);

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
    const canDel = isExecutiveRole(currentUserRole);
    const delBtn = canDel
        ? `<button type="button" class="btn btn-sm btn-danger" onclick="deleteTask('${t.id}')">${uiIcon("trash", 12)} Delete</button>`
        : "";

    if (t.status === "COMPLETED") {
        return `<span style="font-size:0.74rem; color:var(--success); font-weight:600; display:inline-flex; align-items:center; gap:0.25rem;">${uiIcon("check", 13)} Completed</span>${delBtn}`;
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

    if (delBtn) buttons.push(delBtn);
    return buttons.join("");
}

/* --- DELETE TASK & UNDO / RESTORE (FOUNDER & MANAGER ONLY) --- */
function deleteTask(taskId) {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) {
        showToast("Only Founder and Manager can delete tasks.");
        return;
    }
    const idx = state.tasks.findIndex(t => t.id === taskId);
    if (idx === -1) return;

    const removed = Object.assign({}, state.tasks[idx], { isTimerRunning: false });
    state.tasks.splice(idx, 1);
    delete state.expandedTaskIds[taskId];

    if (!Array.isArray(state.deletedTasks)) state.deletedTasks = [];
    state.deletedTasks.unshift({
        task: removed,
        originalIndex: idx,
        deletedBy: user.name,
        deletedAt: formatNotifTime()
    });

    closeTaskIframeModal();
    renderAll();
    showToast(`Deleted "${removed.title}"`, "Undo", undoLastDeletedTask);
}

function undoLastDeletedTask() {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) return;
    if (!Array.isArray(state.deletedTasks) || state.deletedTasks.length === 0) return;
    const entry = state.deletedTasks.shift();
    if (!entry || !entry.task) return;

    const restored = normalizeTaskRecord(entry.task);
    const pos = Math.min(state.tasks.length, Math.max(0, entry.originalIndex || 0));
    state.tasks.splice(pos, 0, restored);
    renderAll();
    showToast(`Restored "${restored.title}"`);
}

function restoreDeletedTask(taskId) {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) return;
    if (!Array.isArray(state.deletedTasks)) return;
    const idx = state.deletedTasks.findIndex(d => d.task && d.task.id === taskId);
    if (idx === -1) return;
    const entry = state.deletedTasks.splice(idx, 1)[0];
    const restored = normalizeTaskRecord(entry.task);
    state.tasks.unshift(restored);
    renderAll();
    showToast(`Restored "${restored.title}"`);
}

function permanentlyDeleteTask(taskId) {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) return;
    state.deletedTasks = (state.deletedTasks || []).filter(d => d.task && d.task.id !== taskId);
    renderAll();
    showToast("Task permanently removed from trash");
}

function toggleDeletedTrashPanel() {
    state.showDeletedTrash = !state.showDeletedTrash;
    renderDeletedTasksBar();
}

function renderDeletedTasksBar() {
    const bar = document.getElementById("deletedTasksBar");
    const user = getCurrentUser();
    if (!bar) return;
    const deleted = Array.isArray(state.deletedTasks) ? state.deletedTasks : [];
    if (!user || !isExecutiveRole(user.role) || deleted.length === 0) {
        bar.classList.add("hidden");
        bar.innerHTML = "";
        return;
    }

    const latest = deleted[0];
    bar.classList.remove("hidden");
    bar.innerHTML = `
      <div class="panel-card" style="padding:0.65rem 0.9rem; background:var(--surface-muted); border-color:var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
          <div style="font-size:0.79rem; color:var(--text-secondary); display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            ${uiIcon("trash", 14)}
            <span><strong>Recently Deleted (${deleted.length}):</strong> "${escapeHTML(latest.task.title)}" (${escapeHTML(latest.task.client || latest.task.borrower)}) · ${escapeHTML(latest.deletedAt)}</span>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" onclick="undoLastDeletedTask()">${uiIcon("undo", 12)} Undo Last Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="toggleDeletedTrashPanel()">
              ${state.showDeletedTrash ? "Hide Trash" : `Manage Deleted (${deleted.length})`}
            </button>
          </div>
        </div>
        ${state.showDeletedTrash ? `
          <div style="margin-top:0.7rem; border-top:1px solid #fde68a; padding-top:0.6rem; display:flex; flex-direction:column; gap:0.45rem;">
            ${deleted.map(d => `
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-sm); padding:0.45rem 0.65rem; font-size:0.77rem;">
                <div>
                  <strong>${escapeHTML(d.task.title)}</strong>
                  <span style="color:var(--text-tertiary);"> · ${escapeHTML(d.task.client || d.task.borrower)} · Deleted by ${escapeHTML(d.deletedBy)} at ${escapeHTML(d.deletedAt)}</span>
                </div>
                <div style="display:flex; gap:0.35rem;">
                  <button type="button" class="btn btn-success btn-xs" onclick="restoreDeletedTask('${d.task.id}')">${uiIcon("undo", 11)} Restore</button>
                  <button type="button" class="btn btn-ghost btn-xs" onclick="permanentlyDeleteTask('${d.task.id}')" title="Remove permanently">${uiIcon("x", 11)}</button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;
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
        const isMarket = t.assigneeId === "MARKET";
        if (empId === "MARKET") {
            if (!isMarket) return false;
        } else if (status === "BACKLOG") {
            if (!isMarket && t.status !== "BACKLOG") return false;
        } else {
            if (isMarket) return false;
            const assignee = getUserById(t.assigneeId);
            if (empId !== "ALL" && t.assigneeId !== empId) return false;
            if (roleType !== "ALL" && assignee.role !== roleType) return false;
        }
        if (status !== "ALL" && t.status !== status) return false;
        if (desk !== "ALL" && t.desk !== desk) return false;
        return true;
    });
}

function toggleReportPersonnelSort(key) {
    const s = state.reportPersonnelSort;
    if (s.key === key) {
        s.dir = s.dir === "asc" ? "desc" : "asc";
    } else {
        s.key = key;
        s.dir = (key === "workload" || key === "tasks" || key === "hours" || key === "variance" || key === "completion") ? "desc" : "asc";
    }
    renderReportsTab();
}

function toggleReportTaskSort(key) {
    const s = state.reportTaskSort;
    if (s.key === key) {
        s.dir = s.dir === "asc" ? "desc" : "asc";
    } else {
        s.key = key;
        s.dir = key === "hours" ? "desc" : "asc";
    }
    renderReportsTab();
}

function updateSortHeaderIndicators(rowId, sortState, colKeys) {
    const row = document.getElementById(rowId);
    if (!row) return;
    const ths = row.querySelectorAll("th");
    colKeys.forEach((colKey, idx) => {
        const th = ths[idx];
        if (!th) return;
        const ind = th.querySelector(".sort-ind");
        const isActive = sortState && sortState.key === colKey;
        th.classList.toggle("sort-active", Boolean(isActive));
        if (ind) {
            ind.textContent = isActive ? (sortState.dir === "asc" ? "▲" : "▼") : "↕";
        }
    });
}

function getSortedDetailedReportTasks(tasks) {
    const sortState = state.reportTaskSort || { key: null, dir: "asc" };
    if (!sortState.key) return tasks;
    const mult = sortState.dir === "asc" ? 1 : -1;
    const key = sortState.key;

    return [...tasks].sort((a, b) => {
        if (key === "task") {
            return (a.title || "").localeCompare(b.title || "") * mult;
        }
        if (key === "assignee") {
            const an = a.assigneeId === "MARKET" ? "Unassigned" : getUserById(a.assigneeId).name;
            const bn = b.assigneeId === "MARKET" ? "Unassigned" : getUserById(b.assigneeId).name;
            return an.localeCompare(bn) * mult;
        }
        if (key === "activity") {
            const aa = a.currentActivity || (a.followUps && a.followUps[0] && a.followUps[0].note) || a.reasoning || "";
            const ba = b.currentActivity || (b.followUps && b.followUps[0] && b.followUps[0].note) || b.reasoning || "";
            return aa.localeCompare(ba) * mult;
        }
        if (key === "desk") {
            return (a.desk || "").localeCompare(b.desk || "") * mult;
        }
        if (key === "timeline") {
            const ad = a.dueDate || a.plannedDate || "9999-99-99";
            const bd = b.dueDate || b.plannedDate || "9999-99-99";
            return ad.localeCompare(bd) * mult;
        }
        if (key === "status") {
            return formatStatusLabel(a.status).localeCompare(formatStatusLabel(b.status)) * mult;
        }
        if (key === "hours") {
            const diff = (a.timeSpentSeconds || 0) - (b.timeSpentSeconds || 0);
            if (diff !== 0) return diff * mult;
            return ((a.estimatedSeconds || 0) - (b.estimatedSeconds || 0)) * mult;
        }
        return 0;
    });
}

function filterReportByAssignee(userId) {
    const repSel = document.getElementById("repFilterEmployee");
    if (!repSel) return;
    repSel.value = repSel.value === userId ? "ALL" : userId;
    renderReportsTab();
    const logBody = document.getElementById("reportDetailedTasksBody");
    if (logBody && logBody.closest) {
        const card = logBody.closest(".panel-card");
        if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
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
    <div class="val">${compRate}%</div>
    <div class="sub">${completed} of ${total} tasks done</div>
  </div>
</div>
<div class="metric-card inprocess">
  <div>
    <div class="label">In Process</div>
    <div class="val">${inProcess}</div>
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
    <div class="val">${overruns}</div>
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
        { key: "COMPLETED", label: "Completed", color: "#15803d", count: completed },
        { key: "IN_PROGRESS", label: "In Process", color: "#2563eb", count: inProcess },
        { key: "YET_TO_START", label: "Yet to Start", color: "#64748b", count: yetToStart },
        { key: "PENDING_EXTENSION", label: "Pending Extension", color: "#d97706", count: pendingExt }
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
        if (empFilter !== "ALL" && empFilter !== "MARKET" && u.id !== empFilter) return false;
        if (roleFilter !== "ALL" && u.role !== roleFilter) return false;
        return true;
    });

    const personnelEntries = reportUsers.map(u => {
        const ut = tasks.filter(t => t.assigneeId === u.id);
        const c = ut.filter(t => t.status === "COMPLETED").length;
        const p = ut.filter(t => t.status === "IN_PROGRESS").length;
        const y = ut.filter(t => t.status === "YET_TO_START").length;
        const pe = ut.filter(t => t.status === "PENDING_EXTENSION").length;
        const est = ut.reduce((s, t) => s + t.estimatedSeconds, 0) / 3600;
        const act = ut.reduce((s, t) => s + t.timeSpentSeconds, 0) / 3600;
        const diff = act - est;
        const pct = ut.length ? Math.round((c / ut.length) * 100) : 0;
        const wl = computePersonnelWorkload(u);
        const doingText = wl.currentTask
            ? `${wl.currentTask.title} ${wl.exactActivity || ""}`.trim()
            : "";
        return { u, ut, c, p, y, pe, est, act, diff, pct, wl, doingText };
    });

    const pSort = state.reportPersonnelSort || { key: null, dir: "asc" };
    if (pSort.key) {
        const mult = pSort.dir === "asc" ? 1 : -1;
        personnelEntries.sort((a, b) => {
            if (pSort.key === "name") return (a.u.name || "").localeCompare(b.u.name || "") * mult;
            if (pSort.key === "roleDesk") {
                const ar = `${formatRoleLabel(a.u.role)} ${a.u.desk}`;
                const br = `${formatRoleLabel(b.u.role)} ${b.u.desk}`;
                return ar.localeCompare(br) * mult;
            }
            if (pSort.key === "workload") return (a.wl.loadPct - b.wl.loadPct) * mult;
            if (pSort.key === "doing") return a.doingText.localeCompare(b.doingText) * mult;
            if (pSort.key === "tasks") return (a.ut.length - b.ut.length) * mult;
            if (pSort.key === "hours") {
                if (a.act !== b.act) return (a.act - b.act) * mult;
                return (a.est - b.est) * mult;
            }
            if (pSort.key === "variance") return (a.diff - b.diff) * mult;
            if (pSort.key === "completion") return (a.pct - b.pct) * mult;
            return 0;
        });
    }

    updateSortHeaderIndicators("reportPersonnelHeadRow", pSort, [
        "name", "roleDesk", "workload", "doing", "tasks", "hours", "variance", "completion"
    ]);

    document.getElementById("reportPersonnelBody").innerHTML = personnelEntries.map(entry => {
        const { u, ut, c, p, y, pe, est, act, diff, pct, wl } = entry;
        const isFilteredToUser = empFilter === u.id;
        const curTaskHtml = wl.currentTask
            ? `<div style="font-weight:600; font-size:0.78rem; color:var(--text-primary);">
                 ${wl.runningTask ? `<span class="pill-status pill-inprogress" style="font-size:0.62rem; margin-right:0.25rem;">LIVE</span>` : ""}
                 ${escapeHTML(wl.currentTask.title)}
               </div>
               <div style="font-size:0.72rem; color:var(--accent-hover); margin-top:0.18rem;">
                 ${wl.exactActivity ? escapeHTML(wl.exactActivity) : `<span style="color:var(--text-tertiary);">No live activity note yet</span>`}
               </div>
               ${wl.activityTime ? `<div style="font-size:0.66rem; color:var(--text-tertiary); margin-top:0.1rem;">Updated ${escapeHTML(wl.activityTime)}</div>` : ""}`
            : `<span style="font-size:0.74rem; color:var(--text-tertiary);">No active task</span>`;

        return `
  <tr style="${isFilteredToUser ? 'background:#eff6ff;' : ''}">
    <td>
      <div style="display:flex; align-items:center; gap:0.45rem;">
        <div class="avatar-chip" style="width:26px; height:26px; font-size:0.65rem;">${escapeHTML(u.initials)}</div>
        <div>
          <div style="font-weight:700;">${escapeHTML(u.name)}</div>
          <div style="font-size:0.7rem; color:var(--text-muted); margin-bottom:0.15rem;">${escapeHTML(u.title)}</div>
          ${renderPresenceBadge(u.presenceStatus)}
        </div>
      </div>
    </td>
    <td>
      <div><span class="role-badge role-${u.role}">${formatRoleLabel(u.role)}</span></div>
      <div style="font-size:0.72rem; color:var(--text-tertiary); margin-top:0.2rem;">${escapeHTML(u.desk)}</div>
    </td>
    <td style="min-width:130px;">
      <span class="load-tier-pill load-${wl.loadTier.key}">${wl.loadTier.label} · ${wl.loadPct}%</span>
      <div style="font-size:0.68rem; color:var(--text-tertiary); margin-top:0.2rem;" class="text-mono">${wl.activeTargetHrs.toFixed(1)}h / ${wl.weeklyCapacityHrs}h cap</div>
    </td>
    <td style="max-width:260px;">${curTaskHtml}</td>
    <td class="text-mono" style="white-space:nowrap;">
      <strong>${ut.length}</strong>
      <span style="font-size:0.71rem; color:var(--text-tertiary);">(${c}C / ${p}P / ${y}Y${pe ? ` / ${pe}E` : ""})</span>
    </td>
    <td class="text-mono" style="white-space:nowrap;">${est.toFixed(1)}h / <strong>${act.toFixed(1)}h</strong></td>
    <td class="text-mono" style="font-weight:700; color:${diff > 0.05 ? '#dc2626' : '#15803d'}; white-space:nowrap;">
      ${diff > 0.05 ? `+${diff.toFixed(1)}h Over` : `${Math.abs(diff).toFixed(1)}h Saved`}
    </td>
    <td><strong>${pct}%</strong></td>
    <td class="no-print" style="text-align:right; white-space:nowrap;">
      <div style="display:inline-flex; gap:0.3rem;">
        <button type="button" class="btn ${isFilteredToUser ? 'btn-primary' : 'btn-secondary'} btn-xs" onclick="filterReportByAssignee('${u.id}')">
          ${isFilteredToUser ? 'Show All' : 'Filter Log'}
        </button>
        ${canAssignTasks(user.role) ? `<button type="button" class="btn btn-primary btn-xs" onclick="openCreateTaskModal('${u.id}')">+ Assign</button>` : ""}
      </div>
    </td>
  </tr>
`;
    }).join("");

    // Detailed Task Log
    const activeStaff = state.users.filter(u => u.active);
    const canReassign = isExecutiveRole(user.role);
    const sortedTasks = getSortedDetailedReportTasks(tasks);
    updateSortHeaderIndicators("reportDetailedTasksHeadRow", state.reportTaskSort, [
        "task", "assignee", "activity", "desk", "timeline", "status", "hours"
    ]);
    document.getElementById("reportTaskCountLabel").textContent = `${sortedTasks.length} tasks matching filters`;
    document.getElementById("reportDetailedTasksBody").innerHTML = sortedTasks.length === 0
        ? `<tr><td colspan="8" style="text-align:center; color:var(--text-muted);">No tasks match the selected report filters.</td></tr>`
        : sortedTasks.map(t => {
            const emp = getUserById(t.assigneeId);
            const isBacklog = t.assigneeId === "MARKET";
            const latestNote = t.currentActivity
                || (t.followUps && t.followUps[0] && t.followUps[0].note)
                || t.reasoning
                || "";
            const noteTime = t.activityUpdatedAt
                || (t.followUps && t.followUps[0] && t.followUps[0].date)
                || "";

            return `
      <tr>
        <td style="max-width:240px;">
          <div style="font-weight:700;">${escapeHTML(t.title)}</div>
          <div style="font-size:0.72rem; color:var(--text-muted);">
            <span class="text-mono">${escapeHTML(t.id)}</span> · ${escapeHTML(t.client || t.borrower)} · ${escapeHTML(t.dealType || t.desk)}
          </div>
        </td>
        <td style="min-width:170px;">
          <div style="display:flex; align-items:center; gap:0.45rem; margin-bottom:${canReassign && t.status !== 'COMPLETED' ? '0.3rem' : '0'};">
            <div class="avatar-chip" style="width:24px; height:24px; font-size:0.62rem;">${escapeHTML(emp.initials)}</div>
            <div>
              <div style="font-weight:700; font-size:0.78rem;">${isBacklog ? "Unassigned (Backlog)" : escapeHTML(emp.name)}</div>
              <div style="font-size:0.68rem; color:var(--text-muted);">${isBacklog ? "Ready to assign" : formatRoleLabel(emp.role)}</div>
            </div>
          </div>
          ${canReassign && t.status !== "COMPLETED" ? `
            <select class="filter-select" style="height:25px; font-size:0.71rem; padding:0 0.4rem; width:100%;" onchange="reassignTaskToEmployee('${t.id}', this.value)" title="Assign or reassign task">
              <option value="MARKET" ${isBacklog ? 'selected' : ''}>Open Backlog (Unassigned)</option>
              ${activeStaff.map(u => `<option value="${u.id}" ${u.id === t.assigneeId ? 'selected' : ''}>Assign: ${escapeHTML(u.name)}</option>`).join("")}
            </select>
          ` : ""}
        </td>
        <td style="max-width:250px;">
          ${latestNote
            ? `<div style="font-size:0.77rem; color:var(--text-primary); line-height:1.35;">${escapeHTML(latestNote)}</div>
               ${noteTime ? `<div style="font-size:0.67rem; color:var(--text-tertiary); margin-top:0.15rem;">Updated ${escapeHTML(noteTime)}</div>` : ""}`
            : `<span style="font-size:0.74rem; color:var(--text-tertiary); font-style:italic;">No activity note logged</span>`}
        </td>
        <td>${escapeHTML(t.desk)}</td>
        <td style="white-space:nowrap; font-size:0.76rem;">
          <div>Plan: <strong>${formatDisplayDate(t.plannedDate)}</strong></div>
          <div style="color:var(--text-tertiary);">Due: ${formatDisplayDate(t.dueDate)}</div>
        </td>
        <td>${getTaskStatusBadgeHTML(t.status)}</td>
        <td class="text-mono" style="white-space:nowrap;">
          <div>${formatHoursMinutes(t.estimatedSeconds)}</div>
          <div id="rep-stopwatch-${t.id}" style="font-weight:700; color:${t.isTimerRunning ? '#15803d' : (t.timeSpentSeconds > t.estimatedSeconds ? '#dc2626' : 'var(--text-primary)')};">
            ${t.isTimerRunning ? formatStopwatch(t.timeSpentSeconds) : formatHoursMinutes(t.timeSpentSeconds)}
          </div>
        </td>
        <td class="no-print" style="text-align:right;">
          <button type="button" class="btn btn-secondary btn-xs" onclick="openTaskIframeModal('${t.id}')">Detail</button>
        </td>
      </tr>
    `;
        }).join("");
}

function exportReportsCSV() {
    const tasks = getSortedDetailedReportTasks(getFilteredReportTasks());
    const headers = ["Task ID", "Client/Initiative", "Deal Type", "Task Deliverable", "Assignee", "Role", "Desk", "Status", "Exact Current Activity", "Planned Date", "Due Date", "Target Hours", "Actual Hours"];
    const rows = tasks.map(t => {
        const emp = getUserById(t.assigneeId);
        return [
            t.id,
            t.client || t.borrower,
            t.dealType || t.desk,
            t.title,
            t.assigneeId === "MARKET" ? "Unassigned" : emp.name,
            t.assigneeId === "MARKET" ? "Backlog" : formatRoleLabel(emp.role),
            t.desk,
            formatStatusLabel(t.status),
            t.currentActivity || (t.followUps && t.followUps[0] && t.followUps[0].note) || "",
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
    task.lastLoggedDate = toISODate(new Date());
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
        task.lastLoggedDate = toISODate(new Date());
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
function updateBenchmarkModalPreview() {
    const el = document.getElementById("benchmarkScheduleSummary");
    if (!el) return;
    const sDate = document.getElementById("newTaskPlannedDate") ? document.getElementById("newTaskPlannedDate").value : "";
    const sTime = document.getElementById("newTaskTimeStart") ? document.getElementById("newTaskTimeStart").value : "10:00";
    const dDate = document.getElementById("newTaskDueDate") ? document.getElementById("newTaskDueDate").value : "";
    const dTime = document.getElementById("newTaskDueTime") ? document.getElementById("newTaskDueTime").value : "18:00";
    const h = parseInt((document.getElementById("newTaskEstHours") ? document.getElementById("newTaskEstHours").value : "0") || "0", 10);
    const m = parseInt((document.getElementById("newTaskEstMinutes") ? document.getElementById("newTaskEstMinutes").value : "0") || "0", 10);
    el.textContent = `Schedule: ${formatDisplayDate(sDate)} ${sTime} → Due ${formatDisplayDate(dDate)} ${dTime} · Benchmark: ${h}h ${m}m`;
    updateRecommendedAssigneeBanner();
}

function openCreateTaskModal(preselectUserId, preselectClientName) {
    populatePersonnelDropdowns();
    document.getElementById("createTaskForm").reset();
    document.getElementById("newTaskPlannedDate").value = state.selectedDate || toISODate(new Date());
    document.getElementById("newTaskDueDate").value = getRelativeDateISO(3);
    const tsStartEl = document.getElementById("newTaskTimeStart");
    const dueTimeEl = document.getElementById("newTaskDueTime");
    if (tsStartEl) tsStartEl.value = "10:00";
    if (dueTimeEl) dueTimeEl.value = "18:00";
    document.getElementById("newTaskAutoStart").checked = true;
    if (preselectClientName) {
        const clientInp = document.getElementById("newTaskBorrower");
        if (clientInp) clientInp.value = preselectClientName;
    }
    if (preselectUserId) {
        const assignSel = document.getElementById("newTaskAssignee");
        const deskSel = document.getElementById("newTaskDesk");
        const target = state.users.find(u => u.id === preselectUserId);
        if (assignSel && [...assignSel.options].some(o => o.value === preselectUserId)) {
            assignSel.value = preselectUserId;
        }
        if (deskSel && target && target.desk && [...deskSel.options].some(o => o.value === target.desk)) {
            deskSel.value = target.desk;
        }
    }
    updateBenchmarkModalPreview();
    document.getElementById("modalCreateTask").classList.add("active");
}

function handleCreateTaskSubmit(e) {
    e.preventDefault();
    const actor = getCurrentUser();
    const client = document.getElementById("newTaskBorrower").value.trim();
    const dealTypeEl = document.getElementById("newTaskDealType");
    const desk = document.getElementById("newTaskDesk").value;
    const dealType = dealTypeEl ? (dealTypeEl.value.trim() || desk) : desk;
    const title = document.getElementById("newTaskTitle").value.trim();
    const subTopicEl = document.getElementById("newTaskSubTopic");
    const reasoningEl = document.getElementById("newTaskReasoning");
    const subTopic = subTopicEl ? subTopicEl.value.trim() : "";
    const reasoning = reasoningEl ? reasoningEl.value.trim() : "";
    const priority = document.getElementById("newTaskPriority").value;
    const plannedDate = document.getElementById("newTaskPlannedDate").value;
    const dueDate = document.getElementById("newTaskDueDate").value;
    const tsStartEl = document.getElementById("newTaskTimeStart");
    const dueTimeEl = document.getElementById("newTaskDueTime");
    const timeSlotStart = tsStartEl ? (tsStartEl.value || "10:00") : "10:00";
    const dueTime = dueTimeEl ? (dueTimeEl.value || "18:00") : "18:00";
    const timeSlotEnd = dueTime;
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
        client,
        borrower: `${client}${dealType ? " · " + dealType : ""}`,
        dealType,
        title,
        subTopic,
        reasoning,
        desk,
        priority,
        status: !isAssigned ? "BACKLOG" : initialStatus,
        autoStart,
        assigneeId,
        meetingDate: toISODate(new Date()),
        plannedDate,
        dueDate,
        dueTime,
        timeSlotStart,
        timeSlotEnd,
        estimatedSeconds: totalSec > 0 ? totalSec : 3600,
        timeSpentSeconds: 0,
        description: description || "OMNI Fincon advisory workstream deliverable.",
        followUps: [],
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
    const stEl = document.getElementById("schedPlannedTime");
    const dtEl = document.getElementById("schedDueTime");
    if (stEl) stEl.value = task.timeSlotStart || "10:00";
    if (dtEl) dtEl.value = task.dueTime || task.timeSlotEnd || "18:00";
    document.getElementById("modalScheduleDate").classList.add("active");
}

function handleScheduleDateSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("schedTaskId").value;
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;
    task.plannedDate = document.getElementById("schedPlannedDate").value;
    task.dueDate = document.getElementById("schedDueDate").value;
    const stEl = document.getElementById("schedPlannedTime");
    const dtEl = document.getElementById("schedDueTime");
    if (stEl && stEl.value) task.timeSlotStart = stEl.value;
    if (dtEl && dtEl.value) {
        task.dueTime = dtEl.value;
        task.timeSlotEnd = dtEl.value;
    }
    closeModal("modalScheduleDate");
    showToast("Task schedule date & time updated");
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
    state.tasks = buildDefaultTasks().map(normalizeTaskRecord);
    state.extensions = buildDefaultExtensions();
    state.planItems = buildDefaultPlanItems();
    state.calendarEvents = buildDefaultCalendarEvents();
    state.deletedTasks = [];
    state.clientsOwnership = buildDefaultClientsOwnership();
    state.showDeletedTrash = false;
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

/* --- EXCEL SHEET ENTRY & CSV (FOUNDER & MANAGER ONLY) --- */
function addQuickExcelRow() {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) return;

    const cEl = document.getElementById("quickExcelClient");
    const dEl = document.getElementById("quickExcelDealType");
    const tEl = document.getElementById("quickExcelTask");
    const oEl = document.getElementById("quickExcelOwner");
    const dueEl = document.getElementById("quickExcelDue");
    const dueTimeEl = document.getElementById("quickExcelDueTime");
    const pEl = document.getElementById("quickExcelPriority");

    const client = (cEl ? cEl.value : "").trim();
    const dealType = (dEl ? dEl.value : "").trim() || "General Deal";
    const title = (tEl ? tEl.value : "").trim();
    const assigneeId = oEl ? oEl.value : "MARKET";
    const dueDate = dueEl ? dueEl.value : getRelativeDateISO(3);
    const dueTime = (dueTimeEl && dueTimeEl.value) ? dueTimeEl.value : "18:00";
    const priority = pEl ? pEl.value : "Medium";

    if (!client || !title) {
        showToast("Enter both Client and Task to add an Excel sheet row");
        return;
    }

    const assignee = getUserById(assigneeId);
    const desk = assignee && assignee.desk && assignee.desk !== "General" ? assignee.desk : "Investment Banking";
    const isAssigned = assigneeId !== "MARKET";

    const newTask = {
        id: "TSK-" + Math.floor(100 + Math.random() * 900),
        client,
        borrower: `${client} · ${dealType}`,
        dealType,
        title,
        subTopic: "",
        reasoning: "",
        desk,
        priority,
        status: isAssigned ? "YET_TO_START" : "BACKLOG",
        autoStart: true,
        assigneeId,
        meetingDate: toISODate(new Date()),
        plannedDate: toISODate(new Date()),
        dueDate,
        dueTime,
        timeSlotStart: "10:00",
        timeSlotEnd: dueTime,
        estimatedSeconds: 4 * 3600,
        timeSpentSeconds: 0,
        description: `Action Tracker item — Client: ${client} | Deal Type: ${dealType}`,
        followUps: [],
        isTimerRunning: false
    };

    state.tasks.unshift(newTask);
    if (isAssigned) {
        pushNotification(
            assigneeId,
            `New Sheet Task Assigned by ${formatRoleLabel(user.role)}`,
            `${user.name} added "${title}" (${client} · ${dealType}) to your workstream.`,
            newTask.id,
            "DEALS"
        );
    }

    showToast(`Added "${client} · ${dealType}" row to Action Sheet`);
    renderAll();
}

function createEmptyExcelModalRow() {
    const firstEmp = state.users.find(u => u.active && !isExecutiveRole(u.role) && u.role !== "HR");
    return {
        client: "",
        dealType: "",
        title: "",
        assigneeId: firstEmp ? firstEmp.id : "MARKET",
        desk: "Investment Banking",
        priority: "Medium",
        dueDate: getRelativeDateISO(3),
        dueTime: "18:00",
        hours: 4
    };
}

function openExcelSheetModal() {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) {
        showToast("Only Founder and Manager can open the Excel Sheet Entry.");
        return;
    }
    state.excelModalRows = [
        createEmptyExcelModalRow(),
        createEmptyExcelModalRow(),
        createEmptyExcelModalRow()
    ];
    renderExcelModalRows();
    document.getElementById("modalExcelSheet").classList.add("active");
}

function addExcelModalRow() {
    state.excelModalRows.push(createEmptyExcelModalRow());
    renderExcelModalRows();
}

function removeExcelModalRow(idx) {
    state.excelModalRows.splice(idx, 1);
    if (state.excelModalRows.length === 0) {
        state.excelModalRows.push(createEmptyExcelModalRow());
    }
    renderExcelModalRows();
}

function updateExcelModalField(idx, field, val) {
    if (!state.excelModalRows[idx]) return;
    state.excelModalRows[idx][field] = field === "hours" ? Number(val || 1) : val;
}

function renderExcelModalRows() {
    const tbody = document.getElementById("excelModalTableBody");
    if (!tbody) return;
    const activeStaff = state.users.filter(u => u.active);
    const desks = [
        "Investment Banking",
        "Wealth & Risk Advisory",
        "Land & Real Estate Advisory",
        "Retail Banking & Credit",
        "Operations & HR"
    ];

    tbody.innerHTML = state.excelModalRows.map((row, idx) => `
      <tr>
        <td class="excel-row-num">${idx + 1}</td>
        <td><input type="text" class="excel-cell-input" value="${escapeHTML(row.client)}" placeholder="Client" oninput="updateExcelModalField(${idx}, 'client', this.value)"></td>
        <td><input type="text" class="excel-cell-input" list="dealTypeSuggestions" value="${escapeHTML(row.dealType)}" placeholder="Deal Type" oninput="updateExcelModalField(${idx}, 'dealType', this.value)"></td>
        <td><input type="text" class="excel-cell-input" value="${escapeHTML(row.title)}" placeholder="Task / Action item" oninput="updateExcelModalField(${idx}, 'title', this.value)"></td>
        <td>
          <select class="excel-cell-input" onchange="updateExcelModalField(${idx}, 'assigneeId', this.value)">
            <option value="MARKET" ${row.assigneeId === 'MARKET' ? 'selected' : ''}>Open Backlog</option>
            ${activeStaff.map(u => `<option value="${u.id}" ${row.assigneeId === u.id ? 'selected' : ''}>${escapeHTML(u.name)}</option>`).join("")}
          </select>
        </td>
        <td>
          <select class="excel-cell-input" onchange="updateExcelModalField(${idx}, 'desk', this.value)">
            ${desks.map(d => `<option value="${d}" ${row.desk === d ? 'selected' : ''}>${escapeHTML(d)}</option>`).join("")}
          </select>
        </td>
        <td>
          <select class="excel-cell-input" onchange="updateExcelModalField(${idx}, 'priority', this.value)">
            <option value="High" ${row.priority === 'High' ? 'selected' : ''}>High</option>
            <option value="Medium" ${row.priority === 'Medium' ? 'selected' : ''}>Medium</option>
            <option value="Low" ${row.priority === 'Low' ? 'selected' : ''}>Low</option>
          </select>
        </td>
        <td>
          <div style="display:flex; gap:0.3rem; align-items:center;">
            <input type="date" class="excel-cell-input" value="${escapeHTML(row.dueDate)}" onchange="updateExcelModalField(${idx}, 'dueDate', this.value)">
            <input type="time" class="excel-cell-input" style="min-width:92px;" value="${escapeHTML(row.dueTime || '18:00')}" onchange="updateExcelModalField(${idx}, 'dueTime', this.value)">
          </div>
        </td>
        <td><input type="number" min="1" max="100" class="excel-cell-input" style="min-width:56px;" value="${row.hours}" oninput="updateExcelModalField(${idx}, 'hours', this.value)"></td>
        <td style="text-align:center;">
          <button type="button" class="btn btn-ghost btn-sm" onclick="removeExcelModalRow(${idx})" title="Remove row">${uiIcon("x", 12)}</button>
        </td>
      </tr>
    `).join("");
}

function handleExcelCsvUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
        const text = String(ev.target.result || "");
        const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
        if (lines.length === 0) return;

        const parseLine = line => {
            const out = [];
            let cur = "";
            let inQuotes = false;
            for (let i = 0; i < line.length; i++) {
                const ch = line[i];
                if (ch === '"') {
                    inQuotes = !inQuotes;
                } else if (ch === ',' && !inQuotes) {
                    out.push(cur.trim());
                    cur = "";
                } else {
                    cur += ch;
                }
            }
            out.push(cur.trim());
            return out;
        };

        const headers = parseLine(lines[0]).map(h => h.toLowerCase());
        const hasHeader = headers.some(h => h.includes("client") || h.includes("deal") || h.includes("task"));
        const startIdx = hasHeader ? 1 : 0;

        const clientIdx = hasHeader ? Math.max(0, headers.findIndex(h => h.includes("client") || h === "deal")) : 0;
        const dealIdx = hasHeader ? Math.max(1, headers.findIndex(h => h.includes("deal type") || h.includes("dealtype") || h.includes("type"))) : 1;
        const taskIdx = hasHeader ? Math.max(2, headers.findIndex(h => h.includes("task") || h.includes("action") || h.includes("sub-topic"))) : 2;

        const imported = [];
        const firstEmp = state.users.find(u => u.active && !isExecutiveRole(u.role) && u.role !== "HR");
        for (let i = startIdx; i < lines.length; i++) {
            const cols = parseLine(lines[i]);
            const client = (cols[clientIdx] || "").trim();
            const dealType = (cols[dealIdx] || "General Deal").trim();
            const title = (cols[taskIdx] || "").trim();
            if (!client && !title) continue;
            imported.push({
                client: client || "Imported Client",
                dealType,
                title: title || "Action Item",
                assigneeId: firstEmp ? firstEmp.id : "MARKET",
                desk: "Investment Banking",
                priority: "Medium",
                dueDate: getRelativeDateISO(3),
                dueTime: "18:00",
                hours: 4
            });
        }

        if (imported.length > 0) {
            state.excelModalRows = imported;
            renderExcelModalRows();
            showToast(`Loaded ${imported.length} rows from CSV`);
        } else {
            showToast("No valid Client / Deal Type / Task rows found in CSV");
        }
    };
    reader.readAsText(file);
    event.target.value = "";
}

function exportExcelSheetCSV() {
    const user = getCurrentUser();
    if (!user || !isExecutiveRole(user.role)) return;
    const rows = [["ID", "Client", "Deal Type", "Task", "Owner", "Priority", "Planned Date", "Timeline Due", "Due Time", "Status"]];
    state.tasks.forEach(t => {
        const emp = getUserById(t.assigneeId);
        rows.push([
            t.id,
            t.client || t.borrower,
            t.dealType || t.desk,
            t.title,
            emp.name,
            t.priority,
            t.plannedDate || "",
            t.dueDate || "",
            t.dueTime || "18:00",
            formatStatusLabel(t.status)
        ]);
    });
    const csv = rows.map(r => r.map(v => `"${String(v || "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `OMNI_Action_Sheet_${toISODate(new Date())}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function saveExcelSheetRows() {
    const actor = getCurrentUser();
    if (!actor || !isExecutiveRole(actor.role)) return;

    const valid = state.excelModalRows.filter(r => (r.client || "").trim() && (r.title || "").trim());
    if (valid.length === 0) {
        showToast("Fill at least one row with Client and Task before saving.");
        return;
    }

    valid.forEach(r => {
        const client = r.client.trim();
        const dealType = (r.dealType || r.desk || "General Deal").trim();
        const title = r.title.trim();
        const isAssigned = r.assigneeId !== "MARKET";
        const newTask = {
            id: "TSK-" + Math.floor(100 + Math.random() * 900),
            client,
            borrower: `${client} · ${dealType}`,
            dealType,
            title,
            subTopic: "",
            reasoning: "",
            desk: r.desk || "Investment Banking",
            priority: r.priority || "Medium",
            status: isAssigned ? "YET_TO_START" : "BACKLOG",
            autoStart: true,
            assigneeId: r.assigneeId,
            meetingDate: toISODate(new Date()),
            plannedDate: toISODate(new Date()),
            dueDate: r.dueDate || getRelativeDateISO(3),
            dueTime: r.dueTime || "18:00",
            timeSlotStart: "10:00",
            timeSlotEnd: r.dueTime || "18:00",
            estimatedSeconds: Math.max(1, r.hours || 4) * 3600,
            timeSpentSeconds: 0,
            description: `Excel Action Sheet entry — Client: ${client} | Deal Type: ${dealType}`,
            followUps: [],
            isTimerRunning: false
        };
        state.tasks.unshift(newTask);
        if (isAssigned) {
            pushNotification(
                r.assigneeId,
                `Sheet Task Assigned by ${formatRoleLabel(actor.role)}`,
                `${actor.name} assigned "${title}" (${client} · ${dealType}).`,
                newTask.id,
                "DEALS"
            );
        }
    });

    closeModal("modalExcelSheet");
    showToast(`Dispatched ${valid.length} Excel sheet row(s) to task list`);
    renderAll();
}

/* --- TASK DETAIL IFRAME MODAL --- */
function openTaskIframeModal(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;
    const modal = document.getElementById("modalTaskIframe");
    const iframe = document.getElementById("taskDetailIframe");
    const titleEl = document.getElementById("iframeModalTitle");
    const subEl = document.getElementById("iframeModalSub");
    const popEl = document.getElementById("iframePopoutLink");
    if (!modal || !iframe) return;

    if (titleEl) titleEl.textContent = task.title;
    if (subEl) subEl.textContent = `${task.id} · Client: ${task.client || task.borrower} · Deal Type: ${task.dealType || task.desk}`;
    const url = `task-detail.html?id=${encodeURIComponent(taskId)}`;
    if (popEl) popEl.href = url;

    saveState();
    iframe.onload = function () {
        try {
            iframe.contentWindow.postMessage({
                type: "OMNI_LOAD_TASK",
                taskId,
                stateSnapshot: {
                    currentUserId: state.currentUserId,
                    users: state.users,
                    tasks: state.tasks
                }
            }, "*");
        } catch (err) {
            console.warn("Iframe postMessage error", err);
        }
    };
    iframe.src = url;
    modal.classList.add("active");
}

function closeTaskIframeModal() {
    const modal = document.getElementById("modalTaskIframe");
    const iframe = document.getElementById("taskDetailIframe");
    if (modal) modal.classList.remove("active");
    if (iframe) iframe.src = "about:blank";
}

window.addEventListener("message", function (event) {
    if (!event.data || event.data.type !== "OMNI_TASK_MUTATION") return;
    const { taskId, action, payload } = event.data;
    const task = state.tasks.find(t => t.id === taskId);
    const actor = getCurrentUser();
    if (!task) return;

    if (action === "START_TASK") {
        startTask(taskId);
    } else if (action === "TOGGLE_TIMER") {
        toggleTimer(taskId);
    } else if (action === "MARK_COMPLETE") {
        markComplete(taskId);
    } else if (action === "SAVE_REASONING") {
        task.reasoning = (payload && payload.reasoning) || "";
        saveState();
        renderAll();
        showToast("Task reasoning updated");
    } else if (action === "SAVE_LIVE_ACTIVITY") {
        task.currentActivity = (payload && payload.currentActivity) || "";
        task.activityUpdatedAt = formatNotifTime();
        saveState();
        renderAll();
        showToast("Live activity updated");
    } else if (action === "ADD_FOLLOWUP" && payload && payload.note) {
        if (!Array.isArray(task.followUps)) task.followUps = [];
        task.followUps.unshift({
            date: payload.date || toISODate(new Date()),
            status: payload.status || "Open",
            note: payload.note,
            author: actor ? actor.name : "Team"
        });
        if (task.status === "IN_PROGRESS" || !task.currentActivity) {
            task.currentActivity = payload.note;
            task.activityUpdatedAt = formatNotifTime();
        }
        saveState();
        renderAll();
        showToast("Follow-up logged to task");
    }
});

/* --- BOOTSTRAP --- */
document.addEventListener("click", function (e) {
    const dd = document.getElementById("notifDropdown");
    if (dd && !dd.classList.contains("hidden")) {
        dd.classList.add("hidden");
    }
    const presDd = document.getElementById("teamPresenceDropdown");
    if (presDd && !presDd.classList.contains("hidden")) {
        presDd.classList.add("hidden");
    }
    const sb = document.getElementById("appSidebar");
    if (sb && sb.classList.contains("open")) {
        const clickedSidebar = e.target && e.target.closest && (e.target.closest("#appSidebar") || e.target.closest(".mobile-menu-btn"));
        if (!clickedSidebar) {
            sb.classList.remove("open");
        }
    }
});

window.onload = function () {
    syncAuthView();
    if (getPageType() !== "landing" && getCurrentUser()) {
        startTicker();
    }
};
