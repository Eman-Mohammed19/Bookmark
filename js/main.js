// Global Var
var table = document.getElementById("table");
var siteName = document.getElementById("siteName");
var siteUrl = document.getElementById("siteUrl");
var deleteBtn = document.getElementById("delete");
var modaal = document.getElementById("modaal");
var siteData;

if(localStorage.getItem("site") != null)
{
  siteData = JSON.parse(localStorage.getItem("site"));
  displayTable(siteData);
}
else
{
   siteData=[];
}
// Add Function
function addTable(){
    var siteDetails ={
    name: siteName.value ,
    visit : siteUrl.value ,
 }
 if(validateSite(siteName) && validateSite(siteUrl)){
 
   siteData.push(siteDetails);
 localStorage.setItem( "site" , JSON.stringify(siteData));
 displayTable(siteData);
 clearSearch()
 }
 else{
  modaal.classList.remove("d-none")
     modaal.classList.add("d-block")
 }
 }


// Display Function
function displayTable(arr){
    var container =``;
    for( var i = 0 ; i < arr.length ; i++)
   {container+=
     `
    <tr>
     <td>${i+1}</td>
      <td >${arr[i].name}</td>
      <td><button class="btn btn-visit text-white"><i class="fa-solid fa-eye pe-2" ></i> 
   <a href="${arr[i].visit}" target="_blank">Visit</a>
      </button></td>
      <td><button class="btn btn-danger text-white"><i class="fa-solid fa-trash-can" onClick="deleteSite(${i})"></i>Delete</button></td>
    </tr>
  `}
  table.innerHTML=container;
}
// Clear Function
function clearSearch(){
    siteName.value = null ;
    siteUrl.value = null  ;
}
// Delete Function
function deleteSite(deleteIndex)
{
siteData.splice(deleteIndex , 1);
localStorage.setItem( "site" , JSON.stringify(siteData));
displayTable(siteData);
}
// Validation Function
function validateSite(element){
  var regex = {
    siteName : /^[a-zA-Z0-9]{3,100}['-_0-9a-zA-Z]{1,10}?\s?[a-zA-Z]{0,50}$/ ,
    
  siteUrl : /^((http|https):\/\/)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}([\/a-zA-Z0-9.?:@_=#&'-]*)?$/i ,
};
  if(regex[element.id].test(element.value)){
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    return true ;
  }
  else{
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    return false;
  }
}
// close modal
function closeModal(){
  modaal.classList.add('d-none');
  modaal.classList.remove('d-block');
}

