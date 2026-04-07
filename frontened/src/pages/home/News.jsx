import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';

import news1 from "../../assets/news/news1.png"
import news2 from "../../assets/news/news2.png"
import news3 from "../../assets/news/news3.png"
import news4 from "../../assets/news/news4.png"
import news5 from "../../assets/news/news5.png"

import { Link } from 'react-router-dom';

const news = [

    {
        "id": 1,
        "title": "Chicago newspaper prints a summer reading list.",
        "description": "The problem? The books don't exist Chicago Sun-Times confirmed AI was used to generate list of real authors but fake books.",
        "image": news3
    },
    {
        "id": 2,
        "title": "19 books The National's staff are reading this summer",
        "description": "From Cormac McCarthy to Dina Nayeri, take a leaf out of our books",
        "image": news4
    },
    {
        "id": 3,
        "title": "Breakthrough in AI Technology Announced",
        "description": "A major breakthrough in artificial intelligence has been announced by researchers, with new advancements promising to revolutionize industries from healthcare to finance.",
        "image": news1
    },
    {
        "id": 4,
        "title": "Stock Markets Reach Record Highs Amid Economic Recovery",
        "description": "Global stock markets have reached record highs as signs of economic recovery continue to emerge following the challenges posed by the global pandemic.",
        "image": news2
    },
    {
        "id": 5,
        "title": "Innovative New Smartphone Released by Leading Tech Company",
        "description": "A leading tech company has released its latest smartphone model, featuring cutting-edge technology, improved battery life, and a sleek new design.",
        "image": news5
    }
]

const News = () => {
return (
    <div className='py-16'>
        <h2 className='text-3xl font-semibold mb-6'>News </h2>

        <Swiper
        slidesPerView={1}
        spaceBetween={30}
        navigation={true}
        breakpoints={{
        640: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 40,
        },
        1024: {
            slidesPerView: 2,
            spaceBetween: 50,
        },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
    >
        
        {
            news.map((item, index) => (
                <SwiperSlide key={index}>
                    <div className='flex flex-col sm:flex-row sm:justify-between items-center gap-12'>
                        {/* content */}
                        <div className='py-4'>
                            <Link to="/">
                                <h3 className='text-lg font-medium hover:text-blue-500 mb-4'>{item.title}</h3>
                            </Link>
                            <div className='w-12 h-[4px] bg-primary mb-5'></div>
                            <p className='text-sm text-gray-600'>{item.description}</p>
                        </div>

                        <div className='flex-shrink-0'>
                            <img src={item.image} alt=""  className='w-48 object-cover'/>
                        </div>
                    </div>
                </SwiperSlide>
            ) )
        }
    </Swiper>
    </div>
)
}
export default News
