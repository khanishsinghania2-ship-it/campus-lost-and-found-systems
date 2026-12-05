// CampusConnect website JavaScript

// Get all reports saved in the browser.
function getReports() {
    var reports = localStorage.getItem("campusReports");

    if (reports === null) {
        return [];
    }

    return JSON.parse(reports);
}

// Save the updated report list.
function saveReports(reports) {
    localStorage.setItem("campusReports", JSON.stringify(reports));
}

// Add a new report from either form.
function submitReport(form, reportType) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        var report = {
            type: reportType,
            name: form.elements["itemName"].value.trim(),
            category: form.elements["category"].value,
            date: form.elements["date"].value,
            place: form.elements["place"].value.trim(),
            description: form.elements["description"].value.trim(),
            contact: form.elements["contact"].value.trim()
        };

        var reports = getReports();
        reports.unshift(report);
        saveReports(reports);

        alert("Your " + reportType.toLowerCase() + " item report has been submitted.");
        form.reset();

        var preview = document.getElementById("imagePreview");
        if (preview) {
            preview.innerHTML = "";
        }
    });
}

// Check which form is present on the current page.
var lostForm = document.getElementById("lostForm");
var foundForm = document.getElementById("foundForm");

if (lostForm) {
    submitReport(lostForm, "Lost");
}

if (foundForm) {
    submitReport(foundForm, "Found");
}

// Show a preview when the user selects an image.
var photoInput = document.getElementById("photo");

if (photoInput) {
    photoInput.addEventListener("change", function() {
        var previewArea = document.getElementById("imagePreview");
        var selectedFile = photoInput.files[0];

        previewArea.innerHTML = "";

        if (selectedFile && selectedFile.type.startsWith("image/")) {
            var image = document.createElement("img");
            image.src = URL.createObjectURL(selectedFile);
            image.alt = "Selected item preview";
            previewArea.appendChild(image);
        }
    });
}

// Display reports as cards on the home page.
function displayReports() {
    var reportArea = document.getElementById("reports");

    if (!reportArea) {
        return;
    }

    var reports = getReports();
    var searchText = document.getElementById("searchInput").value.toLowerCase();
    var typeChoice = document.getElementById("typeFilter").value;
    var categoryChoice = document.getElementById("categoryFilter").value;

    var matchingReports = [];

    for (var i = 0; i < reports.length; i++) {
        var matchesSearch =
            reports[i].name.toLowerCase().includes(searchText) ||
            reports[i].place.toLowerCase().includes(searchText);

        var matchesType = typeChoice === "All" || reports[i].type === typeChoice;
        var matchesCategory = categoryChoice === "All" || reports[i].category === categoryChoice;

        if (matchesSearch && matchesType && matchesCategory) {
            matchingReports.push(reports[i]);
        }
    }

    reportArea.innerHTML = "";

    if (matchingReports.length === 0) {
        reportArea.innerHTML = '<div class="empty-state"><div class="empty-icon">⌕</div><h3>No matching reports</h3><p>Try another search or add a new report.</p></div>';
        return;
    }

    for (var j = 0; j < matchingReports.length; j++) {
        var item = matchingReports[j];
        var card = document.createElement("article");
        card.className = "item-card";

        var badge = document.createElement("span");
        badge.className = item.type === "Found" ? "item-badge found" : "item-badge";
        badge.textContent = item.type + " ITEM";

        var title = document.createElement("h3");
        title.textContent = item.name;

        var category = document.createElement("p");
        category.textContent = item.category;

        var place = document.createElement("p");
        place.textContent = "Location: " + item.place;

        var date = document.createElement("p");
        date.textContent = "Date: " + item.date;

        var description = document.createElement("p");
        description.textContent = item.description;

        card.appendChild(badge);
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(place);
        card.appendChild(date);
        card.appendChild(description);

        reportArea.appendChild(card);
    }
}

// Update the listings when the page opens or a filter changes.
var searchInput = document.getElementById("searchInput");
var typeFilter = document.getElementById("typeFilter");
var categoryFilter = document.getElementById("categoryFilter");

if (searchInput && typeFilter && categoryFilter) {
    searchInput.addEventListener("input", displayReports);
    typeFilter.addEventListener("change", displayReports);
    categoryFilter.addEventListener("change", displayReports);
    displayReports();
}
