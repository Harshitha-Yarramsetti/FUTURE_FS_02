const form = document.getElementById("leadForm");

form.addEventListener("submit", async (e)=>{
e.preventDefault();

const lead = {
name: document.getElementById("name").value,
email: document.getElementById("email").value,
source: document.getElementById("source").value,
status: document.getElementById("status").value,
notes: document.getElementById("notes").value
};

await fetch("http://localhost:5000/addLead",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(lead)
});

alert("Lead Added");
loadLeads();
});

async function loadLeads(){
const res = await fetch("http://localhost:5000/leads");
const data = await res.json();

const list = document.getElementById("leadList");
list.innerHTML="";

data.forEach(lead=>{
const li=document.createElement("li");
li.innerText = lead.name + " - " + lead.status;
list.appendChild(li);
});
}

loadLeads();