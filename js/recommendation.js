export function getRecommendation(age,bmi,goal){

if(goal==="muscle"){
return `
🍳 Egg
🥛 Milk
🍌 Banana
🐟 Fish
🍗 Chicken
`;
}

if(goal==="weightloss"){
return `
🥗 Salad
🥒 Vegetables
🐟 Fish
🍎 Apple
`;
}

if(age < 18){
return `
🥛 Milk
🍳 Egg
🐟 Fish
🍌 Banana
`;
}

return `
🍚 Rice
🐟 Fish
🥬 Vegetables
🥣 Dal
`;

}