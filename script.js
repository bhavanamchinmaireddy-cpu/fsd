// Local state to hold goals until you connect a backend
let goals = [];

// DOM Elements
const goalForm = document.getElementById("goal-form");
const goalsContainer = document.getElementById("goals-container");

// Event Listener for Form Submission
goalForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Gather data from inputs
  const title = document.getElementById("goal-title").value;
  const subject = document.getElementById("goal-subject").value;
  const deadline = document.getElementById("goal-deadline").value;

  // Create a new goal object
  const newGoal = {
    id: Date.now().toString(), // Generates a temporary unique ID
    title: title,
    subject: subject,
    deadline: deadline,
    isCompleted: false,
  };

  // Add to our local array
  goals.push(newGoal);

  // TODO: When integrating your backend (e.g., Express/Node.js), replace the push above with:
  /*
    fetch('/api/goals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGoal)
    }).then(res => res.json()).then(data => { renderGoals(); });
    */

  // Reset form and update UI
  goalForm.reset();
  renderGoals();
});

// Function to mark a goal as completed
function toggleComplete(goalId) {
  const goalIndex = goals.findIndex((g) => g.id === goalId);
  if (goalIndex > -1) {
    goals[goalIndex].isCompleted = true;

    // TODO: Add a PUT/PATCH request here later to update your database

    renderGoals();
  }
}

// Function to render goals to the DOM
function renderGoals() {
  goalsContainer.innerHTML = ""; // Clear current list

  if (goals.length === 0) {
    goalsContainer.innerHTML =
      '<p style="color: var(--text-muted);">No goals set yet. Start studying!</p>';
    return;
  }

  goals.forEach((goal) => {
    // Create card element
    const card = document.createElement("div");
    card.className = `goal-card ${goal.isCompleted ? "completed" : ""}`;

    // Format date for display
    const dateObj = new Date(goal.deadline);
    const formattedDate = dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    // Build inner HTML
    card.innerHTML = `
            <div class="goal-header">
                <h3 class="goal-title">${goal.title}</h3>
                <span class="badge">${goal.subject}</span>
            </div>
            <div class="goal-details">
                <p><strong>Due:</strong> ${formattedDate}</p>
            </div>
            <div class="goal-actions">
                <button class="btn-complete" onclick="toggleComplete('${goal.id}')" ${goal.isCompleted ? "disabled" : ""}>
                    ${goal.isCompleted ? "Completed ✓" : "Mark Complete"}
                </button>
            </div>
        `;

    goalsContainer.appendChild(card);
  });
}

// Initial render
renderGoals();
