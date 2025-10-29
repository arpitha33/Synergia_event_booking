const express = require('express')
const app=express()
app.use(express.json())
let bookings = [];
let id = 1;

app.get('/bookings', (request, response) => {
    response.send(bookings);
});

app.post('/bookings', (request, response) => {
    const booking = {
        id: id++,
        name: request.body.name,
        email: request.body.email,
        event: request.body.event
    };
    bookings.push(booking);
    response.send('Booking added');
});
app.get('/bookings/:id', (request, response) => {
    const bookingId = parseInt(request.params.id);
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) response.send(booking);
    else response.send('Booking not found');
});

app.put('/bookings/:id', (request, response) => {
    const bookingId = parseInt(request.params.id);
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.name = request.body.name;
        booking.email = request.body.email;
        booking.event = request.body.event;
        response.send('Booking updated');
    } else {
        response.send('Booking not found');
    }
});
app.delete('/bookings/:id', (request, response) => {
    const bookingId = parseInt(request.params.id);
    const index = bookings.findIndex(b => b.id === bookingId);
    if (index !== -1) {
        bookings = bookings.filter(b => b.id !== bookingId);
        response.send('Booking deleted successfully');
    } else {
        response.send('Booking not found');
    }
});


let events = [];
app.get('/events', (request, response) => {
    response.send(events);
});


app.post('/events', (request, response) => {
    const event = {
        'name': request.body.name,
        'description': request.body.description,
        'capacity': request.body.capacity,
        'date': request.body.date
    };
    events.push(event);
    response.send('event added');
});


app.put('/events', (request, response) => {
    const eventName = request.body.name;
    const event = events.find(e => e.name === eventName);

    if (event) {
        event.description = request.body.description;
        event.capacity = request.body.capacity;
        event.date = request.body.date;
        response.send('Event updated');
    } else {
        response.send('Event not found');
    }
});

app.delete('/events', (request, response) => {
    const eventName = request.body.name;
    const index = events.findIndex(e => e.name === eventName);

    if (index !== -1) {
        events = events.filter(e => e.name !== eventName);
        response.send('Event deleted');
    } else {
        response.send('Event not found');
    }
});

app.listen(3000, () => {
    console.log('Server started on port 3000');
});


