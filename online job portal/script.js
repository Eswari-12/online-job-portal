const jobList = document.getElementById("jobList");
const jobForm = document.getElementById("jobForm");
const searchInput = document.getElementById("searchInput");

let jobs = [
  { title: "Frontend Developer", company: "TechCorp", description: "Looking for a React expert." },
  { title: "Backend Developer", company: "DataSoft", description: "Node.js and Express required." },
];

// Render jobs
function displayJobs(filter = "") {
  jobList.innerHTML = "";
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(filter.toLowerCase()) || 
    job.company.toLowerCase().includes(filter.toLowerCase())
  );

  filteredJobs.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.classList.add("job-card");
    jobCard.innerHTML = `
      <h3>${job.title}</h3>
      <h4>${job.company}</h4>
      <p>${job.description}</p>
    `;
    jobList.appendChild(jobCard);
  });
}

jobForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const company = document.getElementById("company").value;
  const description = document.getElementById("description").value;

  jobs.push({ title, company, description });
  jobForm.reset();
  displayJobs();
});

searchInput.addEventListener("input", () => {
  displayJobs(searchInput.value);
});

displayJobs(); // Initial render
