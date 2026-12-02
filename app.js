// ─── STATE MANAGEMENT ───
let currentFilter = {
  habitat: 'all',
  status: 'all',
  search: '',
  sortBy: 'relevance'
};

let activeSpeciesForMap = speciesData[0];
let activeRegionKey = 'western_ghats';

// ─── 1. INITIALIZATION ───
document.addEventListener('DOMContentLoaded', () => {
  renderSpeciesGrid();
  updateMapForSpecies(activeSpeciesForMap);
  renderRegionThumbnails();
  setupFilterListeners();
  setupAIUpload();
});

// ─── 2. SPECIES GRID RENDERING ───
function getFilteredSpecies() {
  return speciesData.filter(s => {
    if (currentFilter.habitat !== 'all' && s.habitat.toLowerCase() !== currentFilter.habitat.toLowerCase()) {
      return false;
    }
    if (currentFilter.status !== 'all' && s.statusKey.toLowerCase() !== currentFilter.status.toLowerCase()) {
      return false;
    }
    if (currentFilter.search) {
      const q = currentFilter.search.toLowerCase();
      const matchName = s.name.toLowerCase().includes(q);
      const matchSci = s.sci.toLowerCase().includes(q);
      const matchRegion = s.region.toLowerCase().includes(q);
      if (!matchName && !matchSci && !matchRegion) return false;
    }
    return true;
  });
}

function renderSpeciesGrid() {
  const container = document.getElementById('speciesGridContainer');
  const filtered = getFilteredSpecies();

  const countElem = document.getElementById('resultsCountText');
  if (countElem) {
    countElem.textContent = `${filtered.length} results`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; color: #94a3b8;">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 0.75rem; color: #10b981;">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 4px;">No species match your criteria</h4>
        <p style="font-size: 0.85rem;">Try adjusting the habitat or status filters in the left sidebar.</p>
      </div>`;
    return;
  }

  container.innerHTML = filtered.map(s => `
    <div class="species-card" onclick="openSpeciesProfile(${s.id})">
      <div class="card-image-box">
        <img src="${s.image}" alt="${s.name}" loading="lazy">
      </div>
      <div class="card-content">
        <h3 class="card-title">${s.name}</h3>
        <p class="card-sci">${s.sci}</p>
        <span class="card-badge badge-${s.statusKey}">${s.status}</span>
      </div>
    </div>
  `).join('');
}

// ─── 3. FILTER EVENTS ───
function setupFilterListeners() {
  document.querySelectorAll('input[name="habitatFilter"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentFilter.habitat = e.target.value;
      renderSpeciesGrid();
    });
  });

  document.querySelectorAll('input[name="statusFilter"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      currentFilter.status = e.target.value;
      renderSpeciesGrid();
    });
  });

  const searchInput = document.getElementById('speciesSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentFilter.search = e.target.value.trim();
      renderSpeciesGrid();
    });
  }
}

function resetAllFilters() {
  currentFilter = { habitat: 'all', status: 'all', search: '', sortBy: 'relevance' };
  
  const defaultHab = document.querySelector('input[name="habitatFilter"][value="all"]');
  if (defaultHab) defaultHab.checked = true;

  const defaultStat = document.querySelector('input[name="statusFilter"][value="all"]');
  if (defaultStat) defaultStat.checked = true;

  const searchInput = document.getElementById('speciesSearchInput');
  if (searchInput) searchInput.value = '';

  renderSpeciesGrid();
}

// ─── 4. INTERACTIVE INDIA MAP & RATIOS ───
function updateMapForSpecies(species) {
  activeSpeciesForMap = species;

  const infoTitle = document.getElementById('mapInfoSpeciesName');
  const infoBadge = document.getElementById('mapInfoSpeciesBadge');
  const infoTagline = document.getElementById('mapInfoTagline');
  const ratioList = document.getElementById('mapRatioList');

  if (infoTitle) infoTitle.textContent = species.name;
  if (infoBadge) {
    infoBadge.textContent = species.status;
    infoBadge.className = `map-info-badge badge-${species.statusKey}`;
  }
  if (infoTagline) {
    infoTagline.textContent = `State distribution ratio & primary sanctuaries in India:`;
  }

  if (ratioList && species.stateDistribution) {
    ratioList.innerHTML = species.stateDistribution.map(dist => `
      <div class="ratio-row">
        <div class="ratio-labels">
          <span class="ratio-state-name">${dist.state}</span>
          <span class="ratio-val">${dist.ratio}% <span style="font-weight: 400; color: #94a3b8; font-size: 0.7rem;">(${dist.count})</span></span>
        </div>
        <div class="ratio-bar-bg">
          <div class="ratio-bar-fill" style="width: ${dist.ratio}%; background: ${dist.color};"></div>
        </div>
      </div>
    `).join('');
  }

  const pinsGroup = document.getElementById('svgMapPinsGroup');
  if (pinsGroup && species.mapPins) {
    pinsGroup.innerHTML = species.mapPins.map(pin => `
      <g class="map-pinpoint" onclick="handlePinClick('${pin.name}', '${pin.state}', '${pin.density}')">
        <circle cx="${pin.cx}" cy="${pin.cy}" r="14" fill="rgba(16, 185, 129, 0.25)" class="pin-pulse"/>
        <circle cx="${pin.cx}" cy="${pin.cy}" r="6" fill="#10b981" stroke="#041f12" stroke-width="2"/>
        <text x="${pin.cx + 12}" y="${pin.cy + 4}" fill="#ffffff" font-size="11" font-weight="700" font-family="'Plus Jakarta Sans', sans-serif" style="text-shadow: 0 2px 4px rgba(0,0,0,0.8);">${pin.name}</text>
      </g>
    `).join('');
  }
}

function handlePinClick(name, state, density) {
  alert(`📍 Hotspot: ${name} (${state})\nPopulation Density: ${density}\nSpecies: ${activeSpeciesForMap.name}`);
}

function selectRegionFilter(regionKey, element) {
  activeRegionKey = regionKey;
  
  document.querySelectorAll('.region-pill-btn').forEach(btn => btn.classList.remove('active'));
  if (element) element.classList.add('active');

  const match = speciesData.find(s => s.regionKey === regionKey) || speciesData[0];
  updateMapForSpecies(match);
}

function handleStateSelect(stateName) {
  if (!stateName) return;
  const found = speciesData.find(s => 
    s.stateDistribution && s.stateDistribution.some(d => d.state.toLowerCase().includes(stateName.toLowerCase()))
  );
  if (found) {
    updateMapForSpecies(found);
  }
}

function renderRegionThumbnails() {
  const container = document.getElementById('mapThumbnailsContainer');
  if (!container) return;

  container.innerHTML = regionsData.slice(0, 4).map(reg => `
    <div class="map-thumb-card" onclick="selectRegionFilter('${reg.key}')">
      <img src="${reg.image}" alt="${reg.name}">
      <div class="map-thumb-overlay">
        <span>${reg.name}</span>
      </div>
    </div>
  `).join('');
}

// ─── 5. SPECIES PROFILE MODAL ───
function openSpeciesProfile(speciesId) {
  const s = speciesData.find(item => item.id === speciesId);
  if (!s) return;

  const overlay = document.getElementById('speciesProfileModalOverlay');
  
  document.getElementById('modalMainPhoto').src = s.image;
  const galleryBox = document.getElementById('modalGalleryRow');
  if (galleryBox && s.gallery) {
    galleryBox.innerHTML = s.gallery.map((img, idx) => `
      <div class="profile-gallery-thumb" onclick="swapModalImage('${img}')">
        <img src="${img}" alt="Thumbnail ${idx + 1}">
      </div>
    `).join('');
  }

  document.getElementById('modalSpeciesName').textContent = s.name;
  document.getElementById('modalSpeciesSci').textContent = s.sci;
  
  const statusBadge = document.getElementById('modalStatusBadge');
  statusBadge.textContent = s.status;
  statusBadge.className = `card-badge badge-${s.statusKey}`;

  document.getElementById('modalHabitatVal').textContent = s.habitat;
  document.getElementById('modalRegionVal').textContent = s.region;
  document.getElementById('modalDietVal').textContent = s.diet;
  document.getElementById('modalLifespanVal').textContent = s.lifespan;
  document.getElementById('modalDesc').textContent = s.desc;

  const tabFacts = document.getElementById('tabContentFacts');
  if (tabFacts && s.facts) {
    tabFacts.innerHTML = `
      <ul style="padding-left: 1.25rem; display: flex; flex-direction: column; gap: 8px;">
        ${s.facts.map(f => `<li>${f}</li>`).join('')}
      </ul>
    `;
  }

  document.getElementById('modalPopVal').textContent = s.population;
  const threatsBox = document.getElementById('modalThreatsList');
  if (threatsBox && s.threats) {
    threatsBox.innerHTML = s.threats.map(t => `
      <li>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4"/><circle cx="12" cy="17" r="1"/></svg>
        ${t}
      </li>
    `).join('');
  }

  updateMapForSpecies(s);

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSpeciesProfile() {
  const overlay = document.getElementById('speciesProfileModalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function swapModalImage(newSrc) {
  const main = document.getElementById('modalMainPhoto');
  if (main) main.src = newSrc;
}

function switchProfileTab(tabName, btnElem) {
  document.querySelectorAll('.profile-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content-panel').forEach(p => p.style.display = 'none');

  btnElem.classList.add('active');
  const target = document.getElementById(`tabContent${tabName}`);
  if (target) target.style.display = 'block';
}

// ─── 6. AI SPECIES IDENTIFIER ───
function setupAIUpload() {
  const uploadArea = document.getElementById('aiDropArea');
  const fileInput = document.getElementById('aiFileInput');

  if (!uploadArea || !fileInput) return;

  uploadArea.addEventListener('click', () => fileInput.click());

  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  });

  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
  });

  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    if (e.dataTransfer.files.length) {
      handleAIFile(e.dataTransfer.files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleAIFile(e.target.files[0]);
    }
  });
}

function handleAIFile(file) {
  const resultCard = document.getElementById('aiResultContainer');
  if (!resultCard) return;

  resultCard.style.opacity = '0.5';

  const reader = new FileReader();
  reader.onload = (e) => {
    setTimeout(() => {
      const demo = aiRecognitionDemos.peafowl;

      document.getElementById('aiResultImg').src = e.target.result;
      document.getElementById('aiResultName').textContent = demo.name;
      document.getElementById('aiResultSci').textContent = demo.sci;
      document.getElementById('aiResultConfidence').textContent = demo.confidence;

      const badge = document.getElementById('aiResultBadge');
      badge.textContent = demo.status;
      badge.className = `card-badge badge-${demo.statusKey}`;

      resultCard.style.opacity = '1';
    }, 800);
  };
  reader.readAsDataURL(file);
}

function viewAIDetails() {
  const currentSpeciesName = document.getElementById('aiResultName').textContent;
  const match = speciesData.find(s => s.name.toLowerCase() === currentSpeciesName.toLowerCase());
  if (match) {
    openSpeciesProfile(match.id);
  }
}

// ─── 7. 3D HABITAT SIMULATOR & AR ───
function launch3DExperience() {
  alert("🌐 360° Habitat Virtual Tour Initialized!\nLoading 3D Photogrammetry scan of the Western Ghats Reserve...");
}

function triggerARMode() {
  alert("📱 AR Mode Ready: Point your camera at a flat surface to project a life-sized 3D Bengal Tiger model.");
}

function playAudioGuide() {
  alert("🎧 Audio Guide Playing: 'Narrative overview of India's Biodiversity Corridors & Apex Predators'.");
}