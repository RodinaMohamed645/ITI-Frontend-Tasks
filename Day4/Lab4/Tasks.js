
//Task 1.3
// console.log(longestWord("This iiiiii mmmmmm  demo javascroptddd"));
// function longestWord(str)
// {   myArray=[]
//     myArray = str.split(" ");
//     maxLen=myArray[0].length;
    
//     for(i=1;i<myArray.length;i++)
//     {
//        if (myArray[i].length>maxLen) 
//        {
//         maxLen=myArray[i].length;
//         maxWord=myArray[i];

//        }
//     }
//     return maxWord;
// }
//===============================================================================================
//Task1.2
// str=prompt("Enter the string")
// reversedWord=str.split("").reverse().join("");;
// senstivity=confirm( "Will the string be Case Sensetive or not?")
// if (senstivity)
// {
//     if (str===reversedWord)
//     {
//          console.log("plaindrom");
//     }
//      else
//     {
//       console.log("Not plaindrom");
//     };
// }
// else
// {   upperCase=str.toUpperCase();
//     revUpperCase=reversedWord.toUpperCase();
//     if (upperCase===revUpperCase)
//     {
//        console.log(" plaindrom");
//     } 
//     else
//     {
//       console.log("Not plaindrom");
//     };
// }
//========================================================================================================
//Array Object
//  str=prompt("Enter the Array delimeter ,") 

// Arr=str.split(",")
// Arr2=[...Arr]
// ass=[...Arr].sort(function(a, b){return a-b})
// des=[...Arr].sort((function(a, b){return b-a}))
// document.writeln("<h1> Sorting </h1>")
// document.writeln("<hr>")
// document.writeln("The Number u Entered :",Arr2,"<br>")
// document.writeln("The Assending order :",ass,"<br>")
// document.writeln("The Desending order :",des)
//=========================================================================================================
//Math Object
// r=prompt("What is the value of the circle of radious")
// area=Math.PI*Math.pow(Number(r),2)
// alert("the area of circle : "+area)
// num=prompt("What is the value you want to calculate square root")
// sqr=Math.sqrt(num)
// alert("square root of   "+num +" = "+sqr)
// ang=prompt("What is the angle you want to calculate cos")
// sqr=Math.cos((Math.PI/180)*ang)
// document.writeln("cos of    "+ang +" = "+sqr)