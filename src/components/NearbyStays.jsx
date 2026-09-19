import React, { useState } from 'react';
import { photos } from '../data/photos';

const stays = [
    // PAGE 1
    {
        name: 'Beautiful Studio with a view to die for',
        price: 23600,
        rating: 4.91,
        photo: 9
    },
    {
        name: 'NAQAB - 1bhk with private pool',
        price: 42218,
        rating: 4.95,
        photo: 10
    },
    {
        name: 'Greentique Luxury Flat with plunge pool, Calangute',
        price: 44506,
        rating: 4.94,
        photo: 11
    },
    {
        name: 'The Tropical Studio | 5 mins to Beach',
        price: 22824,
        rating: 4.96,
        photo: 12
    },
    {
        name: 'Luxury Casa Bella 1BHK with plunge pool, Calangute',
        price: 39942,
        rating: 4.95,
        photo: 13
    },

    // PAGE 2
    {
        name: 'The Tropical Studio | 5 mins to Beach',
        price: 22824,
        rating: 4.96,
        photo: 12
    },
    {
        name: 'Luxury Casa Bella 1BHK with plunge pool, Calangute',
        price: 39942,
        rating: 4.95,
        photo: 13
    },
    {
        name: 'Kanso by Earthen Window | Jacuzzi | Terrace | Pool',
        price: 45648,
        rating: 5.0,
        photo: 14
    },
    {
        name: 'Luxury Apt | Private Pool | 6 Mins from Beach',
        price: 48786,
        rating: 4.93,
        photo: 10
    },
    {
        name: 'Serendipity Cottage - Calm Stay in Calangute-Baga.',
        price: 22824,
        rating: 4.92,
        photo: 12
    }
];

export function NearbyStays() {

    const [page, setPage] = useState(0);

    const goNext = () => {
        setPage(1);
    };

    const goPrevious = () => {
        setPage(0);
    };

    return (
        <section className="nearby-stays">

            <div className="nearby-head">

                <h2>
                    More stays nearby
                </h2>

                <div className="nearby-controls">

                    <span>
                        {page + 1} / 2
                    </span>

                    <button
                        type="button"
                        onClick={goPrevious}
                        disabled={page === 0}
                        aria-label="Previous stays"
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        onClick={goNext}
                        disabled={page === 1}
                        aria-label="Next stays"
                    >
                        ›
                    </button>

                </div>

            </div>


            <div className="nearby-carousel">

                <div
                    className="nearby-track"
                    style={{
                        transform: `translateX(-${page * 50}%)`
                    }}
                >

                    {/* PAGE 1 */}

                    <div className="nearby-page">

                        {stays.slice(0, 5).map((stay) => (

                            <article key={stay.name}>

                                <img
                                    src={
                                        photos[
                                            stay.photo %
                                            photos.length
                                        ]
                                    }
                                    alt={stay.name}
                                />

                                <b>
                                    {stay.name}
                                </b>

                                <small>
                                    ₹{stay.price.toLocaleString('en-IN')}
                                    {'  '}
                                    ★ {stay.rating}
                                </small>

                            </article>

                        ))}

                    </div>


                    {/* PAGE 2 */}

                    <div className="nearby-page">

                        {stays.slice(5, 10).map((stay, index) => (

                            <article
                                key={`${stay.name}-${index}`}
                            >

                                <img
                                    src={
                                        photos[
                                            stay.photo %
                                            photos.length
                                        ]
                                    }
                                    alt={stay.name}
                                />

                                <b>
                                    {stay.name}
                                </b>

                                <small>
                                    ₹{stay.price.toLocaleString('en-IN')}
                                    {'  '}
                                    ★ {stay.rating}
                                </small>

                            </article>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}