
// grade calculator
let t=Number(prompt('Enter Tamil marks:'));
let e=Number(prompt('Enter English marks:'));
let m=Number(prompt('Enter Maths marks:'));
let s=Number(prompt('Enter Science marks:'));
let ss=Number(prompt('Enter Social Science marks:'));

let total=t+e+m+s+ss
let ave=total/5

console.log('Total:',total)
console.log('Avg',avg)

if (avg >= 90) {
    grade = "A+";
}
else if (avg >= 80) {
    grade = "A";
}
else if (avg >= 70) {
    garde = "B";
}
else if (avg >= 60) {
    grade = "C";
}
else if (avg >= 50) {
    grade = "D";
}
else {
    grade = "F";
}

// Display results

alert (
    "Total: " + total +
    "/Avg: " + avg +
    "/Grade: " + grade
);