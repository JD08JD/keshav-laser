const products = [
    {
        id: 1,
        title: "Industrial Etching Plate",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2021/8/IL/MN/WG/7158128/aluminium-tag-plate-500x500.jpg", 
        description: "High-precision industrial etching plates suitable for durable machinery identification. Available in various metals and finishes.",
        specs: { "Material": "Stainless Steel / Aluminum", "Process": "Acid Etching", "Application": "Industrial Machinery", "Brand": "Keshav Laser" }
    },
    {
        id: 2,
        title: "Laser Engraved Name Plate",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2023/2/XC/RR/AC/7158128/cable-tags-500x500.jpeg", 
        description: "Sharp and permanent laser engraved name plates for equipment and panels. Resistant to wear and harsh environments.",
        specs: { "Material": "SS / Aluminum / Brass", "Marking": "Laser Engraving", "Durability": "High", "Brand": "Keshav Laser" }
    },
    {
        id: 3,
        title: "Control Panel Label",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2023/11/361636578/FT/AP/RP/7158128/pvc-cable-tag-500x500.jpeg", 
        description: "Custom control panel labels for electrical and electronic systems. Clear text and symbols for safety and operation.",
        specs: { "Material": "Polycarbonate / PVC / Aluminum", "Adhesive": "3M Backing Available", "Brand": "Keshav Laser" }
    },
    {
        id: 4,
        title: "CNC Cutting for Engineering",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2026/1/577472895/MU/RY/IP/7158128/ss-cable-tag-plate-500x500.png", 
        description: "Precision CNC laser cutting services for engineering components and parts. Intricate designs with clean edges.",
        specs: { "Material": "MS / SS / Aluminum", "Thickness": "Up to 20mm", "Tolerance": "High Precision", "Brand": "Keshav Laser" }
    },
    {
        id: 5,
        title: "CNC Cutting for Home Interior",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2026/1/577465787/XW/BO/RE/7158128/plastic-cable-tie-marker-holder-case-500x500.png", 
        description: "Decorative CNC cut panels for home interiors, gates, grills, and wall art. Customizable patterns and sizes.",
        specs: { "Material": "MS / SS / MDF / Acrylic", "Design": "Customizable", "Application": "Interior/Exterior", "Brand": "Keshav Laser" }
    },
    {
        id: 6,
        title: "Vinyl PC Radium Sticker",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2026/1/577453980/MQ/AM/JQ/7158128/pvc-cable-tags-cable-marker-500x500.png", 
        description: "High-quality vinyl and polycarbonate stickers with radium options for safety signage and branding.",
        specs: { "Material": "Vinyl / Polycarbonate", "Type": "Radium / Non-Radium", "Waterproof": "Yes", "Brand": "Keshav Laser" }
    },
    {
        id: 7,
        title: "SS Name Plate",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2022/3/DQ/YN/DL/7158128/pvc-marker-cable-tag-500x500.jpg", 
        description: "Stainless steel name plates offering superior corrosion resistance and a professional look.",
        specs: { "Material": "Stainless Steel 304/316", "Finish": "Mirror / Matte / Brush", "Brand": "Keshav Laser" }
    },
    {
        id: 8,
        title: "Acrylic Lettering",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2025/7/525251903/OK/TS/EE/7158128/acrylic-name-plate-500x500.jpeg", 
        description: "3D Acrylic letters and logos for signage and branding. Available in various colors and thicknesses.",
        specs: { "Material": "Cast Acrylic", "Thickness": "3mm - 10mm", "Lighting": "Backlit Optional", "Brand": "Keshav Laser" }
    },
    {
        id: 9,
        title: "Traffolyte Tag",
        price: "Contact for Price",
        image: "https://5.imimg.com/data5/SELLER/Default/2026/1/577468886/XO/SF/GR/7158128/traffolyte-engraving-name-plate-500x500.png", 
        description: "Multi-layered traffolyte tags for durable and high-contrast labeling in industrial settings.",
        specs: { "Material": "Traffolyte", "Colors": "Two-tone", "Heat Resistance": "Good", "Brand": "Keshav Laser" }
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const productsGrid = document.querySelector('.products-grid');
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const modal = document.querySelector('.modal');
    const modalClose = document.querySelector('.close-modal');

    // Render Products
    function renderProducts(items) {
        productsGrid.innerHTML = items.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <span class="product-price">${product.price}</span>
                    <div class="card-actions">
                        <button class="btn-outline view-details-btn">View Details</button>
                        <button class="btn quote-btn">Get Quote</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Re-attach event listeners
        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.product-card');
                const id = parseInt(card.dataset.id);
                openModal(id);
            });
        });
    }

    // Initial Render
    renderProducts(products);

    // Search Functionality
    function filterProducts() {
        const query = searchInput.value.toLowerCase();
        const filtered = products.filter(p => 
            p.title.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
        renderProducts(filtered);
    }

    searchBtn.addEventListener('click', filterProducts);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') filterProducts();
    });

    // Mobile Menu
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Modal Handling
    function openModal(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        const modalImg = modal.querySelector('.modal-img img');
        const modalTitle = modal.querySelector('.modal-details h2');
        const modalPrice = modal.querySelector('.modal-price');
        const modalDesc = modal.querySelector('.modal-desc');
        const specsBody = modal.querySelector('.specs-table tbody');

        modalImg.src = product.image;
        modalTitle.textContent = product.title;
        modalPrice.textContent = product.price;
        modalDesc.textContent = product.description;

        // Populate specs
        specsBody.innerHTML = Object.entries(product.specs).map(([key, value]) => `
            <tr>
                <td>${key}</td>
                <td>${value}</td>
            </tr>
        `).join('');

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
});
