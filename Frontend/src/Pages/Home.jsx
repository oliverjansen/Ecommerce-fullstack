import React from 'react'
import Carousel from '../components/CarouselComponent';

import { BodyLayout, HeaderLayout } from '../layouts/ContentLayout'
import PcParts from '../components/PcParts';
const Home = () => {
  return (
    <>
      <Carousel />
      <BodyLayout>
        <PcParts/>
        <div>
            image colage
        </div>
        <div>
            shop deals
        </div>
        <div>
            Trending
        </div>
        <div>
            new Arrivals
        </div>
    </BodyLayout>
    </>
  )
}

export default Home