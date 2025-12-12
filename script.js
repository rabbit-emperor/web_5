const Size = {
    SMALL: 1, 
    MEDIUM: 2,
    LARGE: 3 
};

class Vehicle {
    constructor(licensePlate, size) {
        this.licensePlate = licensePlate;
        this.size = size;
        this.parkedTime = new Date(); 
    }
}

class Car extends Vehicle {
    constructor(plate) {
        super(plate, Size.MEDIUM);
    }
}

class Truck extends Vehicle {
    constructor(plate) {
        super(plate, Size.LARGE);
    }
}

class Motorcycle extends Vehicle {
    constructor(plate) {
        super(plate, Size.SMALL);
    }
}

class ParkingSpot {
    constructor(number, size) {
        this.spotNumber = number;
        this.size = size;
        this.vehicle = null;
    }

    get isOccupied() {
        return this.vehicle !== null;
    }
}

class ParkingLot {
    constructor(totalSpots) {
        this.spots = [];
        for (let i = 1; i <= totalSpots; i++) {
            let size = Size.MEDIUM;
            if (i <= 4) size = Size.SMALL;
            else if (i > 8) size = Size.LARGE;
            
            this.spots.push(new ParkingSpot(i, size));
        }
    }

    park(vehicle) {
        const spot = this.spots.find(s => !s.isOccupied && s.size >= vehicle.size);

        if (spot) {
            spot.vehicle = vehicle;
            log(`✅ [Заїзд] Авто "${vehicle.licensePlate}" стало на місце №${spot.spotNumber}`);
            return true;
        } else {
            log(`❌ [Відмова] Немає місця для "${vehicle.licensePlate}" (Потрібен тип місця: ${vehicle.size})`);
            return false;
        }
    }

    leave(spotNumber) {
        const spot = this.spots.find(s => s.spotNumber === spotNumber);
        if (spot && spot.isOccupied) {
            const v = spot.vehicle;
            spot.vehicle = null;
            
            const now = new Date();
            const seconds = Math.floor((now - v.parkedTime) / 1000);
            
            log(`👋 [Виїзд] "${v.licensePlate}" покинув парковку. Час стоянки: ${seconds} сек.`);
        }
    }
}

const myParking = new ParkingLot(12);

function log(msg) {
    const box = document.getElementById('logOutput');
    const time = new Date().toLocaleTimeString();
    box.innerHTML += `<div>[${time}] ${msg}</div>`;
    box.scrollTop = box.scrollHeight;
}

function uiParkVehicle() {
    const type = document.getElementById('vType').value;
    let plate = document.getElementById('vPlate').value;

    if (!plate.trim()) {
        plate = "Без-Номера-" + Math.floor(Math.random() * 100);
    }

    let vehicle;
    if (type === 'car') vehicle = new Car(plate);
    else if (type === 'truck') vehicle = new Truck(plate);
    else vehicle = new Motorcycle(plate);

    myParking.park(vehicle);
    uiRenderSpots();
}

function uiRenderSpots() {
    const list = document.getElementById('spotsList');
    list.innerHTML = '';

    myParking.spots.forEach(spot => {
        const li = document.createElement('li');
        
        let typeName = "Авто";
        if (spot.size === 1) typeName = "Мото";
        if (spot.size === 3) typeName = "Вантаж";

        if (spot.isOccupied) {
            // Кнопка видалення
            const btn = document.createElement('button');
            btn.innerText = "Звільнити місце";
            btn.style.marginLeft = "10px";
            btn.onclick = function() {
                myParking.leave(spot.spotNumber);
                uiRenderSpots();
            };

            li.innerHTML = `🔴 <b>№${spot.spotNumber} [${typeName}]</b>: Зайнято (${spot.vehicle.licensePlate}) `;
            li.appendChild(btn);
        } else {
            li.innerHTML = `🟢 <b>№${spot.spotNumber} [${typeName}]</b>: Вільне`;
        }
        
        list.appendChild(li);
    });
}

window.onload = uiRenderSpots;