var city = prompt("Enter your City name")


if(city=="karachi"){
document.write("Welcome to the City of Lights! " )
}
 var gender =prompt("Your Gender?")
 if(gender== "male"){
    document.write("<br>"+"Good Morning Sir!")
 }
 if(gender=="female"){
    document.write("<br>"+"Good Morning Maam!")
 }
 var signal = prompt("Enter a color of traffic signal")
 if(signal=="red"){
    document.write("<br>"+"if the signal is red Must stop!")
 }
 if(signal=="green"){
    document.write("<br>"+"if the signal is green Move Now!")
 }
 if(signal=="yellow"){
    document.write("<br>"+"if the signal is yellow Ready to move!")
 }
 var a = 4;
 if(++a === 5){
    alert("given condition for variable a is true")
 }
 var b =82;
if(b++ === 83){
    alert("given condition for variable b is true")
}

var c= 12;
if(c++ === 13){
    alert(" condition 1 is true!")
}
if(c === 13){
    alert(" condition 2 is true!")
}
if(++c < 14){
    alert(" condition 3 is true!")
}
if(c ===14){
    alert(" condition 4 is true!")
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if(totalCost===laborCost+materialCost){
    alert("The cost equals");
}

