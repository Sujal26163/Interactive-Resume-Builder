// ==================== SELECT ELEMENTS ====================

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const summaryInput = document.getElementById("summary");

const previewName = document.getElementById("previewName");
const previewEmail = document.getElementById("previewEmail");
const previewPhone = document.getElementById("previewPhone");
const previewSummary = document.getElementById("previewSummary");

const educationContainer = document.getElementById("educationContainer");
const experienceContainer = document.getElementById("experienceContainer");

const previewEducation = document.getElementById("previewEducation");
const previewExperience = document.getElementById("previewExperience");
const previewSkills = document.getElementById("previewSkills");

const progressBar = document.getElementById("progressBar");

// ==================== LIVE PREVIEW ====================

nameInput.addEventListener("input", () => {
    previewName.textContent = nameInput.value || "Your Name";
    updateProgress();
});

emailInput.addEventListener("input", () => {
    previewEmail.textContent = emailInput.value || "Email";
    updateProgress();
});

phoneInput.addEventListener("input", () => {
    previewPhone.textContent = phoneInput.value || "Phone";
    updateProgress();
});

summaryInput.addEventListener("input", () => {
    previewSummary.textContent =
        summaryInput.value || "Your profile summary will appear here.";
    updateProgress();
});

// ==================== ADD EDUCATION ====================

document.getElementById("addEducation").addEventListener("click", () => {

    const div = document.createElement("div");

    div.className = "education-box";

    div.innerHTML = `
        <input type="text"
        class="education"
        placeholder="Degree - College - Year">
    `;

    educationContainer.appendChild(div);

    updateEducation();

});

// ==================== ADD EXPERIENCE ====================

document.getElementById("addExperience").addEventListener("click", () => {

    const div = document.createElement("div");

    div.className = "experience-box";

    div.innerHTML = `
        <input type="text"
        class="experience"
        placeholder="Job Role - Company - Years">
    `;

    experienceContainer.appendChild(div);

    updateExperience();

});

// ==================== EDUCATION PREVIEW ====================

function updateEducation() {

    previewEducation.innerHTML = "";

    document.querySelectorAll(".education").forEach(input => {

        input.addEventListener("input", updateEducation);

        if (input.value.trim() !== "") {

            const li = document.createElement("li");
            li.textContent = input.value;
            previewEducation.appendChild(li);

        }

    });

    updateProgress();

}

updateEducation();

// ==================== EXPERIENCE PREVIEW ====================

function updateExperience() {

    previewExperience.innerHTML = "";

    document.querySelectorAll(".experience").forEach(input => {

        input.addEventListener("input", updateExperience);

        if (input.value.trim() !== "") {

            const li = document.createElement("li");
            li.textContent = input.value;
            previewExperience.appendChild(li);

        }

    });

    updateProgress();

}

updateExperience();

// ==================== SKILLS ====================

document.querySelectorAll(".skills input").forEach(skill => {

    skill.addEventListener("change", () => {

        previewSkills.innerHTML = "";

        document.querySelectorAll(".skills input:checked")
            .forEach(item => {

                const li = document.createElement("li");

                li.textContent = item.value;

                previewSkills.appendChild(li);

            });

        updateProgress();

    });

});

// ==================== PROGRESS BAR ====================

function updateProgress() {

    let total = 6;
    let completed = 0;

    if (nameInput.value.trim()) completed++;
    if (emailInput.value.trim()) completed++;
    if (phoneInput.value.trim()) completed++;
    if (summaryInput.value.trim()) completed++;

    if (previewEducation.children.length > 0) completed++;
    if (previewExperience.children.length > 0) completed++;

    let percent = (completed / total) * 100;

    progressBar.style.width = percent + "%";

}

updateProgress();

// ==================== CLEAR FORM ====================

document.getElementById("clearBtn").addEventListener("click", () => {

    location.reload();

});

// ==================== DOWNLOAD PDF ====================

document.getElementById("downloadBtn").addEventListener("click", () => {

    const resume = document.getElementById("resume");

    html2pdf().from(resume).save("Resume.pdf");

});