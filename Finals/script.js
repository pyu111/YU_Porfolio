let bookedSlots = {};
const allTimeRanges = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 1:00 PM",
    "1:00 PM - 2:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
    "4:00 PM - 5:00 PM",
    "5:00 PM - 6:00 PM",
    "6:00 PM - 7:00 PM",
    "7:00 PM - 8:00 PM",
];

function showRoomInfo(roomName) {
    document.getElementById('roomModal').style.display = 'block';
    document.getElementById('modalRoomTitle').innerText = `${roomName} Booking`;
    document.getElementById('roomName').value = roomName;

    const bookingDate = document.getElementById('bookingDate').value;
    updateTimeSlots(roomName, bookingDate);

    const rateDetailsContainer = document.getElementById('rateDetails');
    rateDetailsContainer.innerHTML = `
        <h4>Rate Details:</h4>
        <p><strong>Movie Rate:</strong> ₱320 / 2 hours (Good for 2 pax)</p>
        <p><strong>Karaoke Rate:</strong> ₱280 / hour for 2 pax</p>
        <p><strong>Gaming Rate:</strong> ₱350 / hour for 2 pax</p>
        <p><strong>Additional Person:</strong> ₱90 each for all services</p>
        <p><strong>Succeeding Hour:</strong> ₱100 per hour for movie or gaming</p>
    `;
}

function updateTimeSlots(roomName, date) {
    const timeSelect = document.getElementById('bookingTime');
    timeSelect.innerHTML = "";

    const booked = (bookedSlots[roomName] && bookedSlots[roomName][date]) || [];

    const availableSlots = allTimeRanges.filter(slot => !booked.includes(slot));

    availableSlots.forEach(slot => {
        const option = document.createElement("option");
        option.value = slot;
        option.textContent = slot;
        timeSelect.appendChild(option);
    });
}

function closeModal() {
    document.getElementById('roomModal').style.display = 'none';
}

document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('userName').value;
    const date = document.getElementById('bookingDate').value;
    const timeRange = document.getElementById('bookingTime').value;
    const room = document.getElementById('roomName').value;
    const service = document.getElementById('serviceType').value;

    // Check for double booking
    if (bookedSlots[room] && bookedSlots[room][date] && bookedSlots[room][date].includes(timeRange)) {
        alert(`Sorry, the time slot ${timeRange} for Room ${room} on ${date} is already booked.`);
        return;
    }

    if (!bookedSlots[room]) {
        bookedSlots[room] = {};
    }
    if (!bookedSlots[room][date]) {
        bookedSlots[room][date] = [];
    }
    bookedSlots[room][date].push(timeRange);

    const booking = { name, date, timeRange, room, service };
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    alert(`Booking Confirmed!\nName: ${name}\nRoom: ${room}\nDate: ${date}\nTime: ${timeRange}\nService: ${service}`);

    closeModal();
});

document.addEventListener('DOMContentLoaded', function () {
    const bookingSummaryContainer = document.getElementById('bookingSummaryContainer');
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

    if (bookings.length === 0) {
        bookingSummaryContainer.innerHTML = '<p>No bookings to display yet.</p>';
        return;
    }

    bookings.forEach((booking) => {
        if (!bookedSlots[booking.room]) {
            bookedSlots[booking.room] = {};
        }
        if (!bookedSlots[booking.room][booking.date]) {
            bookedSlots[booking.room][booking.date] = [];
        }
        bookedSlots[booking.room][booking.date].push(booking.timeRange);

        const bookingDetails = document.createElement('div');
        bookingDetails.classList.add('booking-details');

        bookingDetails.innerHTML = `
            <h3>Booking:</h3>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Room:</strong> ${booking.room}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Time:</strong> ${booking.timeRange}</p>
            <p><strong>Service:</strong> ${booking.service}</p>
        `;

        bookingSummaryContainer.appendChild(bookingDetails);
    });
});
