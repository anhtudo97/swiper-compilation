import { useState } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { Controller, EffectCreative, Mousewheel, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import './creative.css';

const Home = () => {
    const [mainSwiper, setMainSwiper] = useState<SwiperType | null>(null);
    const [innerSwiper, setInnerSwiper] = useState<SwiperType | null>(null);
    return (
        <section className="hide-scrollbar">
            <Swiper
                modules={[Mousewheel, Navigation, Controller]}
                direction="vertical"
                speed={1100}
                mousewheel={
                    {
                        sensitivity: 0.5,
                    }
                }
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                className="main-swiper"
                onSwiper={swiper => setMainSwiper(swiper)}
                controller={{ control: innerSwiper }}
            >
                <SwiperSlide
                    style={{ backgroundColor: 'rgb(236,246,254)' }}
                >
                    <div className="context">
                        <h1>Hiking</h1>
                        <p>
                            Hiking is a popular outdoor activity that involves walking in natural environments, often on trails or paths. It can range from leisurely walks in the park to challenging mountain treks. Hiking allows people to connect with nature, enjoy scenic views, and improve their physical fitness. It is a great way to escape the hustle and bustle of daily life and experience the beauty of the outdoors.
                        </p>
                    </div>
                </SwiperSlide>
                <SwiperSlide
                    style={{ backgroundColor: 'rgb(248,250,255)' }}
                >
                    <div className="context">
                        <h1>Mountaineering</h1>
                        <p>
                            Mountaineering is a challenging outdoor activity that involves climbing mountains. It requires physical fitness, technical skills, and knowledge of safety procedures. Mountaineers often face extreme weather conditions, difficult terrain, and high altitudes. This activity provides a sense of adventure, accomplishment, and a deep connection with nature.
                        </p>
                    </div>
                </SwiperSlide>
                <SwiperSlide
                    style={{ backgroundColor: 'rgb(244,241,237)' }}
                >
                    <div className="context">
                        <h1>Surfing</h1>
                        <p>
                            Surfing is a popular water sport that involves riding waves on a surfboard. It requires balance, strength, and coordination. Surfers often seek out the best waves and spend time practicing their techniques. This activity provides a sense of freedom, excitement, and a deep connection with the ocean.
                        </p>
                    </div>
                </SwiperSlide>
                <SwiperSlide
                    style={{ backgroundColor: 'rgb(229,232,235)' }}
                >
                    <div className="context">
                        <h1>Skiing</h1>
                        <p>
                            Skiing is a popular winter sport that involves gliding down snow-covered slopes on skis. It requires balance, coordination, and strength. Skiers often enjoy the thrill of speed and the beauty of snowy landscapes. This activity provides a sense of exhilaration, adventure, and a deep connection with nature.
                        </p>
                    </div>
                </SwiperSlide>
            </Swiper>
            <Swiper
                modules={[Mousewheel, Navigation, Controller, EffectCreative]}
                className="inner-swiper"
                direction="vertical"
                speed={700}
                effect={'creative'}
                grabCursor={true}
                creativeEffect={{
                    limitProgress: 1,
                    prev: {
                        // will set `translateZ(-400px)` on previous slides
                        translate: [0, 0, -1],
                    },
                    next: {
                        // will set `translateY(110%)` on next slides
                        translate: [0, '110%', 0],
                    },
                }}
                onSwiper={swiper => setInnerSwiper(swiper)}
                controller={{ control: mainSwiper }}
            >
                <SwiperSlide>
                    <img src="home/image_1.jpg" alt="image 1" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="home/image_2.jpg" alt="image 2" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="home/image_3.jpg" alt="image 3" />
                </SwiperSlide>
                <SwiperSlide>
                    <img src="home/image_4.jpg" alt="image 4" />
                </SwiperSlide>
            </Swiper>

            <div className="swiper-nav-container">
                <div className="swiper-button-prev"></div>
                <div className="swiper-button-next"></div>
            </div>
        </section>
    );
};

export default Home;