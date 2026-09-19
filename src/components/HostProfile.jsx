import React from "react";
import { Icon } from "./Icon";

const coHosts = [
  "Sharath",
  "Aman Dev Pahwa",
  "Maria Karen Priyanka",
  "Simran",
  "Pallavi",
  "Sanyukta",
  "Shruti",
  "Amisha",
];
export function HostProfile() {
  return (
    <section className="host-profile">
      <h2>Meet your host</h2>
      <div className="host-content">
        <article className="host-card">
          <div className="host-brand">
            MIRASHYA<small>HOMES</small>
          </div>
          <div className="host-stats">
            <b>
              1,463<small>Reviews</small>
            </b>
            <b>
              4.68★<small>Rating</small>
            </b>
            <b>
              2<small>Years hosting</small>
            </b>
          </div>
          <h3>
            Mirashya
            <br />
            Homes
          </h3>
          <span>Host</span>
        </article>
        <div className="host-info">
          <h3>Co-Hosts</h3>
          <div className="cohosts">
            {coHosts.map((name, index) => (
              <span key={name}>
                <i>{name[0]}</i>
                {name}
              </span>
            ))}
          </div>
          <h3>Host details</h3>
          <p>
            Response rate: 100%
            <br />
            Responds within an hour
          </p>
          <button className="message-host">Message host</button>
          <small className="host-notice">
            <Icon name="shield" size={22} />
            To help protect your payment, always use Airbnb to send money and
            communicate with hosts.
          </small>
        </div>
      </div>
    </section>
  );
}
