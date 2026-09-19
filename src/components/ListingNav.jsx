import React, { useState } from 'react';

export function ListingNav() {
    const [active, setActive] = useState('photos');

    const scrollToSection = (id) => {
        setActive(id);

        if (id === 'photos') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }

        const target = document.getElementById(id);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <div className="listing-nav">
            <div className="listing-nav-inner">

                <div className="listing-nav-links">
                    <button
                        type="button"
                        className={active === 'photos' ? 'active' : ''}
                        onClick={() => scrollToSection('photos')}
                    >
                        Photos
                    </button>

                    <button
                        type="button"
                        className={active === 'amenities' ? 'active' : ''}
                        onClick={() => scrollToSection('amenities')}
                    >
                        Amenities
                    </button>

                    <button
                        type="button"
                        className={active === 'reviews' ? 'active' : ''}
                        onClick={() => scrollToSection('reviews')}
                    >
                        Reviews
                    </button>

                    <button
                        type="button"
                        className={active === 'location' ? 'active' : ''}
                        onClick={() => scrollToSection('location')}
                    >
                        Location
                    </button>
                </div>

                <div className="listing-nav-reserve">
                    <div className="listing-nav-price">
                        <div>
                            <b>₹28,499</b> for 5 nights
                        </div>

                        <span>
                            ★ 4.95 · 19 reviews
                        </span>
                    </div>

                    <button
                        type="button"
                        className="listing-nav-button"
                        onClick={() => {
                            const reservation =
                                document.querySelector('.reservation');

                            if (reservation) {
                                reservation.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                                });
                            }
                        }}
                    >
                        Reserve
                    </button>
                </div>

            </div>
        </div>
    );
}
