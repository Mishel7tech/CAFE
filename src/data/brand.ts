import { OfferItem } from '../types/cafe';

const IMG_SHRAPPE = '/src/assets/images/nbc_shrappe_signature_1795718962166.jpg';
const IMG_CLOUD = '/src/assets/images/product_cloud_matcha_series_1795718239848.jpg';
const IMG_BITES = '/src/assets/images/nbc_mocktails_garlic_bread_1795718962651.jpg';

export const SEASONAL_OFFERS: OfferItem[] = [
  {
    id: 'off-1',
    badge: 'Signature Collection',
    title: 'Signature Shrappe & Cloud Collection',
    subtitle: 'Handcrafted Thick Blended Cold Coffee',
    description:
      'Discover Nothing Before Coffee’s iconic Hazelnut Shrappe, Lotus Biscoff Shrappe, and Sea Salt Caramel Cloud across all neighborhood cafés.',
    availability: 'Served Daily at Kudasan Gandhinagar, Ahmedabad, Jaipur, Udaipur & New Delhi',
    validUntil: 'In-Café Menu',
    image: IMG_SHRAPPE,
  },
  {
    id: 'off-2',
    badge: 'Coffee & Café Bites',
    title: 'Freshly Brewed Cappuccino & Masala Garlic Bread',
    subtitle: 'Freshly Pulled Espresso & Hot Bites',
    description:
      'Pair a freshly pulled Classic Cappuccino with cheesy Masala Garlic Bread or Tandoori Maggi at Siddhraj Z Square, Kudasan.',
    availability: 'Available Daily · 09:15 AM – 11:30 PM (Gandhinagar)',
    validUntil: 'All Day Menu',
    image: IMG_BITES,
  },
  {
    id: 'off-3',
    badge: 'Matcha & Cloud Bar',
    title: 'Matcha Lattes & High-Protein Mocha Cloud',
    subtitle: 'Botanical & Frothy Iced Creations',
    description:
      'Explore Strawberry Matcha Iced Latte, Blueberry Matcha Iced Latte, and Protein Mocha Cloud prepared fresh at the brew bar.',
    availability: 'Served Fresh at Participating NBC Bars',
    validUntil: 'Seasonal Bar',
    image: IMG_CLOUD,
  },
];

export const NBC_BRAND_PILLARS = [
  {
    id: 'p-1',
    kicker: 'Est. 2017 · Jaipur',
    title: 'Founded by Four School Friends',
    description:
      'Akshay Kedia, Anand Jain, Ankesh Jain, and Shubham Bhandari launched Nothing Before Coffee in 2017 in Jaipur with a clear mission: freshly brewed specialty coffee priced welcomingly for everyone.',
  },
  {
    id: 'p-2',
    kicker: '100% Indian Arabica',
    title: 'Chikmagalur & Coorg Sourcing',
    description:
      'Every espresso shot, cappuccino, and cold brew is freshly brewed from Indian Arabica coffee beans rather than instant coffee concentrates.',
  },
  {
    id: 'p-3',
    kicker: 'Signature Creation',
    title: 'Home of the Iconic Shrappe',
    description:
      'Across 100+ beverages and continental bites, NBC’s signature Shrappe blends fresh coffee, chilled milk, and vanilla ice cream into a rich, thick café classic.',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'tm-1',
    name: 'Akshay Kedia & Anand Jain',
    role: 'Co-Founders · Nothing Before Coffee',
    bio: 'Co-founded Nothing Before Coffee in 2017 in Jaipur to bridge the gap between expensive coffee chains and roadside instant coffee with freshly brewed Indian Arabica.',
    origin: 'Jaipur Origin · 2017',
  },
  {
    id: 'tm-2',
    name: 'Ankesh Jain & Shubham Bhandari',
    role: 'Co-Founders · Nothing Before Coffee',
    bio: 'Developed NBC’s signature Shrappe and 100+ beverage menu while expanding Nothing Before Coffee across Tier-1, Tier-2, and Tier-3 cities in India.',
    origin: '100+ Outlets Across India',
  },
  {
    id: 'tm-3',
    name: 'Kudasan, Gandhinagar Store Team',
    role: 'Baristas & Hospitality · Store #69167',
    bio: 'Welcoming guests daily at Shop No. 11, Tower West, Siddhraj Z Square, Kudasan from 09:15 AM to 11:30 PM with freshly brewed espresso and Shrappes.',
    origin: 'Siddhraj Z Square, Gandhinagar',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What does "Nothing Before Coffee" stand for?',
    a: 'Founded by four school friends in Jaipur in 2017, Nothing Before Coffee operates on a clear philosophy: nothing comes before a great cup of freshly brewed coffee—crafted to be accessible, vibrant, and welcoming.',
  },
  {
    q: 'Where is the Nothing Before Coffee café in Gandhinagar?',
    a: 'Visit us at Shop No. 11, West Ground Floor, Tower West, Siddhraj Z Square, Podar International School Road, Kudasan, Urjanagar, Gandhinagar, Gujarat 382419. Open daily from 09:15 AM to 11:30 PM. Phone: +91 91736 81037.',
  },
  {
    q: 'What is a Shrappe?',
    a: 'The Shrappe is Nothing Before Coffee’s signature thick blended cold coffee—richer than a regular frappé and lighter than a heavy milkshake, prepared with freshly brewed coffee, chilled milk, vanilla ice cream, and flavors like Hazelnut or Lotus Biscoff.',
  },
  {
    q: 'Where are your coffee beans sourced?',
    a: 'Nothing Before Coffee brews 100% Indian Arabica beans sourced from coffee-growing estates in Chikmagalur and Coorg, Karnataka.',
  },
  {
    q: 'Do you serve non-coffee drinks and vegetarian food?',
    a: 'Yes. Alongside hot and cold coffees, the menu includes Matcha iced lattes, Classic Hot Chocolate, Thick Shakes, Kiwi Mojito Brain Freezers, Iced Teas, Sandwiches, Burgers, Peri Peri Fries, Garlic Bread, and Tandoori Maggi.',
  },
];

export const NBC_CAREER_TRACKS = [
  {
    id: 'track-1',
    title: 'Barista & Beverage Crafter',
    area: 'In-Café Bar Operations',
    summary:
      'Pull fresh espresso shots, blend signature Shrappes, prepare Cloud Series foam and Matcha lattes, and welcome guests with warm hospitality.',
  },
  {
    id: 'track-2',
    title: 'Store Supervisor & Shift Lead',
    area: 'Outlet Management',
    summary:
      'Support daily beverage quality standards, ingredient prep, team coordination, and friendly guest service at neighborhood NBC bars.',
  },
  {
    id: 'track-3',
    title: 'Bistro & Kitchen Associate',
    area: 'Culinary Counter',
    summary:
      'Prepare toasted sandwiches, masala garlic bread, burgers, peri-peri fries, and continental café snacks fresh to order.',
  },
];
