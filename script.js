let selectedSeats = [];
let seatPrice = 50;

function showSeats() {
  document.getElementById("seatsSection").classList.remove("hidden");
  document.getElementById("payment").classList.remove("hidden");

  let seatsDiv = document.getElementById("seats");
  seatsDiv.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    let seat = document.createElement("div");
    seat.className = "seat";
    seat.innerText = "Seat " + i;

    seat.onclick = () => toggleSeat(seat, i);
    seatsDiv.appendChild(seat);
  }
}

function toggleSeat(seat, number) {
  if (selectedSeats.includes(number)) {
    selectedSeats = selectedSeats.filter(s => s !== number);
    seat.classList.remove("selected");
  } else {
    selectedSeats.push(number);
    seat.classList.add("selected");
  }

  document.getElementById("fare").innerText =
    selectedSeats.length * seatPrice;
}

function downloadTicket() {
  const { jsPDF } = window.jspdf;
  let pdf = new jsPDF();

  pdf.text("HydBus Ticket", 20, 20);
  pdf.text("From: " + from.value, 20, 30);
  pdf.text("To: " + to.value, 20, 40);
  pdf.text("Date: " + date.value, 20, 50);
  pdf.text("Seats: " + selectedSeats.join(", "), 20, 60);
  pdf.text("Total Fare: ₹ " + selectedSeats.length * seatPrice, 20, 70);

  pdf.save("HydBus_Ticket.pdf");
}

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      document.getElementById("location").innerText =
        "Latitude: " + pos.coords.latitude +
        ", Longitude: " + pos.coords.longitude;
    });
  } else {
    alert("Geolocation not supported");
  }
}