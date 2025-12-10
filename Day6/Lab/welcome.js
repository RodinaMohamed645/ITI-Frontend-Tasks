 var value =parseInt(getCookie("refreshCounter"));
 if (performance.getEntriesByType("navigation")[0].type === "reload")
{
  value ++;
  setCookie("refreshCounter",value)
}
document.body.innerHTML="<img id='profileImg'>"
document.body.innerHTML+="<h1> Welcome  "+"<span  id='userSpan'>"+getCookie("username")+"</span>" +" you have visited this site "+"<span  id='counter'>"+getCookie("refreshCounter")+"</span>"+"</h1>"
document.getElementById("userSpan").style.color = getCookie("color");
document.getElementById("counter").style.color = getCookie("color");
//console.log(document.getElementById("userSpan"))
var img=document.getElementById("profileImg")
if(getCookie("Gender")==="Male")
{
    img.src='1.jpg'//[male,female]
}
else 
{
  img.src='2.jpg'
}
