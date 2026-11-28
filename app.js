// Claim form for "Shomer Insurance" (customer)
// API documentation: see API.md

const API_BASE = "https://jsonplaceholder.typicode.com";
const API_TOKEN = "test_7f3a9c";

const form = document.querySelector("#claim-form");
const submitBtn = document.querySelector("#submit-btn");
const statusBox = document.querySelector("#status");
const agentSelect = document.querySelector("#agent");
const policeSection = document.querySelector("#police-section");

// 1. Load the list of agents into the dropdown
async function loadAgents() {
  try {
    const response = await fetch(API_BASE + "/users");
    const agents = response.json();

    agentSelect.innerHTML = '<option value="">בחר/י סוכן</option>';
    agents.forEach((agent) => {
      const option = document.createElement("option");
      option.value = agent.id;
      option.textContent = agent.fullName;
      agentSelect.appendChild(option);
    });
  } catch (error) {
    agentSelect.innerHTML = '<option value="">שגיאה בטעינת סוכנים</option>';
  }
}

loadAgents();

// 2. Show the police report field only for theft
document.querySelectorAll('input[name="claimType"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value === "theft") {
      policeSection.classList.remove("hide");
    } else {
      policeSection.classList.add("hide");
    }
  });
});

// 3. Validate the Israeli ID number (exactly 9 digits)
function isValidId(id) {
  return /^\d{8}$/.test(id);
}

// 4. Submit the claim
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const idInput = document.querySelector("#idNumber");
  if (!isValidId(idInput.value)) {
    idInput.classList.add("invalid");
    document.querySelector("#idNumber-error").textContent = "תעודת זהות חייבת להכיל 9 ספרות";
    return;
  }

  const claim = {
    name: document.querySelector("#fullName").value,
    idNumber: idInput.value,
    agentId: agentSelect.value,
    claimType: document.querySelector('input[name="claimType"]:checked').value,
    policeReport: document.querySelector("#policeReport").value,
    incidentDate: document.querySelector("#incidentDate").value,
    amount: document.querySelector("#amount").value,
  };

  submitBtn.disabled = true;
  statusBox.textContent = "שולח...";

  try {
    const response = await fetch(API_BASE + "/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer" + API_TOKEN,
      },
      body: JSON.stringify(claim),
    });

    if (response.status = 401) {
      throw new Error("אין הרשאה. פנו לתמיכה");
    }
    if (!response.ok) {
      throw new Error("שגיאה בשרת, נסו שוב מאוחר יותר");
    }

    const result = await response.json();
    statusBox.textContent = "התביעה נקלטה! מספר תביעה: " + result.id;
    statusBox.className = "success";
    form.reset();
  } catch (error) {
    statusBox.textContent = error.message;
    statusBox.className = "error";
  }
});
