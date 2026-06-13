



var productNameinput =document.getElementById("productName");

var productPriceinput =document.getElementById("productPrice");

var productCategyroyinput =document.getElementById("productCategyroy");

var productImginput =document.getElementById("productImg");

var productdesinput =document.getElementById("productdes");

var SearchInput =document.getElementById("SearchInput");

var productlist=[];

var addBtn=document.getElementById("addBtn")

var UpdateBtn=document.getElementById("UpdateBtn")

var UpdateIndex= 0;



if(localStorage.getItem('productlist')!=null){
    
productlist = JSON.parse(localStorage.getItem('productlist'))
console.log(productlist);
displaydata(productlist);



}





function clearform(){
      
      
      
      productNameinput.value=null;
      
      price : productPriceinput.value=null;
      
      Categyroy : productCategyroyinput.value=null;
      
      img : productImginput.value=null;
      
      des : productdesinput.value=null;
      
      
      
}






function addproduct(){
      
      console.log(productImginput.files[0]?.name);
      
      
      var product ={
            
            
            name  :  productNameinput.value,
            
            price : productPriceinput.value,
            
            Categyroy : productCategyroyinput.value,
            
            img : `images/${productImginput.files[0]?.name}`,
            
            des : productdesinput.value,
            
            
      }
      
      productlist.push (product);
      
      localStorage.setItem('productlist', JSON.stringify(productlist))
      
      clearform();      
      
      displayLastindex();
      
 console.log(productlist);
 

}


function displayLastindex(){

var container="";
// for( var i=0;i<productlist.length;i++){

      


 container =`   <tr>
    <td>${productlist.length}</td>
    <td>${productlist[productlist.length-1].name}</td>
    <td>${productlist[productlist.length-1].price}</td>
    <td>${productlist[productlist.length-1].Categyroy}</td>
    <td><img class="w-28 m-auto p-2 h-28 object-contain" src="${productlist[productlist.length-1].img}" alt="honor"></td>
    <td>${productlist[productlist.length-1].des}</td>
    <td>
<button onclick="SetFormForUpdate(${productlist.length-1})" class="bg-green-700 p-2 ruonded-md  text-white ">update</button>
<button onclick="deleteproduct(${productlist.length-1})"  class="bg-red-700 p-2 ruonded-md  text-white ">delete</button>


    </td>
    </tr>`



// }


document.getElementById("tbody").innerHTML += container;


} 








function displaydata(List){

var container="";
for( var i=0;i<List.length;i++){

      


 container +=`   <tr>
    <td>${i+1}</td>
    <td>${List[i].name}</td>
    <td>${List[i].price}</td>
    <td>${List[i].Categyroy}</td>
    <td><img class="w-28 m-auto p-2 h-28 object-contain" src= "${List[i].img}" alt="honor"></td>
    <td>${List[i].des}</td>
    <td>
<button onclick="SetFormForUpdate(${i})" class="bg-green-700 p-2 ruonded-md  text-white ">update</button>
<button onclick="deleteproduct(${i})" class="bg-red-700 p-2 ruonded-md  text-white ">delete</button>


    </td>
    </tr>`



}


document.getElementById("tbody").innerHTML = container;


} 


function SearchProductByName(){

var SearchList=[];

    for(var i=0; i<productlist.length; i++){


        if(productlist[i].name.toLowerCase().includes(SearchInput.value.toLowerCase()))


            SearchList.push(productlist[i])

    }


    displaydata(SearchList);

    console.log(SearchList);
    

}

function deleteproduct(index){

    
productlist.splice(index,1)
console.log(productlist);
localStorage.setItem('productlist', JSON.stringify(productlist))
displaydata(productlist)
    
    
    
}




function SetFormForUpdate(index){




    productNameinput.value=productlist[index].name
    productPriceinput.value=productlist[index].price
    productCategyroyinput.value=productlist[index].Categyroy
    productdesinput.value=productlist[index].des



    addBtn.classList.replace('block','hidden');

    UpdateBtn.classList.replace('hidden','block');


    UpdateIndex=index;

    
    
}


function UpdateData(){


    
    productlist[UpdateIndex].name=productNameinput.value;
    productlist[UpdateIndex].price=productPriceinput.value;
    productlist[UpdateIndex].Categyroy=productCategyroyinput.value;
    productlist[UpdateIndex].des=productdesinput.value;
    
   localStorage.setItem('productlist', JSON.stringify(productlist))


   displaydata(productlist)

   
    addBtn.classList.replace('hidden','block');

    UpdateBtn.classList.replace('block','hidden');

    clearform();
}

