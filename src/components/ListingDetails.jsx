import React, { useState } from 'react';
import { Icon } from './Icon';
import { photos } from '../data/photos';
import { AmenitiesModal } from './PhotoOverlays';
import { StayAvailability } from './StayAvailability';

function Amenity({ icon, children, off }) {
  return (
    <div className={off ? 'amenity off' : 'amenity'}>
      <Icon name={icon} />
      <span>{children}</span>
    </div>
  );
}

export function ListingDetails() {
  const [showOriginal, setShowOriginal] = useState(false);
  const [showAmenities, setShowAmenities] = useState(false);

  const translatedCopy =
    'Plan your relaxing holiday at Amor De Goa by Mirashya Homes. Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi for the perfect unwind. Enjoy high-speed WiFi, Smart TV, pet-friendly comfort, and stylish interiors. Just minutes from Candolim Beach, cafes, restaurants, and nightlife.';

  const originalCopy =
    'Palm trees, warm light and a private jacuzzi await in the heart of Candolim. This one-bedroom home is made for slow mornings and balmy Goan evenings.';

  return (
    <main className="details">

      {/* =================================================
                INTRO
            ================================================= */}

      <section className="intro">
        <h2>
          Entire serviced apartment in Candolim, India
        </h2>

        <p>
          3 guests · 1 bedroom · 1 bed · 1 bathroom
        </p>
      </section>

        <section className="guest-favourite-card">

    <div className="guest-favourite-badge">
        <span>❧</span>

        <b>
            Guest
            <br />
            favourite
        </b>

        <span>❧</span>
    </div>


    <div className="guest-favourite-text">
        One of the most loved homes on Airbnb,
        <br />
        according to guests
    </div>


    <div className="guest-favourite-rating">
        <strong>4.95</strong>

        <div className="guest-stars">
            ★★★★★
        </div>
    </div>


    <div className="guest-favourite-reviews">
        <strong>19</strong>

        <span>
            Reviews
        </span>
    </div>

</section>

      {/* =================================================
                HOST
            ================================================= */}

      <section className="host-row">
        <div className="avatar">
          MIRASHYA
        </div>

        <div>
          <h3>
            Hosted by Mirashya Homes
          </h3>

          <p>
            2 years hosting
          </p>
        </div>
      </section>


      {/* =================================================
                HIGHLIGHTS
            ================================================= */}

      <section className="highlights">

        <div>
          <span>♨</span>

          <p>
            <b>
              Outdoor entertainment
            </b>

            <small>
              The pool and alfresco dining are great
              for summer trips.
            </small>
          </p>
        </div>


        <div>
          <span>✾</span>

          <p>
            <b>
              Designed for staying cool
            </b>

            <small>
              Beat the heat with the A/C and ceiling fan.
            </small>
          </p>
        </div>


        <div>
          <Icon name="door" />

          <p>
            <b>
              Self check-in
            </b>

            <small>
              You can check in with the building staff.
            </small>
          </p>
        </div>

      </section>


      {/* =================================================
                DESCRIPTION
            ================================================= */}

      <section className="description">

        <div className="translation">
          Some info has been automatically translated.

          {' '}

          <button
            type="button"
            onClick={() =>
              setShowOriginal(!showOriginal)
            }
          >
            <u>
              {showOriginal
                ? 'Show translation'
                : 'Show original'}
            </u>
          </button>
        </div>


        <p>
          {showOriginal
            ? originalCopy
            : translatedCopy}
        </p>


        <button
          type="button"
          className="link-button"
          onClick={() =>
            setShowOriginal(!showOriginal)
          }
        >
          <u>
            {showOriginal
              ? 'Show more'
              : 'Show less'}
          </u>

          {' '}›
        </button>

      </section>


      {/* =================================================
                WHERE YOU'LL SLEEP
            ================================================= */}

      <section>

        <h2>
          Where you'll sleep
        </h2>

        <div className="sleep-cards">

          <article>
            <img
              src={photos[7]}
              alt="Bedroom"
            />

            <b>
              Bedroom
            </b>

            <span>
              1 king bed
            </span>
          </article>


          <article>
            <img
              src={photos[5]}
              alt="Living room"
            />

            <b>
              Living room
            </b>

            <span>
              1 sofa bed
            </span>
          </article>

        </div>

      </section>


      {/* =================================================
                AMENITIES
            ================================================= */}

      <section
        id="amenities"
        className="amenities"
      >

        <h2>
          What this place offers
        </h2>


        <div className="amenity-grid">

          <Amenity icon="kitchen">
            Kitchen
          </Amenity>

          <Amenity icon="wifi">
            Wifi
          </Amenity>

          <Amenity icon="key">
            Dedicated workspace
          </Amenity>

          <Amenity icon="car">
            Free parking on premises
          </Amenity>

          <Amenity icon="pool">
            Pool
          </Amenity>

          <Amenity icon="kitchen">
            Hot tub
          </Amenity>

          <Amenity icon="heart">
            Pets allowed
          </Amenity>

          <Amenity icon="camera">
            Exterior security cameras on property
          </Amenity>

          <Amenity
            icon="x"
            off
          >
            Carbon monoxide alarm
          </Amenity>

          <Amenity
            icon="x"
            off
          >
            Smoke alarm
          </Amenity>

        </div>


        <button
          type="button"
          className="outline-button"
          onClick={() =>
            setShowAmenities(true)
          }
        >
          Show all 50 amenities
        </button>

      </section>


      {/* =================================================
                AVAILABILITY / CALENDAR

                IMPORTANT:
                This is the LAST section that lives beside
                the reservation card.
            ================================================= */}

      <StayAvailability />


      {/* =================================================
                AMENITIES MODAL
            ================================================= */}

      {showAmenities && (
        <AmenitiesModal
          onClose={() =>
            setShowAmenities(false)
          }
        />
      )}

    </main>
  );
}