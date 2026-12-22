const d = portfolioData;
const byId = id => document.getElementById(id);
byId("hero-name").textContent = d.name;
byId("visual-name").textContent = d.name;
byId("hero-summary").textContent = d.summary;
byId("about-text").textContent = d.about;
byId("college-name").textContent = d.college.name;
byId("college-course").textContent = d.college.course;
byId("college-status").textContent = d.college.status;
byId("year").textContent = new Date().getFullYear();

byId("experience-list").innerHTML = d.experiences.map(item => `
  <article class="timeline-item">
    <div class="timeline-date">${item.period}</div>
    <div class="timeline-main"><h3>${item.company}</h3><div class="role">${item.role}</div><p>${item.description}</p></div>
  </article>`).join("");

byId("course-list").innerHTML = d.courses.map(item => `
  <div class="course-item"><div><b>${item.name}</b><br><span>${item.institution}</span></div><span>${item.year}</span></div>`).join("");

byId("skill-tags").innerHTML = d.skills.map(skill => `<span>${skill}</span>`).join("");
byId("contact-links").innerHTML = `
  <a href="mailto:${d.email}"><span>✉</span>${d.email}</a>
  <a href="https://wa.me/${d.whatsapp}" target="_blank" rel="noopener"><span>↗</span>${d.phoneDisplay} · WhatsApp</a>`;
