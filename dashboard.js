let table=document.querySelector('#table');
let btn=document.querySelector('#btn');
let nameValue=document.querySelector('#Name');
let searchbtn=document.querySelector('#searchButton');
let ul=document.querySelector('#list');
let msg=document.querySelector('#text');
let StudentObj=[
    {
        Name:"Sheldon",
        Score:78
    },
    {
        Name:"Rossie",
        Score:86
    },
    {
        Name:"Emily",
        Score:56
    },
    {
        Name:"Rumi",
        Score:94
    }
]

btn.addEventListener('click',sortByScore);
function sortByScore(){
   sortedarr=StudentObj.sort((a,b)=>b.Score-a.Score);
    console.log(sortedarr);
    displayStudent();
    
}
function displayStudent(){
    for(let elem=0;elem<StudentObj.length;elem++){
        let tr=document.createElement('tr');
        let td1=document.createElement('td');
        let td2=document.createElement('td');

        td1.innerText=StudentObj[elem].Name;
        td2.innerText=StudentObj[elem].Score;

        tr.appendChild(td1);
        tr.appendChild(td2);

        table.appendChild(tr);
  }

}


nameValue.addEventListener('input',(e)=>{
    
  for(let elem of StudentObj){
    if(elem.Name.includes(e.target.value)){
       
    }
   
 }

})

