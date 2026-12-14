
import { useEffect } from 'react';
import {
  FiHome,
  FiHeart,
  FiStar,
  FiGrid,
  FiSun,
  FiFeather,
} from 'react-icons/fi';
import './index.css';

const features = [
  {
    icon: <FiHome />,
    title: 'Beautiful Furniture',
    description:
      'Discover thoughtfully selected furniture for your living room, bedroom and dining spaces.',
  },
  {
    icon: <FiHeart />,
    title: 'Comfort Meets Style',
    description:
      'Find furniture and decor that bring together everyday comfort, elegant designs and functionality.',
  },
  {
    icon: <FiStar />,
    title: 'Exclusive Collections',
    description:
      'Explore our Limited Collection for distinctive pieces that add a special touch to your home.',
  },
  {
    icon: <FiGrid />,
    title: 'Decor for Every Space',
    description:
      'From statement furniture to wall decor and lighting, find pieces to complement every corner.',
  },
];

const categories = [
  {
    title: 'Living Room',
    description: 'Create a welcoming space with stylish sofas, tables and furniture.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700',
  },
  {
    title: 'Bedroom',
    description: 'Bring comfort and calm to your personal space with beautiful bedroom furniture.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700',
  },
  {
    title: 'Dining',
    description: 'Make everyday meals special with elegant dining furniture.',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=700',
  },
  {
    title: 'Wall Decor & Lighting',
    description: 'Add personality and warmth with decorative accents and lighting.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700',
  },
];

const AboutUs = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.about-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('about-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span>WELCOME TO HOMEDECORHIVE</span>
          <h1>Make Every Corner Feel Like Home.</h1>
          <p>
            Furniture and home decor that bring comfort, beauty and
            personality into the spaces you love.
          </p>
        </div>
      </section>

      <section className="about-story about-reveal">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
            alt="Elegant and comfortable living room interior"
          />
        </div>

        <div className="about-story-content">
          <span className="about-eyebrow">OUR STORY</span>
          <h2>A Home That Reflects You</h2>
          <p>
            At HomeDecorHive, we believe that a home is more than just
            four walls. It is where memories are created, families come
            together and everyday moments become special.
          </p>
          <p>
            Our collection brings together furniture and home decor
            designed to make your spaces feel welcoming, comfortable
            and beautiful. Whether you are refreshing a single corner
            or furnishing an entire home, we help you discover pieces
            that complement your lifestyle.
          </p>
          <p>
            From elegant living room furniture to cozy bedroom pieces,
            dining essentials and decorative accents, find inspiration
            for every part of your home.
          </p>
        </div>
      </section>

      <section className="about-categories about-reveal">
        <div className="about-section-heading">
          <span className="about-eyebrow">EXPLORE OUR COLLECTIONS</span>
          <h2>Something for Every Space</h2>
          <p>
            Discover furniture and decor to make every room feel special.
          </p>
        </div>

        <div className="about-category-grid">
          {categories.map((category) => (
            <article className="about-category-card" key={category.title}>
              <div className="about-category-image">
                <img src={category.image} alt={category.title} />
              </div>
              <div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-values about-reveal">
        <div className="about-section-heading">
          <span className="about-eyebrow">WHY HOMEDECORHIVE</span>
          <h2>More Than Just Furniture</h2>
        </div>

        <div className="about-value-grid">
          {features.map((feature) => (
            <article className="about-value-card" key={feature.title}>
              <div>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-philosophy about-reveal">
        <FiSun />
        <h2>Designed for the Way You Live</h2>
        <p>
          We believe beautiful spaces should feel as good as they look.
          Let your home tell your story with furniture and decor that
          reflect your taste, comfort and individuality.
        </p>
        <FiFeather className="about-philosophy-bottom-icon" />
      </section>
    </main>
  );
};

export default AboutUs;
