import React from 'react';
import { Icon } from './Icon';

const items = [['calendar', 'Cancellation policy', <>Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.<br />Review this host’s full policy for details.</>], ['key', 'House rules', <>Check-in after 2:00 pm<br />Checkout before 11:00 am<br />3 guests maximum</>], ['shield', 'Safety & property', <>Carbon monoxide alarm not reported<br />Smoke alarm not reported<br />Exterior security cameras on property</>]];
export function ThingsToKnow() { return <section className="things-to-know"><h2>Things to know</h2><div>{items.map(([icon, title, copy]) => <article key={title}><Icon name={icon} size={26} /><h3>{title}</h3><p>{copy}</p><button><u>Learn more</u></button></article>)}</div></section>; }
