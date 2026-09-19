import React, {
    useEffect,
    useState
} from 'react';

import { Header } from '../components/Header';
import { Gallery } from '../components/Gallery';
import { Icon } from '../components/Icon';
import { ListingNav } from '../components/ListingNav';
import { ListingDetails } from '../components/ListingDetails';
import { ReservationCard } from '../components/ReservationCard';

import {
    Lightbox,
    PhotoTour
} from '../components/PhotoOverlays';

import { GuestFavourite } from '../components/GuestFavourite';
import { LocationSection } from '../components/LocationSection';
import { HostProfile } from '../components/HostProfile';
import { ThingsToKnow } from '../components/ThingsToKnow';
import { NearbyStays } from '../components/NearbyStays';

import { listing } from '../data/photos';


export function ListingPage() {

    const [lightboxIndex, setLightboxIndex] =
        useState(null);

    const [isPhotoTourOpen, setIsPhotoTourOpen] =
        useState(false);

    const [isSaved, setIsSaved] =
        useState(false);

    const [toast, setToast] =
        useState('');

    const [showListingNav, setShowListingNav] =
        useState(false);


    /* =====================================================
       TOAST
    ===================================================== */

    const notify = (message) => {

        setToast(message);

        window.setTimeout(() => {
            setToast('');
        }, 2600);
    };


    /* =====================================================
       PHOTO FUNCTIONS
    ===================================================== */

    const openPhoto = (index) => {
        setLightboxIndex(index);
    };


    const openPhotoFromTour = (index) => {

        setIsPhotoTourOpen(false);

        setLightboxIndex(index);
    };


    /* =====================================================
       SHOW NAV ONLY AFTER GALLERY
    ===================================================== */

    useEffect(() => {

        const handleScroll = () => {

            const gallery =
                document.querySelector('.gallery');

            if (!gallery) {
                return;
            }

            const galleryBottom =
                gallery.getBoundingClientRect().bottom;

            setShowListingNav(
                galleryBottom <= 0
            );
        };


        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );


        handleScroll();


        return () => {

            window.removeEventListener(
                'scroll',
                handleScroll
            );

        };

    }, []);


    /* =====================================================
       LOCK BODY WHEN PHOTO OVERLAY IS OPEN
    ===================================================== */

    useEffect(() => {

        document.body.style.overflow =
            lightboxIndex !== null ||
            isPhotoTourOpen
                ? 'hidden'
                : '';

        return () => {
            document.body.style.overflow = '';
        };

    }, [
        lightboxIndex,
        isPhotoTourOpen
    ]);


    return (
        <>
            <Header />


            <div
                id="top"
                className="page"
            >

                {/* =================================================
                    TITLE
                ================================================= */}

                <div className="title-row">

                    <h1>
                        {listing.title}
                    </h1>


                    <div>

                        <button
                            type="button"
                            onClick={() =>
                                notify(
                                    'Share options'
                                )
                            }
                        >
                            <Icon
                                name="share"
                                size={19}
                            />

                            <u>
                                Share
                            </u>
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                setIsSaved(!isSaved)
                            }
                            className={
                                isSaved
                                    ? 'saved'
                                    : ''
                            }
                            aria-pressed={isSaved}
                        >
                            <Icon
                                name="heart"
                                size={20}
                            />

                            <u>
                                {isSaved
                                    ? 'Saved'
                                    : 'Save'}
                            </u>
                        </button>

                    </div>

                </div>


                {/* =================================================
                    GALLERY
                ================================================= */}

                <Gallery
                    onOpenPhoto={openPhoto}
                    onOpenTour={() =>
                        setIsPhotoTourOpen(true)
                    }
                />


                {/* =================================================
                    SECONDARY NAV

                    Hidden initially.
                    Appears only after gallery is crossed.
                ================================================= */}

                {showListingNav && (
                    <ListingNav />
                )}


                {/* =================================================
                    MAIN LISTING AREA
                ================================================= */}

                <div className="listing-grid">

                    <ListingDetails />


                    <ReservationCard
                        onReserve={() =>
                            notify(
                                'Your reservation request is ready to review.'
                            )
                        }
                    />

                </div>


                {/* =================================================
                    FULL WIDTH REVIEWS
                ================================================= */}

                <section
                    id="reviews"
                    className="full-width-listing-section"
                >
                    <GuestFavourite />
                </section>


                {/* =================================================
                    FULL WIDTH LOCATION
                ================================================= */}

                <section
                    id="location"
                    className="full-width-listing-section"
                >
                    <LocationSection />
                </section>


                {/* =================================================
                    HOST
                ================================================= */}

                <section className="full-width-listing-section">

                    <HostProfile />

                </section>


                {/* =================================================
                    THINGS TO KNOW
                ================================================= */}

                <section className="full-width-listing-section">

                    <ThingsToKnow />

                </section>


                {/* =================================================
                    NEARBY
                ================================================= */}

                <section className="full-width-listing-section">

                    <NearbyStays />

                </section>

            </div>


            {/* =================================================
                TOAST
            ================================================= */}

            {toast && (
                <div
                    className="toast"
                    role="status"
                    aria-live="polite"
                >
                    {toast}
                </div>
            )}


            {/* =================================================
                PHOTO TOUR
            ================================================= */}

            {isPhotoTourOpen && (

                <PhotoTour
                    onClose={() =>
                        setIsPhotoTourOpen(false)
                    }

                    onOpenPhoto={
                        openPhotoFromTour
                    }
                />

            )}


            {/* =================================================
                LIGHTBOX
            ================================================= */}

            {lightboxIndex !== null && (

                <Lightbox
                    startIndex={
                        lightboxIndex
                    }

                    onClose={() =>
                        setLightboxIndex(null)
                    }
                />

            )}

        </>
    );
}