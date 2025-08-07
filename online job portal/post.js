document.getElementById("postJobForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const jobTitle = document.getElementById("jobTitle").value;
    const companyName = document.getElementById("companyName").value;
    const role = document.getElementById("role").value;
    const description = document.getElementById("description").value;
  
    const jobData = {
      jobTitle,
      companyName,
      role,
      description
    };
  
    // Simulate saving or sending to backend
    console.log("Job Posted:", jobData);
  
    // Show confirmation message
    document.getElementById("confirmation").style.display = "block";
  
    // Optionally clear the form
    document.getElementById("postJobForm").reset();
  });
  