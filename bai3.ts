interface Student {
    name: string;
    age: number;
    email: string;  
}
let student: Student = { 
    name: "Nguyen Van A",
    age: 20, 
    email: "nguyenvana@gmail.com"
};
function displayStudentInfor(student: Student): void {
    console.log(`ten toi la ${student.name}, toi ${student.age} tuoi, email cua toi la ${student.email}`);
}
displayStudentInfor(student);