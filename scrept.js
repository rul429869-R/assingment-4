let jobs = [
  {company:"Mobile First Corp", role:"React Native Developer", location:"Remote", salary:"$130k-$175k", status:"Not Applied"},
  {company:"WebFlow Agency", role:"Web Designer", location:"Los Angeles", salary:"$80k-$120k", status:"Not Applied"},
  {company:"DataViz Solutions", role:"Data Specialist", location:"Boston", salary:"$125k-$165k", status:"Not Applied"},
  {company:"TechNova", role:"Frontend Dev", location:"New York", salary:"$100k-$140k", status:"Not Applied"},
  {company:"CloudNet", role:"Backend Dev", location:"Remote", salary:"$110k-$150k", status:"Not Applied"},
  {company:"BrightAI", role:"ML Engineer", location:"Chicago", salary:"$140k-$180k", status:"Not Applied"},
  {company:"PixelCraft", role:"UI/UX Designer", location:"Austin", salary:"$90k-$120k", status:"Not Applied"},
  {company:"NextGen Apps", role:"Full Stack Dev", location:"Seattle", salary:"$120k-$160k", status:"Not Applied"},
];

function renderJobs(filter="All") {
  const jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  let filtered = filter === "All"
    ? jobs
    : jobs.filter(job => job.status === filter);

 
  if (filtered.length === 0) {
    jobList.innerHTML = `
      <div style="background:white;padding:30px;text-align:center;
      border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.05);">
        <h3 style="color:gray;">No Job Available</h3>
      </div>
      <div style="background:white;padding:30px;text-align:center;
      border-radius:10px;box-shadow:0 2px 10px rgba(43, 40, 40, 0.05);">
        <p style="color:gray;">Check back soon for new job opportunities </p> </div>
    `;
    updateStats();
    return;
  }

  filtered.forEach((job, index) => {
    jobList.innerHTML += `
      <div class="job-card">
        <span class="delete" onclick="deleteJob(${index})">🗑</span>
        <h4>${job.company}</h4>
        <div class="job-meta">${job.role} • ${job.location} • ${job.salary}</div>
        <div class="badge ${getClass(job.status)}">${job.status}</div>
        <div class="actions">
          <button class="btn-interview" onclick="updateStatus(${index},'Interview')">Interview</button>
          <button class="btn-reject" onclick="updateStatus(${index},'Rejected')">Rejected</button>
        </div>
      </div>
    `;
  });

  updateStats();
}

function updateStatus(index,status){
  jobs[index].status=status;
  renderJobs(status); // 🔥 filter same রাখবে
}

function deleteJob(index){
  jobs.splice(index,1);
  renderJobs();
}

function getClass(status){
  if(status==="Interview") return "interview";
  if(status==="Rejected") return "rejected";
  return "not";
}

function updateStats(){
  document.getElementById("total").textContent = jobs.length;
  document.getElementById("interview").textContent =
    jobs.filter(j=>j.status==="Interview").length;
  document.getElementById("rejected").textContent =
    jobs.filter(j=>j.status==="Rejected").length;
}

function filterJobs(type){
  document.querySelectorAll(".filters button")
    .forEach(btn=>btn.classList.remove("active"));
  event.target.classList.add("active");
  renderJobs(type);
}

renderJobs();