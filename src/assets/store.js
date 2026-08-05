import { create } from "zustand";

const useProductStore= create((set)=>({
products:[],
editingProduct: null,
setProducts:(products)=> set({products}),
removeProduct:(id)=> set(state=>({
    products: state.products.filter((p)=>p.id!==id),
})),
updateProduct: (updated) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === updated.id ? { ...p, ...updated } : p
      ),
    })),
    addProduct:(p)=>set((state)=>({products:[p,...state.products]}))
}))

export default useProductStore;

