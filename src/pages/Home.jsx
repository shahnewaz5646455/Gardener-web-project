import React from 'react'
import Slider from '../components/Slider';
import FeaturedGardeners from './FeaturedGardeners';
import TopTrendingTips from './TopTrendingTips';
import GardeningStats from './GardeningStats';
import GardenHeroBanner from './GardenHeroBanner';

export default function Home() {
  const slides = [
    {
      imgUrl: "https://i.postimg.cc/nV7gM9dX/photorealistic-wedding-venue-with-intricate-decor-ornaments.jpg",
      heading: "Urban Gardening: Grow Fresh Food in Small Spaces",
    },
    {
      imgUrl: "https://cdn.pixabay.com/photo/2023/09/15/11/43/yard-8254659_1280.jpg",
      heading: "Seed Saving & Heirloom Planting Techniques",
    },
    {
      imgUrl: "https://i.postimg.cc/VvBKgMT4/garden-2179095-1920.jpg",
      heading: "Attract Bees & Butterflies to Your GardenBlueberry",
    },
    {
      imgUrl: "https://i.postimg.cc/L8sxkJVB/ecology-2985781-1280.jpg",
      heading: "Beginner’s Guide to Organic Gardening",
    },
    {
      imgUrl: "https://i.postimg.cc/0jcprChg/lawn-mower-384589-1280.jpg",
      heading: "Beginner’s Guide to Organic Gardening",
    },
  ];
    
  return (
    <div className='flex flex-col min-h-screen'>
      <Slider slides={slides} />
      {/* feather section  */}
      <section>
        <FeaturedGardeners>

        </FeaturedGardeners>
      </section>
      <section>
        <TopTrendingTips></TopTrendingTips>
      </section>
      <section>
        <GardeningStats></GardeningStats>
      </section>
      <section>
        <GardenHeroBanner></GardenHeroBanner>
      </section>
      
    </div>
  )
}