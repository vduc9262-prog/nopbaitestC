let listPerson = [
    {
      name: "lê văn a ",
      number: "0878767651" ,
      blood : 140 ,
      review:  "Huyết áp cao", 
    },
    {
      name: "lê văn B ",
      number: "0878767651" ,
      blood : 80 ,
      review:  "Huyết áp thấp", 
    },
];

const saveData = () => {
     localStorage.setItem("listP",JSON.stringify(listPerson));
};

saveData();

let getData = () => {
    const data = localStorage.getItem("listP");
    if(data) {
         listPerson = JSON.parse(data);

    }
      console.log(data);
}
getData();

let Patient = document.getElementById("listPatient");

const renderPerson = () => {
  let html = ``;
  listPerson.forEach((el,index) => {

       if(el.blood >= 140){
            el.review = "Huyết áp Cao"
        }else if(el.blood >= 90 && el.blood < 140){
            el.review = "Huyết áp ổn định"
        }else{
            el.review = "Huyết áp Thấp"
        }
    html += `
     <tr>
        <td>${index + 1}</td>
        <td>${el.name}</td>
        <td>${el.number}</td>
        <td>${el.blood}</td>
        <td>${el.review}</td>
     </tr>
`;

  });
  Patient.innerHTML = html;

}
renderPerson();

let newName = document.getElementById("patientName");
let newNumber  = document.getElementById("patientPhone");
let newBlood = document.getElementById("blood-pressure");
let buttonel = document.getElementById("btnRegister");

buttonel.addEventListener("click", (e) => {
   e.preventDefault();
   
   const addPerson = () => {
   const NewPerson = {
       id: Date.now(),
       name: newName.value.trim(),
       number: newNumber.value.trim(),
       blood: newBlood.value.trim(),
   }

   if (newName.value === ""){
    alert("tên ko đc để trống !");
    return;
   }

   if (newNumber.value === ""){
    alert("số điện thoại ko đc để trống !");return;
   }

   if (newBlood.value < 0 && newBlood.value === ""){
     alert("huyết áp phải lớn hơn 0 và ko đc để trống !");
     return;
   }

   listPerson.push(NewPerson);
   saveData();
    renderPerson()

    newName.value ="";
    newNumber.value = "";
    newBlood.value ="";
    
   }
   addPerson();
});




;