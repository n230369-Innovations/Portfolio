const b=document.getElementById('timewish');
const currentHour = new Date().getHours();
if(currentHour<12){
    b.innerText="Morning";
}
else if(currentHour<16){
     b.innerText="Afternoon";
}
else{
    b.innerText="Evening";
}
