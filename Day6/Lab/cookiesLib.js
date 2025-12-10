function setCookie(cookieName, cookieValue,expiredDate)
{
    if(expiredDate)
    {
          document.cookie=cookieName+"="+cookieValue+';expires='+expiredDate.toUTCString()
    }
    else 
    {
         document.cookie=cookieName+"="+cookieValue
    }
}

function getCookie(cookieName)
{
    var cookies= document.cookie.split(";")//[username=rodina,age=23]
    
    for(var i=0;i<cookies.length;i++)
    {    var cookie=cookies[i].trim()//'username=rodina'
         if (cookie.startsWith(cookieName+"="))
         {
            return cookie.split("=")[1]
         }
         
    }
    return null;
}

function deleteCookie(cookieName)
{
        expDate=new Date()
        expDate.setMonth(expDate.getMonth() - 2)
        document.cookie =cookieName+"=;expires=" + expDate.toUTCString();
}
function allCookieList()
{   var list=[];
   var  cookies= document.cookie.split(";")
    for (var i = 0; i < cookies.length; i++)
     {  var key=cookies[i].trim().split("=")[0]
        var value=cookies[i].trim().split("=")[1];
         list[key]=value;
     } 
   return list
}
function hasaCookie(cookieName)
{
     var cookies= document.cookie.split(";")//[username=rodina,age=23]
    
    for(var i=0;i<cookies.length;i++)
    {    var cookie=cookies[i].trim()//'username=rodina'
         if (cookie.startsWith(cookieName+"="))
         {
            return true
         }
         
    }
    return false;

}