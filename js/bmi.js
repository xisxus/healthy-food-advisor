export function calculateBMI(height, weight){

height = height / 100;

return (
weight /
(height * height)
).toFixed(1);

}