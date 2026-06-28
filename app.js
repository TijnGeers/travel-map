// ============================================
// MyTravelMap - Interactive Travel Map App
// ============================================

const TOTAL_COUNTRIES = 195;
const WORLD_DATA_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// Country to continent mapping
const CONTINENT_MAP = {
    'Africa': ['Algeria','Angola','Benin','Botswana','Burkina Faso','Burundi','Cameroon','Cape Verde','Central African Rep.','Chad','Comoros','Congo','Dem. Rep. Congo','Djibouti','Egypt','Eq. Guinea','Equatorial Guinea','Eritrea','eSwatini','Swaziland','Ethiopia','Gabon','Gambia','Ghana','Guinea','Guinea-Bissau','Ivory Coast',"Côte d'Ivoire",'Kenya','Lesotho','Liberia','Libya','Madagascar','Malawi','Mali','Mauritania','Mauritius','Morocco','Mozambique','Namibia','Niger','Nigeria','Rwanda','São Tomé and Principe','Senegal','Seychelles','Sierra Leone','Somalia','Somaliland','South Africa','S. Sudan','South Sudan','Sudan','Tanzania','Togo','Tunisia','Uganda','Zambia','Zimbabwe'],
    'Asia': ['Afghanistan','Armenia','Azerbaijan','Bahrain','Bangladesh','Bhutan','Brunei','Cambodia','China','Cyprus','Georgia','India','Indonesia','Iran','Iraq','Israel','Japan','Jordan','Kazakhstan','Kuwait','Kyrgyzstan','Laos','Lebanon','Malaysia','Maldives','Mongolia','Myanmar','Nepal','North Korea','Oman','Pakistan','Palestine','Philippines','Qatar','Saudi Arabia','Singapore','South Korea','Sri Lanka','Syria','Taiwan','Tajikistan','Thailand','Timor-Leste','East Timor','Turkey','Turkmenistan','United Arab Emirates','Uzbekistan','Vietnam','Yemen'],
    'Europe': ['Albania','Andorra','Austria','Belarus','Belgium','Bosnia and Herz.','Bosnia and Herzegovina','Bulgaria','Croatia','Czech Rep.','Czechia','Czech Republic','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Ireland','Italy','Kosovo','Latvia','Liechtenstein','Lithuania','Luxembourg','Malta','Moldova','Monaco','Montenegro','Netherlands','North Macedonia','Macedonia','Norway','Poland','Portugal','Romania','Russia','San Marino','Serbia','Slovakia','Slovenia','Spain','Sweden','Switzerland','Ukraine','United Kingdom','Vatican City'],
    'North America': ['Antigua and Barbuda','Bahamas','Barbados','Belize','Canada','Costa Rica','Cuba','Dominica','Dominican Rep.','Dominican Republic','El Salvador','Grenada','Guatemala','Haiti','Honduras','Jamaica','Mexico','Nicaragua','Panama','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Trinidad and Tobago','United States of America','United States'],
    'South America': ['Argentina','Bolivia','Brazil','Chile','Colombia','Ecuador','Guyana','Paraguay','Peru','Suriname','Uruguay','Venezuela'],
    'Oceania': ['Australia','Fiji','Kiribati','Marshall Islands','Micronesia','Nauru','New Zealand','Palau','Papua New Guinea','Samoa','Solomon Islands','Solomon Is.','Tonga','Tuvalu','Vanuatu'],
    'Antarctica': ['Antarctica']
};

// Country flag emoji codes (ISO 3166-1 alpha-2 to emoji)
const COUNTRY_FLAGS = {
    'Afghanistan': '🇦🇫', 'Albania': '🇦🇱', 'Algeria': '🇩🇿', 'Argentina': '🇦🇷',
    'Armenia': '🇦🇲', 'Australia': '🇦🇺', 'Austria': '🇦🇹', 'Azerbaijan': '🇦🇿',
    'Bahamas': '🇧🇸', 'Bangladesh': '🇧🇩', 'Belarus': '🇧🇾', 'Belgium': '🇧🇪',
    'Belize': '🇧🇿', 'Benin': '🇧🇯', 'Bhutan': '🇧🇹', 'Bolivia': '🇧🇴',
    'Bosnia and Herz.': '🇧🇦', 'Botswana': '🇧🇼', 'Brazil': '🇧🇷', 'Brunei': '🇧🇳',
    'Bulgaria': '🇧🇬', 'Burkina Faso': '🇧🇫', 'Burundi': '🇧🇮', 'Cambodia': '🇰🇭',
    'Cameroon': '🇨🇲', 'Canada': '🇨🇦', 'Central African Rep.': '🇨🇫', 'Chad': '🇹🇩',
    'Chile': '🇨🇱', 'China': '🇨🇳', 'Colombia': '🇨🇴', 'Congo': '🇨🇬',
    'Costa Rica': '🇨🇷', 'Croatia': '🇭🇷', 'Cuba': '🇨🇺', 'Cyprus': '🇨🇾',
    'Czech Rep.': '🇨🇿', 'Czechia': '🇨🇿', 'Dem. Rep. Congo': '🇨🇩',
    'Denmark': '🇩🇰', 'Dominican Rep.': '🇩🇴', 'Ecuador': '🇪🇨', 'Egypt': '🇪🇬',
    'El Salvador': '🇸🇻', 'Eq. Guinea': '🇬🇶', 'Eritrea': '🇪🇷', 'Estonia': '🇪🇪',
    'eSwatini': '🇸🇿', 'Ethiopia': '🇪🇹', 'Finland': '🇫🇮', 'France': '🇫🇷',
    'Gabon': '🇬🇦', 'Gambia': '🇬🇲', 'Georgia': '🇬🇪', 'Germany': '🇩🇪',
    'Ghana': '🇬🇭', 'Greece': '🇬🇷', 'Guatemala': '🇬🇹', 'Guinea': '🇬🇳',
    'Guinea-Bissau': '🇬🇼', 'Guyana': '🇬🇾', 'Haiti': '🇭🇹', 'Honduras': '🇭🇳',
    'Hungary': '🇭🇺', 'Iceland': '🇮🇸', 'India': '🇮🇳', 'Indonesia': '🇮🇩',
    'Iran': '🇮🇷', 'Iraq': '🇮🇶', 'Ireland': '🇮🇪', 'Israel': '🇮🇱',
    'Italy': '🇮🇹', 'Jamaica': '🇯🇲', 'Japan': '🇯🇵', 'Jordan': '🇯🇴',
    'Kazakhstan': '🇰🇿', 'Kenya': '🇰🇪', 'Kosovo': '🇽🇰', 'Kuwait': '🇰🇼',
    'Kyrgyzstan': '🇰🇬', 'Laos': '🇱🇦', 'Latvia': '🇱🇻', 'Lebanon': '🇱🇧',
    'Lesotho': '🇱🇸', 'Liberia': '🇱🇷', 'Libya': '🇱🇾', 'Lithuania': '🇱🇹',
    'Luxembourg': '🇱🇺', 'Madagascar': '🇲🇬', 'Malawi': '🇲🇼', 'Malaysia': '🇲🇾',
    'Mali': '🇲🇱', 'Mauritania': '🇲🇷', 'Mexico': '🇲🇽', 'Moldova': '🇲🇩',
    'Mongolia': '🇲🇳', 'Montenegro': '🇲🇪', 'Morocco': '🇲🇦', 'Mozambique': '🇲🇿',
    'Myanmar': '🇲🇲', 'Namibia': '🇳🇦', 'Nepal': '🇳🇵', 'Netherlands': '🇳🇱',
    'New Zealand': '🇳🇿', 'Nicaragua': '🇳🇮', 'Niger': '🇳🇪', 'Nigeria': '🇳🇬',
    'North Korea': '🇰🇵', 'North Macedonia': '🇲🇰', 'Norway': '🇳🇴', 'Oman': '🇴🇲',
    'Pakistan': '🇵🇰', 'Palestine': '🇵🇸', 'Panama': '🇵🇦', 'Papua New Guinea': '🇵🇬',
    'Paraguay': '🇵🇾', 'Peru': '🇵🇪', 'Philippines': '🇵🇭', 'Poland': '🇵🇱',
    'Portugal': '🇵🇹', 'Qatar': '🇶🇦', 'Romania': '🇷🇴', 'Russia': '🇷🇺',
    'Rwanda': '🇷🇼', 'Saudi Arabia': '🇸🇦', 'Senegal': '🇸🇳', 'Serbia': '🇷🇸',
    'Sierra Leone': '🇸🇱', 'Singapore': '🇸🇬', 'Slovakia': '🇸🇰', 'Slovenia': '🇸🇮',
    'Solomon Is.': '🇸🇧', 'Somalia': '🇸🇴', 'South Africa': '🇿🇦', 'South Korea': '🇰🇷',
    'S. Sudan': '🇸🇸', 'Spain': '🇪🇸', 'Sri Lanka': '🇱🇰', 'Sudan': '🇸🇩',
    'Suriname': '🇸🇷', 'Sweden': '🇸🇪', 'Switzerland': '🇨🇭', 'Syria': '🇸🇾',
    'Taiwan': '🇹🇼', 'Tajikistan': '🇹🇯', 'Tanzania': '🇹🇿', 'Thailand': '🇹🇭',
    'Timor-Leste': '🇹🇱', 'Togo': '🇹🇬', 'Trinidad and Tobago': '🇹🇹',
    'Tunisia': '🇹🇳', 'Turkey': '🇹🇷', 'Turkmenistan': '🇹🇲', 'Uganda': '🇺🇬',
    'Ukraine': '🇺🇦', 'United Arab Emirates': '🇦🇪', 'United Kingdom': '🇬🇧',
    'United States of America': '🇺🇸', 'Uruguay': '🇺🇾', 'Uzbekistan': '🇺🇿',
    'Venezuela': '🇻🇪', 'Vietnam': '🇻🇳', 'Yemen': '🇾🇪', 'Zambia': '🇿🇲',
    'Zimbabwe': '🇿🇼', 'Angola': '🇦🇴', 'Antarctica': '🇦🇶',
    'Côte d\'Ivoire': '🇨🇮', 'Djibouti': '🇩🇯', 'Fiji': '🇫🇯',
    'Somaliland': '🏴', 'South Sudan': '🇸🇸', 'Macedonia': '🇲🇰',
    'Swaziland': '🇸🇿'
};

// Continent country counts (approximate for percentage calc)
const CONTINENT_TOTALS = {
    'Africa': 54,
    'Asia': 48,
    'Europe': 44,
    'North America': 23,
    'South America': 12,
    'Oceania': 14,
    'Antarctica': 1
};

// ============================================
// State Management
// ============================================

let state = {
    visited: [],
    bucketList: [],
};

function loadState() {
    try {
        const saved = localStorage.getItem('travelmap_state');
        if (saved) {
            state = JSON.parse(saved);
        }
    } catch (e) {
        console.error('Error loading state:', e);
    }
}

function saveState() {
    try {
        localStorage.setItem('travelmap_state', JSON.stringify(state));
    } catch (e) {
        console.error('Error saving state:', e);
    }
}

// ============================================
// Map Initialization
// ============================================

let svg, g, path, zoom;
let worldData = null;
let countries = null;

async function initMap() {
    const container = document.getElementById('world-map');
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create SVG
    svg = d3.select('#world-map')
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMidYMid meet');

    // Create group for zoom
    g = svg.append('g');

    // Setup projection
    const projection = d3.geoMercator()
        .scale(width / 6.5)
        .translate([width / 2, height / 1.5]);

    path = d3.geoPath().projection(projection);

    // Setup zoom
    zoom = d3.zoom()
        .scaleExtent([1, 8])
        .on('zoom', (event) => {
            g.attr('transform', event.transform);
        });

    svg.call(zoom);

    // Load world data
    try {
        worldData = await d3.json(WORLD_DATA_URL);
        countries = topojson.feature(worldData, worldData.objects.countries).features;
        renderMap();
    } catch (error) {
        console.error('Error loading map data:', error);
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 40px;">Kan kaartdata niet laden. Check je internetverbinding.</p>';
    }
}

function renderMap() {
    // Get country names from the ID
    const countryNames = new Map();
    if (worldData.objects.countries.geometries) {
        worldData.objects.countries.geometries.forEach(geo => {
            countryNames.set(geo.id, geo.properties.name);
        });
    }

    g.selectAll('path')
        .data(countries)
        .join('path')
        .attr('d', path)
        .attr('class', d => {
            const name = d.properties.name;
            let cls = 'country';
            if (state.visited.includes(name)) cls += ' visited';
            else if (state.bucketList.includes(name)) cls += ' bucket';
            return cls;
        })
        .on('click', (event, d) => {
            const name = d.properties.name;
            openCountryModal(name);
        })
        .on('mouseenter', (event, d) => {
            showTooltip(event, d.properties.name);
        })
        .on('mousemove', (event) => {
            moveTooltip(event);
        })
        .on('mouseleave', () => {
            hideTooltip();
        });

    // Add legend
    addLegend();
}

function updateMapColors() {
    g.selectAll('path.country')
        .attr('class', d => {
            const name = d.properties.name;
            let cls = 'country';
            if (state.visited.includes(name)) cls += ' visited';
            else if (state.bucketList.includes(name)) cls += ' bucket';
            return cls;
        });
}

function addLegend() {
    const container = document.getElementById('map-container');
    if (document.querySelector('.map-legend')) return;
    
    const legend = document.createElement('div');
    legend.className = 'map-legend';
    legend.innerHTML = `
        <div class="legend-item">
            <div class="legend-color visited"></div>
            <span>Bezocht</span>
        </div>
        <div class="legend-item">
            <div class="legend-color bucket"></div>
            <span>Bucket List</span>
        </div>
    `;
    container.appendChild(legend);
}

// ============================================
// Tooltip
// ============================================

const tooltip = document.getElementById('tooltip');

function showTooltip(event, name) {
    let status = '';
    if (state.visited.includes(name)) status = ' ✓ Bezocht';
    else if (state.bucketList.includes(name)) status = ' ★ Bucket List';
    
    const flag = COUNTRY_FLAGS[name] || '🏳️';
    tooltip.innerHTML = `${flag} ${name}${status}`;
    tooltip.classList.add('visible');
    moveTooltip(event);
}

function moveTooltip(event) {
    tooltip.style.left = (event.clientX + 12) + 'px';
    tooltip.style.top = (event.clientY - 10) + 'px';
}

function hideTooltip() {
    tooltip.classList.remove('visible');
}

// ============================================
// Country Modal
// ============================================

let selectedCountry = null;

function openCountryModal(name) {
    selectedCountry = name;
    const modal = document.getElementById('country-modal');
    const flag = COUNTRY_FLAGS[name] || '🏳️';
    
    document.getElementById('modal-country-name').textContent = `${flag} ${name}`;
    
    const continent = getContinent(name);
    let info = continent ? `Continent: ${continent}` : '';
    if (state.visited.includes(name)) info += ' • Status: Bezocht ✓';
    else if (state.bucketList.includes(name)) info += ' • Status: Op bucket list ★';
    document.getElementById('modal-country-info').textContent = info;
    
    modal.classList.add('open');
}

function closeCountryModal() {
    document.getElementById('country-modal').classList.remove('open');
    selectedCountry = null;
}

// ============================================
// Actions
// ============================================

function markVisited(name) {
    if (!state.visited.includes(name)) {
        state.visited.push(name);
    }
    // Remove from bucket list if present
    state.bucketList = state.bucketList.filter(c => c !== name);
    saveState();
    updateMapColors();
    updateStats();
}

function addToBucketList(name) {
    if (!state.bucketList.includes(name) && !state.visited.includes(name)) {
        state.bucketList.push(name);
    }
    saveState();
    updateMapColors();
    updateStats();
}

function removeCountry(name) {
    state.visited = state.visited.filter(c => c !== name);
    state.bucketList = state.bucketList.filter(c => c !== name);
    saveState();
    updateMapColors();
    updateStats();
}

// ============================================
// Stats
// ============================================

function getContinent(countryName) {
    for (const [continent, countries] of Object.entries(CONTINENT_MAP)) {
        if (countries.includes(countryName)) return continent;
    }
    return null;
}

function getContinentStats() {
    const stats = {};
    for (const continent of Object.keys(CONTINENT_MAP)) {
        stats[continent] = { visited: 0, total: CONTINENT_TOTALS[continent] };
    }
    
    for (const country of state.visited) {
        const continent = getContinent(country);
        if (continent && stats[continent]) {
            stats[continent].visited++;
        }
    }
    
    return stats;
}

function updateStats() {
    const numVisited = state.visited.length;
    const percentage = Math.round((numVisited / TOTAL_COUNTRIES) * 100);
    const continentStats = getContinentStats();
    const continentsVisited = Object.values(continentStats).filter(s => s.visited > 0).length;
    
    // Update stats bar
    animateNumber('stat-countries', numVisited);
    document.getElementById('stat-percentage').textContent = percentage + '%';
    document.getElementById('stat-continents').textContent = `${continentsVisited}/7`;
    
    // Update detailed stats
    document.getElementById('detail-countries').textContent = numVisited;
    document.getElementById('detail-percentage').textContent = percentage + '%';
    document.getElementById('detail-continents').textContent = `${continentsVisited}/7`;
    document.getElementById('detail-bucket').textContent = state.bucketList.length;
    
    // Update continent list
    const continentList = document.getElementById('continent-list');
    continentList.innerHTML = '';
    for (const [continent, data] of Object.entries(continentStats)) {
        if (continent === 'Antarctica') continue;
        const pct = Math.round((data.visited / data.total) * 100);
        continentList.innerHTML += `
            <div class="continent-item">
                <span class="continent-name">${continent}</span>
                <div class="continent-bar">
                    <div class="continent-bar-fill" style="width: ${pct}%"></div>
                </div>
                <span class="continent-count">${data.visited}/${data.total}</span>
            </div>
        `;
    }
    
    // Update visited countries list
    const visitedList = document.getElementById('visited-countries-list');
    if (state.visited.length === 0) {
        visitedList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.85rem;">Nog geen landen bezocht. Klik op een land op de kaart!</p>';
    } else {
        visitedList.innerHTML = state.visited.sort().map(name => {
            const flag = COUNTRY_FLAGS[name] || '🏳️';
            return `<div class="visited-country-item"><span class="visited-country-flag">${flag}</span><span>${name}</span></div>`;
        }).join('');
    }
    
    // Update bucket list
    updateBucketList();
}

function updateBucketList() {
    const bucketItems = document.getElementById('bucket-list-items');
    if (state.bucketList.length === 0) {
        bucketItems.innerHTML = '<p style="color: var(--text-muted); font-size: 0.85rem;">Je bucket list is nog leeg. Klik op een land op de kaart en kies "Bucket List"!</p>';
    } else {
        bucketItems.innerHTML = state.bucketList.map(name => {
            const flag = COUNTRY_FLAGS[name] || '🏳️';
            return `
                <div class="bucket-item">
                    <div class="bucket-item-left">
                        <span class="bucket-item-flag">${flag}</span>
                        <span class="bucket-item-name">${name}</span>
                    </div>
                    <button class="bucket-item-btn" onclick="removeBucketItem('${name.replace(/'/g, "\\'")}')" title="Verwijderen">✕</button>
                </div>
            `;
        }).join('');
    }
}

function removeBucketItem(name) {
    state.bucketList = state.bucketList.filter(c => c !== name);
    saveState();
    updateMapColors();
    updateStats();
}

function animateNumber(elementId, target) {
    const el = document.getElementById(elementId);
    const current = parseInt(el.textContent) || 0;
    if (current === target) return;
    
    const diff = target - current;
    const steps = Math.min(Math.abs(diff), 20);
    const increment = diff / steps;
    let step = 0;
    
    const interval = setInterval(() => {
        step++;
        if (step >= steps) {
            el.textContent = target;
            clearInterval(interval);
        } else {
            el.textContent = Math.round(current + increment * step);
        }
    }, 30);
}

// ============================================
// Share
// ============================================

function openShareModal() {
    const modal = document.getElementById('share-modal');
    const preview = document.getElementById('share-preview');
    
    const numVisited = state.visited.length;
    const percentage = Math.round((numVisited / TOTAL_COUNTRIES) * 100);
    const continentStats = getContinentStats();
    const continentsVisited = Object.values(continentStats).filter(s => s.visited > 0).length;
    
    preview.innerHTML = `
        <div class="share-title">🌍 MyTravelMap</div>
        <div class="share-stats">
            <div>
                <span class="share-stat-value">${numVisited}</span>
                landen bezocht
            </div>
            <div>
                <span class="share-stat-value">${percentage}%</span>
                van de wereld
            </div>
            <div>
                <span class="share-stat-value">${continentsVisited}/7</span>
                continenten
            </div>
        </div>
        <div style="margin-top: 12px; font-size: 0.8rem; color: var(--text-muted);">
            ${state.visited.slice(0, 10).map(n => COUNTRY_FLAGS[n] || '🏳️').join(' ')}
            ${state.visited.length > 10 ? ` +${state.visited.length - 10} meer` : ''}
        </div>
    `;
    
    modal.classList.add('open');
}

function closeShareModal() {
    document.getElementById('share-modal').classList.remove('open');
}

function downloadShareImage() {
    // Create a canvas-based share image
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 400);
    gradient.addColorStop(0, '#0f0f23');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 400);
    
    // Title
    ctx.fillStyle = '#818cf8';
    ctx.font = 'bold 32px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MyTravelMap', 400, 60);
    
    // Stats
    const numVisited = state.visited.length;
    const percentage = Math.round((numVisited / TOTAL_COUNTRIES) * 100);
    const continentStats = getContinentStats();
    const continentsVisited = Object.values(continentStats).filter(s => s.visited > 0).length;
    
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 64px Inter, sans-serif';
    ctx.fillText(numVisited.toString(), 200, 180);
    ctx.fillText(percentage + '%', 400, 180);
    ctx.fillText(continentsVisited + '/7', 600, 180);
    
    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText('landen bezocht', 200, 210);
    ctx.fillText('van de wereld', 400, 210);
    ctx.fillText('continenten', 600, 210);
    
    // Country flags
    ctx.font = '24px sans-serif';
    const flags = state.visited.slice(0, 15).map(n => COUNTRY_FLAGS[n] || '🏳️').join('  ');
    ctx.fillText(flags, 400, 300);
    
    // Watermark
    ctx.fillStyle = '#64748b';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText('mytravelmap.app', 400, 370);
    
    // Download
    const link = document.createElement('a');
    link.download = 'my-travel-map.png';
    link.href = canvas.toDataURL();
    link.click();
}

// ============================================
// Zoom Controls
// ============================================

function setupZoomControls() {
    document.getElementById('zoom-in').addEventListener('click', () => {
        svg.transition().duration(300).call(zoom.scaleBy, 1.5);
    });
    
    document.getElementById('zoom-out').addEventListener('click', () => {
        svg.transition().duration(300).call(zoom.scaleBy, 0.67);
    });
    
    document.getElementById('zoom-reset').addEventListener('click', () => {
        svg.transition().duration(500).call(zoom.transform, d3.zoomIdentity);
    });
}

// ============================================
// Event Listeners
// ============================================

function setupEventListeners() {
    // Stats panel
    document.getElementById('btn-stats').addEventListener('click', () => {
        document.getElementById('panel-stats').classList.toggle('open');
        document.getElementById('panel-bucket').classList.remove('open');
    });
    document.getElementById('close-stats').addEventListener('click', () => {
        document.getElementById('panel-stats').classList.remove('open');
    });
    
    // Bucket list panel
    document.getElementById('btn-bucketlist').addEventListener('click', () => {
        document.getElementById('panel-bucket').classList.toggle('open');
        document.getElementById('panel-stats').classList.remove('open');
    });
    document.getElementById('close-bucket').addEventListener('click', () => {
        document.getElementById('panel-bucket').classList.remove('open');
    });
    
    // Share
    document.getElementById('btn-share').addEventListener('click', openShareModal);
    document.getElementById('share-cancel').addEventListener('click', closeShareModal);
    document.getElementById('share-download').addEventListener('click', downloadShareImage);
    
    // Country modal actions
    document.getElementById('modal-btn-visited').addEventListener('click', () => {
        if (selectedCountry) {
            markVisited(selectedCountry);
            closeCountryModal();
        }
    });
    
    document.getElementById('modal-btn-bucket').addEventListener('click', () => {
        if (selectedCountry) {
            addToBucketList(selectedCountry);
            closeCountryModal();
        }
    });
    
    document.getElementById('modal-btn-remove').addEventListener('click', () => {
        if (selectedCountry) {
            removeCountry(selectedCountry);
            closeCountryModal();
        }
    });
    
    document.getElementById('modal-cancel').addEventListener('click', closeCountryModal);
    
    // Close modals on backdrop click
    document.getElementById('country-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeCountryModal();
    });
    document.getElementById('share-modal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeShareModal();
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCountryModal();
            closeShareModal();
            document.getElementById('panel-stats').classList.remove('open');
            document.getElementById('panel-bucket').classList.remove('open');
        }
    });
}

// ============================================
// Initialize
// ============================================

async function init() {
    loadState();
    await initMap();
    setupZoomControls();
    setupEventListeners();
    updateStats();
}

// Start the app
init();
