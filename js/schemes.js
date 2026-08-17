// ============================================
// Schemes Data (verified = 1 for real schemes)
// ============================================
const schemes = [
  {
    id: 1,
    name: 'Ayushman Bharat - PMJAY',
    slug: 'ayushman-bharat',
    type: 'government',
    issuing_authority: 'Government of India',
    description: 'Health insurance coverage for secondary and tertiary care.',
    eligibility: 'Families in the bottom 40% of the population',
    documents: 'Aadhaar, Ration Card, Income Certificate',
    coverage: 'Up to ₹5 lakh per family per year',
    official_link: 'https://pmjay.gov.in',
    verified: 1
  },
  {
    id: 2,
    name: 'State Health Scheme',
    slug: 'state-health-scheme',
    type: 'government',
    issuing_authority: 'State Government',
    description: 'State-specific health insurance for residents.',
    eligibility: 'Residents with annual income below ₹3 lakh',
    documents: 'Income certificate, address proof',
    coverage: '₹3 lakh per family',
    official_link: '#',
    verified: 1
  },
  {
    id: 3,
    name: 'NGO Medical Aid Program',
    slug: 'ngo-medical-aid',
    type: 'non-government',
    issuing_authority: 'Heal Foundation',
    description: 'Financial assistance for cancer and cardiac treatments.',
    eligibility: 'Below poverty line patients',
    documents: 'Doctor’s prescription, income proof',
    coverage: 'Up to ₹2 lakh',
    official_link: '#',
    verified: 1
  },
  // Add more schemes as needed
];

function renderSchemes(filter = 'all') {
  const container = document.getElementById('scheme-grid');
  if (!container) return;
  const filtered = filter === 'all' ? schemes : schemes.filter(s => s.type === filter);
  if (filtered.length === 0) {
    container.innerHTML = '<p>No schemes found for this category.</p>';
    return;
  }
  let html = '';
  filtered.forEach(s => {
    const tagClass = s.type === 'government' ? 'tag-govt' : 'tag-ngo';
    const tagLabel = s.type === 'government' ? 'Government' : 'Non-Government';
    html += `
      <div class="scheme-card">
        <span class="tag ${tagClass}">${tagLabel}</span>
        <h3>${s.name}</h3>
        <p><strong>Issuing Authority:</strong> ${s.issuing_authority}</p>
        <p>${s.description}</p>
        <p><strong>Eligibility:</strong> ${s.eligibility}</p>
        <p><strong>Coverage:</strong> ${s.coverage}</p>
        <a href="${s.official_link}" target="_blank" class="btn btn--secondary" style="margin-top:10px;">Official Link</a>
      </div>
    `;
  });
  container.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', function() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        renderSchemes(this.dataset.filter);
      });
    });
    renderSchemes('all');
  }
});