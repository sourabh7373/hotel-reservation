const hotel = {};
const availability = {};
const floors = [...Array(10).keys()].map(i => i+1);

// Initialize rooms
floors.forEach(floor => {
    hotel[floor] = [];
    let numRooms = (floor === 10 ? 7 : 10);
    for (let i = 1; i <= numRooms; i++) {
        let roomNum = (floor === 10 ? 1000 + i : floor*100 + i);
        hotel[floor].push(roomNum);
        availability[roomNum] = true;
    }
});

// Render hotel
function renderHotel() {
    const hotelDiv = document.getElementById('hotel');
    hotelDiv.innerHTML = '';
    for (let floor = 10; floor >= 1; floor--) {
        const floorDiv = document.createElement('div');
        floorDiv.className = 'floor';
        floorDiv.innerHTML = `Floor ${floor}: `;
        hotel[floor].forEach(room => {
            const roomDiv = document.createElement('div');
            roomDiv.className = 'room ' + (availability[room] ? 'available' : 'booked');
            roomDiv.textContent = room;
            floorDiv.appendChild(roomDiv);
        });
        hotelDiv.appendChild(floorDiv);
    }
}
renderHotel();

// Calculate travel time
function travelTime(r1, r2){
    const f1 = Math.floor(r1/100), f2 = Math.floor(r2/100);
    const h = Math.abs(r1%100 - r2%100), v = Math.abs(f1-f2)*2;
    return h + v;
}

// Book rooms
function bookRooms(n){
    let roomsToBook = [];
    // Try same floor first
    for(let floor=1; floor<=10; floor++){
        let availableRooms = hotel[floor].filter(r => availability[r]);
        if(availableRooms.length >= n){
            roomsToBook = availableRooms.slice(0,n);
            break;
        }
    }
    // If still not enough, pick rooms minimizing travel time
    if(roomsToBook.length < n){
        let allAvailable = Object.keys(availability).filter(r => availability[r]).map(Number);
        allAvailable.sort((a,b) => a-b);
        roomsToBook = allAvailable.slice(0,n);
    }
    // Book rooms
    let totalTime = 0;
    for(let i=0;i<roomsToBook.length;i++){
        availability[roomsToBook[i]] = false;
        if(i>0) totalTime += travelTime(roomsToBook[i-1], roomsToBook[i]);
    }
    renderHotel();
    document.getElementById('travelTime').textContent = `Booked Rooms: ${roomsToBook.join(', ')} | Total Travel Time: ${totalTime} mins`;
}

// Random occupancy
function randomize(){
    Object.keys(availability).forEach(r => {
        availability[r] = Math.random() > 0.7;
    });
    renderHotel();
}

// Reset
function resetHotel(){
    Object.keys(availability).forEach(r => availability[r]=true);
    document.getElementById('travelTime').textContent = '';
    renderHotel();
}

// Event listeners
document.getElementById('bookBtn').addEventListener('click', ()=>{
    const n = parseInt(document.getElementById('numRooms').value);
    if(n>=1 && n<=5) bookRooms(n);
    else alert('Enter number between 1 and 5');
});
document.getElementById('randomBtn').addEventListener('click', randomize);
document.getElementById('resetBtn').addEventListener('click', resetHotel);