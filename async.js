var studentDatabase = [
    {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: "john@gmail.com",
        course: "JavaScript",
        age: 21
    },
    {
        id: 2,
        firstName: "Amara",
        lastName: "Nkosi",
        email: "amara.nkosi@gmail.com",
        course: "Web Development",
        age: 23
    },
    {
        id: 3,
        firstName: "Lebo",
        lastName: "Mokoena",
        email: "lebo.mokoena@gmail.com",
        course: "JavaScript",
        age: 20
    },
    {
        id: 4,
        firstName: "Sipho",
        lastName: "Dlamini",
        email: "sipho.dlamini@gmail.com",
        course: "React",
        age: 25
    },
    {
        id: 5,
        firstName: "Zanele",
        lastName: "Khumalo",
        email: "zanele.khumalo@gmail.com",
        course: "Node.js",
        age: 22
    },
    {
        id: 6,
        firstName: "Thabo",
        lastName: "Sithole",
        email: "thabo.sithole@gmail.com",
        course: "HTML & CSS",
        age: 19
    }
];


// Question 1: Synchronous JavaScript
function runSynchronousProcess() {
    console.log("Step-1 - The function is starting");
    console.log("Step-2 - The Process is in action");
    console.log("Step-3 - The function reached the final stage");
}

runSynchronousProcess();


// Question 2: Using setTimeout() to display students after a 3 second delay
function displayStudents() {

    console.log("Fetching student records... please wait 3 seconds.");

    setTimeout(function() {

        console.log("---- Student Records ----");

        for (var i = 0; i < studentDatabase.length; i++) {
            var student = studentDatabase[i];
            console.log(
                "ID: " + student.id +
                " | Name: " + student.firstName + " " + student.lastName +
                " | Email: " + student.email +
                " | Course: " + student.course +
                " | Age: " + student.age
            );
        }

        console.log("---- End of Records ----");

    }, 3000);
}

displayStudents();
