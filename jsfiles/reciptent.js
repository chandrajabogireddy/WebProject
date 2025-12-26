// Sample donation data
const donations = [
  { title: "FOOD", address: "HBD-building", location: "Hyderabad" },
  { title: "CLOTHES", address: "HYP-123", location: "Bangalore" },
  { title: "BOOKS", address: "GNT-22", location: "Guntur" },
  { title: "MEDICAL SUPPLIES", address: "MG-Road", location: "Chennai" },
  { title: "BLANKETS", address: "KPHB-Plot-19", location: "Hyderabad" },
  { title: "TOYS", address: "BTM-Layout", location: "Bangalore" },
  { title: "STATIONERY", address: "Anna Nagar", location: "Chennai" },
  { title: "SHOES", address: "Dilsukhnagar", location: "Hyderabad" },
  { title: "RICE BAGS", address: "RTC Complex", location: "Vijayawada" },
  { title: "WATER BOTTLES", address: "Gandhi Chowk", location: "Guntur" },
  { title: "BEDSHEETS", address: "SR Nagar", location: "Hyderabad" },
  { title: "SANITARY ITEMS", address: "Kumaraswamy Layout", location: "Bangalore" },
  { title: "MEDICINES", address: "Marathahalli", location: "Bangalore" },
  { title: "LAPTOPS", address: "Tech Park Phase-II", location: "Hyderabad" },
  { title: "FURNITURE", address: "LB Nagar", location: "Hyderabad" }
];

// DOM Elements
const container = document.getElementById("jobContainer");
const input = document.getElementById("searchbox");

// Function to render donation cards
function displayDonations(list) {
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:gray; font-size: 1.1rem;">No donations found</p>`;
    return;
  }

  list.forEach(donation => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${donation.title}</h3>
      <p><strong>Address:</strong> ${donation.address}</p>
      <p><strong>Location:</strong> ${donation.location}</p>
    `;
    container.appendChild(card);
  });
}

// Initial render
displayDonations(donations);

// Filter donations based on search input
input.addEventListener("input", () => {
  const keyword = input.value.toLowerCase().trim();

  const filtered = donations.filter(donation =>
    donation.title.toLowerCase().includes(keyword) ||
    donation.address.toLowerCase().includes(keyword) ||
    donation.location.toLowerCase().includes(keyword)
  );

  displayDonations(filtered);
});
