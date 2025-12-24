import React from 'react'
import Item from '../components/Item'
const ProductLists = () => {
  return (
    <div className='flex items-center justify-center'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-4'>
            <Item/>
            <Item/> <Item/> <Item/> <Item/> <Item/>
        </div>
    </div>
  )
}

export default ProductLists