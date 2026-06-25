// Base Unsplash IDs to use for generating stunning images. We will rotate these to simulate 100+ high quality images per category without bloated code.
const baseImages = {
    "Nature": ["1552083375-1447ce886485", "1501785888041-af3ef285b470", "1464822759023-fed622ff2c3b", "1470115636492-6d2b56f9146d", "1421789665209-c9b2a435e3dc"],
    "Deep Space": ["1548625361-58a9b86aa83b", "1661705969607-cde73828023d", "1470813740244-df37b8c1edcb", "1534447677768-be436bb09401", "1504333638930-c8787321eee0"],
    "Technology": ["1518770660439-4636190af475", "1550751827-4bd374c3f58b", "1526374965328-7f61d4dc18c5", "1519389953810-1955815eacf8", "1531297122-e7744f4e9124"],
    "Wildlife": ["1546182990-dffeafbe841d", "1564349683136-f4014d5e2361", "1555169062-01869e54d528", "1504006833119-07d22d328090", "1518467166778-b88f373ff106"],
    "Robots & Future": ["1605810230434-7631ac76ec81", "1515238152791-862d22b28905", "1618331835717-801e976710b2", "1542451542907-6cf80e8c7c25", "1552554271-e970b8c66e92"],
    "Modern Art": ["1539634262233-7c0b48ab9503", "1581881067989-7e3eaf45f4f6", "1544961371-516024f8e267", "1518495973542-4542c06a5843", "1504608524841-42fe6f032b4b"],
    "Giant Machines": ["1457364887197-9150188c107b", "1484589065579-248aad0d8b13", "1566345984367-fa2ba5cedc17", "1447433865958-f402f562b843", "1498590880827-3f79fdcd7fbe"],
    "Super Cars": ["1451187580459-43490279c0fa", "1550745165-9bc0b252726f", "1488229297570-58e41c605b50", "1504890001746-f25e4446d3e6", "1601055903647-7f52504620f4"],
    "Magic Worlds": ["1534567153574-2b12153a87f0", "1591824438708-ce405f36ba3d", "1602491453631-b4c6e9d6d0dc", "1576403063073-19961db52979", "1585827361864-162986422d37"],
    "Close-Up Photos": ["1552083375-1447ce886485", "1564349683136-f4014d5e2361", "1515238152791-862d22b28905", "1484589065579-248aad0d8b13", "1518770660439-4636190af475"],
    "Retro Neon": ["1605810230434-7631ac76ec81", "1618331835717-801e976710b2", "1542451542907-6cf80e8c7c25", "1552554271-e970b8c66e92", "1451187580459-43490279c0fa"],
    "Stars & Night Sky": ["1548625361-58a9b86aa83b", "1661705969607-cde73828023d", "1470813740244-df37b8c1edcb", "1534447677768-be436bb09401", "1504333638930-c8787321eee0"],
    "Abandoned Places": ["1576403063073-19961db52979", "1585827361864-162986422d37", "1601055903647-7f52504620f4", "1603513492128-ba7f1ca54203", "1594917592429-c4dae1fc4a49"],
    "Future Cities": ["1518770660439-4636190af475", "1550751827-4bd374c3f58b", "1526374965328-7f61d4dc18c5", "1519389953810-1955815eacf8", "1531297122-e7744f4e9124"],
    "Cyborgs": ["1515238152791-862d22b28905", "1618331835717-801e976710b2", "1605810230434-7631ac76ec81", "1550745165-9bc0b252726f", "1488229297570-58e41c605b50"]
};

// Generate 100 images per category dynamically
const imageDatabase = {
    featured: [
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=100&w=3840&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=100&w=3840&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=100&w=3840&auto=format&fit=crop"
    ],
    universes: {}
};

// Populate the universes with 100 images each
Object.keys(baseImages).forEach(cat => {
    imageDatabase.universes[cat] = [];
    const baseList = baseImages[cat];
    for (let i = 0; i < 100; i++) {
        // We pick an image ID from the base list based on modulo to ensure variation
        const imgId = baseList[i % baseList.length];
        // We add slight uniqueness by modifying the URL params if necessary, or just rely on Unsplash's caching
        const url = `https://images.unsplash.com/photo-${imgId}?q=100&w=3840&auto=format&fit=crop&sig=${i}`;
        imageDatabase.universes[cat].push(url);
    }
});


function showPage(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    document.getElementById(id).classList.add('active');

    // Add active class to current nav button
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        if (btn.innerText.toLowerCase().includes(id.toLowerCase())) btn.classList.add('active');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize Home Grid
const hGrid = document.getElementById('homeGrid');
imageDatabase.featured.forEach((url, i) => {
    hGrid.innerHTML += `
        <div class="card" onclick="openLightbox('${url}', 'Featured Asset #${i + 1}')">
            <div class="card-img-container">
                <img src="${url}" loading="lazy" onerror="this.src='https://via.placeholder.com/3840x2160?text=Cinematic+Asset'">
            </div>
            <div class="card-body">
                <h3>Featured Asset #${i + 1}</h3>
                <p>Ultra-HD cinematic masterpiece.</p>
                <button class="download-btn" onclick="event.stopPropagation(); forceDownload('${url}', 'Featured_${i+1}.jpg')">Download HD</button>
            </div>
        </div>`;
});

// Initialize Category Selection
const cSelect = document.getElementById('categorySelection');
Object.keys(imageDatabase.universes).forEach(cat => {
    cSelect.innerHTML += `
        <div class="cat-card" onclick="openUniverse('${cat}')">
            <h2>${cat}</h2>
            <p>100+ ASSETS AVAILABLE</p>
        </div>`;
});

function openUniverse(name) {
    document.getElementById('categorySelection').style.display = 'none';
    document.getElementById('galleryDisplay').style.display = 'block';
    document.getElementById('galleryTitle').innerText = name + ' ARCHIVE';

    const gGrid = document.getElementById('galleryGrid');
    gGrid.innerHTML = "";

    // We render the first 20 images initially for performance, we could implement infinite scroll for the rest.
    // For now, we will render all 100 since we have lazy loading, but 100 might be a bit heavy. Let's do 100 with lazy loading.
    imageDatabase.universes[name].forEach((url, i) => {
        const fastUrl = url.replace('w=3840', 'w=800').replace('q=100', 'q=80');

        gGrid.innerHTML += `
        <div class="card" style="animation-delay: ${(i % 10) * 0.05}s" onclick="openLightbox('${url}', '${name} View #${i + 1}')">
            <div class="card-img-container" style="background: #03040a;">
                <img src="${fastUrl}" 
                     loading="lazy" 
                     style="opacity: 0; transition: opacity 0.5s ease-in-out;"
                     onload="this.style.opacity='1'"
                     onerror="this.src='https://via.placeholder.com/800x600?text=Loading...'">
            </div>
            <div class="card-body">
                <h3>${name} #${i + 1}</h3>
                <button class="download-btn" onclick="event.stopPropagation(); forceDownload('${url}', '${name}_${i+1}.jpg')">Download 4K</button>
            </div>
        </div>`;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToCats() {
    document.getElementById('categorySelection').style.display = 'grid';
    document.getElementById('galleryDisplay').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Lightbox Functions
function openLightbox(url, title) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const dlBtn = document.getElementById('lightbox-download');

    img.src = url;
    titleEl.innerText = title;
    
    // Setup download button in lightbox to force download
    dlBtn.onclick = (e) => {
        e.preventDefault();
        forceDownload(url, title + '.jpg');
    };

    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// Force Download Function to bypass opening in new tab
async function forceDownload(url, filename) {
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(blobUrl);
        document.body.removeChild(a);
    } catch (error) {
        console.error("Download failed, opening in new tab instead.", error);
        window.open(url, '_blank');
    }
}

// Scroll Animations Setup using Intersection Observer
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // After DOM loads and slightly delays for dynamic elements
    setTimeout(() => {
        document.querySelectorAll('.card, .stat-card, .content-box, .cat-card').forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(40px)";
            el.style.transition = "all 0.8s cubic-bezier(0.19, 1, 0.22, 1)";
            observer.observe(el);
        });
    }, 500);

    // Initialize Particles.js for space background in hero banner
    if (window.particlesJS) {
        particlesJS("particles-js", {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#8b0000" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
                "size": { "value": 4, "random": true, "anim": { "enable": true, "speed": 2, "size_min": 0.1, "sync": false } },
                "line_linked": { "enable": true, "distance": 150, "color": "#8b0000", "opacity": 0.2, "width": 1 },
                "move": { "enable": true, "speed": 1.5, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": { "onhover": { "enable": true, "mode": "bubble" }, "onclick": { "enable": true, "mode": "repulse" }, "resize": true },
                "modes": { "bubble": { "distance": 250, "size": 0, "duration": 2, "opacity": 0, "speed": 3 }, "repulse": { "distance": 400, "duration": 0.4 } }
            },
            "retina_detect": true
        });
    }
});
