import React, { useEffect } from 'react'
import { useProductStore } from '../store/useProductStore'
import { Package, PackageIcon, PlusCircleIcon, RefreshCcw } from 'lucide-react'
import ProductCard from '../components/ProductCard'

const HomePage = () => {

  const { products, loading, error , fetchProducts} = useProductStore()

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return (
    <main className = 'max-w-6xl mx-auto px-4 py-8'>
      <div className = 'flex justify-between items-center mb-8'>
        <button
        className = 'btn btn-primary'
        onClick = {() => document.getElementById('add_product_model').showModal()}
        >
          <PlusCircleIcon className = ' size-5 mr-2' />
          Add Product
        </button>
        <button className = 'btn btn-ghost btn-circle'>
          <RefreshCcw className = 'size-5'/>
        </button>
      </div>

      {error && <div className = 'alert alert-error mb-8'>{error}</div>}

      {products.length === 0 && !loading && (
        <div className = 'flex flex-col justify-center items-center h-96 space-y-4'>
          <div className = 'bg-base-100 rounded-full p-6'>
            <PackageIcon className = 'size-12' />
          </div>
          <div>
            <h3 className = 'text-lg font-bold'>No products found</h3>
            <p className = 'text-muted-foreground'>
              Get started by adding a new product.
            </p>
          </div>
        </div>
      )}

      {loading ?(
        <div className = 'flex justify-center items-center h-64'>
          <div className = 'loading loading-spinner loading-lg' />
        </div>
      ) : (
        <div className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </main>
  )
}

export default HomePage