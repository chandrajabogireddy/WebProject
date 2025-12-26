document.getElementById("trackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const orderId = document.getElementById("orderId").value.trim();
    const statusDiv = document.getElementById("orderStatus");

    if (orderId === "") {
        statusDiv.innerHTML = "<p>Please enter a valid Order ID.</p>";
        return;
    }

    const orders = {
        "1001": {
            status: "Donation Confirmed and Delivered.",
            location: "Vijayawada"  
        },
        "1002": {
            status: "Your donation is on the way.",
            location: "Guntur"        
        },
        "1003": {
            status: "Donation being prepared for dispatch.",
            location: "KL University" 
        }
    };

    if (orders[orderId]) {
        statusDiv.innerHTML = `<p><strong>Order ${orderId}:</strong> ${orders[orderId].status}</p>`;

      
        let loc = orders[orderId].location.replace(/ /g, "+");
        document.getElementById("mapFrame").src =
            "https://www.google.com/maps?q=" + loc + "&output=embed";

    } else {
        statusDiv.innerHTML = "<p>Order not found. Please check your ID.</p>";

        document.getElementById("mapFrame").src =
            "https://www.google.com/maps?q=India&output=embed";
    }
});
