let count = 0;
function cc(card){
if (card>=2 && card<=6){
  count++;
}else if (card>=7&& card<=9){
count+=0;
}else if (card ===10||card ==="J"||card ==="Q"||card ==="K"||card ==="A"){
  count--;
}
if (count>0) {
  return count + " Bet";
} else {
  return count +" Hold";
}
}
cc(2);
cc(3);
cc(4);
cc(5);
console.log(cc(6));
count = 0;
cc(7);
cc(8);
console.log(cc(9));
count=0;
cc(10);
cc("J");
cc("Q");
cc("K");
console.log(cc("A"));
count=0;
cc(3);
cc(7);
cc("Q");
cc(8);
console.log(cc("A"));
count=0;
cc(2);
cc("J");
cc(9);
cc(2);
console.log(cc(7));
count=0;
cc(2);
cc(2);
console.log(cc(10));
count=0;
cc(3);
cc(2);
cc("A");
cc(10);
console.log(cc("K"));
