"use strict";
(() => {
    class Vehicle {
        constructor(id, name, year, company) {
            this.id = id;
            this.name = name;
            this.year = year;
            this.company = company;
        }
        displayInfo() {
            console.log(`ID: ${this.id}, Ten xe: ${this.name}, Nam san xuat: ${this.year}, Hang: ${this.company}`);
        }
    }
    const vehicle1 = new Vehicle(1, "Civic", 2020, "Honda");
    const vehicle2 = new Vehicle(2, "Camry", 2022, "Toyota");
    vehicle1.displayInfo();
    vehicle2.displayInfo();
})();
