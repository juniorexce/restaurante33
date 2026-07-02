import { FaShippingFast, FaLeaf, FaHeart } from 'react-icons/fa';
import { FaBolt, FaRegClock, FaCalendarCheck, FaFire } from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { FiUser, FiSmartphone, FiMail, FiHome } from 'react-icons/fi';
import { FaUtensils } from 'react-icons/fa';
import { GiChefToque, GiFoodTruck } from 'react-icons/gi';
import IA1 from './IA1.png';
import IA2 from './IA2.png';
import IA3 from './IA3.png';
import IA4 from './IA4.png';
import IA5 from './IA5.png';
import IA6 from './IA6.png';

import Kebab from "./Kebab.png";
import ChickenTikka from "./ChickenTikka.png";
import ChickenChargha from "./ChickenChargha.png";
import DesiChowmein from "./DesiChowmein.png";
import GulabJamun from "./GulabJamun.png";
import MasalaDosa from "./MasalaDosa.png";
import PaneerTikka from "./PannerTikka.png";
import PalakPaneer from "./PalakPaneer.png";

import BannerImage from "./BannerImage.png";
import Image1 from "./Image1.png";
import Image2 from "./Image2.png";
import Image3 from "./Image3.png";
import Image4 from "./Image4.png";
import Video from "./Video.mp4";

// ABOUT PAGE
export const features = [
    {
        id: 1,
        title: "Instant Delivery",
        text: "30-minute delivery guarantee in metro areas",
        icon: FaShippingFast, // store the component reference
        img: IA1,
    },
    {
        id: 2,
        title: "Master Chefs",
        text: "Michelin-star trained culinary experts",
        icon: GiChefToque,
        img: IA2,
    },
    {
        id: 3,
        title: "Premium Quality",
        text: "Locally sourced organic ingredients",
        icon: FaLeaf,
        img: IA3,
    },
];

export const stats = [
    {
        number: '10M+',
        label: 'Deliveries',
        icon: GiFoodTruck,
        gradient: 'from-amber-500 via-emerald-400 to-teal-500',
    },
    {
        number: '98%',
        label: 'Satisfaction',
        icon: FaHeart,
        gradient: 'from-emerald-500 via-amber-500 to-teal-500',
    },
    {
        number: '500+',
        label: 'Cities',
        icon: FaLeaf,
        gradient: 'from-emerald-500 via-amber-500 to-teal-600',
    },
    {
        number: '24/7',
        label: 'Support',
        icon: FaRegClock,
        gradient: 'from-amber-500 via-emerald-400 to-teal-500',
    },
];

export const teamMembers = [
    {
        name: "Marco Yansen",
        role: "Executive Chef",
        img: IA4,
        bio: "3 Michelin stars | Italian cuisine specialist",
        delay: 0.1,
        social: {
            twitter: "https://x.com/?lang=en",
            instagram: "https://www.instagram.com/",
            facebook: "https://www.facebook.com/",
            linkedin: "https://www.linkedin.com/",
        },
    },
    {
        name: "Amit Singh",
        role: "Pastry Chef",
        img: IA5,
        bio: "World Baking Champion | French desserts expert",
        delay: 0.3,
        social: {
            twitter: "https://x.com/?lang=en",
            instagram: "https://www.instagram.com/",
            facebook: "https://www.facebook.com/",
            linkedin: "https://www.linkedin.com/",
        },
    },
    {
        name: "Akash Trivedi",
        role: "Sushi Chef",
        img: IA6,
        bio: "5th generation sushi chef | Traditional techniques",
        delay: 0.5,
        social: {
            twitter: "https://x.com/?lang=en",
            instagram: "https://www.instagram.com/",
            facebook: "https://www.facebook.com/",
            linkedin: "https://www.linkedin.com/",
        },
    },
];

// ABOUT HOMEPAGE
export const aboutfeature = [
    { icon: FaBolt, title: "Instant Ordering", text: "Seamless digital experience", color: "from-amber-400 to-emerald-600" },
    { icon: FaRegClock, title: "Always Open", text: "24/7 premium service", color: "from-rose-400 to-pink-600" },
    { icon: FaCalendarCheck, title: "Exclusive Booking", text: "Priority reservations", color: "from-emerald-400 to-cyan-600" },
    { icon: FaFire, title: "Signature Dishes", text: "Chef's special creations", color: "from-purple-400 to-indigo-600" }
];

// SPECIAL MENU
export const cardData = [
    { id: 1, title: 'Kebab', rating: 4.5, hearts: 105, description: 'Carne suculenta grelhada com especiarias autênticas', image: Kebab, popular: true, price: '₹40' },
    { id: 2, title: 'Frango Tikka', rating: 5.0, hearts: 155, description: 'Frango macio marinado em molho especial', image: ChickenTikka, bestseller: true, price: '₹140' },
    { id: 3, title: 'Chowmein Desi', rating: 4.2, hearts: 85, description: 'Macarrão asiático picante com um toque local', image: DesiChowmein, price: '₹60' },
    { id: 4, title: 'Frango Chargha', rating: 4.8, hearts: 285, description: 'Frango inteiro frito crocante e dourado', image: ChickenChargha, special: true, price: '₹200' },
];
export const additionalData = [
    { id: 5, title: 'Paneer Tikka', rating: 4.8, hearts: 210, description: 'Queijo cottage marinado em especiarias', image: PaneerTikka, popular: true, price: '₹220' },
    { id: 6, title: 'Masala Dosa', rating: 4.5, hearts: 165, description: 'Crepe crocante de arroz com recheio de batata', image: MasalaDosa, price: '₹180' },
    { id: 7, title: 'Palak Paneer', rating: 4.7, hearts: 190, description: 'Curry de espinafre com queijo cottage', image: PalakPaneer, price: '₹200' },
    { id: 8, title: 'Gulab Jamun', rating: 4.9, hearts: 275, description: 'Bolinhos dourados em calda de rosas', image: GulabJamun, special: true, price: '₹30' },
];

// FOOTER 
export const socialIcons = [
    { icon: FaFacebook, link: 'https://www.facebook.com/share/1DjbwhdR4z/', color: '#3b5998', label: 'Facebook' },
    { icon: FaInstagram, link: 'https://www.instagram.com/hexagondigitalservices?igsh=MW1nanQ2eXIycnRkZQ==', color: '#E1306C', label: 'Instagram' },
    { icon: FaXTwitter, link: 'https://x.com/HexagonDService?t=Vv5ReZAIbXONqkq_O0ksWQ&s=09', color: '#000', label: 'X' },
    { icon: FaYoutube, link: 'https://youtube.com/@hexagondigitalservices?si=UnBt0AHI-ChN5Mze', color: '#FF0000', label: 'Youtube' },
];

// LOGIN 
export const inputBase = "w-full rounded-lg bg-[#2D1822] text-amber-100 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-600";
export const iconClass = "absolute top-1/2 transform -translate-y-1/2 left-3 text-amber-400";

// CONTACT
export const contactFormFields = [
    { label: 'Nome Completo', name: 'name', type: 'text', placeholder: 'Digite seu nome completo', Icon: FiUser },
    { label: 'Telefone', name: 'phone', type: 'tel', placeholder: '+55 11 91234 5678', pattern: "[+]{0,1}[0-9]{10,13}", Icon: FiSmartphone },
    { label: 'Email', name: 'email', type: 'email', placeholder: 'seu.email@exemplo.com', Icon: FiMail },
    { label: 'Endereço', name: 'address', type: 'text', placeholder: 'Digite seu endereço de entrega', Icon: FiHome },
    { label: 'Nome do Prato', name: 'dish', type: 'text', placeholder: 'Digite o nome do prato (ex: Frango Assado)', Icon: FaUtensils },
];

// BANNER
export const bannerAssets = {
    bannerImage: BannerImage,
    orbitImages: [Image1, Image2, Image3, Image4],
    video: Video,
};