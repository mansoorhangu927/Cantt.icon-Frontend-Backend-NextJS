const nav = document.getElementById("siteNav");
const menuBtn = document.getElementById("menuBtn");
const toast = document.getElementById("toast");
const interestInput = document.getElementById("interest");

menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("is-open"));
});

function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
        toast.hidden = true;
    }, 4000);
}

function selectInterest(value) {
    interestInput.value = value;
    document.querySelectorAll("[data-choice]").forEach((button) => {
        const selected = button.dataset.choice === value;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}

document.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => selectInterest(button.dataset.choice));
});

document.querySelectorAll("[data-interest]").forEach((button) => {
    button.addEventListener("click", () => {
        selectInterest(button.dataset.interest);
        document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
        document.getElementById("fullName").focus();
    });
});

document.querySelectorAll("[data-plan]").forEach((tab) => {
    tab.addEventListener("click", () => {
        document.querySelectorAll("[data-plan]").forEach((item) => {
            item.setAttribute("aria-pressed", String(item === tab));
        });
        const image = document.getElementById("floorImage");
        const shops = tab.dataset.plan === "shops";
        image.alt = shops
            ? "Floor plan for commercial shops, lower ground to second floor"
            : "Floor plan for corporate offices, third to sixth floor";
    });
});

document.getElementById("brochureBtn").addEventListener("click", () => {
    showToast("Brochure request noted. Our team will share the project brochure with you.");
    document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("visitForm").addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Your site visit enquiry has been received. Our team will contact you shortly.");
    event.currentTarget.reset();
    document.getElementById("visitDate").value = "2026-11-19";
    selectInterest("office");
});
