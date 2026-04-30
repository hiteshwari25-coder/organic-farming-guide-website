/* =============================================
   ORGANIC FARMING GUIDE — MAIN JAVASCRIPT
   This file is shared by ALL pages.
   Every feature has clear comments.
   ============================================= */


/* =============================================
   FEATURE 1: HAMBURGER MENU (mobile nav)
   When user taps the 3-line button on mobile,
   this shows or hides the navigation links.
   ============================================= */

// Get the hamburger button element from the page
var hamburger = document.getElementById("hamburger");

// Get the nav links list element
var navLinks  = document.getElementById("navLinks");

// Run this code when hamburger button is clicked
hamburger.addEventListener("click", function() {

    // Toggle means: add the class if missing, remove it if present
    navLinks.classList.toggle("open");

});

// Close nav menu when user clicks somewhere else on the page
document.addEventListener("click", function(event) {

    // If the click was NOT on the hamburger AND NOT on the nav links
    if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {

        // Remove the "open" class to hide the menu
        navLinks.classList.remove("open");
    }

});


/* =============================================
   FEATURE 2: ACTIVE NAV LINK HIGHLIGHTING
   Marks the current page's link as "active"
   so users know which page they are on.
   ============================================= */

// Get the filename from the URL (e.g., "fertilizers.html")
var currentPage = window.location.pathname.split("/").pop();

// If the URL has no filename (like just "/"), default to "index.html"
if (currentPage === "") {
    currentPage = "index.html";
}

// Get all the nav link elements
var allNavLinks = document.querySelectorAll(".nav-links a");

// Loop through each link and check if it matches current page
for (var i = 0; i < allNavLinks.length; i++) {

    // Get the href attribute value of this link (e.g. "fertilizers.html")
    var href = allNavLinks[i].getAttribute("href");

    // If this link matches the current page, mark it active
    if (href === currentPage) {
        allNavLinks[i].classList.add("active");
    }
}


/* =============================================
   FEATURE 3: DARK MODE TOGGLE
   Switches the page between light and dark theme.
   Saves the preference so it works across pages.
   ============================================= */

// Get the theme button element
var themeBtn  = document.getElementById("themeBtn");

// Get the icon inside the button
var themeIcon = document.getElementById("themeIcon");

// Function that applies the correct theme
function applyTheme(isDark) {

    if (isDark) {
        // Add "dark" class to body → CSS dark mode styles activate
        document.body.classList.add("dark");

        // Change icon to sun (because user can click to go back to light)
        themeIcon.textContent = "☀️";

        // Save preference in localStorage (survives page refresh)
        localStorage.setItem("theme", "dark");

    } else {
        // Remove "dark" class → CSS light mode styles activate
        document.body.classList.remove("dark");

        // Change icon to moon
        themeIcon.textContent = "🌙";

        // Save preference
        localStorage.setItem("theme", "light");
    }
}

// When the page loads, check saved preference and apply it
var savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "dark");

// When user clicks the theme button, toggle between dark and light
themeBtn.addEventListener("click", function() {

    // Check if the body currently has the "dark" class
    var isCurrentlyDark = document.body.classList.contains("dark");

    // Apply the OPPOSITE theme
    applyTheme(!isCurrentlyDark);
});


/* =============================================
   FEATURE 4: SCROLL FADE-IN ANIMATION
   Elements with class "fade-in" are invisible.
   When they scroll into view, they fade in.
   ============================================= */

// Get all elements that have the "fade-in" class
var fadeElements = document.querySelectorAll(".fade-in");

// IntersectionObserver watches when elements enter the screen
var observer = new IntersectionObserver(function(entries) {

    // entries = list of elements being watched
    for (var j = 0; j < entries.length; j++) {

        var entry = entries[j];

        // If the element is now visible on screen
        if (entry.isIntersecting) {

            // Add "visible" class → CSS animation plays
            entry.target.classList.add("visible");

            // Stop watching this element (animation only plays once)
            observer.unobserve(entry.target);
        }
    }

}, { threshold: 0.12 }); // 0.12 = trigger when 12% of element is visible

// Tell the observer to watch each fade-in element
for (var k = 0; k < fadeElements.length; k++) {
    observer.observe(fadeElements[k]);
}


/* =============================================
   FEATURE 5: READ MORE / SHOW LESS TOGGLE
   Used on the Fertilizers page.
   Clicking "Read More" expands hidden content.
   ============================================= */

// This function is called directly from HTML: onclick="toggleMore('id', this)"
function toggleMore(contentId, buttonElement) {

    // Find the hidden content div by its ID
    var content = document.getElementById(contentId);

    // Check current state: is it hidden?
    var isHidden = content.style.display === "none" || content.style.display === "";

    if (isHidden) {
        // SHOW the content
        content.style.display = "block";

        // Change button text
        buttonElement.textContent = "Show Less ▲";
    } else {
        // HIDE the content
        content.style.display = "none";

        // Reset button text
        buttonElement.textContent = "Read More ▼";
    }
}


/* =============================================
   FEATURE 6: CONTACT FORM VALIDATION
   Checks that the user filled in the form
   correctly before allowing it to be "sent".
   ============================================= */

// Get the form element (only exists on contact.html)
var contactForm = document.getElementById("contactForm");

// Only run this code if the form exists on this page
if (contactForm) {

    // When the form is submitted
    contactForm.addEventListener("submit", function(event) {

        // Prevent the page from reloading (default form behaviour)
        event.preventDefault();

        // Run each field through validation
        var nameOk    = validateField("name",    "nameErr",    "Please enter your name.");
        var emailOk   = validateField("email",   "emailErr",   "Please enter a valid email address.");
        var messageOk = validateField("message", "msgErr",     "Please enter a message (min 10 characters).");

        // Only proceed if ALL fields are valid
        if (nameOk && emailOk && messageOk) {

            // Simulate sending (fake 1.2 second delay)
            var submitBtn = contactForm.querySelector("button[type='submit']");
            submitBtn.textContent = "Sending... 🌿";
            submitBtn.disabled = true;

            setTimeout(function() {

                // Show the success message
                document.getElementById("formSuccess").style.display = "block";

                // Reset the form fields
                contactForm.reset();

                // Reset the button
                submitBtn.textContent = "Send Message 🌿";
                submitBtn.disabled = false;

                // Hide success message after 6 seconds
                setTimeout(function() {
                    document.getElementById("formSuccess").style.display = "none";
                }, 6000);

            }, 1200);
        }
    });
}

// Helper function: validates one form field
// Returns true if valid, false if not
function validateField(fieldId, errorId, errorMessage) {

    var field = document.getElementById(fieldId);
    var errorSpan = document.getElementById(errorId);

    // If the element doesn't exist on this page, skip
    if (!field || !errorSpan) { return true; }

    var value = field.value.trim(); // .trim() removes extra spaces

    // Special check for email format
    if (fieldId === "email") {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(field, errorSpan, errorMessage);
            return false;
        }
    }

    // Special check for message minimum length
    if (fieldId === "message") {
        if (value.length < 10) {
            showError(field, errorSpan, errorMessage);
            return false;
        }
    }

    // General check: field must not be empty
    if (value === "") {
        showError(field, errorSpan, errorMessage);
        return false;
    }

    // Field is valid — clear any error
    clearError(field, errorSpan);
    return true;
}

// Shows a red error message for a field
function showError(field, errorSpan, message) {
    field.classList.add("error");        // adds red border
    errorSpan.textContent = message;     // shows error text
}

// Clears the error message from a field
function clearError(field, errorSpan) {
    field.classList.remove("error");     // removes red border
    errorSpan.textContent = "";          // hides error text
}

// Clear error as user types (live feedback)
var formFields = document.querySelectorAll(".form-group input, .form-group textarea");
for (var f = 0; f < formFields.length; f++) {
    formFields[f].addEventListener("input", function() {
        clearError(this, this.parentElement.querySelector(".error-msg"));
    });
}


/* =============================================
   FEATURE 7: CROP SUGGESTION LOGIC
   Used on suggestion.html.
   User selects a crop → JS shows the right
   fertilizer and pesticide for that crop.
   ============================================= */

// Object = like a dictionary with crop data
// Each key (e.g. "rice") maps to an object with recommendation details
var cropInfo = {

    "rice": {
        name:       "Rice 🌾",
        fertilizer: "Compost + Green Manure (Dhaincha)",
        fertNote:   "Apply 5–6 tonnes of compost per hectare before transplanting. Grow dhaincha as green manure and incorporate 3–4 weeks before paddy transplanting.",
        pesticide:  "Neem Oil Spray",
        pestNote:   "Mix 3 ml neem oil per litre of water. Spray on leaves to control stem borer and leaf folder. Repeat every 7–10 days.",
        season:     "Kharif — June to November",
        soil:       "pH 5.5 to 6.5"
    },

    "wheat": {
        name:       "Wheat 🌿",
        fertilizer: "Vermicompost + Cow Dung Manure",
        fertNote:   "Apply 3 tonnes of vermicompost and 8 tonnes of well-rotted cow dung per hectare before sowing for steady nitrogen supply.",
        pesticide:  "Garlic and Chili Spray",
        pestNote:   "Blend 10 garlic cloves + 10 chilies in 500 ml water. Dilute 1:4 with water and spray every 7 days to deter aphids.",
        season:     "Rabi — November to April",
        soil:       "pH 6.0 to 7.5"
    },

    "tomato": {
        name:       "Tomato 🍅",
        fertilizer: "Vermicompost",
        fertNote:   "Mix 30% vermicompost into soil at planting. Side-dress with vermicompost tea every 2 weeks. Tomatoes are heavy feeders.",
        pesticide:  "Neem Oil Spray",
        pestNote:   "Spray 2% neem oil solution on both sides of leaves every 7 days to control whitefly, aphids, and early blight.",
        season:     "Year-round (avoid frost)",
        soil:       "pH 6.0 to 6.8"
    },

    "potato": {
        name:       "Potato 🥔",
        fertilizer: "Compost + Wood Ash",
        fertNote:   "Add 5 tonnes of compost per hectare at planting. Mix in wood ash (200 kg/ha) for potassium to improve tuber quality.",
        pesticide:  "Soap Water Spray + Crop Rotation",
        pestNote:   "Spray 1 tbsp castile soap per litre of water for soft-bodied pests. Rotate potatoes with legumes every 3 years to break blight cycles.",
        season:     "Rabi — October to March",
        soil:       "pH 5.0 to 6.0"
    },

    "onion": {
        name:       "Onion 🧅",
        fertilizer: "Cow Dung Manure + Neem Cake",
        fertNote:   "Apply 20 tonnes of farmyard manure per hectare. Add 200 kg of neem cake as a base dose — it also deters soil pests.",
        pesticide:  "Garlic and Chili Spray",
        pestNote:   "Spray garlic-chili extract every 7–10 days to control thrips, which are the biggest pest threat for onion crops.",
        season:     "Rabi — October transplanting",
        soil:       "pH 6.0 to 7.0"
    },

    "maize": {
        name:       "Maize / Corn 🌽",
        fertilizer: "Vermicompost + Compost",
        fertNote:   "Apply 4 tonnes of vermicompost per hectare at sowing. Top-dress with compost at the knee-high stage for nitrogen boost.",
        pesticide:  "Neem Oil Spray",
        pestNote:   "Spray 2% neem oil to control fall armyworm at first sign of infestation. Rotate maize with soybean to break pest cycles.",
        season:     "Kharif — June to July",
        soil:       "pH 5.8 to 7.0"
    },

    "brinjal": {
        name:       "Brinjal / Eggplant 🍆",
        fertilizer: "Vermicompost + Cow Dung Slurry",
        fertNote:   "Mix 3 tonnes of vermicompost at transplanting. Apply diluted cow dung slurry (1 part dung : 5 parts water) every 3 weeks.",
        pesticide:  "Neem Oil Spray",
        pestNote:   "Spray neem oil (3 ml/litre) to control shoot and fruit borer. Use yellow sticky traps to monitor adult moth populations.",
        season:     "Year-round (frost-sensitive)",
        soil:       "pH 5.5 to 6.8"
    },

    "cotton": {
        name:       "Cotton 🌸",
        fertilizer: "Green Manure + Compost",
        fertNote:   "Grow sunhemp as green manure and incorporate 4 weeks before sowing. Apply 5 tonnes/ha of compost for best fibre yield.",
        pesticide:  "Neem Oil Spray",
        pestNote:   "Apply 5 ml neem oil per litre of water for bollworm control. Use 5 pheromone traps per hectare alongside neem.",
        season:     "Kharif — April to May sowing",
        soil:       "pH 6.0 to 8.0"
    }
};

// Get the select dropdown (only on suggestion.html)
var cropSelect  = document.getElementById("cropSelect");
var suggestBtn  = document.getElementById("suggestBtn");
var resultBox   = document.getElementById("suggestResult");

// Only run if these elements exist on this page
if (suggestBtn) {

    suggestBtn.addEventListener("click", function() {

        // Get the value the user selected from the dropdown
        var selectedCrop = cropSelect.value;

        // If no crop was selected, show an alert and stop
        if (selectedCrop === "") {
            alert("Please select a crop first!");
            return;
        }

        // Look up the crop data from our object above
        var data = cropInfo[selectedCrop];

        // Build the HTML to show inside the result box
        // We use template literals (backticks) to insert variables
        var html = "<div class='sr-box'>"
            + "<div class='sr-header'>"
            +   "<h3>" + data.name + "</h3>"
            +   "<div class='sr-meta'>"
            +     "<span>🗓 Season: " + data.season + "</span>"
            +     "<span>🌱 Soil pH: " + data.soil + "</span>"
            +   "</div>"
            + "</div>"
            + "<div class='sr-body'>"
            +   "<div class='sr-card'>"
            +     "<div class='sr-card-label'>🌿 Recommended Fertilizer</div>"
            +     "<div class='sr-card-name'>" + data.fertilizer + "</div>"
            +     "<p>" + data.fertNote + "</p>"
            +   "</div>"
            +   "<div class='sr-card'>"
            +     "<div class='sr-card-label'>🛡 Recommended Pesticide</div>"
            +     "<div class='sr-card-name'>" + data.pesticide + "</div>"
            +     "<p>" + data.pestNote + "</p>"
            +   "</div>"
            + "</div>"
            + "</div>";

        // Put the HTML into the result box
        resultBox.innerHTML = html;

        // Make the result box visible (it starts hidden)
        resultBox.style.display = "block";

        // Smoothly scroll to the result box
        resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
}


/* =============================================
   FEATURE 8: DID YOU KNOW — TIPS PAGE
   Cycles through fun farming facts one by one.
   ============================================= */

// Keeps track of which fact we are showing
var currentFact = 0;

// This function moves to next (+1) or previous (-1) fact
function changeFact(direction) {

    // Get all fact elements on the page
    var facts = document.querySelectorAll(".dyk-fact");
    var counter = document.getElementById("factCounter");

    // Only run if facts exist (we're on the tips page)
    if (facts.length === 0) { return; }

    // Hide the current fact
    facts[currentFact].style.display = "none";

    // Calculate next fact index
    // The % operator wraps around (e.g. after last, go back to first)
    currentFact = (currentFact + direction + facts.length) % facts.length;

    // Show the new fact
    facts[currentFact].style.display = "block";

    // Update "1 / 6" counter text
    if (counter) {
        counter.textContent = (currentFact + 1) + " / " + facts.length;
    }
}

// Auto-advance to next fact every 7 seconds
setInterval(function() {
    changeFact(1);
}, 7000);


/* =============================================
   FEATURE 9: INTERACTIVE CHECKLIST — TIPS PAGE
   Clicking a checkbox marks a task as done.
   ============================================= */

// This function is called with onclick="checkItem(this)" in HTML
function checkItem(checkbox) {

    // Toggle a CSS class on the checkbox div
    checkbox.classList.toggle("checked");

    // Find the label text next to this checkbox
    var label = checkbox.nextElementSibling;

    // Strike through the text if checked, remove if unchecked
    if (checkbox.classList.contains("checked")) {
        label.style.textDecoration = "line-through";
        label.style.opacity = "0.5";
    } else {
        label.style.textDecoration = "none";
        label.style.opacity = "1";
    }
}


/* =============================================
   FEATURE 10: QUICK GALLERY SELECT — SUGGESTION PAGE
   Clicking a crop image pre-fills the dropdown.
   ============================================= */

// This function is called with onclick="quickPick('rice', this)" in HTML
function quickPick(cropValue, clickedElement) {

    // Set the dropdown to the chosen crop value
    var select = document.getElementById("cropSelect");
    if (select) {
        select.value = cropValue;
    }

    // Remove "selected" highlight from all gallery items
    var allItems = document.querySelectorAll(".gallery-item");
    for (var i = 0; i < allItems.length; i++) {
        allItems[i].classList.remove("selected");
    }

    // Highlight the clicked item
    clickedElement.classList.add("selected");

    // Scroll up to the tool and auto-click the button
    var toolSection = document.querySelector(".suggestion-tool");
    if (toolSection) {
        toolSection.scrollIntoView({ behavior: "smooth" });
    }

    // Auto trigger the result after a short delay
    setTimeout(function() {
        var btn = document.getElementById("suggestBtn");
        if (btn) { btn.click(); }
    }, 600);
}
