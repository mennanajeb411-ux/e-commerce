import React from "react";
import Swal from "sweetalert2";
const products = [
    {
        id: 1,
        image: "/imgs/download (34).jpg",
        title: "Product 1",
        price: 19.99
    },
    {
        id: 2,
        image: "/imgs/download (35).jpg",
        title: "Product 2",
        price: 29.99
    },
    {
        id: 3,
        image: "/imgs/download (36).jpg",
        title: "Product 3",
        price: 39.99
    },
    {
        id: 4,
        image: "/imgs/download (38).jpg",
        title: "Product 4",
        price: 49.99
    }
    ,    {
        id: 5,
        image: "/imgs/download (40).jpg",
        title: "Product 5",
        price: 59.99
    },
    {
        id: 6,
        image: "/imgs/download (39).jpg",
        title: "Product 6",
        price: 69.99
    },
    {
        id: 7,
        image: "/imgs/LITTLE BOX ✨.jpg",
        title: "Product 7",
        price: 79.99
    },
    {
        id: 8,
        image: "/imgs/Verdusa Women's Long Sleeve Sweetheart Neck Lantern Sleeve Ruched Bust Ruffle Trim Mini Dress.jpg",
        title: "Product 8",
        price: 89.99
    }
];


function ShowProducts({count, setcount, showcart, setshowcart}) {

    // function addtocart(product){
    //     const cart=JSON.parse(localStorage.getItem("cart"))||[]
    //     const exist = cart.find((item)=>
    //        {return item.id===product.id })

    //     if(exist){
    //        exist.quantity+=1
    //     }
    //     else{
    //         cart.push(
    //             {...product , quantity:1}
    //         )
    //     }

    //     localStorage.setItem("cart",JSON.stringify( cart))

    //     const totalcount= cart.length

    //     setcount(totalcount)
    //     localStorage.setItem("count",totalcount)

    // }
    
    


    function addtocart(product){
        const cart= JSON.parse(localStorage.getItem("cart"))|| []
        const exist = cart.find((item)=> {
            return item.id== product.id
        })
        if (exist){
            exist.quantity+=1

        }else{
            cart.push({...product,quantity:1})
        }
      
        localStorage.setItem("cart",JSON.stringify(cart))

        const totalcount= cart.reduce((sum, item) => {
    return sum + item.quantity;
}, 0);
        setcount(totalcount)

        localStorage.setItem("count", totalcount)

        Swal.fire({
  icon: "success",
  title: "Your item has been added to cart",
  showConfirmButton: false,
  timer: 1000,
  background: "#fff",
  width: "350px",
  customClass: {
    popup: "my-popup",
  },
});



    }

   function remove(id) {

  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel"
  }).then((result) => {

    if (result.isConfirmed) {

      const newcart = cart.filter((item) => item.id !== id);

      localStorage.setItem("cart", JSON.stringify(newcart));


      const totalcount = newcart.reduce((sum, item) => {
        return sum + item.quantity;
      }, 0);

      setcount(totalcount);
      localStorage.setItem("count", totalcount);

      Swal.fire({
        title: "Deleted!",
        text: "Your item has been deleted.",
        icon: "success",
        timer: 1000,
        showConfirmButton: false
      });

    }

  });

}
    

    // const [sortedProducts, setSortedProducts] = React.useState(products);
     
    // function handleSortChange(event) {
    //     const sortValue = event.target.value;
    //     let sorted = [...sortedProducts];
    //     if (sortValue === "low") {
    //         sorted.sort((a, b) => a.price - b.price);
    //     } else if (sortValue === "high") {
    //         sorted.sort((a, b) => b.price - a.price);
    //     }
    //     setSortedProducts(sorted);

    // }
   
    const[sortproducts,setsortproducts]=React.useState(products)

    function sortfunction(e){
       const sortvalue=e.target.value 

       const sorted = [...sortproducts]

       if(sortvalue==="low"){
        sorted.sort((a,b)=>a.price-b.price)
       }
       else if(sortvalue==="high"){
        sorted.sort((a,b)=>b.price-a.price)
       }
       setsortproducts(sorted)
    }
    
        const cart= JSON.parse(localStorage.getItem("cart"))|| []
         const totalPrice = cart.reduce((sum, item) => {
        return sum+ parseInt(item.price)*item.quantity
    },0)

    function increase(id) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = cart.find((item) => item.id === id);

    if (product) {
        product.quantity++;
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    setcount(totalCount);
    localStorage.setItem("count", totalCount);
}

    function decrease(id) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = cart.find((item) => item.id === id);

   
    if (product) {
        if (product.quantity > 1) {
            product.quantity--;
        } else {
            const index = cart.findIndex((item) => item.id === id);
            cart.splice(index, 1);
        }
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    setcount(totalCount);
    localStorage.setItem("count", totalCount);
}
    return (
         <div id="products-container">
            {showcart && (
  <div className="overlay">
    <div className="cart-modal">

      <h2>Shopping Bag</h2>

      <div className="cart-items">
        <table>
            <thead>
                <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th></th>
                </tr>
            </thead>

            <tbody>
                {cart.map((item) => (
                    <tr key={item.id}>
                        <td>
                            <img src={item.image} alt={item.title} />
                        </td>
                        <td>{item.title}</td>
                        <td>{item.price}</td>
                        <td>
 <button onClick={() => decrease(item.id)}>-</button>
  {item.quantity}

  <button onClick={() => increase(item.id)}>+</button>
</td>
                        <td><button onClick={() => remove(item.id)}>Remove</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
        <div className="totalPrice">Total Price: {totalPrice} SAR</div>
      </div>

      <button onClick={() => setshowcart(false)}>
        Close
      </button>

    </div>
  </div>
)}

            <div className="sort-box">
                {/* <select className="sort-select" onChange={handleSortChange}>
                    <option value="">Sort By</option>
                    <option value="low">Price: Low To High</option>
                    <option value="high">Price: High To Low</option>
                </select> */}
                

                <select className="sort-select" onChange={sortfunction} >
                    <option value="">Sort By</option>
                     <option value="low">Price: Low To High</option>
                     <option value="high">Price: High To Low</option>
                
                </select>

            </div>
            <div id="products-parent">
                    {sortproducts.map((item)=>{
                        return (    
                        <div id="product">
                        <div id="product-img"> <img src={item.image}></img>
                        <button className="cart-btn" onClick={()=>addtocart(item)}>
            Add To Cart
        </button></div>
                        <div id="product-infon">
                            <h3>{item.title}</h3>
                            <p>{item.price} SAR</p>
                          
                        </div>
                    </div>
        )
                    
        
                    })}
                 
                </div>
             </div>
        
    )
}
export default ShowProducts;