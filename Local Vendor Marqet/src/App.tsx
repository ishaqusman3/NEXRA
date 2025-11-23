import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TopPicks } from './components/TopPicks';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { ServiceGrid } from './components/ServiceGrid';
import { ServiceDetail } from './components/ServiceDetail';
import { ContentToggle } from './components/ContentToggle';
import { Profile } from './components/Profile';
import { Checkout } from './components/Checkout';
import { VendorRegistration } from './components/VendorRegistration';
import { VendorDashboard } from './components/VendorDashboard';
import { VendorProfile } from './components/VendorProfile';
import { FilterSidebar } from './components/FilterSidebar';
import { OrderConfirmation } from './components/OrderConfirmation';
import { OrderTracking } from './components/OrderTracking';
import { OrderDetails } from './components/OrderDetails';
import { PackageTracking } from './components/PackageTracking';
import { BookingConfirmation } from './components/BookingConfirmation';
import { BookingTracking } from './components/BookingTracking';
import { AdminDashboard } from './components/AdminDashboard';
import { AddToCartPopup } from './components/AddToCartPopup';
import { MobileFilters } from './components/MobileFilters';
// SponsoredListings component removed - sponsored content now integrated into main grids

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'services'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState('buyer'); // Current active role: 'buyer' or 'vendor'
  const [cartItems, setCartItems] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderConfirmation, setShowOrderConfirmation] = useState(false);
  const [showBookingConfirmation, setShowBookingConfirmation] = useState(false);
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [addedProduct, setAddedProduct] = useState(null);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [ads, setAds] = useState([]);
  const [sponsoredPosts, setSponsoredPosts] = useState([]);
  const [sponsorshipRequests, setSponsorshipRequests] = useState([
    // Mock data for demonstration
    {
      id: 'REQ1',
      postId: '1',
      title: 'Traditional Kano Cap',
      vendor: 'Kano Traditional Crafts',
      type: 'product',
      priority: 'high',
      budget: 15000,
      message: 'We would like to feature our best-selling traditional cap to reach more customers.',
      requestedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300'
    },
    {
      id: 'REQ2',
      postId: '3',
      title: 'Fresh Suya Spice',
      vendor: 'Kaduna Food Hub',
      type: 'product',
      priority: 'normal',
      budget: 8000,
      message: 'Looking to promote our authentic suya spice blend during the festive season.',
      requestedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300'
    }
  ]);
  const [profileUpdateRequests, setProfileUpdateRequests] = useState([
    // Mock data for demonstration - remove in production
    {
      id: 'PROFILE-001',
      userId: 1,
      userName: 'Kano Traditional Crafts',
      userEmail: 'info@kanocrafts.com',
      requestedChanges: {
        name: 'Kano Traditional Crafts & Arts',
        email: 'info@kanocrafts.com',
        phone: '+234 803 123 4567',
        socialMedia: '@kano_crafts_official',
        address: '45 Sabon Gari Market, Kano State, Nigeria',
        bio: 'Premium traditional northern Nigerian fashion and crafts with over 15 years of experience. We create authentic caps, traditional attire, and handcrafted accessories.'
      },
      currentData: {
        name: 'Kano Traditional Crafts',
        email: 'info@kanocrafts.com',
        phone: '',
        socialMedia: '',
        address: '',
        bio: ''
      },
      requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      status: 'pending'
    }
  ]);

  const locations = ['Kano']; // System now only supports Kano-based vendors
  const productCategories = ['Food', 'Fashion', 'Tech', 'Beauty', 'Home'];
  const serviceCategories = ['Plumbing', 'Electrical', 'Cleaning', 'Repair', 'Construction', 'Beauty'];

  // Mock vendors data
  const [vendors] = useState([
    {
      id: 1,
      name: 'Kano Traditional Crafts',
      category: 'Fashion',
      location: 'Kano',
      phone: '+234 803 123 4567',
      whatsapp: '+234 803 123 4567',
      email: 'info@kanocrafts.com',
      website: 'www.kanocrafts.com',
      rating: 4.8,
      reviews: 89,
      description: 'Specializing in traditional northern Nigerian fashion and crafts with over 15 years of experience. We create authentic caps, traditional attire, and handcrafted accessories that celebrate northern Nigerian heritage.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200',
      avatar: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=40&h=40&fit=crop&crop=face',
      yearEstablished: 2008,
      businessHours: 'Mon-Sat: 8:00 AM - 6:00 PM',
      deliveryAreas: ['Kano', 'Kaduna', 'Abuja', 'Katsina'],
      socialLinks: {
        facebook: 'kanotraditionlcrafts',
        instagram: 'kano_crafts_official',
        twitter: 'KanoCrafts'
      },
      businessAddress: '45 Sabon Gari Market, Kano State',
      specialties: ['Traditional Caps', 'Embroidered Clothing', 'Handwoven Fabrics', 'Cultural Accessories']
    },
    {
      id: 2,
      name: 'Kaduna Food Hub',
      category: 'Food',
      location: 'Kaduna',
      phone: '+234 806 234 5678',
      whatsapp: '+234 806 234 5678',
      email: 'orders@kadunafood.com',
      website: 'www.kadunafoodhub.com',
      rating: 4.9,
      reviews: 245,
      description: 'Fresh local foods and spices from Kaduna farmers. We connect you directly with quality agricultural products and traditional spices, ensuring freshness and authentic taste in every package.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1495147334217-fcb3445babd5?w=200',
      avatar: 'https://images.unsplash.com/photo-1495147334217-fcb3445babd5?w=40&h=40&fit=crop&crop=face',
      yearEstablished: 2015,
      businessHours: 'Mon-Sun: 6:00 AM - 8:00 PM',
      deliveryAreas: ['Kaduna', 'Abuja', 'Kano', 'Jos'],
      socialLinks: {
        facebook: 'kadunafoodhub',
        instagram: 'kaduna_food_hub',
        twitter: 'KadunaFoodHub'
      },
      businessAddress: '12 Central Market Road, Kaduna State',
      specialties: ['Fresh Produce', 'Local Spices', 'Organic Honey', 'Traditional Snacks']
    },
    {
      id: 3,
      name: 'Abuja Fashion House',
      category: 'Fashion',
      location: 'Abuja',
      phone: '+234 809 345 6789',
      whatsapp: '+234 809 345 6789',
      email: 'contact@abujafashion.com',
      website: 'www.abujafashionhouse.com',
      rating: 4.7,
      reviews: 167,
      description: 'Modern and traditional fashion designs in Abuja. We blend contemporary style with traditional Nigerian elements to create unique fashion pieces for the modern Nigerian.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200',
      avatar: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=40&h=40&fit=crop&crop=face',
      yearEstablished: 2012,
      businessHours: 'Mon-Fri: 9:00 AM - 7:00 PM, Sat: 10:00 AM - 5:00 PM',
      deliveryAreas: ['Abuja', 'Kano', 'Lagos', 'Port Harcourt'],
      socialLinks: {
        facebook: 'abujafashionhouse',
        instagram: 'abuja_fashion_house',
        twitter: 'AbujaFashion'
      },
      businessAddress: '28 Wuse II District, Abuja FCT',
      specialties: ['Contemporary Wear', 'Traditional Fusion', 'Corporate Attire', 'Event Outfits']
    },
    {
      id: 4,
      name: 'Katsina Tech Solutions',
      category: 'Tech',
      location: 'Katsina',
      phone: '+234 813 456 7890',
      whatsapp: '+234 813 456 7890',
      email: 'support@katsinatech.com',
      website: 'www.katsinatech.com',
      rating: 4.6,
      reviews: 78,
      description: 'Professional tech services and device repairs. We provide comprehensive technology solutions including smartphone repairs, computer services, and tech consultancy for businesses.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200',
      avatar: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=40&h=40&fit=crop&crop=face',
      yearEstablished: 2017,
      businessHours: 'Mon-Sat: 8:30 AM - 6:30 PM',
      deliveryAreas: ['Katsina', 'Kano', 'Kaduna'],
      socialLinks: {
        facebook: 'katsinatechsolutions',
        instagram: 'katsina_tech',
        twitter: 'KatsinaTech'
      },
      businessAddress: '15 Central Business District, Katsina State',
      specialties: ['Phone Repairs', 'Computer Services', 'Network Setup', 'Tech Training']
    },
    {
      id: 5,
      name: 'Northern Beauty Products',
      category: 'Beauty',
      location: 'Kano',
      phone: '+234 816 567 8901',
      whatsapp: '+234 816 567 8901',
      email: 'info@northernbeauty.com',
      website: 'www.northernbeauty.com',
      rating: 4.9,
      reviews: 312,
      description: 'Natural beauty products from northern Nigeria. We specialize in organic skincare and beauty products made from traditional ingredients and modern formulations for healthy, radiant skin.',
      verified: true,
      image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=200',
      avatar: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=40&h=40&fit=crop&crop=face',
      yearEstablished: 2010,
      businessHours: 'Mon-Sat: 9:00 AM - 7:00 PM',
      deliveryAreas: ['Kano', 'Kaduna', 'Abuja', 'Katsina', 'Jos'],
      socialLinks: {
        facebook: 'northernbeautyng',
        instagram: 'northern_beauty_ng',
        twitter: 'NorthernBeautyNG'
      },
      businessAddress: '67 Beauty Plaza, Kano State',
      specialties: ['Organic Skincare', 'Natural Hair Products', 'Traditional Cosmetics', 'Beauty Consultation']
    }
  ]);

  // Mock services data
  const rawServices = [
    {
      id: 'S1',
      name: 'Professional Plumbing Service',
      price: 8000,
      priceUnit: 'visit',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300',
      category: 'Plumbing',
      location: 'Kano',
      vendorId: 1,
      description: 'Complete plumbing services including pipe repairs, installation, and maintenance. Available for residential and commercial properties.',
      rating: 4.7,
      reviews: 89,
      available: true,
      duration: '2-4 hours',
      warranty: '6 months',
      experience: '8+ years'
    },
    {
      id: 'S2',
      name: 'Electrical Installation & Repair',
      price: 12000,
      priceUnit: 'job',
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=300',
      category: 'Electrical',
      location: 'Abuja',
      vendorId: 3,
      description: 'Licensed electrician providing wiring, lighting installation, electrical repairs, and safety inspections.',
      rating: 4.9,
      reviews: 156,
      available: true,
      duration: '3-6 hours',
      warranty: '1 year',
      experience: '10+ years'
    },
    {
      id: 'S3',
      name: 'Home Deep Cleaning Service',
      price: 15000,
      priceUnit: 'session',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300',
      category: 'Cleaning',
      location: 'Kaduna',
      vendorId: 2,
      description: 'Professional deep cleaning service for homes and offices. Includes kitchen, bathroom, living areas, and bedrooms.',
      rating: 4.8,
      reviews: 234,
      available: true,
      duration: '4-6 hours',
      warranty: '7 days satisfaction',
      experience: '5+ years'
    },
    {
      id: 'S4',
      name: 'Air Conditioning Repair & Maintenance',
      price: 10000,
      priceUnit: 'service',
      image: 'https://images.unsplash.com/photo-1621905252472-e8be384d6689?w=300',
      category: 'Repair',
      location: 'Katsina',
      vendorId: 4,
      description: 'Expert AC repair and maintenance services. Gas refilling, compressor repair, and regular maintenance.',
      rating: 4.6,
      reviews: 67,
      available: true,
      duration: '1-3 hours',
      warranty: '3 months',
      experience: '7+ years'
    },
    {
      id: 'S5',
      name: 'Mobile Beauty & Makeup Services',
      price: 25000,
      priceUnit: 'session',
      image: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=300',
      category: 'Beauty',
      location: 'Kano',
      vendorId: 5,
      description: 'Professional mobile beauty services for weddings, events, and special occasions. Makeup, hairstyling, and skincare.',
      rating: 4.9,
      reviews: 178,
      available: true,
      duration: '2-4 hours',
      warranty: 'Touch-up within 24hrs',
      experience: '6+ years'
    },
    {
      id: 'S6',
      name: 'House Painting & Decoration',
      price: 50000,
      priceUnit: 'room',
      image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300',
      category: 'Construction',
      location: 'Abuja',
      vendorId: 3,
      description: 'Professional house painting and interior decoration services. Quality materials and expert workmanship.',
      rating: 4.7,
      reviews: 94,
      available: true,
      duration: '1-3 days',
      warranty: '2 years',
      experience: '12+ years'
    },
    {
      id: 'S7',
      name: 'Generator Repair & Maintenance',
      price: 7500,
      priceUnit: 'service',
      image: 'https://images.unsplash.com/photo-1581092918484-8313a7e33201?w=300',
      category: 'Repair',
      location: 'Kaduna',
      vendorId: 2,
      description: 'Complete generator servicing, repair, and maintenance. All brands and sizes supported.',
      rating: 4.5,
      reviews: 112,
      available: true,
      duration: '2-4 hours',
      warranty: '90 days',
      experience: '9+ years'
    },
    {
      id: 'S8',
      name: 'Tile Installation & Flooring',
      price: 5000,
      priceUnit: 'sqm',
      image: 'https://images.unsplash.com/photo-1607400201515-c6892daa4d09?w=300',
      category: 'Construction',
      location: 'Katsina',
      vendorId: 4,
      description: 'Professional tile installation, marble laying, and flooring services for residential and commercial spaces.',
      rating: 4.8,
      reviews: 76,
      available: false,
      duration: '1-2 days',
      warranty: '5 years',
      experience: '15+ years'
    }
  ];

  // Transform services to include vendor information
  const services = rawServices.map(service => {
    const vendor = vendors.find(v => v.id === service.vendorId);
    return {
      ...service,
      vendor: vendor ? {
        name: vendor.name,
        avatar: vendor.avatar,
        location: vendor.location,
        rating: vendor.rating,
        phone: vendor.phone,
        whatsapp: vendor.whatsapp
      } : {
        name: 'Unknown Vendor',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        location: service.location || 'Unknown',
        rating: 0,
        phone: '+234 800 000 0000',
        whatsapp: '+234 800 000 0000'
      }
    };
  });

  // Mock bookings data
  const mockBookings = [
    {
      id: 'BK-2024-001',
      serviceId: 'S1',
      serviceName: 'Professional Plumbing Service',
      vendorId: 1,
      vendorName: 'Kano Traditional Crafts',
      vendorPhone: '+234 803 123 4567',
      price: 8000,
      priceUnit: 'visit',
      date: '2024-12-25',
      time: '10:00 AM',
      status: 'Confirmed',
      customerInfo: {
        name: 'Ahmad Ibrahim',
        phone: '+234 803 123 4567',
        address: 'No. 15 Ahmadu Bello Way, Kano State, Nigeria'
      },
      notes: 'Kitchen sink repair needed',
      createdAt: '2024-12-20T10:00:00Z'
    },
    {
      id: 'BK-2024-002',
      serviceId: 'S3',
      serviceName: 'Home Deep Cleaning Service',
      vendorId: 2,
      vendorName: 'Kaduna Food Hub',
      vendorPhone: '+234 806 234 5678',
      price: 15000,
      priceUnit: 'session',
      date: '2024-12-26',
      time: '9:00 AM',
      status: 'Pending',
      customerInfo: {
        name: 'Fatima Usman',
        phone: '+234 806 234 5678',
        address: 'Plot 42 Independence Avenue, Abuja FCT, Nigeria'
      },
      notes: 'Need deep cleaning for 3-bedroom apartment',
      createdAt: '2024-12-21T14:30:00Z'
    }
  ];

  // Mock orders data
  const mockOrders = [
    {
      id: 'ORD-2024-001',
      date: 'Dec 20, 2024',
      status: 'Delivered',
      total: 7500,
      subtotal: 6500,
      shipping: 1000,
      estimatedDelivery: 'Dec 22, 2024',
      deliveredDate: 'Dec 22, 2024',
      shippingAddress: 'No. 15 Ahmadu Bello Way, Kano State, Nigeria',
      shippingInfo: {
        fullName: 'Ahmad Ibrahim',
        phone: '+234 803 123 4567',
        notes: 'Please call before delivery'
      },
      trackingNumber: 'TRK123456789',
      items: [
        {
          id: '1',
          name: 'Traditional Kano Cap',
          price: 2500,
          quantity: 2,
          image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300',
          vendorId: 1,
          rating: 4.8
        },
        {
          id: '5',
          name: 'Shea Butter Products',
          price: 1500,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
          vendorId: 5,
          rating: 4.9
        }
      ]
    },
    {
      id: 'ORD-2024-002',
      date: 'Dec 18, 2024',
      status: 'Shipped',
      total: 4800,
      subtotal: 3800,
      shipping: 1000,
      estimatedDelivery: 'Dec 25, 2024',
      shippedDate: 'Dec 20, 2024',
      shippingAddress: 'Plot 42 Independence Avenue, Abuja FCT, Nigeria',
      shippingInfo: {
        fullName: 'Fatima Usman',
        phone: '+234 806 234 5678'
      },
      trackingNumber: 'TRK987654321',
      items: [
        {
          id: '3',
          name: 'Ankara Fabric Design',
          price: 3200,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1594736797933-d0b22d3b7974?w=300',
          vendorId: 3
        },
        {
          id: '2',
          name: 'Fresh Suya Spice',
          price: 800,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
          vendorId: 2
        }
      ]
    },
    {
      id: 'ORD-2024-003',
      date: 'Dec 21, 2024',
      status: 'Processing',
      total: 7000,
      subtotal: 6000,
      shipping: 1000,
      estimatedDelivery: 'Dec 28, 2024',
      shippingAddress: 'No. 8 Yakubu Gowon Road, Kaduna State, Nigeria',
      shippingInfo: {
        fullName: 'Ibrahim Musa',
        phone: '+234 813 456 7890',
        notes: 'Handle with care - fragile items'
      },
      items: [
        {
          id: '4',
          name: 'Smartphone Repair Service',
          price: 5000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300',
          vendorId: 4
        },
        {
          id: '6',
          name: 'Local Honey',
          price: 2000,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300',
          vendorId: 2
        }
      ]
    }
  ];

  // Initialize orders and bookings
  useEffect(() => {
    if (isAuthenticated && orders.length === 0) {
      setOrders(mockOrders);
    }
    if (isAuthenticated && bookings.length === 0) {
      setBookings(mockBookings);
    }
  }, [isAuthenticated]);

  // Auto-delete expired ads
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setAds(prev => prev.filter(ad => new Date(ad.expiresAt) > now));
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  // Mock some initial ads and sponsored posts for demo
  useEffect(() => {
    // Add some demo ads
    const demoAds = [
      {
        id: 'demo-ad-1',
        title: 'New Year Special Offers',
        description: 'Amazing discounts on traditional crafts this January!',
        image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=300&fit=crop',
        category: 'fashion',
        priority: 'high',
        status: 'active',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(), // 20 hours from now
        impressions: 1240,
        clicks: 89
      },
      {
        id: 'demo-ad-2',
        title: 'Fresh Local Produce',
        description: 'Farm-fresh vegetables and fruits delivered daily',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
        category: 'food',
        priority: 'normal',
        status: 'active',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        expiresAt: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(), // 18 hours from now
        impressions: 890,
        clicks: 45
      }
    ];

    // Add some demo sponsored posts
    const demoSponsored = [
      {
        id: 'demo-sponsored-1',
        postId: '2', // Fresh Suya Spice
        title: 'Fresh Suya Spice',
        vendor: 'Kaduna Food Hub',
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
        sponsoredAt: new Date().toISOString(),
        priority: 'high',
        budget: 15000,
        impressions: 2340,
        clicks: 156
      },
      {
        id: 'demo-sponsored-2',
        postId: '5', // Shea Butter Products
        title: 'Shea Butter Products',
        vendor: 'Northern Beauty Products',
        image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
        sponsoredAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        priority: 'normal',
        budget: 10000,
        impressions: 1890,
        clicks: 123
      }
    ];

    setAds(demoAds);
    setSponsoredPosts(demoSponsored);
  }, []);

  // Raw products data - moved to state for stock management
  const [rawProducts, setRawProducts] = useState([
    {
      id: '1',
      name: 'Traditional Kano Cap',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=300',
      category: 'Fashion',
      location: 'Kano',
      vendorId: 1,
      description: 'Authentic traditional cap from Kano craftsmen',
      rating: 4.8,
      reviews: 24,
      inStock: true
    },
    {
      id: '2',
      name: 'Fresh Suya Spice',
      price: 800,
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300',
      category: 'Food',
      location: 'Kaduna',
      vendorId: 2,
      description: 'Premium suya spice blend from Kaduna',
      rating: 4.9,
      reviews: 156,
      inStock: true
    },
    {
      id: '3',
      name: 'Ankara Fabric Design',
      price: 3200,
      image: 'https://images.unsplash.com/photo-1594736797933-d0b22d3b7974?w=300',
      category: 'Fashion',
      location: 'Abuja',
      vendorId: 3,
      description: 'Beautiful ankara fabric with unique patterns',
      rating: 4.7,
      reviews: 89,
      inStock: true
    },
    {
      id: '4',
      name: 'Smartphone Repair Service',
      price: 5000,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300',
      category: 'Tech',
      location: 'Katsina',
      vendorId: 4,
      description: 'Professional smartphone repair and maintenance',
      rating: 4.6,
      reviews: 67,
      inStock: true
    },
    {
      id: '5',
      name: 'Shea Butter Products',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=300',
      category: 'Beauty',
      location: 'Kano',
      vendorId: 5,
      description: 'Pure organic shea butter from northern Nigeria',
      rating: 4.9,
      reviews: 203,
      inStock: true
    },
    {
      id: '6',
      name: 'Local Honey',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300',
      category: 'Food',
      location: 'Kaduna',
      vendorId: 2,
      description: 'Fresh local honey from Kaduna beekeepers',
      rating: 4.8,
      reviews: 134,
      inStock: true
    }
  ]);

  // Transform products to include vendor information
  const products = rawProducts.map(product => {
    const vendor = vendors.find(v => v.id === product.vendorId);
    return {
      ...product,
      vendor: vendor ? {
        name: vendor.name,
        avatar: vendor.avatar,
        location: vendor.location,
        rating: vendor.rating
      } : {
        name: 'Unknown Vendor',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        location: product.location || 'Unknown',
        rating: 0
      }
    };
  });

  // Helper function to add sponsored status to items
  const addSponsoredStatus = (items, type) => {
    return items.map(item => {
      const sponsored = sponsoredPosts.find(sp => sp.postId === item.id);
      return {
        ...item,
        isSponsored: !!sponsored,
        sponsoredPriority: sponsored?.priority || 'normal',
        sponsoredAt: sponsored?.sponsoredAt,
        sponsoredBudget: sponsored?.budget,
        sponsoredImpressions: sponsored?.impressions || 0,
        sponsoredClicks: sponsored?.clicks || 0
      };
    });
  };

  // Helper function to sort items with sponsored first
  const sortWithSponsoredPriority = (items) => {
    return items.sort((a, b) => {
      // Sponsored items always come first
      if (a.isSponsored && !b.isSponsored) return -1;
      if (!a.isSponsored && b.isSponsored) return 1;
      
      // If both are sponsored, sort by priority
      if (a.isSponsored && b.isSponsored) {
        const priorityOrder = { urgent: 4, high: 3, normal: 2, low: 1 };
        const aPriority = priorityOrder[a.sponsoredPriority] || 2;
        const bPriority = priorityOrder[b.sponsoredPriority] || 2;
        
        if (aPriority !== bPriority) return bPriority - aPriority;
        
        // Then by performance (CTR)
        const aCTR = a.sponsoredImpressions > 0 ? (a.sponsoredClicks / a.sponsoredImpressions) : 0;
        const bCTR = b.sponsoredImpressions > 0 ? (b.sponsoredClicks / b.sponsoredImpressions) : 0;
        return bCTR - aCTR;
      }
      
      // For non-sponsored items, maintain original order (by rating or other criteria)
      return (b.rating || 0) - (a.rating || 0);
    });
  };

  const rawFilteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || product.location === selectedLocation;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const rawFilteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || service.location === selectedLocation;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  // Add sponsored status and sort with priority
  const filteredProducts = sortWithSponsoredPriority(addSponsoredStatus(rawFilteredProducts, 'product'));
  const filteredServices = sortWithSponsoredPriority(addSponsoredStatus(rawFilteredServices, 'service'));

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    // Show add to cart popup
    setAddedProduct(product);
    setShowAddToCartPopup(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === productId 
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleOrderComplete = (orderData) => {
    // Generate order ID
    const orderId = `ORD-2024-${String(orders.length + 1).padStart(3, '0')}`;
    
    // Create new order
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      status: 'Processing',
      total: orderData.total,
      subtotal: orderData.subtotal,
      shipping: orderData.shipping,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      shippingAddress: `${orderData.shippingInfo.address}, ${orderData.shippingInfo.city}`,
      shippingInfo: orderData.shippingInfo,
      items: cartItems.map(item => ({
        ...item,
        vendorId: item.vendorId || products.find(p => p.id === item.id)?.vendorId
      }))
    };

    // Add to orders
    setOrders(prev => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    
    // Clear cart
    setCartItems([]);
    
    // Show confirmation popup
    setShowOrderConfirmation(true);
  };

  const handleBookingComplete = (bookingData) => {
    // Add vendor information to booking
    const service = services.find(s => s.id === bookingData.serviceId);
    const vendor = vendors.find(v => v.id === bookingData.vendorId);
    
    const completeBooking = {
      ...bookingData,
      vendorPhone: vendor?.phone || vendor?.whatsapp,
      createdAt: new Date().toISOString()
    };

    // Add to bookings
    setBookings(prev => [completeBooking, ...prev]);
    setCurrentBooking(completeBooking);
    
    // Show confirmation popup
    setShowBookingConfirmation(true);
  };

  // Stock management function
  const handleStockToggle = (productId, newStockStatus) => {
    setRawProducts(prev => 
      prev.map(product => 
        product.id === productId 
          ? { ...product, inStock: newStockStatus }
          : product
      )
    );
  };

  // Booking status update function for vendors
  const handleUpdateBookingStatus = (bookingId, newStatus) => {
    setBookings(prev =>
      prev.map(booking =>
        booking.id === bookingId
          ? { ...booking, status: newStatus }
          : booking
      )
    );
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="bg-gray-50 min-h-screen">
            <TopPicks ads={ads} sponsoredPosts={sponsoredPosts} />
            <ContentToggle activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex gap-8">
                <aside className="w-64 hidden lg:block">
                  <FilterSidebar
                    categories={activeTab === 'products' ? productCategories : serviceCategories}
                    locations={locations}
                    selectedCategory={selectedCategory}
                    selectedLocation={selectedLocation}
                    onCategoryChange={setSelectedCategory}
                    onLocationChange={setSelectedLocation}
                  />
                </aside>
                <main className="flex-1 min-w-0">
                  {activeTab === 'products' ? (
                    <ProductGrid
                      products={filteredProducts}
                      onViewProduct={(productId) => {
                        const product = products.find(p => p.id === productId);
                        setSelectedProduct(product);
                        setCurrentPage('product');
                      }}
                      onAddToCart={addToCart}
                    />
                  ) : (
                    <ServiceGrid
                      services={filteredServices}
                      onViewService={(serviceId) => {
                        const service = services.find(s => s.id === serviceId);
                        setSelectedService(service);
                        setCurrentPage('service');
                      }}
                      onBookService={(service) => {
                        setSelectedService(service);
                        setCurrentPage('service');
                      }}
                    />
                  )}
                </main>
              </div>
            </div>
          </div>
        );
      case 'product':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <ProductDetail
                product={selectedProduct}
                vendor={vendors.find(v => v.id === selectedProduct?.vendorId)}
                onAddToCart={addToCart}
                onBackClick={() => setCurrentPage('home')}
                onVendorClick={(vendor) => {
                  setSelectedVendor(vendor);
                  setCurrentPage('vendor');
                }}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </div>
        );
      case 'service':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <ServiceDetail
                service={selectedService}
                vendor={vendors.find(v => v.id === selectedService?.vendorId)}
                onBackClick={() => setCurrentPage('home')}
                onVendorClick={(vendor) => {
                  setSelectedVendor(vendor);
                  setCurrentPage('vendor');
                }}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </div>
        );
      case 'vendor':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <VendorProfile
                vendor={selectedVendor}
                products={rawProducts.filter(p => p.vendorId === selectedVendor?.id)}
                onBackClick={() => setCurrentPage('home')}
                onProductClick={(product) => {
                  setSelectedProduct(product);
                  setCurrentPage('product');
                }}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Profile
                user={currentUser}
                userType={userType}
                onSwitchToDashboard={() => setCurrentPage('vendor-dashboard')}
                onLogout={() => {
                  setIsAuthenticated(false);
                  setCurrentUser(null);
                  setUserType('buyer');
                  setCurrentPage('home');
                }}
                profileUpdateRequests={profileUpdateRequests}
                onSubmitProfileUpdate={(updateRequest) => {
                  setProfileUpdateRequests(prev => [updateRequest, ...prev]);
                }}
                onUpdateUser={(updatedUserData) => {
                  setCurrentUser(prev => ({ ...prev, ...updatedUserData }));
                }}
              />
            </div>
          </div>
        );
      case 'checkout':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Checkout
                cartItems={cartItems}
                onUpdateQuantity={updateCartQuantity}
                onRemoveItem={removeFromCart}
                onBackClick={() => setCurrentPage('home')}
                onOrderComplete={handleOrderComplete}
              />
            </div>
          </div>
        );
      case 'order-tracking':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <OrderTracking
                orders={orders}
                onBackClick={() => setCurrentPage('home')}
                onOrderSelect={(order) => {
                  setSelectedOrder(order);
                  setCurrentPage('order-details');
                }}
                onTrackPackage={(order) => {
                  setTrackingOrder(order);
                  setCurrentPage('package-tracking');
                }}
              />
            </div>
          </div>
        );
      case 'order-details':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <OrderDetails
                order={selectedOrder}
                vendors={vendors}
                onBackClick={() => setCurrentPage('order-tracking')}
                onTrackPackage={(order) => {
                  setTrackingOrder(order);
                  setCurrentPage('package-tracking');
                }}
              />
            </div>
          </div>
        );
      case 'package-tracking':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <PackageTracking
                orders={orders}
                preSelectedOrder={trackingOrder}
                onBackClick={() => setCurrentPage('order-tracking')}
              />
            </div>
          </div>
        );
      case 'booking-tracking':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <BookingTracking
                bookings={bookings}
                onBackClick={() => setCurrentPage('home')}
                onDashboardClick={() => setCurrentPage('vendor-dashboard')}
                onBookingSelect={(booking) => {
                  setSelectedBooking(booking);
                  // Could add booking details page here if needed
                }}
                userType={userType}
              />
            </div>
          </div>
        );
      case 'vendor-registration':
        return (
          <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <VendorRegistration
                onBackClick={() => setCurrentPage('home')}
                onRegistrationComplete={() => {
                  setUserType('vendor');
                  setCurrentPage('vendor-dashboard');
                }}
              />
            </div>
          </div>
        );
// Sponsored listings page removed - sponsored content now integrated into main grids
      case 'vendor-dashboard':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <VendorDashboard
                vendor={currentUser}
                products={rawProducts.filter(p => p.vendorId === currentUser?.id)}
                onStockToggle={handleStockToggle}
                bookings={bookings.filter(b => b.vendorId === currentUser?.id)}
                onUpdateBookingStatus={handleUpdateBookingStatus}
                onRequestSponsorship={(request) => {
                  setSponsorshipRequests(prev => [request, ...prev]);
                }}
              />
            </div>
          </div>
        );
      case 'admin-dashboard':
        return (
          <AdminDashboard
            onBackClick={() => setCurrentPage('home')}
            ads={ads}
            setAds={setAds}
            sponsoredPosts={sponsoredPosts}
            setSponsoredPosts={setSponsoredPosts}
            sponsorshipRequests={sponsorshipRequests}
            setSponsorshipRequests={setSponsorshipRequests}
            profileUpdateRequests={profileUpdateRequests}
            setProfileUpdateRequests={setProfileUpdateRequests}
          />
        );
      default:
        return (
          <div className="bg-gray-50 min-h-screen">
            <TopPicks ads={ads} sponsoredPosts={sponsoredPosts} />
            <ContentToggle activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex gap-8">
                <aside className="w-64 hidden lg:block">
                  <FilterSidebar
                    categories={activeTab === 'products' ? productCategories : serviceCategories}
                    locations={locations}
                    selectedCategory={selectedCategory}
                    selectedLocation={selectedLocation}
                    onCategoryChange={setSelectedCategory}
                    onLocationChange={setSelectedLocation}
                  />
                </aside>
                <main className="flex-1 min-w-0">
                  {activeTab === 'products' ? (
                    <ProductGrid
                      products={filteredProducts}
                      onViewProduct={(productId) => {
                        const product = products.find(p => p.id === productId);
                        setSelectedProduct(product);
                        setCurrentPage('product');
                      }}
                      onAddToCart={addToCart}
                    />
                  ) : (
                    <ServiceGrid
                      services={filteredServices}
                      onViewService={(serviceId) => {
                        const service = services.find(s => s.id === serviceId);
                        setSelectedService(service);
                        setCurrentPage('service');
                      }}
                      onBookService={(service) => {
                        setSelectedService(service);
                        setCurrentPage('service');
                      }}
                    />
                  )}
                </main>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header
        cartItems={cartItems}
        isAuthenticated={isAuthenticated}
        currentUser={currentUser}
        userType={userType}
        currentPage={currentPage}
        onAuthChange={(isAuth) => {
          setIsAuthenticated(isAuth);
          if (!isAuth) {
            setUserType('buyer'); // Reset to buyer when logging out
          }
        }}
        onUserChange={(user) => {
          setCurrentUser(user);
          if (user && user.type) {
            setUserType(user.type); // Set userType from user data
            // Redirect sellers and "both" users to dashboard after login
            if (user.type === 'vendor' || (user.permissions && user.permissions.includes('sell'))) {
              setCurrentPage('vendor-dashboard');
            }
          }
        }}
        onCartClick={() => setCurrentPage('checkout')}
        onProfileClick={() => setCurrentPage('profile')}
        onHomeClick={() => setCurrentPage('home')}
        onVendorRegistrationClick={() => setCurrentPage('vendor-registration')}
        onVendorDashboardClick={() => setCurrentPage('vendor-dashboard')}
        onOrderTrackingClick={() => setCurrentPage('order-tracking')}
        onBookingTrackingClick={() => setCurrentPage('booking-tracking')}
        onPackageTrackingClick={() => {
          setTrackingOrder(null);
          setCurrentPage('package-tracking');
        }}
        onAdminDashboardClick={() => setCurrentPage('admin-dashboard')}
// onSponsoredListingsClick removed
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>
        {renderPage()}
      </main>
      <Footer />
      
      {/* Order Confirmation Popup */}
      <OrderConfirmation
        isOpen={showOrderConfirmation}
        onClose={() => setShowOrderConfirmation(false)}
        orderDetails={currentOrder}
        onTrackOrder={() => {
          setShowOrderConfirmation(false);
          setTrackingOrder(currentOrder);
          setCurrentPage('package-tracking');
        }}
      />

      {/* Booking Confirmation Popup */}
      <BookingConfirmation
        isOpen={showBookingConfirmation}
        onClose={() => setShowBookingConfirmation(false)}
        bookingDetails={currentBooking}
        onViewBookings={() => {
          setShowBookingConfirmation(false);
          setCurrentPage('booking-tracking');
        }}
      />

      {/* Add to Cart Popup */}
      <AddToCartPopup
        isOpen={showAddToCartPopup}
        onClose={() => setShowAddToCartPopup(false)}
        product={addedProduct}
        onViewCart={() => setCurrentPage('checkout')}
        onContinueShopping={() => {
          // Stay on current page
        }}
      />
    </div>
  );
}