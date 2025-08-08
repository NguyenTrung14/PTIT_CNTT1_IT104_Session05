(()=>{
    class Employee{
        public name: string;
        protected company: string;
        private phone: string;

        constructor(name:string,company:string,phone:string){
            this.name=name;
            this.company=company;
            this.phone=phone;
        }

        printInfo():void{
            console.log(`Nhan vien: ${this.name}, Cong ty: ${this.company}, SDT: ${this.phone}`);
        }
    }

    const employee=new Employee("An","Rikkei","0123456789");
    employee.printInfo();
})()