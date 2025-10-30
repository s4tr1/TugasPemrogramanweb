// ========================================
// BREEZE PROPERTY - FETCH API (ULTIMATE FIX)
// NO MORE SHAKING!
// ========================================

// Configuration
const API_CONFIG = {
  jsonPlaceholder: {
    endpoint: 'https://jsonplaceholder.typicode.com/photos',
    limit: 6
  }
};

async function fetchProperties() {
  const loadingEl = document.getElementById('loading');
  const errorEl = document.getElementById('error');
  const containerEl = document.getElementById('properties-container');

  try {
    loadingEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    
    // Set minimum height
    containerEl.style.minHeight = '600px';
    containerEl.innerHTML = '';
    
    const response = await fetch(
      `${API_CONFIG.jsonPlaceholder.endpoint}?_limit=${API_CONFIG.jsonPlaceholder.limit}`
    );

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    const data = await response.json();
    loadingEl.classList.add('hidden');
    
    renderProperties(data);

  } catch (error) {
    console.error('Error fetching properties:', error);
    loadingEl.classList.add('hidden');
    errorEl.classList.remove('hidden');
    errorEl.textContent = `Failed to load properties: ${error.message}`;
  }
}

// ========================================
// FUNGSI: Render Data ke HTML (NO ANIMATION!)
// ========================================

function renderProperties(properties) {
  const container = document.getElementById('properties-container');
  
  // CRITICAL FIX: Clear WITHOUT opacity animation
  container.innerHTML = '';

  // Data properti
  const propertyDetails = [
    { price: '$450,000', location: 'Beverly Hills, CA', beds: 3, baths: 2, sqft: '2,400' },
    { price: '$780,000', location: 'Manhattan, NY', beds: 4, baths: 3, sqft: '3,200' },
    { price: '$320,000', location: 'Austin, TX', beds: 2, baths: 2, sqft: '1,800' },
    { price: '$650,000', location: 'Miami Beach, FL', beds: 3, baths: 2.5, sqft: '2,800' },
    { price: '$890,000', location: 'San Francisco, CA', beds: 4, baths: 3, sqft: '3,500' },
    { price: '$520,000', location: 'Seattle, WA', beds: 3, baths: 2, sqft: '2,600' }
  ];

  // Create fragment
  const fragment = document.createDocumentFragment();

  // Loop setiap property
  properties.forEach((property, index) => {
    const detail = propertyDetails[index];
    
    const propertyCard = document.createElement('div');
    propertyCard.className = 'property-card bg-white rounded-lg shadow-lg overflow-hidden';
    
    propertyCard.innerHTML = `
      <div class="relative">
        <img src="${property.thumbnailUrl}" 
             alt="${property.title}" 
             class="w-full h-64 object-cover"
             loading="lazy"
             onerror="this.src='https://via.placeholder.com/600x400/1F2937/FBBF24?text=Property+Image'">
        <div class="absolute top-4 right-4 bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-lg shadow-lg">
          ${detail.price}
        </div>
      </div>
      
      <div class="p-6">
        <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
          ${property.title}
        </h3>
        
        <p class="text-gray-600 flex items-center mb-4">
          <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
          </svg>
          <span class="truncate">${detail.location}</span>
        </p>
        
        <div class="flex justify-between text-gray-700 text-sm border-t pt-4">
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-1 text-yellow-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
            </svg>
            <span>${detail.beds} Beds</span>
          </div>
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-1 text-yellow-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clip-rule="evenodd"></path>
            </svg>
            <span>${detail.baths} Baths</span>
          </div>
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-1 text-yellow-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path>
            </svg>
            <span>${detail.sqft} sqft</span>
          </div>
        </div>
        
        <button onclick="alert('Property Details Coming Soon!')" class="mt-4 w-full bg-gray-900 text-white font-semibold py-3 rounded-lg hover:bg-gray-800 transition-all duration-300">
          View Details
        </button>
      </div>
    `;
    
    // CRITICAL FIX: NO animation! Just append directly
    fragment.appendChild(propertyCard);
  });

  // CRITICAL FIX: Append immediately WITHOUT setTimeout
  container.appendChild(fragment);
}

// ========================================
// FUNGSI: Filter Properties by Type
// ========================================

function filterProperties(type) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-yellow-400', 'text-gray-900');
    btn.classList.add('bg-gray-800', 'text-white');
  });
  
  event.target.classList.remove('bg-gray-800', 'text-white');
  event.target.classList.add('bg-yellow-400', 'text-gray-900');
  
  console.log(`Filtering by: ${type}`);
  fetchProperties();
}

// ========================================
// INISIALISASI
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('🏠 Breeze Property - ULTIMATE FIX Active');
  
  // Auto-fetch saat halaman dimuat
  fetchProperties();
  
  // Setup filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterProperties(btn.dataset.type);
    });
  });
});

// Export untuk testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { fetchProperties, renderProperties };
}