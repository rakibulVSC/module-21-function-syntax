// create function return only even numbers

function evenNumberSOnly(numbers){
    const even=[];
for(const number of numbers){
    if(number%2 === 0){
        console.log(number);
        even.push(number);
        
    }
   
}
 return even;
}
// const numbers=[5,54,8,70,2,53,69]
// const even=evenNumberSOnly(numbers)
// console.log(even)

// function sumOffEvenNumbers(numbers){
//     let sume=0;
// for(const number of numbers){
//    if(number% 2 === 0){
//     sume=sume+number;
//     console.log(number)
//    }
// }
// return sume;
// }
// const numbers=[1,5,6,89,20,40,36,58]
// const sume=sumOffEvenNumbers(numbers);
// console.log('sum of even number',sume)

