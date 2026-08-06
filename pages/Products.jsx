import React from "react";
import ShowProducts from "../components/products";
import Navbar from "../components/navbar";
function Products({count, setcount, showcart, setshowcart}) {
    return (
        <>
        <Navbar count={count} setcount={setcount} showcart={showcart} setshowcart={setshowcart} />
        <ShowProducts count={count} setcount={setcount} showcart={showcart} setshowcart={setshowcart} />
        </>
    )
}
export default Products;