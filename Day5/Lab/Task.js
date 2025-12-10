//Task1

//window.setInterval(child,2000)
// var win;
// var timer;
// var countStep=0;
// function openChildWindow()
// {
// win=window.open('','','width=200, height=150, top=200,left=100');
// win.document.writeln("<h1>CHILD</h1>");
// win.focus()
// }

// function start()
// { 
//     openChildWindow() 
//     timer=window.setInterval(moveChildWindow,100)

// }
// function moveChildWindow()
// {
//      win.moveBy(100, 100);
   
// }
// function stop()
// {
//    window.clearInterval(timer) 
// }

// var top=0;
// var direction=1;
// var step=10;
// function openChildWindow() {
//     win = window.open('', '', 'width=200,height=150,top=0,left=300');
   
//         win.document.write("<h1>CHILD</h1>");    
// }

// function start() {
//     openChildWindow();
//     timer = setInterval(moveChildWindow, 50); 
// }

// function moveChildWindow() {
    

//     var windowHeight = 150;
//      var screenHeight = window.screen.height;

  
//     if (top + windowHeight >= screenHeight) {
//         direction = -1; 
//     }

    
//     if (top <= 0) {
//         direction = 1; 
//     }

//     top += step * direction;
//     win.moveBy(0, step * direction);
// }

// function stop() {
//     clearInterval(timer);
// }
// window.setInterval(child,2000)
//=================================================================================================================
//Task2
// var str = "Rodina";
// var index = 0;
// var win;
// var timer;

// function start() {
//     win = window.open('', '', 'width=200, height=150, top=200,left=100');
//     win.document.write('<h1 id="msg"></h1>');

//     timer = setInterval(takeString, 1000);
// }

// function takeString() {
//     if (index < str.length) {
//         var tag = win.document.getElementById('msg');
//         tag.innerText += str[index];
//         index++;
//     } else {
//         clearInterval(timer); 
//     }
// }

//==================================================================================================================
//Task3
var win;
var top=100;
var step=10;
var direction=1;
function start()
{
  win = window.open('', '', 'width=200, height=150, top=200,left=100');
  timer = setInterval(scrollableWindow, 200);
  win.document.writeln("<div>A paragraph is a group of sentences that focus on a single idea or topic. It's a fundamental unit of written communication, used to organize longer pieces of text like essays or reports. A well-structured paragraph typically includes a topic sentence that introduces the main idea, supporting sentences that develop that idea with details and evidence, and often a concluding sentence that summarizes or reinforces the main point. Here's a more detailed breakdown Topic Sentence:'s message more effectively. They ensure that each idea is explored with sufficient detail before moving on to the next, making the overall text more coherent and engaging. </div>");
  

}
function scrollableWindow()
{
      win.scrollBy(0,step*direction)
    if (win.scrollY==371)
    {
        direction=-1
    }
    else if(win.scrollY===0||win.scrollY===1) 
    {
        direction=1
    }   
}
//=====================================================================================================================
//