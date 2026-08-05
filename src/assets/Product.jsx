import axios from 'axios'
import { useState,useEffect } from 'react'
import useProductStore from './store'
import AddProductForm from './AddProduct'
function Product(){
  const { products, setProducts, removeProduct, updateProduct } = useProductStore()
  const [product,setProduct]=useState([])

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products')
      .then((res) => setProducts(res.data))
      .catch((error) => console.error(error))
  }, [])

    const Delete = (id) => {
    axios
      .delete(`https://fakestoreapi.com/products/${id}`)
      .then(() => removeProduct(id))
      .catch((error) => console.error(error))
  }

   const Edit = (product) => {
    console.log('Editing:', product)
  }


return(<>
<AddProductForm />
  {products.map((p)=>(<div className=' mx-auto border-2 border-b-blue-950 w-1/2 flex mt-2.5 items-center px-2 justify-center'>
   <img src={p.image} className='w-1/3 flex mt-2.5 items-center px-2 justify-center'></img> 

   <p>title : {p.title}</p>

   price : {p.price}

   <button className='bg-green-700 ml-3.5 text-amber-50 rounded-md ' onClick={()=>Edit(p)}>Edit</button>
   <button className='bg-red-700 ml-3.5 text-amber-50 rounded-md'onClick={()=>Delete(p.id)}>Delete</button>
  </div>))}


</>
)
}
export default Product;