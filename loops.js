const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

//for loop
for (number of numbers) {
  console.log(number);
}

//multiplied by 2
for (number of numbers){
    console.log(number * 2)
};


//display only even numbers
for (number of numbers){
    if(number %2 == 0){
       console.log(number)  
    }
   
}


//you can use empty array and store values in it
const evenNumbers= [];

for(number of numbers){
    if(number %2 ==0){
        evenNumbers.push(number)
    }
}

console.log(evenNumbers);


// do for odd numbers
const oddNumbers =[];
for(number of numbers){
    if(number %2 ==1){
        oddNumbers.push(number)
    }
}

console.log(oddNumbers);


//you can even double the results so e.g even numbers are multiplied by 2
for (number of numbers){
    if(number %2 ==1){
        evenNumbers.push(number *2)
    }
}

console.log(evenNumbers);

