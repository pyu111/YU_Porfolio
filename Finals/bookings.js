document.addEventListener('DOMContentLoaded', function () {
    const bookingSummaryContainer = document.getElementById('bookingSummaryContainer');
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

    if (bookings.length === 0) {
        bookingSummaryContainer.innerHTML = '<p>No bookings to display yet.</p>';
        return;
    }

    bookings.forEach((booking) => {
        const bookingDetails = document.createElement('div');
        bookingDetails.classList.add('booking-details');

        bookingDetails.innerHTML = `
            <h3>Booking:</h3>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Room:</strong> ${booking.room}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Time:</strong> ${booking.timeRange}</p> 
            <p><strong>Service:</strong> ${booking.service}</p> <br><br>
        `;

        bookingSummaryContainer.appendChild(bookingDetails);
    });
});
