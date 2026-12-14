
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowLeft,
  FiArrowRight,
  FiChevronDown,
} from 'react-icons/fi';
import './index.css';
import Categories from '../../components/Categories';
import FeaturedProducts from '../../components/FeaturedProducts';

const slides = [
  {
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800',
    tagline: 'MAKE YOUR SPACE FEEL LIKE HOME',
    title: (
      <>
        Beautiful Spaces,
        <br />
        Meaningful Living.
      </>
    ),
    description:
      'Discover thoughtfully curated furniture and home decor that bring comfort, warmth and personality to every corner.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1800',
    tagline: 'DESIGNED FOR EVERYDAY COMFORT',
    title: (
      <>
        Comfort Meets
        <br />
        Timeless Style.
      </>
    ),
    description:
      'Transform your living spaces with beautiful furniture and carefully selected pieces that make every moment special.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1800',
    tagline: 'BRING YOUR DREAM HOME TO LIFE',
    title: (
      <>
        Find Your Style,
        <br />
        Create Your Story.
      </>
    ),
    description:
      'From elegant furniture to charming decor, find everything you need to create a home that feels uniquely yours.',
  },
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const showPrevious = () => {
    setActiveSlide((previous) =>
      previous === 0 ? slides.length - 1 : previous - 1
    );
  };

  const showNext = () => {
    setActiveSlide((previous) => (previous + 1) % slides.length);
  };

  const currentSlide = slides[activeSlide];

  return (
    <main className="home-page">
      <section
        className="hero-section"
        style={{ backgroundImage: `url("${currentSlide.image}")` }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="hero-overlay">
          <div className="hero-content" key={activeSlide}>
            <span className="hero-tagline">
              {currentSlide.tagline}
            </span>

            <h1>{currentSlide.title}</h1>

            <p>{currentSlide.description}</p>

            <div className="hero-buttons">
              <Link to="/products" className="hero-primary-btn">
                Shop Collection
                <FiArrowRight />
              </Link>

              <Link to="/limited" className="hero-secondary-btn">
                Explore Limited Edition
              </Link>
            </div>
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className="hero-arrow"
              onClick={showPrevious}
              aria-label="Previous slide"
            >
              <FiArrowLeft />
            </button>

            <div className="hero-dots">
              {slides.map((slide, index) => (
                <button
                  type="button"
                  key={index}
                  className={`hero-dot ${activeSlide === index ? 'active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={activeSlide === index ? 'true' : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className="hero-arrow"
              onClick={showNext}
              aria-label="Next slide"
            >
              <FiArrowRight />
            </button>
          </div>

          <a href="#home-categories" className="hero-scroll">
            <span>EXPLORE MORE</span>
            <FiChevronDown />
          </a>

          <div className="hero-slide-number">
            <span>0{activeSlide + 1}</span>
            <span className="hero-slide-divider">/</span>
            <span>0{slides.length}</span>
          </div>
        </div>
      </section>

      <section id="home-categories">
        <Categories />
      </section>

      <FeaturedProducts />
    </main>
  );
};

export default Home;
