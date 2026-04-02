function injectSidebar() {
    const user = localStorage.getItem('cadbury_user') || 'Distributor';
    const activePage = window.location.pathname.split('/').pop() || 'index.html';

    const sidebarHTML = `
        <div class="sidebar">
            <div class="brand-section">
                <img src="static/images/logo.png" alt="Cadbury Logo" class="brand-logo">
                <h2>Cadbury</h2>
                <p style="color: var(--gold-soft); font-size: 0.8rem; letter-spacing: 2px; text-transform: uppercase;">Portal</p>
            </div>

            <nav class="nav-links">
                <a href="index.html" class="${activePage === 'index.html' ? 'active' : ''}">
                    <i class="fas fa-chart-line"></i> <span>Main Dashboard</span>
                </a>
                <a href="shops.html" class="${activePage === 'shops.html' ? 'active' : ''}">
                    <i class="fas fa-store"></i> <span>Shop List</span>
                </a>
                <a href="inventory.html" class="${activePage === 'inventory.html' ? 'active' : ''}">
                    <i class="fas fa-warehouse"></i> <span>Inventory</span>
                </a>
                <a href="orders.html" class="${activePage === 'orders.html' ? 'active' : ''}">
                    <i class="fas fa-shopping-cart"></i> <span>New Orders</span>
                </a>
                <a href="#" id="logoutBtn" style="margin-top: 1rem; color: #ff7675;">
                    <i class="fas fa-sign-out-alt"></i> <span>Logout</span>
                </a>
            </nav>

            <div style="margin-top: auto; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1);">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--gold-primary); color: var(--cadbury-purple); display: flex; align-items: center; justify-content: center; font-weight: bold; text-transform: uppercase;">
                        ${user[0].toUpperCase()}
                    </div>
                    <div>
                        <h4 style="font-size: 0.9rem; text-transform: capitalize;">${user}</h4>
                        <p style="font-size: 0.75rem; color: rgba(255,255,255,0.5);">Premium Access</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('afterbegin', sidebarHTML);

    // Logout logic
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('cadbury_logged_in');
        localStorage.removeItem('cadbury_user');
        window.location.href = 'login.html';
    });
}

// Check Login Protection
if (localStorage.getItem('cadbury_logged_in') !== 'true' && !window.location.pathname.includes('login.html')) {
    window.location.href = 'login.html';
} else if (!window.location.pathname.includes('login.html')) {
    document.addEventListener('DOMContentLoaded', injectSidebar);
}

// Global Search Table Function
function filterTable(inputId, tableId) {
    const input = document.getElementById(inputId);
    const filter = input.value.toLowerCase();
    const table = document.getElementById(tableId);
    const rows = table.getElementsByTagName('tr');

    for (let i = 1; i < rows.length; i++) {
        let found = false;
        const cells = rows[i].getElementsByTagName('td');
        for (let j = 0; j < cells.length; j++) {
            if (cells[j].innerText.toLowerCase().includes(filter)) {
                found = true;
                break;
            }
        }
        rows[i].style.display = found ? '' : 'none';
    }
}
