// app.js

let cdData = []; // Variable to store loaded CD data

/**
 * @param {HTMLElement} button
 */
function setButtonLoadingState(button) {
  button.disabled = true;
  button.textContent = "Loading...";
  // Clicked/Loading State Classes
  button.classList.add(
    "opacity-50",
    "cursor-not-allowed",
    "bg-indigo-600",
    "text-white",
    "shadow-xl"
  );
  // Remove Initial State Classes (blue border, white background, blue text)
  button.classList.remove(
    "bg-white",
    "text-indigo-600",
    "border-2",
    "border-indigo-600",
    "hover:bg-indigo-600",
    "hover:text-white",
    "hover:shadow-xl"
  );
}

/**
 *Update button interface to "Complete/Ready" state (State after loading).
 * @param {HTMLElement} button - HTML button element.
 * @param {string} text - Text to display on the button.
 * @param {boolean} isError - True if it's an error state.
 */
function setButtonCompleteState(button, text, isError = false) {
  button.disabled = false;
  button.textContent = text;
  button.classList.remove("opacity-50", "cursor-not-allowed", "bg-red-600");

  // Keep the background green, text white after successful download
  if (!isError) {
    // Remove Initial State Classes (blue border, white background, blue text) if still present
    button.classList.remove(
      "bg-white",
      "text-indigo-600",
      "border-2",
      "border-indigo-600"
    );

    // Keep the clicked state (green/white) after successful download
    button.classList.add("bg-indigo-600", "text-white", "shadow-xl");
  } else {
    // Error state: Use red background, white text
    button.classList.remove(
      "bg-indigo-600",
      "text-white",
      "shadow-xl",
      "border-2",
      "border-indigo-600"
    );
    button.classList.add("bg-red-600", "text-white", "shadow-xl");
  }
}

/**
 * Load CD data from cd_data.json file using XMLHttpRequest method (traditional AJAX).
 */
function fetchCDDataXHR() {
  const loadingDiv = document.getElementById("loading");
  const messageDiv = document.getElementById("message");
  const tableBody = document.getElementById("cdTableBody");
  const loadButton = document.getElementById("loadDataButton");

  // 1. Switch button to loading state
  if (loadButton) {
    setButtonLoadingState(loadButton);
  }

  // 2. Show loading state and clear old content
  loadingDiv.classList.remove("hidden");
  messageDiv.classList.add("hidden");
  tableBody.innerHTML = "";

  // 3. Initialize XMLHttpRequest (XHR) object
  const xhr = new XMLHttpRequest();

  // 4. Set up event handler
  xhr.onreadystatechange = function () {
    // Check if request is complete (readyState 4)
    if (xhr.readyState === 4) {
      // Hide loading state
      loadingDiv.classList.add("hidden");

      // Check HTTP status code (200 is success)
      if (xhr.status === 200) {
        try {
          // Parse response string into JSON object
          cdData = JSON.parse(xhr.responseText);
          displayCDs(cdData);

          if (loadButton) {
            setButtonCompleteState(loadButton, "CD Catalog");
          }
        } catch (e) {
          messageDiv.textContent =
            "JSON Parsing Error: Invalid data.";
          messageDiv.classList.remove("hidden");
          console.error("JSON Parse Error:", e);

          if (loadButton) {
            setButtonCompleteState(loadButton, "Reload (Data Error)", true);
          }
        }
      } else {
        // Handle HTTP errors (e.g., file not found 404)
        messageDiv.textContent = `Error loading data: HTTP Status ${xhr.status}. Please check the cd_data.json file.`;
        messageDiv.classList.remove("hidden");
        console.error("AJAX Error:", xhr.status, xhr.statusText);

        if (loadButton) {
          setButtonCompleteState(loadButton, "Reload (Network Error)", true);
        }
      }
    }
  };

  xhr.open("GET", "cd_data.json", true);
  xhr.send();
}

/**
 * Display an array of CD objects in an HTML table.
 * @param {Array<Object>} cds - CD data array.
 */
function displayCDs(cds) {
  const tableBody = document.getElementById("cdTableBody");

  if (cds.length === 0) {
    document.getElementById("message").textContent = "Empty CD catalog.";
    document.getElementById("message").classList.remove("hidden");
    return;
  }

  tableBody.innerHTML = "";

  cds.forEach((cd) => {
    const row = tableBody.insertRow();
    row.classList.add("hover:bg-indigo-50");

    // Title
    let cell = row.insertCell();
    cell.classList.add(
      "px-4",
      "py-2",
      "font-medium",
      "text-gray-900",
      "truncate"
    );
    cell.textContent = cd.title;

    // Artist
    cell = row.insertCell();
    cell.classList.add("px-4", "py-2", "text-gray-700");
    cell.textContent = cd.artist;

    // Country (Hidden on small screen)
    cell = row.insertCell();
    cell.classList.add("px-4", "py-2", "text-gray-700");
    cell.textContent = cd.country;

    // Company (Hidden on medium and small screen)
    cell = row.insertCell();
    cell.classList.add("px-4", "py-2", "text-gray-700");
    cell.textContent = cd.company;

    // Price
    cell = row.insertCell();
    cell.classList.add(
      "px-4",
      "py-2",
      "text-right",
      "font-semibold",
      "text-green-600"
    );
    const priceValue = parseFloat(cd.price);
    cell.textContent = `$${
      isNaN(priceValue) ? cd.price : priceValue.toFixed(2)
    }`;

    // Year
    cell = row.insertCell();
    cell.classList.add("px-4", "py-2", "text-gray-500");
    cell.textContent = cd.year;
  });
}

// Main execution block when the page loads: Set up Event Listener for the button
window.onload = function () {
  const loadButton = document.getElementById("loadDataButton");
  // Attach fetchCDDataXHR function to button click event
  if (loadButton) {
    loadButton.addEventListener("click", fetchCDDataXHR);
  }
};
