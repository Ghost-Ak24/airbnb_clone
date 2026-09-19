import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { Icon } from "./Icon";
import { photos } from "../data/photos";


/* =========================================================
   AMENITIES MODAL
   ========================================================= */

export function AmenitiesModal({ onClose }) {

  const amenities = [
    "Kitchen",
    "Wifi",
    "Dedicated workspace",
    "Free parking on premises",
    "Pool",
    "Hot tub",
    "Pets allowed",
    "Exterior security cameras",
    "Air conditioning",
    "TV",
    "Hair dryer",
    "Washing machine",
  ];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Amenities"
    >

      <div className="amenities-modal">

        <button
          type="button"
          className="close"
          onClick={onClose}
          aria-label="Close amenities"
        >
          <Icon name="x" />
        </button>

        <h2>
          What this place offers
        </h2>

        {amenities.map((amenity, index) => (

          <div key={amenity}>

            <Icon
              name={
                index % 3 === 0
                  ? "kitchen"
                  : index % 3 === 1
                    ? "wifi"
                    : "key"
              }
            />

            {amenity}

          </div>

        ))}

      </div>

    </div>
  );
}


/* =========================================================
   LIGHTBOX
   ========================================================= */

export function Lightbox({
  startIndex,
  onClose
}) {

  const [photoIndex, setPhotoIndex] =
    useState(startIndex);

  const closeButton =
    useRef(null);


  useEffect(() => {

    const onKeyDown = (event) => {

      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        setPhotoIndex(
          (index) =>
            (index + photos.length - 1) %
            photos.length
        );
      }

      if (event.key === "ArrowRight") {
        setPhotoIndex(
          (index) =>
            (index + 1) %
            photos.length
        );
      }

    };

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    closeButton.current?.focus();

    return () => {
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };

  }, [onClose]);


  const previous = () => {

    setPhotoIndex(
      (index) =>
        (index + photos.length - 1) %
        photos.length
    );

  };


  const next = () => {

    setPhotoIndex(
      (index) =>
        (index + 1) %
        photos.length
    );

  };


  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={
        `Photo ${photoIndex + 1} of ${photos.length}`
      }
    >

      <button
        ref={closeButton}
        type="button"
        className="light-close"
        onClick={onClose}
        aria-label="Close photo viewer"
      >
        <Icon name="x" />
      </button>


      <span className="counter">
        {photoIndex + 1} / {photos.length}
      </span>


      <img
        src={photos[photoIndex]}
        alt={
          `Property photo ${photoIndex + 1}`
        }
      />


      <button
        type="button"
        className="light-nav prev"
        onClick={previous}
        aria-label="Previous photo"
      >
        <Icon name="left" />
      </button>


      <button
        type="button"
        className="light-nav next"
        onClick={next}
        aria-label="Next photo"
      >
        <Icon name="right" />
      </button>

    </div>
  );
}


/* =========================================================
   PHOTO TOUR
   ========================================================= */

export function PhotoTour({
  onClose,
  onOpenPhoto
}) {

  const tourSections = [

    {
      id: "living-room-1",
      title: "Living room 1",
      description:
        "Sofa · Air conditioning · Ceiling fan · TV",
      photos: [0]
    },

    {
      id: "living-room-2",
      title: "Living room 2",
      description:
        "Ceiling fan · Hot tub",
      photos: [1]
    },

    {
      id: "full-kitchen",
      title: "Full kitchen",
      description:
        "Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery",
      photos: [2, 8]
    },

    {
      id: "bedroom",
      title: "Bedroom",
      description:
        "Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi",
      photos: [3]
    },

    {
      id: "full-bathroom",
      title: "Full bathroom",
      description:
        "Hot water · Hair dryer · Towels · Shower · Toiletries",
      photos: [4, 10]
    },

    {
      id: "gym",
      title: "Gym",
      description:
        "Exercise equipment · Fitness area",
      photos: [5]
    },

    {
      id: "exterior",
      title: "Exterior",
      description:
        "Building exterior · Surrounding area",
      photos: [6]
    },

    {
      id: "pool",
      title: "Pool",
      description:
        "Shared pool · Outdoor area",
      photos: [7]
    },

    {
      id: "additional-photos",
      title: "Additional photos",
      description:
        "More photos of the property",
      photos: [11, 12, 13, 14, 15, 16, 17]
    }

  ];


  /* =====================================================
     ESCAPE KEY
     ===================================================== */

  useEffect(() => {

    const onKeyDown = (event) => {

      if (event.key === "Escape") {
        onClose();
      }

    };

    window.addEventListener(
      "keydown",
      onKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        onKeyDown
      );
    };

  }, [onClose]);


  /* =====================================================
     SMOOTH SCROLL
     ===================================================== */

  const scrollToSection = (id) => {

    const section =
      document.getElementById(
        `tour-${id}`
      );

    if (!section) {
      return;
    }

    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  };


  return (
    <div
      className="photo-tour"
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
    >

      {/* =================================================
          TOP TOOLBAR
          ================================================= */}

      <header className="tour-toolbar">

        <button
          type="button"
          className="tour-back"
          onClick={onClose}
          aria-label="Close photo tour"
        >
          <Icon
            name="left"
            size={25}
          />
        </button>


        <h2>
          Photo tour
        </h2>


        <div className="tour-actions">

          <button
            type="button"
            aria-label="Share photo tour"
          >
            <Icon
              name="share"
              size={23}
            />
          </button>


          <button
            type="button"
            aria-label="Save photo tour"
          >
            <Icon
              name="heart"
              size={24}
            />
          </button>

        </div>

      </header>


      {/* =================================================
          CLICKABLE CATEGORY STRIP
          ================================================= */}

      <div className="tour-categories">

        {tourSections.map((section) => {

          const photoIndex =
            section.photos[0];

          return (
            <button
              key={section.id}
              type="button"
              className="tour-category"
              onClick={() =>
                scrollToSection(
                  section.id
                )
              }
            >

              <img
                src={
                  photos[
                    photoIndex %
                    photos.length
                  ]
                }
                alt={section.title}
              />

              <span>
                {section.title}
              </span>

            </button>
          );

        })}

      </div>


      {/* =================================================
          TOUR CONTENT
          ================================================= */}

      <div className="tour-sections">

        {tourSections.map((section) => (

          <section
            key={section.id}
            id={`tour-${section.id}`}
            className="tour-section"
          >

            {/* LEFT TEXT */}

            <div className="tour-section-info">

              <h3>
                {section.title}
              </h3>

              <p>
                {section.description}
              </p>

            </div>


            {/* RIGHT PHOTOS */}

            <div
              className={
                section.photos.length === 1
                  ? "tour-section-gallery single"
                  : "tour-section-gallery"
              }
            >

              {section.photos.map(
                (photoIndex, index) => (

                  <button
                    key={
                      `${section.id}-${photoIndex}-${index}`
                    }
                    type="button"
                    className="tour-photo-button"
                    onClick={() =>
                      onOpenPhoto(
                        photoIndex %
                        photos.length
                      )
                    }
                  >

                    <img
                      src={
                        photos[
                          photoIndex %
                          photos.length
                        ]
                      }
                      alt={
                        `${section.title} ${index + 1}`
                      }
                    />

                  </button>

                )
              )}

            </div>

          </section>

        ))}

      </div>

    </div>
  );
}