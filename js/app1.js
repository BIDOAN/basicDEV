function loadDoc() {
  const xhttp = new XMLHttpRequest();

  xhttp.onload = function () {
    // Check for successful HTTP status (200)
    if (this.status === 200) {
      try {
        // 1. Parse the JSON string into a JavaScript array/object
        const data = JSON.parse(this.responseText);

        // 2. Generate and display the HTML table
        document.getElementById("demo").innerHTML = formatDataAsTable(data);
      } catch (e) {
        document.getElementById("demo").innerHTML =
          "Error: Could not read or parse JSON data.";
        console.error("JSON Parsing Error: ", e);
      }
    } else {
      document.getElementById("demo").innerHTML =
        "Error loading data. Status code: " + this.status;
    }
  };

  // Send the GET request to the JSON file
  xhttp.open("GET", "cd_data.json");
  xhttp.send();
}

function formatDataAsTable(data) {
  // Check if data is not an array or is empty
  if (!Array.isArray(data) || data.length === 0) {
    return "<h2>No valid data found.</h2>";
  }

  // Define a map for user-friendly English column headers
  const headerMap = {
    title: "Title",
    artist: "Artist",
    country: "Country",
    company: "Company",
    price: "Price (USD)",
    year: "Year",
  };

  // Get the keys from the first object to establish column order
  const headers = Object.keys(data[0]);

  let html = "<h2>CD Catalog</h2>";
  html += '<table id="json-table">';

  // Create the Table Header Row
  html += "<thead><tr>";
  headers.forEach((key) => {
    // Use headerMap for readable column names
    html += `<th>${headerMap[key] || key}</th>`;
  });
  html += "</tr></thead>";

  // Create the Table Body (Data Rows)
  html += "<tbody>";
  data.forEach((item) => {
    html += "<tr>";
    // Loop through keys to ensure columns are in the correct order
    headers.forEach((key) => {
      let value = item[key] !== undefined ? item[key] : "";

      // Formatting for the price column
      if (key === "price") {
        // Ensure price is formatted as currency with two decimal places
        value = `$${parseFloat(value).toFixed(2)}`;
      }

      html += `<td>${value}</td>`;
    });
    html += "</tr>";
  });
  html += "</tbody>";

  html += "</table>";

  return html;
}
