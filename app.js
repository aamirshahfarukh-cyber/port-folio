  // Example 3 JavaScript if...else if...else Statement with User Input
    let marks = prompt("Enter your marks:");
    if (marks < 0 || marks>100){
        alert("Invalid marks");
    } else if (marks >= 90){
        alert("congratulations! you got Grade A+");
    }else if (marks >= 80){
        alert("you got Grade A");
    } else if (marks >= 70){
        alert("you got Grade B");
    }else if (marks >= 60){
        alert("you got Grade C");
    } else if (marks >= 50){
        alert("you got Grade D");
    } else if (marks >= 40){
        alert("you got Grade D");
    }  else if (marks >= 30){
         alert("you got Grade D");
    }  else if (marks >= 20){
         alert("you got Grade E");
    } else if (marks > 10){
        alert("you got Grade F");
    } else if(marks >=0){
        alert("you are fail");
    }
// example 4: loop example
for (let i = 1; i <= 10; i++) {  
    console.log("Count:" ,   i);
}
// example 5: do while loop
let count=1;

while(count <=3){
    console.log(count);count++;
    
}



// arrow function 
const greet= (name) => `hello ,${name}`;
console.log(greet("Jawad ahmed "));
