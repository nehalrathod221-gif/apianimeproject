import React, { useEffect, useState } from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";

const animeData = [
    {
        title: "Steins Gate",
        img: "assets/media/anime-card/img-9.png",
    },
    {
        title: "Hells Paradise",
        img: "assets/media/anime-card/img-3.png",
    },
    {
        title: "Demon Slayer",
        img: "assets/media/anime-card/img-18.png",
    },
    {
        title: "Arcane",
        img: "assets/media/anime-card/img-19.png",
    },
    {
        title: "Fate Stay Night",
        img: "assets/media/anime-card/img-8.png",
    },
];


function Home() {
    let [animegeners, setAnimeGeners] = useState([]);
    let [mangageners, setMangaGeners] = useState([]);
    let [topanime, setTopAnime] = useState([]);
    let [topmanga, setTopManga] = useState([]);



    async function FetchAnimesGeners() {
        fetch("https://api.jikan.moe/v4/genres/anime").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setAnimeGeners(data["data"].slice(0, 8))
            console.log(animegeners);
        })
    }


    async function FetchMangaGeners() {
        fetch("https://api.jikan.moe/v4/genres/manga").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setMangaGeners(data["data"].slice(8, 16))
            console.log(mangageners);
        })
    }

    async function FetchTopAnime() {
        fetch("https://api.jikan.moe/v4/top/anime").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setTopAnime(data["data"].slice(0, 8))
            console.log(topanime);
        })
    }

    async function FetchTopManga() {
        fetch("https://api.jikan.moe/v4/top/manga").then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);
            setTopManga(data["data"].slice(8, 16))
            console.log(topmanga);
        })
    }


    useEffect(() => {
        FetchAnimesGeners();
        FetchMangaGeners();
        FetchTopAnime();
        FetchTopManga();
    }, [])


    return (
        <div>
            {/* Main Wrapper Start */}
            <div id="main-wrapper" className="main-wrapper overflow-hidden">
                <Header />
                {/* Hero Banner start */}
                <div className="hero-banner-1 p-40">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-xxl-8 mb-30 mb-xxl-0">
                                <div className="anime-card ">
                                    <div className="content">
                                        <img src="assets/media/logo/logo-1.png" className="logo" alt />
                                        <h2 className="h-40 bold color-white mb-16">Demon Slayer: <br /> Kimetsu no Yaiba</h2>
                                        <ul className="tag unstyled mb-16">
                                            <li>18+</li>
                                            <li>HD</li>
                                            <li>2029</li>
                                            <li>Anime</li>
                                            <li>1hr 45m</li>
                                        </ul>
                                        <p className="color-white mb-32"><b className="color-medium-gray">Starting:</b> Natsuki Hanae, Akari Kito, Hiro Shimono</p>
                                        <div className="btn-block">
                                            <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                                                <i className="far fa-play" />
                                                Play
                                            </a>
                                            <a href="anime-detail.html" className="cus-btn sec">
                                                <i className="fal fa-info-circle" />
                                                More info
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xxl-4">
                                <div className="row">
                                    <div className="col-xxl-12 col-xl-6 col-12">
                                        <div className="anime-sm-card mb-30">
                                            <img src="assets/media/anime-card/img-1.png" className="br-12" alt />
                                            <div className="content">
                                                <h4 className="h-30 color-white mb-8">My Hero Academia</h4>
                                                <ul className="tag unstyled mb-16">
                                                    <li>2019</li>
                                                    <li className="sec">18+</li>
                                                    <li>4 Seasons</li>
                                                    <li>Anime</li>
                                                </ul>
                                                <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                                                <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xxl-12 col-xl-6 col-12">
                                        <div className="anime-sm-card">
                                            <img src="assets/media/anime-card/img-2.png" className="br-12" alt />
                                            <div className="content">
                                                <h4 className="h-30 color-white mb-8">Hell’s Paradise</h4>
                                                <ul className="tag unstyled mb-16">
                                                    <li>2019</li>
                                                    <li className="sec">18+</li>
                                                    <li>4 Seasons</li>
                                                    <li>Anime</li>
                                                </ul>
                                                <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                                                <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Main Content Start */}
                <div className="page-content">
                    {/* Categories Area Start */}
                    <section className="categories p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <h2 className="h-40 bold">Top Anime Genres</h2>
                                {
                                    animegeners.map((value, index) => {
                                        return (
                                            <>
                                                <div className="col-xxl-3 col-sm-6 mb-30">
                                                    <a href="anime-listing.html" className="categorie-item">
                                                        <img src={`assets/media/categories/Img-${index + 1}.png`} alt />
                                                        <div className="content">
                                                            <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                                                            <span className="h-20 color-medium-gray">{value.count}+ Animes</span>
                                                        </div>
                                                    </a>
                                                </div>
                                            </>
                                        )
                                    })
                                }


                            </div>
                        </div>
                    </section>
                    {/* Categories Area End */}


                    {/* Categories Area Start */}
                    <section className="categories p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <h2 className="h-40 bold">Top Manga Genres</h2>
                                {
                                    mangageners.map((value, index) => {
                                        return (
                                            <>
                                                <div className="col-xxl-3 col-sm-6 mb-30">
                                                    <a href="anime-listing.html" className="categorie-item">
                                                        <img src={`assets/media/categories/Img-${index + 1}.png`} alt />
                                                        <div className="content">
                                                            <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                                                            <span className="h-20 color-medium-gray">{value.count}+ Mangas</span>
                                                        </div>
                                                    </a>
                                                </div>
                                            </>
                                        )
                                    })
                                }


                            </div>
                        </div>
                    </section>
                    {/* Categories Area End */}


                    {/* Top Area Start */}

                    <section className="trending st-2 p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Top Anime</h2>

                            <Swiper
                                modules={[Navigation]}
                                spaceBetween={20}
                                slidesPerView={4}
                                navigation
                                breakpoints={{
                                    320: { slidesPerView: 1 },
                                    576: { slidesPerView: 2 },
                                    768: { slidesPerView: 3 },
                                    1024: { slidesPerView: 4 },
                                }}
                            >
                                {
                                    topanime.map((value, index) => {
                                        return (
                                            <>
                                                <SwiperSlide>
                                                    <div className="card st-2">
                                                        <div className="img-block mb-20">
                                                            <img src={value.images.webp.large_image_url} alt="Steins Gate" />
                                                            <a href="#" className="cus-btn light">
                                                                Stream Now
                                                                <i className="far fa-play" />
                                                            </a>
                                                        </div>
                                                        <div className="content">
                                                            <h4 className="h-24 color-white bold">
                                                                {value.title_english}
                                                            </h4>
                                                            <ul className="tag unstyled">
                                                                <li>{value.genres[0].name}</li>
                                                                <li>{value.year}</li>
                                                                <li>{value.duration}</li>
                                                                <li className="icon">
                                                                    <i className="fas fa-star" />
                                                                </li>
                                                                <li>{value.score}</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>

                                            </>
                                        )
                                    })
                                }
                            </Swiper>
                        </div>
                    </section>
            

                    {/* Top Area End */}


                    {/* Top Area Start */}

                    <section className="trending st-2 p-40">
                        <div className="container-fluid">
                            <h2 className="h-40 mb-40 bold">Top Manga</h2>

                            <Swiper
                                modules={[Navigation]}
                                spaceBetween={20}
                                slidesPerView={4}
                                navigation
                                breakpoints={{
                                    320: { slidesPerView: 1 },
                                    576: { slidesPerView: 2 },
                                    768: { slidesPerView: 3 },
                                    1024: { slidesPerView: 4 },
                                }}
                            >
                                {
                                    topmanga.map((value, index) => {
                                        return (
                                            <>
                                                <SwiperSlide>
                                                    <div className="card st-2">
                                                        <div className="img-block mb-20">
                                                            <img src={value.images.webp.large_image_url} alt="Steins Gate" />
                                                            <a href="#" className="cus-btn light">
                                                                Stream Now
                                                                <i className="far fa-play" />
                                                            </a>
                                                        </div>
                                                        <div className="content">
                                                            <h4 className="h-24 color-white bold">
                                                                {value.title_english}
                                                            </h4>
                                                            <ul className="tag unstyled">
                                                                <li>{value.genres[0].name}</li>
                                                                <li>{value.year}</li>
                                                                <li>{value.duration}</li>
                                                                <li className="icon">
                                                                    <i className="fas fa-star" />
                                                                </li>
                                                                <li>{value.score}</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>

                                            </>
                                        )
                                    })
                                }
                            </Swiper>
                        </div>
                    </section>
            

                    {/* Top Area End */}
                    
                </div>
                {/* Main Content End */}
                <Footer />

            </div>

        </div>
    )
}

export default Home
