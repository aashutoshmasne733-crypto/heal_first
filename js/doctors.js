// ============================================
// Doctor Data
// ============================================
const doctors = [
  {
    id: 1,
    name: 'Dr. Ananya Sharma',
    slug: 'dr-ananya-sharma',
    speciality: 'Cardiology',
    qualification: 'MD, DM (Cardiology)',
    experience: 12,
    expertise: 'Interventional Cardiology, Heart Failure',
    photo: 'images/assets/05_Staff_and_Team/HealFirst_Nursing_Staff_Team.jpg',
    contact: '+91 9876543210',
    timings: 'Mon-Fri 9AM-1PM'
  },
  {
    id: 2,
    name: 'Dr. Rajesh Kumar',
    slug: 'dr-rajesh-kumar',
    speciality: 'Orthopedics',
    qualification: 'MS, DNB (Orthopedics)',
    experience: 15,
    expertise: 'Joint Replacement, Sports Injuries',
    photo: 'images/assets/05_Staff_and_Team/HealFirst_Nursing_Staff_Team.jpg',
    contact: '+91 9876543211',
    timings: 'Mon-Sat 10AM-4PM'
  }
  // Add more doctors as needed
];

// Render function
function renderDoctors(filter = 'all') {
  const container = document.getElementById('doctor-grid');
  if (!container) return;
  const filtered = filter === 'all' ? doctors : doctors.filter(d => d.speciality === filter);
  if (filtered.length === 0) {
    container.innerHTML = '<p>No doctors found for this speciality.</p>';
    return;
  }
  let html = '';
  filtered.forEach(d => {
    html += `
      <div class="doctor-card reveal">
        <img src="${d.photo}" alt="${d.name}" />
        <h3>${d.name}</h3>
        <p class="speciality">${d.speciality}</p>
        <p><strong>${d.qualification}</strong></p>
        <p>${d.experience} years experience</p>
        <p>${d.timings}</p>
        <a href="appointment.html?doctor=${d.slug}" class="btn btn--primary" style="margin-top:10px;">Book Appointment</a>
      </div>
    `;
  });
  container.innerHTML = html;
}

// Setup filters on doctors page
document.addEventListener('DOMContentLoaded', function() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        renderDoctors(filter);
      });
    });
    // Initial render with all
    renderDoctors('all');
  }
});