let students = [
    {id: 1, name: "Mugisha Yvan", age: 18, gender: "male", grade: 11},
    {id: 2, name: "Shimwa Jane", age: 17, gender: "female", grade: 10},
    {id: 3, name: "Manzi Smith", age: 19, gender: "male", grade: 11}
];

function getNextId() {
    return students.length === 0 ? 1 : Math.max(students.map(s => s.id)) + 1;
}

//CREATE: Add a Student

function addStudent(name, age, gender, grade) {

    //Validations {name, age, gender, grade}
    if(!name || typeof name !== "string" || name.trim() === ""){
        console.log("Error: Name can't be empty");
        return null;
    }

    if(typeof age !== "number" || age<=0 ) {
        console.log("Error: Age must be a number greater than 0");
        return null;
    }
    
    if(gender !== "male" && gender !== "female"){
        console.log('Error: Gender must be "Male" or "Female" ');
        return null;
    }

    if(typeof grade !== "number") {
        console.log("Error: Grade must be a number");
        ret
        return null;
    }

    //Checks if name is duplicated.
    if(students.find(s => s.name.toLowerCase() === name.trim().toLowerCase())){
        console.log(`Error: A student named "${name}" already exists.`);
        return null;
    }


    const newStudent = {
        id: getNextId(),
        name: name.trim(),
        age: age,
        gender: gender,
        grade: grade
    };

    students.push(newStudent);
    console.log("Student added:", newStudent);
    return newStudent;
}



//READ: Get students

function getStudents() {
    console.log("All students: ");
    console.log(students);
    return students;
}

function getStudentById(id) {
    const student = students.find( s => s.id === id);
    if(!students) {
        console.log("Student isn't found");
        return null;
    }
}


//UPDATE: Update a Student

function updateStudent(id,newName, newAge, newGender, newGrade) {

    const index = students.findIndex(s => s.id === id);
    if(index === -1) {
        console.log("Error: Student not found");
        return null;
    }

    if(newName !== undefined) {
        if(typeof newName !== "string" || newName.trim() === "") {
            console.log("Error: Name must not be empty");
            return null;
        }
    }

    if(students.find((s,i) => i !== index && s.name.toLowerCase() === newName.trim().toLowerCase())) {
        console.log(`Error: A student named "${newName}" already exists.`);
        return null;
    }

    students[index].name = newName.trim();

    if(newGender !== undefined) {
        if(newGender !== "male" && newGender !== "female") {
            console.log('Error: Gender must be "male" or "female" ');
            return null;
        } 

        students[index].gender = newGender;
    }


    if(newGrade !== undefined){
        if(typeof newGrade !== "number") {
            console.log("Error: Grade must be a number");
            return null;
        }

    students[index].grade = newGrade;
    }


    console.log("Student Updated:", students[index]);
    return students[index];
}


//DELETE: Delete a student

function deleteStudent(id){
 const index = students.findIndex(s => s.id === id);
  if (index === -1) {
    console.log("Error: Student not found.");
    return null;
  }
  const removed = students.splice(index, 1)[0];
  console.log(`🗑️  Student "${removed.name}" (id: ${removed.id}) has been deleted.`);
  return removed;
}


//  FILTER & SORT TASKS

// a) Filter male students
function getMaleStudents() {
  const males = students.filter(s => s.gender === "male");
  console.log("👨 Male Students:");
  console.log(males);
  return males;
}

// b) Sort students by name A–Z
function sortStudentsByName() {
  const sorted = [...students].sort((a, b) => a.name.localeCompare(b.name));
  console.log("🔤 Students sorted by name (A–Z):");
  console.log(sorted);
  return sorted;
}

// c) Get the oldest student
function getOldestStudent() {
  if (students.length === 0) {
    console.log("No students available.");
    return null;
  }
  const oldest = students.reduce((max, s) => (s.age > max.age ? s : max), students[0]);
  console.log("🏆 Oldest Student:");
  console.log(oldest);
  return oldest;
}

// d) Count students in Grade 11
function countGrade11Students() {
  const count = students.reduce((acc, s) => (s.grade === 11 ? acc + 1 : acc), 0);
  console.log(`📊 Number of students in Grade 11: ${count}`);
  return count;
}


console.log(" STUDENT MANAGEMENT SYSTEM \n");

getStudents();

console.log("\n Adding Students ");
addStudent("Gatare Lina",   16, "female", 10);
addStudent("Hakizimana Bob", 18, "male",   12);
addStudent("Rugira Alice",  17, "female", 11);


console.log("\n Validation Tests ");
addStudent("",              20, "male",   10);  
addStudent("Test",         -5, "male",   10);   
addStudent("Test",         18, "other",  10);   
addStudent("Test",         18, "male",   "A"); 
addStudent("Shimwa Jane",  18, "female", 10);   


console.log("\n Read All");
getStudents();

console.log("\n Read by ID ");
getStudentById(2);
getStudentById(99);   

console.log("\n Update Student id=2 ");
updateStudent(2, "Shimwa Jane Updated", 18, "female", 11);
getStudentById(2);


console.log("\n Update Validation Tests ");
updateStudent(99);                         
updateStudent(1, undefined, -3);         
updateStudent(1, undefined, undefined, "unknown"); 


console.log("\n Delete Student id=3 ");
deleteStudent(3);
deleteStudent(99);  

console.log("\n Filter & Sort ");
getMaleStudents();
sortStudentsByName();
getOldestStudent();
countGrade11Students();

console.log("\n END ");