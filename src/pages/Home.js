import React from 'react';
import { Link } from 'react-router-dom';
import homeP from '../Pics/homeP.jpg';
import action from '../Pics/action.jpg';
import fantasy from '../Pics/fantasy.jpg';
import children from '../Pics/children.jpg';
import selfhelp from '../Pics/self-help.jpg';
import romance from '../Pics/Romance.jpg';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home-wrapper">
      <section className="Hsec">
        <div className="leftS">
          <h1>Welcome to Bookfy</h1>
          <p>Where every story finds its reader.</p>
          <p>Discover worlds between the pages.</p>
          <p>Bringing books closer to your heart.</p>
          <Link to="/about" id="btnn">Learn More</Link>
        </div>
        <div className="rightS">
          <img src={homeP} alt="Books" />
        </div>
      </section>

      <section className="categories-section">
        <h2>Explore Our Categories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <img src={action} alt="Action Books" />
            <h3>Action</h3>
            <p>High-energy adventures filled with courage, suspense, and unstoppable heroes.</p>
          </div>

          <div className="category-card">
            <img src={fantasy} alt="Fantasy Books" />
            <h3>Fantasy</h3>
            <p>Step into magical worlds where imagination knows no limits.</p>
          </div>

          <div className="category-card">
            <img src={children} alt="Children Books" />
            <h3>Children</h3>
            <p>Bright, fun tales that spark curiosity and bring smiles to young readers.</p>
          </div>

          <div className="category-card">
            <img src={selfhelp} alt="Self Help Books" />
            <h3>Self-Help</h3>
            <p>Books that inspire growth, confidence, and a better version of yourself.</p>
          </div>

          <div className="category-card">
            <img src={romance} alt="Romance Books" />
            <h3>Romance</h3>
            <p>Emotional stories of love, connection, and the beauty of human hearts.</p>
          </div>
        </div>

        <div className="exbtn">
          <Link to="/Shop" id="btnnE">Explore</Link>
        </div>
      </section>

      <section className="service-section">
  <h2>Why Choose Bookfy?</h2>
  <div className="service-box-wrapper">
    <div className="service-box">
      <h3>Fast & Reliable Delivery</h3>
      <p>
        We ensure that every book you order reaches your doorstep quickly and safely.
        From popular bestsellers to hidden gems, your stories arrive exactly when you need them.
      </p>
    </div>

    <div className="service-box">
      <h3>Personalized Recommendations</h3>
      <p>
        Our system understands your unique tastes and preferences, offering books that
        truly resonate with you. Discover new favorites without the guesswork.
      </p>
    </div>

    <div className="service-box">
      <h3>Diverse Categories</h3>
      <p>
        Explore a wide range of categories including Action, Fantasy, Romance, Self-Help,
        and Children’s books. Every genre is curated to make your reading journey exciting and enriching.
      </p>
    </div>

    <div className="service-box">
      <h3>Community & Support</h3>
      <p>
        At Bookfy, you’re part of a community of passionate readers. Share reviews, recommendations,
        and find books that spark conversations and connections.
      </p>
    </div>
  </div>
</section>

    </div>
  );
}

export default Home;
