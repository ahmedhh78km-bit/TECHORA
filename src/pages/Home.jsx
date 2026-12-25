import { useEffect } from 'react'
import Hero from '../sections/Hero/Hero.jsx'
import Categories from '../sections/Categories/Categories.jsx'
import FeaturedProducts from '../sections/FeaturedProducts/FeaturedProducts.jsx'
import PromoBanner from '../sections/PromoBanner/PromoBanner.jsx'
import NewArrivals from '../sections/NewArrivals/NewArrivals.jsx'
import BestSellers from '../sections/BestSellers/BestSellers.jsx'
import BrandExperience from '../sections/BrandExperience/BrandExperience.jsx'
import Newsletter from '../sections/Newsletter/Newsletter.jsx'
import { setPageMeta } from '../utils/seo.js'

export default function Home() {
  useEffect(() => {
    setPageMeta(
      null,
      'TECHORA — Technology, beautifully simplified. Premium smartphones, laptops, headphones, smartwatches, tablets, and accessories, thoughtfully curated.'
    )
  }, [])

  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <PromoBanner />
      <NewArrivals />
      <BestSellers />
      <BrandExperience />
      <Newsletter />
    </>
  )
}
