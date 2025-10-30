// Q1.Your school has the following grading system based upon the marks (M) obtained by a student:
//  If M≤10, the grade will be E.
//  If 11≥M≤20, the grade will be D.
//  If 21≥M≤30, the grade will be C.
//  If 31≥M≤40, the grade will be B.
//  If 41≥M≤50, the grade will be A

 let marks=parseInt(prompt("Enter your marks out of 50"));
 let grade;
  switch(true){
     case(marks<=10):
    grade="E";
    break;

     case(marks>=11 && marks<=20):
     grade="D";
     break;

case(marks>=21 && marks<=30):
    grade="C";
     break;

     case(marks>=31 && marks<=40):
    grade="B";
     break;

     case(marks>=41 && marks<=50):
     grade="A";
    break;

     default: grade="invalid";
  }

 console.log("Grade is:",grade);
 
//  Q2.You are provided with a table containing some characters and their corresponding values. Your task will be to find the value from the
// table corresponding to an input character and return it.
// | P or p - PrepBytes |
// | Z or z - Zenith |
// | E or e - Expert Coder |
// | D or d - Data Structure |

 let ch=(prompt("Enter your value"));

 switch(ch){

     case `P`:
     case`p`:    
         ch="Prepbytes";
         break;

         case `Z`:
         case`z`:
         ch="Zenith";
         break;

       case `E`:
        case`e`:
        ch="Expertcoder";
         break;
        
       case `D`:
       case`d`:
       ch="DataStructure";
         break;

         default: 
         ch="Invalid";
         break;
 }


 console.log("Value is:",ch);

// Q3.Find the maximum out of three numbers.

 a=2;
 b=5;
 c=4;
 if(a>b&& a>c){
     console.log(a);
    
 }
 else if(b>a && b>c){
     console.log(b);
    
  }
  else{
     console.log(c);
    
 }

//  Q4.Q4. Second Smallest:
 let x = parseInt(prompt("Enter first number (X):"));
 let y = parseInt(prompt("Enter second number (Y):"));
 let z = parseInt(prompt("Enter third number (Z):"));

 if(x<y&& x>z){
     console.log(x);
    
 }
 else if(y>x && y<z){
    console.log(y);
    
 } else {
    console.log(z);
    
 }

// Q5. Check whether the triangle is Acute or Obtuse:
let t=parseInt(prompt("Enter first number(t):"));
let r=parseInt(prompt("Enter first number(r):"));
let q=parseInt(prompt("Enter first number(q):"));

if(t<90 && r<90 && q<90){
    console.log("The triangle is Acute");
    
}
 else if(t>90 && r<90 && q<90){
    console.log("The triangle is obtuse");
    
 }
