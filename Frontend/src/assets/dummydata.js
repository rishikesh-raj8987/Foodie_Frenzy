import { FiUser, FiMail, FiPhone, FiMessageSquare } from 'react-icons/fi'
import { FaInstagram, FaFacebook, FaXTwitter, FaLinkedin } from 'react-icons/fa6'
import { FaPizzaSlice, FaLeaf, FaTruck, FaFireAlt, FaHeart, FaUtensils } from 'react-icons/fa'
import bannerImage from './BannerImage.png'
import aboutImage from './AboutImage.png'
import heroImage from './hero.png'
import image1 from './Image1.png'
import image2 from './Image2.png'
import image3 from './Image3.png'
import image4 from './Image4.png'

export const bannerAssets = {
  bannerImage,
  orbitImages: [image1, image2, image3, image4],
}

export const aboutfeature = [
  {
    icon: FaPizzaSlice,
    title: 'Crafted With Passion',
    text: 'Every dish is prepared with fresh ingredients and culinary care.',
    color: 'from-orange-500 to-amber-400',
  },
  {
    icon: FaLeaf,
    title: 'Fresh & Wholesome',
    text: 'Balanced flavors and healthier choices for every craving.',
    color: 'from-emerald-500 to-lime-400',
  },
  {
    icon: FaTruck,
    title: 'Rapid Delivery',
    text: 'Hot meals reach your doorstep in under 60 minutes.',
    color: 'from-sky-500 to-cyan-400',
  },
  {
    icon: FaFireAlt,
    title: 'Signature Sizzle',
    text: 'Bold recipes and chef specials that keep guests coming back.',
    color: 'from-rose-500 to-red-400',
  },
]

export const cardData = [
  {
    id: 1,
    title: 'Margherita Pizza',
    price: '₹350',
    image: image1,
    description: 'Wood-fired pizza with tomato, basil, and mozzarella.',
    rating: '4.8',
    hearts: 124,
  },
  {
    id: 2,
    title: 'Chicken Tikka',
    price: '₹320',
    image: image2,
    description: 'Smoky grilled chicken served with signature spices.',
    rating: '4.9',
    hearts: 98,
  },
  {
    id: 3,
    title: 'Veggie Wrap',
    price: '₹220',
    image: image3,
    description: 'Fresh vegetables and house sauce wrapped in warm flatbread.',
    rating: '4.7',
    hearts: 87,
  },
  {
    id: 4,
    title: 'Chocolate Mousse',
    price: '₹180',
    image: image4,
    description: 'Silky chocolate dessert with rich cocoa flavor.',
    rating: '4.6',
    hearts: 72,
  },
]

export const additionalData = [
  {
    id: 5,
    title: 'Crispy Fries',
    price: '₹140',
    image: heroImage,
    description: 'Golden fries served with spicy dipping sauce.',
    rating: '4.5',
    hearts: 56,
  },
  {
    id: 6,
    title: 'Berry Smoothie',
    price: '₹160',
    image: aboutImage,
    description: 'Refreshing blend of tropical fruit and yogurt.',
    rating: '4.8',
    hearts: 61,
  },
]

export const contactFormFields = [
  {
    label: 'Full Name',
    name: 'name',
    type: 'text',
    placeholder: 'Enter your full name',
    pattern: '',
    Icon: FiUser,
  },
  {
    label: 'Email Address',
    name: 'email',
    type: 'email',
    placeholder: 'Enter your email',
    pattern: '',
    Icon: FiMail,
  },
  {
    label: 'Phone Number',
    name: 'phone',
    type: 'tel',
    placeholder: 'Enter your phone number',
    pattern: '[0-9]{10}',
    Icon: FiPhone,
  },
]

export const socialIcons = [
  { icon: FaXTwitter, link: 'https://twitter.com', label: 'Twitter' },
  { icon: FaInstagram, link: 'https://instagram.com', label: 'Instagram' },
  { icon: FaFacebook, link: 'https://facebook.com', label: 'Facebook' },
  { icon: FaLinkedin, link: 'https://linkedin.com', label: 'LinkedIn' },
]

export const features = [
  {
    id: 'f1',
    title: 'Chef-Crafted Meals',
    text: 'Every plate is designed for flavor, comfort, and presentation.',
    icon: FaUtensils,
    img: heroImage,
  },
  {
    id: 'f2',
    title: 'Fresh Ingredients',
    text: 'We source the best produce and spices to elevate every bite.',
    icon: FaHeart,
    img: aboutImage,
  },
  {
    id: 'f3',
    title: 'Fast Delivery',
    text: 'Hot meals arrive quickly, fresh, and ready to enjoy.',
    icon: FaTruck,
    img: bannerImage,
  },
]

export const stats = [
  { number: '60+', label: 'Minutes', icon: FaTruck, gradient: 'from-amber-500 to-orange-600' },
  { number: '100+', label: 'Dishes', icon: FaPizzaSlice, gradient: 'from-emerald-500 to-lime-500' },
  { number: '4.9', label: 'Rating', icon: FaHeart, gradient: 'from-rose-500 to-red-500' },
  { number: '24/7', label: 'Support', icon: FaUtensils, gradient: 'from-sky-500 to-cyan-500' },
]

export const teamMembers = [
  {
    name: 'Aarav Sharma',
    role: 'Founder & Head Chef',
    bio: 'A culinary storyteller who blends tradition with innovation.',
    img: image1,
    social: {
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    name: 'Neha Verma',
    role: 'Operations Lead',
    bio: 'Ensures every order arrives on time with the same care.',
    img: image2,
    social: {
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    name: 'Rohan Kapoor',
    role: 'Food Experience Curator',
    bio: 'Designs every menu experience around flavor, comfort, and delight.',
    img: image3,
    social: {
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
    },
  },
]
