import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section className="q-hero">
        <div className="w">
          <span className="q-ey">Verified causes · Transparent impact</span>
          <h1>
            Every person deserves <em>food, shelter</em> and dignity.
          </h1>
          <p>
            We reach people in need with food, education and a way back to a stable life. Your donation goes straight to
            the cause you choose.
          </p>
          <div className="q-cta">
            <Link to="/campaigns" className="q-btn">
              Donate to a cause
            </Link>
            <Link to="/about" className="q-btn o">
              About our work
            </Link>
          </div>
          <div className="q-arc">
            <div className="q-ar q-a1">
              <img src="/images/girls-reading.jpg" alt="Girls reading a book" />
            </div>
            <div className="q-ar q-a2">
              <img src="/images/schoolgirls.jpg" alt="Schoolgirls going to school" />
              <small>80G · 12A approved</small>
            </div>
            <div className="q-ar q-a3">
              <img src="/images/grain-hands.jpg" alt="Hands holding grain" />
            </div>
          </div>
        </div>
        <div className="q-gr"></div>
        <div className="q-sb">
          <div className="w q-sg">
            <div>
              <b>12,500+</b>
              <span>Lives impacted</span>
            </div>
            <div>
              <b>3.2 lakh+</b>
              <span>Meals served</span>
            </div>
            <div>
              <b>48+</b>
              <span>Campaigns completed</span>
            </div>
            <div>
              <b>260+</b>
              <span>Volunteers</span>
            </div>
          </div>
        </div>
      </section>
      <section className="q-sec">
        <div className="w">
          <div className="q-sh">
            <span className="q-ey">Featured campaigns</span>
            <h2 className="q-h">
              Urgent needs you can <em>support today</em>
            </h2>
          </div>
          <div className="q-stk">
            <article className="q-st">
              <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
              <div className="q-sx">
                <small>Food · 214 donors</small>
                <h3>Food and learning for children in need</h3>
                <div className="q-pb">
                  <i style={{ width: "60%" }}></i>
                </div>
                <div className="q-mt">
                  <span>
                    <b style={{ color: "#3A1708" }}>₹1,80,000</b> raised
                  </span>
                  <span>60% of ₹3,00,000</span>
                </div>
                <Link to="/campaigns" className="q-btn s">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="q-st">
              <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
              <div className="q-sx">
                <small>Environment · 96 donors</small>
                <h3>Plant a tree with every child in our community</h3>
                <div className="q-pb">
                  <i style={{ width: "45%" }}></i>
                </div>
                <div className="q-mt">
                  <span>
                    <b style={{ color: "#3A1708" }}>₹67,500</b> raised
                  </span>
                  <span>45% of ₹1,50,000</span>
                </div>
                <Link to="/campaigns" className="q-btn s">
                  Donate Now
                </Link>
              </div>
            </article>
            <article className="q-st">
              <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
              <div className="q-sx">
                <small>Disaster relief · 158 donors</small>
                <h3>Join hands for our community relief fund</h3>
                <div className="q-pb">
                  <i style={{ width: "55%" }}></i>
                </div>
                <div className="q-mt">
                  <span>
                    <b style={{ color: "#3A1708" }}>₹2,75,000</b> raised
                  </span>
                  <span>55% of ₹5,00,000</span>
                </div>
                <Link to="/campaigns" className="q-btn s">
                  Donate Now
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        className="q-sec"
        style={{ background: "#F6E3D4", borderTop: "1.5px solid #3A1708", borderBottom: "1.5px solid #3A1708" }}
      >
        <div className="w">
          <div className="q-sh">
            <span className="q-ey">Our services</span>
            <h2 className="q-h">
              Where your support <em>goes</em>
            </h2>
            <p className="q-mu" style={{ margin: "14px 0 0" }}>
              Hover or tap a card to see what each service does.
            </p>
          </div>
          <div className="q-fg">
            <div className="q-fl" tabIndex="0">
              <div className="q-fi">
                <div className="q-ff">
                  <img src="/images/grain-hands.jpg" alt="Food distribution" />
                  <i>1</i>
                  <h3>Food distribution</h3>
                </div>
                <div className="q-fb">
                  <div>
                    <h3>Food distribution</h3>
                    <p>Ration kits and fresh meals for families and children who would otherwise go hungry.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="q-fl" tabIndex="0">
              <div className="q-fi">
                <div className="q-ff">
                  <img src="/images/outdoor-class.jpg" alt="Education support" />
                  <i>2</i>
                  <h3>Education support</h3>
                </div>
                <div className="q-fb">
                  <div>
                    <h3>Education support</h3>
                    <p>Free daily classes for children who cannot reach or afford a school.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="q-fl" tabIndex="0">
              <div className="q-fi">
                <div className="q-ff">
                  <img src="/images/schoolgirls.jpg" alt="Girl child education" />
                  <i>3</i>
                  <h3>Girl child education</h3>
                </div>
                <div className="q-fb">
                  <div>
                    <h3>Girl child education</h3>
                    <p>Books, uniforms and fees so that girls stay in school and finish their studies.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="q-fl" tabIndex="0">
              <div className="q-fi">
                <div className="q-ff">
                  <img src="/images/open-class.jpg" alt="Community learning centres" />
                  <i>4</i>
                  <h3>Community learning centres</h3>
                </div>
                <div className="q-fb">
                  <div>
                    <h3>Community learning centres</h3>
                    <p>Open-air and village classrooms run by trained local volunteers.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="q-fl" tabIndex="0">
              <div className="q-fi">
                <div className="q-ff">
                  <img src="/images/women-group.jpg" alt="Women empowerment" />
                  <i>5</i>
                  <h3>Women empowerment</h3>
                </div>
                <div className="q-fb">
                  <div>
                    <h3>Women empowerment</h3>
                    <p>Self-help groups, skill training and savings support that help women earn independently.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="q-fl" tabIndex="0">
              <div className="q-fi">
                <div className="q-ff">
                  <img src="/images/tree-plantation.jpg" alt="Tree plantation" />
                  <i>6</i>
                  <h3>Tree plantation</h3>
                </div>
                <div className="q-fb">
                  <div>
                    <h3>Tree plantation</h3>
                    <p>Plantation drives with children that make neighbourhoods greener and healthier.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="q-sec" id="how">
        <div className="w">
          <div className="q-sh">
            <span className="q-ey">How it works</span>
            <h2 className="q-h">
              Four simple steps to make <em>an impact</em>
            </h2>
          </div>
          <div className="q-stp">
            <div className="q-sp">
              <b>1</b>
              <h3>Find your cause</h3>
              <p>Browse verified campaigns and pick the one closest to your heart.</p>
            </div>
            <div className="q-sp">
              <b>2</b>
              <h3>Make your donation</h3>
              <p>Pay securely by UPI, card or net banking and get your 80G receipt.</p>
            </div>
            <div className="q-sp">
              <b>3</b>
              <h3>We deliver the help</h3>
              <p>Our team takes your support to the people who need it on the ground.</p>
            </div>
            <div className="q-sp">
              <b>4</b>
              <h3>See your impact</h3>
              <p>Receive photos and updates showing exactly what your donation did.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="q-sec" style={{ background: "#DDF1EE", borderTop: "1.5px solid #3A1708" }}>
        <div className="w q-ab">
          <div>
            <span className="q-ey">Who we are</span>
            <h2 className="q-h" style={{ fontSize: "clamp(32px,3.6vw,51px)" }}>
              Built on trust, run with <em>full transparency</em>
            </h2>
            <p className="q-mu" style={{ margin: "20px 0 0" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most.
            </p>
            <ul className="q-ft">
              <li>
                <b>Verified causes</b>Each campaign is checked before it goes live.
              </li>
              <li>
                <b>80G tax benefit</b>Instant receipt for your tax deduction.
              </li>
              <li>
                <b>Live impact updates</b>Photos and reports from the field.
              </li>
              <li>
                <b>Secure giving</b>Trusted payment gateway, safe checkout.
              </li>
            </ul>
            <Link to="/about" className="q-btn">
              Know more about us
            </Link>
          </div>
          <div className="q-ai">
            <img src="/images/volunteer-reading.jpg" alt="Volunteer reading a book with a group of children" />
          </div>
        </div>
      </section>
      <section className="q-sec">
        <div className="w">
          <div className="q-sh">
            <span className="q-ey">Monthly giving</span>
            <h2 className="q-h">
              Become a monthly <em>hero for a child</em>
            </h2>
          </div>
          <div className="q-pg">
            <div className="q-pl">
              <div className="q-pt2">
                <div>
                  <small>Supporter</small>
                  <b>₹500</b>
                </div>
              </div>
              <div className="q-pb2">
                <span>Ration support for one child · per month</span>
                <Link to="/campaigns" className="q-btn s" style={{ alignSelf: "flex-start" }}>
                  Start giving
                </Link>
              </div>
            </div>
            <div className="q-pl hot">
              <div className="q-pt2">
                <div>
                  <small>Sustainer</small>
                  <b>₹1,000</b>
                </div>
              </div>
              <div className="q-pb2">
                <span>Ration and a school kit for one child · per month</span>
                <Link to="/campaigns" className="q-btn s t" style={{ alignSelf: "flex-start" }}>
                  Start giving
                </Link>
              </div>
            </div>
            <div className="q-pl">
              <div className="q-pt2">
                <div>
                  <small>Champion</small>
                  <b>₹2,500</b>
                </div>
              </div>
              <div className="q-pb2">
                <span>Food and classes for a small group · per month</span>
                <Link to="/campaigns" className="q-btn s" style={{ alignSelf: "flex-start" }}>
                  Start giving
                </Link>
              </div>
            </div>
            <div className="q-pl">
              <div className="q-pt2">
                <div>
                  <small>Guardian</small>
                  <b>₹5,000</b>
                </div>
              </div>
              <div className="q-pb2">
                <span>A full month of one open class · per month</span>
                <Link to="/campaigns" className="q-btn s" style={{ alignSelf: "flex-start" }}>
                  Start giving
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="q-sec" style={{ background: "#F6E3D4", borderTop: "1.5px solid #3A1708" }}>
        <div className="w">
          <div className="q-sh">
            <span className="q-ey">Our donors</span>
            <h2 className="q-h">
              People who made it <em>possible</em> <small className="smp">sample</small>
            </h2>
          </div>
          <div className="q-dg">
            <div className="q-dc">
              <em>A</em>
              <strong>Anonymous donor</strong>
              <small>Food and learning · Today</small>
              <b>₹500</b>
            </div>
            <div className="q-dc">
              <em>P</em>
              <strong>Priya S.</strong>
              <small>Plant a tree · Yesterday</small>
              <b>₹2,500</b>
            </div>
            <div className="q-dc">
              <em>R</em>
              <strong>Rahul M.</strong>
              <small>Relief fund · 2 days ago</small>
              <b>₹1,100</b>
            </div>
            <div className="q-dc">
              <em>A</em>
              <strong>Anonymous donor</strong>
              <small>Open-air classes · 3 days ago</small>
              <b>₹251</b>
            </div>
            <div className="q-dc">
              <em>S</em>
              <strong>Sunita D.</strong>
              <small>School kits for girls · Last week</small>
              <b>₹5,000</b>
            </div>
          </div>
        </div>
      </section>
      <section className="q-sec">
        <div className="w">
          <div className="q-sh">
            <span className="q-ey">Donor stories</span>
            <h2 className="q-h">
              What our donors <em>say</em> <small className="smp">sample</small>
            </h2>
          </div>
          <div className="q-qs">
            <figure className="q-q">
              <blockquote>
                I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
              </blockquote>
              <figcaption>
                Anita R.<span>Jaipur</span>
              </figcaption>
            </figure>
            <figure className="q-q">
              <blockquote>
                We donated on my father's birthday. The team shared pictures from the food drive the same week.
              </blockquote>
              <figcaption>
                Vikram J.<span>Pune</span>
              </figcaption>
            </figure>
            <figure className="q-q">
              <blockquote>
                Small amount, but I can see exactly where it went. That is why I keep giving here.
              </blockquote>
              <figcaption>
                Meera K.<span>Delhi</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="q-sec" style={{ paddingTop: "0" }}>
        <div className="w">
          <div className="q-nl">
            <div className="q-nlb">
              <h2>Get impact stories and new campaigns in your inbox.</h2>
              <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <label htmlFor="qnl" style={{ position: "absolute", left: "-9999px" }}>
                  Email address
                </label>
                <input id="qnl" type="email" placeholder="name@email.com" />
                <button type="button" className="q-btn" style={{ fontFamily: "'DM Sans',sans-serif" }}>
                  Subscribe
                </button>
              </form>
            </div>
            <div className="q-pt"></div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
