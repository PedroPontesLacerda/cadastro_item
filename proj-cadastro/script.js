// Array vazio
const products=[];
//Function
function addProduct() {
 const productName=document.getElementById('product-name').value;    
 const productPrice=document.getElementById('product-price').value;  
 // Verificar
 if (productName && productPrice) {
    const product = {
        name: productName,
        price: productPrice
 };
 // push
 products.push(product);
 //atualizar o array
 displayProducts();
 //Limpar
 document.getElementById('product-name').value="";
 document.getElementById('product-price').value="";
 }  
} 
 // Fuction
 function displayProducts() {
    const productList=document.getElementById('product-list');
    productList.innerHTML="";
    // Incluir linha / célula
    products.forEach(function(product){
        const row= productList.insertRow();
        const cell1=row.insertCell(0);
        cell1.textContent=product.name; // acessando o produto
        const cell2=row.insertCell(1);
        cell2.textContent=product.price;//acessando preço produto
    });
 }
 // Captando formulário
 const productForm= document.getElementById('product-form');
 // Adicionando escutador de evento
 productForm.addEventListener('submit', function(e){
    e.preventDefault();
    addProduct();
 })