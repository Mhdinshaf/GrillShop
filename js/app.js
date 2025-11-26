
fetch("components/login/login.html").then(res=>res.text()).then(data => {
    document.getElementById("root").innerHTML=data;
})
