function calculateBMI(){

let weight=parseFloat(document.getElementById("weight").value);

let height=parseFloat(document.getElementById("height").value);

if(!weight||!height){

alert("กรุณากรอกข้อมูล");

return;

}

height=height/100;

let bmi=weight/(height*height);

document.getElementById("bmi").innerHTML=bmi.toFixed(1);

let status=document.getElementById("status");

if(bmi<18.5){

status.innerHTML="🟡 น้ำหนักน้อย";
status.style.background="#f1c40f";

}
else if(bmi<23){

status.innerHTML="🟢 น้ำหนักปกติ";
status.style.background="#2ecc71";

}
else if(bmi<25){

status.innerHTML="🟠 น้ำหนักเกิน";
status.style.background="#e67e22";

}
else if(bmi<30){

status.innerHTML="🔴 โรคอ้วนระดับ 1";
status.style.background="#e74c3c";

}
else{

status.innerHTML="⚫ โรคอ้วนระดับ 2";
status.style.background="#8e44ad";

}

}