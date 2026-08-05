function Product({product,add,remove}){
return<>
<div className="mt-4 border-2 bg-red-200 w-64 p-4 rounded-lg ">
<p >Price: {product.price}</p>

<p  >Stock: {product.stock}</p>

<p >{product.icon}</p>


<button className="px-2 text-white ml-2 bg-green-700" onClick={()=>add(product.id)}> Add To Cart</button>
 {product.selected && (
        <button className="px-2  bg-red-600 text-white ml-2" onClick={() => remove(product.id)}>
          Remove from cart
        </button>
      )}
      </div>
</>
}
export default Product;