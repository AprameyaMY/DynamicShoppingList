//reqD DOM elements
const form = document.getElementById("new-shopping-list");
const nameInput= document.getElementById("item-name-input");
const priceInput=document.getElementById("item-price-input");
const tableBody=document.getElementById("table-body");
const grandTotalCell=document.querySelector(`[data-ns-test="grandTotal"]`);

//variables for total price amd serial number
let grandTotal=0;
let count=1;


//Form sumbit EventListener

form.addEventListener("submit",(event)=>{
    event.preventDefault();
    //prevents page refresh on form submit

    const itemName=nameInput.value.trim();
    const itemPrice=Number(priceInput.value);
    //Read input values properly

    if(itemName===""|| isNaN(itemPrice)||itemPrice<0){
        alert("please enter a valid Item Name and Price");
        return;//function stops executing 
    }//'if' here validates the name and price input

    const row=document.createElement('tr');
    //creates a new table row

    row.innerHTML=`
    <td data-ns-test="item-numeber">${count}</td> 
    <td data-ns-test="item-name">${itemName}</td> 
    <td data-ns-test="item-price">${itemPrice}</td> 
    `;//Insert row content using data-ns-test attributes

    tableBody.appendChild(row);
    //new row gets appended to the table body
    count +=1;
    grandTotal += itemPrice;
    grandTotalCell.textContent=grandTotal;
    //this updates grand total

    nameInput.value='';
    priceInput.value='';
})