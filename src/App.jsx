import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  // --- NAVBAR SCROLL MANTIĞI ---
  const [isFixed, setIsFixed] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsFixed(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- CLASSES (KURSLAR) STATE ---
  const [activeClass, setActiveClass] = useState('yoga');
  const classData = {
    yoga: { title: "Why are your Yoga?", img: "images/yoga.jpg" },
    group: { title: "The Power of Group Training", img: "images/group.webp" },
    solo: { title: "Personal Solo Sessions", img: "images/solo.jpg" },
    stretching: { title: "Relax with Stretching", img: "images/stret.webp" }
  };

  // --- BMI HESAPLAMA STATE ---
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  
  const calculateBMI = () => {
    if (!height || !weight) return { val: "0.00", text: "—", pos: "0%" };
    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    let text = "Normal", pos = "28%";
    if (bmi < 18.5) { text = "Underweight"; pos = "8%"; }
    else if (bmi < 30 && bmi >= 25) { text = "Overweight"; pos = "48%"; }
    else if (bmi >= 30) { text = "Obese"; pos = "70%"; }
    return { val: bmi, text, pos };
  };
  const bmiResult = calculateBMI();

  return (
    <div className="App">
      {/* NAVBAR */}
      <header className={`navbar ${isFixed ? 'fixed' : ''}`} id="navbar">
        <div className="container nav-wrapper">
          <div className="logo"><img src="images/logo.png" alt="Logo" /></div>
          <nav className="menu">
            <a href="#home">Home</a>
            <a href="#classes">Courses</a>
            <a href="#trainer">Trainer</a>
            <a href="#review">Review</a>
            <a href="#contact" className="join-btn">JOIN US</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <span className="badge">POWERFULL</span>
          <h1 className="hero-title">Group Practice With Trainer</h1>
          <div className="hero-text-box">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione totam itaque odio nulla.</p>
          </div>
          <div className="hero-buttons">
            <button className="btn primary">Sign Up</button>
            <button className="btn outline">Details</button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats">
        <div className="container stats-wrapper">
          {[
            { num: "325", label: "Course" },
            { num: "405", label: "Work Out" },
            { num: "305", label: "Working Hour" },
            { num: "705", label: "Happy Client" }
          ].map((item, i) => (
            <div className="stat-box" key={i}>
              <h3>{item.num}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLASSES SECTION */}
      <section className="classes" id="classes">
        <div className="section-header">
          <h2>OUR CLASSES</h2>
          <span className="section-line"></span>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
        <div className="class-buttons">
          {Object.keys(classData).map(key => (
            <button 
              key={key} 
              className={activeClass === key ? 'active' : ''}
              onClick={() => setActiveClass(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
        <div className="class-content container">
          <div className="class-text">
            <h3>{classData[activeClass].title}</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga quod perspiciatis vero mollitia.</p>
            <h4>When comes {activeClass} your time?</h4>
            <ul>
              <li>Saturday-Sunday: 8:00am - 10:00am</li>
              <li>Monday-Tuesday: 10:00am - 12:00pm</li>
              <li>Wednesday-Friday: 3:00pm - 6:00pm</li>
            </ul>
          </div>
          <div className="class-image">
            <img src={classData[activeClass].img} alt={activeClass} />
          </div>
        </div>
      </section>

      {/* BMI SECTION */}
      <section className="bmi container">
        <div className="bmi-container">
          <div className="bmi-left">
            <h3>BMI Calculator</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, quam quae qui.</p>
            <div className="bmi-inputs">
              <div>
                <input type="number" placeholder="cm" value={height} onChange={e => setHeight(e.target.value)} />
                <span>cm</span>
              </div>
              <div>
                <input type="number" placeholder="kg" value={weight} onChange={e => setWeight(e.target.value)} />
                <span>kg</span>
              </div>
            </div>
          </div>
          <div className="bmi-right">
            <div className="bmi-result">
              <span>{bmiResult.val}</span>
              <small>{bmiResult.text}</small>
            </div>
            <div className="bmi-chart">
              <img src="images/bmi-index.jpg" alt="BMI Chart" />
              <span id="bmiArrow" style={{ left: bmiResult.pos }}>▲</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINERS SECTION */}
      <section className="trainers" id="trainer">
        <h2>OUR BEST TRAINERS</h2>
        <div className="line"></div>
        <div className="trainer-cards">
          {[1, 2, 3].map(n => (
            <div className="trainer-card" key={n}>
              <span className="hover-lines"></span>
              <img src={`images/trainer${n}.jpg`} alt="Trainer" />
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products">
        <h2>PURCHASE FROM US</h2>
        <div className="line"></div>
        <div className="product-cards">
          {[1, 2, 3, 4].map(n => (
            <div className="product-card" key={n}>
              <img src={`images/purchase${n}.jpg`} alt="Product" />
              <h4>Kettlebell / 5kg</h4>
              <p><span className="old-price">89,99</span> / 59,99</p>
              <button onClick={() => alert('Ürün sepete eklendi!')}>Add To Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEW SECTION */}
      <section className="review-client" id="review">
        <h2>REVIEW CLIENT</h2>
        <span className="review-line"></span>
        <div className="review-container">
          {[
            { name: "Diet Expert", role: "CFO", img: "client1.jpg" },
            { name: "Cardio Trainer", role: "CEO", img: "client2.jpg" }
          ].map((client, i) => (
            <div className="review-card" key={i}>
              <div className="review-header">
                <img src={`images/${client.img}`} alt={client.name} />
                <div><h4>{client.name}</h4><span>{client.role}</span></div>
              </div>
              <div className="review-box">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molitia, eos a velit.</div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <section className="contact" id="contact">
        <h2>CONTACT US</h2>
        <div className="contact-container">
          <div className="contact-info">
            <p><strong>Mobile:</strong> +135 773 2442</p>
            <form onSubmit={e => e.preventDefault()}>
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <textarea placeholder="Your Message"></textarea>
              <button type="submit">Send</button>
            </form>
          </div>
          <div className="contact-map">
            <iframe title="Map" src="https://maps.google.com/maps?q=miami&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <img src="images/logo.png" alt="Logo" className="footer-logo" />
          <p className="footer-desc">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
          <div className="footer-bottom">
            <div className="footer-column">
              <h4>Info</h4>
              <ul><li>About</li><li>Classes</li><li>Blog</li></ul>
            </div>
            <div className="footer-column">
              <h4>Help</h4>
              <ul><li>Services</li><li>Terms</li><li>Privacy</li></ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;