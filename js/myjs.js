////////////////////search box filter///////////////////////

const userSearch = document.querySelector('#userSearch');

userSearch.addEventListener('input',function(){
console.log(userSearch.value);

const rows = document.querySelectorAll("table tr");

for (let row of rows) {

if (row.querySelector('td') !== null && row.querySelector("td").textContent.includes(userSearch.value) === false ) {
    row.style.display = "none";
    //console.log(row.querySelector("td").textContent.includes(userSearch.value));
}
else{
  row.style.display=""
}
}
});


///////////////////////side bar////////////////////////

const toggleSidebar = document.querySelector('#toggleSidebar');
const sidebar = document.querySelector('#sidebar');
toggleSidebar.addEventListener('click',function(){

  sidebar.classList.toggle('collapsed');
});

///////////////////////delete user/////////////////////

const deleteButtons = document.querySelectorAll('.delete-btn')
for (let button of deleteButtons) {

button.addEventListener('click',function(){

  const userRow = button.closest('tr');
  userRow.remove();
});
}

//////////////////////////edit user //////////////////////

const editButtons = document.querySelectorAll('.edit-btn')
for (let edit of editButtons) {

  edit.addEventListener('click',function(){

   const userRow = edit.closest('tr');

   const name = userRow.querySelector('p').textContent;

   const newName = prompt('Enter new name' , name);
   if (newName!==null){
    
   const nameElement = userRow.querySelector('p');
   nameElement.textContent = newName
   }
});
}

//////////////////////////////filter btn//////////////////////////////////////

const filterButtons = document.querySelectorAll('.filter-btn');
for (let button of filterButtons) {

  button.addEventListener('click',function(){

    const status = button.dataset.status
   
    const rows = document.querySelectorAll('table tbody tr');

    for (let row of rows) {
          const statusCell = row.querySelectorAll('td')[3];

          const rowStatus = statusCell.textContent.trim();

      if (status === "All" || rowStatus === status) {
         row.style.display = "";
}
       else{
        row.style.display = "none";
       }
}
  });
}

////////////////////////////Pagination//////////////////////////////////

const rows = document.querySelectorAll("table tbody tr");

const rowsArray = Array.from(rows);

let currentPage = 1;
function showPage() {


const start = (currentPage-1)*10
const end = start+10


const currentRows = rowsArray.slice(start,end)

rowsArray.forEach(function(row) {
 if (currentRows.includes(row)) {
row.style.display = "";
}
else{
  row.style.display = "none";
}
});

////////////////////showing of results////////////////////

const resultsInfo = document.querySelector('#resultsInfo');

const displayStart = start + 1
const displayEnd = Math.min(end, rowsArray.length);

resultsInfo.textContent = `showing ${displayStart}-${displayEnd} of ${rowsArray.length} results`;

}



const paginationButtons = document.querySelectorAll('.pagination-btn');

for (let button of paginationButtons) {

  button.addEventListener('click',function(){
  const pageText = button.textContent;
  const page = Number(pageText);

  currentPage = page;

  showPage();
  });
  
}

///////////////previous ///////////////////

const previousButton = document.querySelector(".pagination-prev");

const nextButton = document.querySelector(".pagination-next");

previousButton.addEventListener('click', function() {

    if (currentPage > 1){
      currentPage--;
    }
    showPage()
});

const totalPages = Math.ceil(rowsArray.length / 10);
nextButton.addEventListener('click', function() {
 console.log("next clicked");
 console.log(currentPage);
    if ( currentPage < totalPages ) {
        currentPage++;
    }

    showPage();
});


const filteredRows = rowsArray.filter(function(row) {

    return row.querySelector('td').textContent.includes(userSearch.value);

});