"use strict";
(() => {
    class Employee {
        constructor(name, company, phone) {
            this.name = name;
            this.company = company;
            this.phone = phone;
        }
        printInfo() {
            console.log(`Nhan vien: ${this.name}, Cong ty: ${this.company}, SDT: ${this.phone}`);
        }
    }
    const employee = new Employee("An", "Rikkei", "0123456789");
    employee.printInfo();
})();
