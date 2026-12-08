console.log("***************Multidimensional 3d Array***************")

let semesterMarks : (string | number) [][][] =
[
    // semester1 Marks
    [
        ["sem1"],
        ["Mathematics I", 78],
        ["Physics", 85],
        ["Chemistry",95],
        ["computer programming",74],
        ["Engineering Drawing", 88],
        ["Basic Electrical Eng",79]
    ],
    // Semester2 Marks
    [
        ["sem2"],
        ["Mathematics II", 82],
        ["Mechanics", 77],
        ["Environmental Sci.",93],
        ["Basic Electronics",69],
        ["Engineering Physics", 84],
        ["Engineering Graphics",90]

    ],
    // semester3 Marks
    [
        ["sem3"],
        ["Data Structures", 88],
        ["Discrete Mathematics", 81],
        ["Digital Electronics",76],
        ["Operating Systems",92],
        ["Signals and Systems", 85],
        ["Object-Oriented Prog.",78]


    ],
    // semester4 Marks
    [
        ["sem4"],
        ["Algorithms", 91],
        ["Computer Networks", 73],
        ["Database Systems", 89],
        ["Microprocessors", 80],
        ["Communication Eng.",76],
        ["Software Engineering", 87]
    ],
    // Semester5 Marks
    [
        ["sem5"],
        ["Probability & Stats",86],
        ["Machine Learning", 88],
        ["Compiler Design", 84],
        ["Theory of Computation", 95],
        ["Embedded Systems",73],
        ["Computer Graphics", 90]
    ]


];
// Print Semester 3 - Subject 4 and Subject 5 Names.

console.log(semesterMarks[2]?.[4]?.[0]);
console.log(semesterMarks[2]?.[5]?.[0]);

// Print Semester 5 - Subject 3 and Subject 6 marks
console.log(semesterMarks[4]?.[3]?.[1]);
console.log(semesterMarks[4]?.[6]?.[1]);

