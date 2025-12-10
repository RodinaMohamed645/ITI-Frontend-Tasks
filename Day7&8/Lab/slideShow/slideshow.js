var images=["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"]
var index=0;
var interval;
function Next()
{  
  var img=document.getElementsByTagName("img")[0]
  index++;
  img.src=images[index]
  if (index==(images.length-1))
    {
        index=-1;
    } 
}
function previous()
{  
  var img=document.getElementsByTagName("img")[0]
  index--;
  img.src=images[index]

}
function slideshow()
{
    Next();
}
function startShow()
{
   interval=setInterval(slideshow,1000)
}
function stopShow()
{
    clearInterval(interval)
}
