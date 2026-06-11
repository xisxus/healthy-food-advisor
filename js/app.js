import { calculateBMI }
from './bmi.js';

import { getRecommendation }
from './recommendation.js';

import {
db,
ref,
push,
set,
onValue
}
from './firebase.js';

window.generatePlan = function(){

const age =
parseInt(document.getElementById("age").value);

const height =
parseFloat(document.getElementById("height").value);

const weight =
parseFloat(document.getElementById("weight").value);

const goal =
document.getElementById("goal").value;

const bmi =
calculateBMI(height,weight);

const foods =
getRecommendation(age,bmi,goal);

document.getElementById("result")
.innerHTML = `
<h3>BMI : ${bmi}</h3>
<h4>Recommended Foods</h4>
${foods}
`;

const historyRef =
push(ref(db,"foodHistory"));

set(historyRef,{
age,
height,
weight,
goal,
bmi,
foods,
createdAt:new Date().toISOString()
});

};

const historyContainer =
document.getElementById("history");

onValue(
ref(db,"foodHistory"),
(snapshot)=>{

let html="";

snapshot.forEach(item=>{

const d = item.val();

html += `
<div class="card p-2 mb-2">
BMI: ${d.bmi}<br>
Goal: ${d.goal}<br>
Age: ${d.age}
</div>
`;

});

historyContainer.innerHTML = html;

});