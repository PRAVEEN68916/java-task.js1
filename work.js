
var appname = "simple calculater";
console.log("This is " + appname);
console.log(appname + " is a good app");

calculater(10,90,add);
calculater(100,500,sub);
calculater(19,19,mul);
calculater(66,5,div);
calculater(10,0,div);   

function calculater(num1,num2,callback) {
 let a=num1;
 let b=num2;
 let result=callback(a,b);
console.log("The result is " + result);
}

function add(a,b) {
 return a+b;
}
function sub(a,b) {
 return a-b;
}
function mul(a,b) {
 return a*b;
}
function div(a,b) { 
    if(b==0){
        return "Error: Division by zero";
    }   
 return a/b;
}   
