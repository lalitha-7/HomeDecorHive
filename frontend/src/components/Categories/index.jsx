
import { Link } from 'react-router-dom';
import './index.css';


const categories = [
  {
    name: 'Living Room',
    description: 'Comfort meets style',
    image: 'https://www.baikhao.com/assets/uploads/openai_20260512_143123_701bfd.png'
  },
  {
    name: 'Bedroom',
    description: 'Your personal retreat',
    image: 'https://www.aykah.ca/cdn/shop/collections/Aura_Butter_Lifestyle_2_640x640_crop_center.png?v=1772135513'
  },
  {
    name: 'Dining',
    description: 'Gather in elegance',
    image: 'https://images.unsplash.com/photo-1722247520102-1be3166a0919?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Wall Decor & Lighting',
    description: 'Details that define you',
    image: 'https://cdn.myikas.com/images/3d33a750-0e28-4974-851b-cfa9345a7d1e/f39476bb-1480-4d56-99e8-b5f56561c7de/3840/adsiz-tasarim-25-kopya.webp'
  },
  {
    name: 'Outdoor & Garden',
    description: 'Bring nature closer',
    image: 'https://www.angstrem-mebel.ru/upload/medialibrary/d69/lkd7xu1vbdwxkhu7o4g2n63dg6kij5b3.jpg'
  }
];

const Categories = () => {
  return (
    <section className="categories-section">
      <div className="categories-heading">
        <span>FIND YOUR STYLE</span>
        <h2>Explore Our Collections</h2>
        <p>Thoughtfully curated pieces for every corner of your home.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <Link
            to={`/products?category=${encodeURIComponent(category.name)}`}
            className={`category-card category-card-${index + 1}`}
            key={category.name}
          >
            <img src={category.image} alt={category.name} />

            <div className="category-card-overlay">
              <div>
                <p>{category.description}</p>
                <h3>{category.name}</h3>
              </div>

              <span className="category-arrow">↗</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
