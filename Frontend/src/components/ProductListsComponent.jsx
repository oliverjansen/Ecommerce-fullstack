import React from 'react'
import Item from '../components/ItemComponent'
import {BodyLayout, HeaderLayout}  from '../layouts/ContentLayout'

const ProductListsComponent = () => {
  return (
    <>
      <HeaderLayout>
        <div className='flex justify-center my-20'>Choose your products!</div>
      </HeaderLayout>
        <BodyLayout>
              <div className='grid grid-cols-1 gap-4 md:grid-cols-4'>
              <Item/>
              <Item/> <Item/> <Item/> <Item/> <Item/>
          </div>
        </BodyLayout>
    </>
  )
}

export default ProductListsComponent