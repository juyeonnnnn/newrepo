/* NestUP Prototype - Logic Simulation */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Role Simulation
    const user = {
        role: localStorage.getItem('nestup_role') || 'Admin', // Default to Admin
        name: 'R. Recario'
    };

    updateSidebarByRole(user.role);

    // 2. Global Search Initialization
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            filterDataOnPage(query);
        });
    }

    // 3. Occupancy Chart Initialization (if on dashboard)
    if (document.getElementById('occupancyChart')) {
        updateOccupancyChart(142, 174); // Example: 142 occupied out of 174 total
    }
});

// Sidebar Logic: Switches links based on role
function updateSidebarByRole(role) {
    const sidebarNav = document.getElementById('sidebarNav');
    if (!sidebarNav) return;

    const isAdmin = role === 'Admin';

    const adminLinks = `
        <a href="admin-dashboard.html" class="nav-link flex items-center gap-3 px-4 py-3 bg-white/10 rounded-sm font-bold">
             <svg class="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
             Global Dashboard
        </a>
        <a href="admin.html" class="nav-link flex items-center gap-3 px-4 py-3 text-white/50 hover:bg-white/5 rounded-sm transition-all font-medium">Registrar (All)</a>
        <a href="users.html" class="nav-link flex items-center gap-3 px-4 py-3 text-white/50 hover:bg-white/5 rounded-sm transition-all font-medium">User Directory</a>
        <a href="add-dorm.html" class="nav-link flex items-center gap-3 px-4 py-3 text-white/50 hover:bg-white/5 rounded-sm transition-all font-medium">System Settings</a>
    `;

    const managerLinks = `
        <a href="admin-dashboard.html" class="nav-link flex items-center gap-3 px-4 py-3 bg-white/10 rounded-sm font-bold">
             <svg class="w-5 h-5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v4a1 1 0 01-1 1h-2a1 1 0 01-1-1v-4a1 1 0 001-1m6 0v4a1 1 0 01-1 1h-2a1 1 0 01-1-1v-4a1 1 0 001-1m6 0h6"></path></svg>
             My Dorm Dashboard
        </a>
        <a href="admin.html" class="nav-link flex items-center gap-3 px-4 py-3 text-white/50 hover:bg-white/5 rounded-sm transition-all font-medium">My Residents</a>
        <a href="occupancy.html" class="nav-link flex items-center gap-3 px-4 py-3 text-white/50 hover:bg-white/5 rounded-sm transition-all font-medium">Room Matrix</a>
        <a href="apply.html" class="nav-link flex items-center gap-3 px-4 py-3 text-white/50 hover:bg-white/5 rounded-sm transition-all font-medium">Support Tickets</a>
    `;

    sidebarNav.innerHTML = isAdmin ? adminLinks : managerLinks;

    // Update Role Indicator
    const roleIndicator = document.getElementById('roleIndicator');
    if (roleIndicator) roleIndicator.innerText = role + ' View';
}

// Global Filter Logic for tables/lists
function filterDataOnPage(query) {
    const rows = document.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
}

// Occupancy Chart Component Logic
function updateOccupancyChart(occupied, total) {
    const percentage = Math.round((occupied / total) * 100);
    const chart = document.getElementById('occupancyChart');
    if (chart) {
        chart.style.background = `conic-gradient(var(--brand-maroon) ${percentage}%, #eee 0)`;
        const label = chart.querySelector('.chart-label');
        if (label) label.innerText = percentage + '%';
    }
}

// Property CRUD: Payload Generator
function generateBulkRoomPayload(dormName, roomCount, bedsPerRoom) {
    const rooms = [];
    for (let i = 1; i <= roomCount; i++) {
        const roomNumber = 100 + i;
        const beds = [];
        for (let j = 0; j < bedsPerRoom; j++) {
            const bedLabel = String.fromCharCode(65 + j); // A, B, C...
            beds.push({
                bedId: `${roomNumber}-${bedLabel}`,
                status: 'Available',
                assignedTo: null
            });
        }
        rooms.push({
            roomNumber: roomNumber,
            beds: beds,
            dormitory: dormName,
            status: 'Active'
        });
    }
    console.log("Generated Payload for API:", JSON.stringify(rooms, null, 2));
    alert(`Generated ${roomCount} rooms with ${bedsPerRoom} beds each. Check console for payload.`);
    return rooms;
}

// Role Toggler for Prototyping
function toggleRole() {
    const current = localStorage.getItem('nestup_role') || 'Admin';
    const next = current === 'Admin' ? 'Manager' : 'Admin';
    localStorage.setItem('nestup_role', next);
    location.reload();
}
