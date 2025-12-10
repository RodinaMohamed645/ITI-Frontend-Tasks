queryStr= window.location.search;
queryStr = queryStr.substring(1);
var queryArr = queryStr.split("&")//[name=rodina,mobile=01023668092,email=rod%40gmail.com,Gender=Female]
document.writeln
document.body.innerHTML="<img>"
document.body.innerHTML += "<h2></h2>";
document.body.innerHTML += "<h2></h2>";
document.body.innerHTML += "<h2></h2>";
document.body.innerHTML += "<h2></h2>";
var genderArr=queryArr[4].split("=")
if(genderArr[1]==="Female")
{
    document.getElementsByTagName("img")[0].src="2.jpg"
}
else
{
    document.getElementsByTagName("img")[0].src="1.jpg"
}
var headers=document.querySelectorAll("h2")

for(var i=0;i<queryArr.length;i++)
{
 var  data= queryArr[i].split("=")
 if (i===3)
 {
    data[1] = decodeURIComponent(data[1]);

    
 }

headers[i].innerHTML = data[0] +' : <span style="color:red;">' + data[1] + '</span>';
  
}
