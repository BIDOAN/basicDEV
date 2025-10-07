
function loadDoc() {
  $.ajax({
    url: "cd_data.json",
    method: "GET",
    dataType: "json",

    success: function (data) {

      const tableHTML = formatDataAsTable(data);

      $("#demo").html(tableHTML);
    },

    error: function (xhr, status, error) {
      let errorMessage =
        "Error loading data. Status: " + xhr.status + " (" + status + ")";
      $("#demo").html("Error: " + errorMessage);
      console.error("AJAX Error:", error);
    },
  });
}

function formatDataAsTable(data) {
  if (!Array.isArray(data) || data.length === 0) {
    return "<h2>No valid data found.</h2>";
  }

  const headerMap = {
    title: "Title",
    artist: "Artist",
    country: "Country",
    company: "Company",
    price: "Price (USD)",
    year: "Year",
  };

  const headers = Object.keys(data[0]);

  let html = "<h2>CD Catalog</h2>";
  html += '<table id="json-table">';

  html += "<thead><tr>";
  headers.forEach((key) => {
    html += `<th>${headerMap[key] || key}</th>`;
  });
  html += "</tr></thead>";

  html += "<tbody>";
  data.forEach((item) => {
    html += "<tr>";
    headers.forEach((key) => {
      let value = item[key] !== undefined ? item[key] : "";

      if (key === "price") {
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
