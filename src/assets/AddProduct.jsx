import axios from 'axios'
import * as Yup from "Yup"
import { useFormik } from 'formik' 
import useProductStore from './store'

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required').min(3, 'Too short'),
  price: Yup.number()
    .typeError('Price must be a number')
    .positive('Price must be positive')
    .required('Price is required'),
  description: Yup.string().required('Description is required'),
  image: Yup.string().url('Must be a valid URL'),
  category: Yup.string().required('Category is required'),
})

function AddProductForm() {
  const addProduct = useProductStore((state) => state.addProduct)

  const formik = useFormik({
    initialValues: {
      title: '',
      price: '',
      description: '',
      image: '',
      category: '',
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      axios
        .post('https://fakestoreapi.com/products', values)
        .then((res) => {
          addProduct({ ...values, id: res.data.id })
          resetForm()
        })
        .catch((error) => console.error(error))
    },
  })

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="flex flex-col gap-2 w-1/2 mx-auto border-2 p-4 mt-4"
    >
      <input
        name="title"
        placeholder="Title"
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-1"
      />
      {formik.touched.title && formik.errors.title && (
        <span className="text-red-700 text-sm">{formik.errors.title}</span>
      )}

      <input
        name="price"
        placeholder="Price"
        value={formik.values.price}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-1"
      />
      {formik.touched.price && formik.errors.price && (
        <span className="text-red-700 text-sm">{formik.errors.price}</span>
      )}

      <textarea
        name="description"
        placeholder="Description"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-1"
      />
      {formik.touched.description && formik.errors.description && (
        <span className="text-red-700 text-sm">{formik.errors.description}</span>
      )}

      <input
        name="image"
        placeholder="Image URL"
        value={formik.values.image}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-1"
      />
      {formik.touched.image && formik.errors.image && (
        <span className="text-red-700 text-sm">{formik.errors.image}</span>
      )}

      <input
        name="category"
        placeholder="Category"
        value={formik.values.category}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-1"
      />
      {formik.touched.category && formik.errors.category && (
        <span className="text-red-700 text-sm">{formik.errors.category}</span>
      )}

      <button
        type="submit"
        className="bg-blue-700 text-white px-3 py-1 rounded-md mt-2"
      >
        Add Product
      </button>
    </form>
  )
}

export default AddProductForm