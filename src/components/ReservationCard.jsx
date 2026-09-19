import React, { useState } from 'react';
import { Icon } from './Icon';
import { listing } from '../data/photos';

export function ReservationCard({ onReserve }) {
    const [guests, setGuests] = useState(2);
    const [isGuestPickerOpen, setIsGuestPickerOpen] = useState(false);

    return (
        <aside className="reservation-wrap">

            {/* ONLY THIS PART STAYS FIXED/STICKY */}
            <div className="reservation-sticky">

                {/* 10% OFFER */}
                <div className="offer">
                    <Icon name="tag" size={28} />

                    <span>
                        Get 10% off your next stay.
                        <br />
                        <u>Terms apply</u>
                    </span>

                    <button type="button">
                        Claim
                    </button>
                </div>

                {/* RESERVATION CARD */}
                <div className="reservation">

                    {/* PRICE */}
                    <div className="price">
                        <u>{listing.price}</u>
                        <span> for 5 nights</span>
                    </div>

                    {/* BOOKING FIELDS */}
                    <div className="booking-fields">

                        {/* CHECK IN */}
                        <button type="button">
                            <b>CHECK-IN</b>
                            <span>10/18/2026</span>
                        </button>

                        {/* CHECK OUT */}
                        <button type="button">
                            <b>CHECKOUT</b>
                            <span>10/23/2026</span>
                        </button>

                        {/* GUESTS */}
                        <button
                            type="button"
                            className="guests"
                            onClick={() =>
                                setIsGuestPickerOpen((current) => !current)
                            }
                        >
                            <b>GUESTS</b>

                            <span>
                                {guests} guests
                            </span>

                            <Icon
                                name="chevron"
                                size={20}
                            />
                        </button>

                        {/* GUEST PICKER */}
                        {isGuestPickerOpen && (
                            <div className="guest-picker">

                                <span>
                                    Guests
                                </span>

                                <button
                                    type="button"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        setGuests((current) =>
                                            Math.max(1, current - 1)
                                        );
                                    }}
                                >
                                    −
                                </button>

                                <b>
                                    {guests}
                                </b>

                                <button
                                    type="button"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        setGuests((current) =>
                                            current + 1
                                        );
                                    }}
                                >
                                    +
                                </button>

                            </div>
                        )}

                    </div>

                    {/* CANCELLATION */}
                    <p className="cancel">
                        Free cancellation before <b>17 October</b>
                    </p>

                    {/* RESERVE */}
                    <button
                        type="button"
                        className="reserve"
                        onClick={onReserve}
                    >
                        Reserve
                    </button>

                    <p className="charge">
                        You won't be charged yet
                    </p>

                </div>

            </div>

            {/* REPORT IS NOT STICKY */}
            <button
                type="button"
                className="report"
            >
                <Icon
                    name="flag"
                    size={18}
                />

                <u>
                    Report this listing
                </u>
            </button>

        </aside>
    );
}