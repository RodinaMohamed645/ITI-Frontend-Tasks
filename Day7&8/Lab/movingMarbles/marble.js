var images=document.querySelectorAll("img");
var temp;
var i=1;
function swapimages()
{
       
        if(i<images.length)
        {
        temp=images[i-1].src
        images[i-1].src=images[i].src
        images[i].src=temp
        i++;
        }
        else
        {  
             temp = images[images.length - 1].src;
             images[images.length - 1].src = images[0].src;
             images[0].src = temp;
             i=1;
        }
}   
setInterval(swapimages,2000)
