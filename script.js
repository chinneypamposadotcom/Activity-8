// Activity 8: Search the student table as the user types.
const searchInput = document.getElementById("tableSearch");
const studentRows = document.querySelectorAll("#studentRows tr");
const searchMessage = document.getElementById("searchMessage");

searchInput.addEventListener("input", function () {
  const searchText = this.value.toLowerCase().trim();
  let visibleCount = 0;

  studentRows.forEach(function (row) {
    const rowText = row.textContent.toLowerCase();
    const isMatch = rowText.includes(searchText);

    row.style.display = isMatch ? "" : "none";

    if (isMatch) {
      visibleCount++;
    }
  });

  searchMessage.textContent =
    `Showing ${visibleCount} of ${studentRows.length} sample records.`;
});
