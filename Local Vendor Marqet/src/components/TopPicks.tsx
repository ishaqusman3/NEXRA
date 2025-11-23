import React from 'react';
import { Badge } from './ui/badge';

export function TopPicks({ ads = [], sponsoredPosts = [] }) {
  // Default images as fallback
  const defaultImages = [
    {
      id: 'default-1',
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=300&fit=crop',
      title: 'Traditional Crafts',
      type: 'default'
    },
    {
      id: 'default-2',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop',
      title: 'Local Foods',
      type: 'default'
    },
    {
      id: 'default-3',
      image: 'https://images.unsplash.com/photo-1594736797933-d0b22d3b7974?w=400&h=300&fit=crop',
      title: 'Fashion & Style',
      type: 'default'
    },
    {
      id: 'default-4',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop',
      title: 'Beauty Products',
      type: 'default'
    },
    {
      id: 'default-5',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
      title: 'Tech Services',
      type: 'default'
    },
    {
      id: 'default-6',
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=300&fit=crop',
      title: 'Farm Products',
      type: 'default'
    },
    {
      id: 'default-7',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      title: 'Local Markets',
      type: 'default'
    },
    {
      id: 'default-8',
      image: 'https://images.unsplash.com/photo-1495147334217-fcb3445babd5?w=400&h=300&fit=crop',
      title: 'Fresh Produce',
      type: 'default'
    }
  ];

  // Filter active ads that haven't expired
  const activeAds = ads.filter(ad => 
    ad.status === 'active' && 
    new Date(ad.expiresAt) > new Date()
  );

  // Create sponsored items from sponsored posts
  const sponsoredItems = sponsoredPosts.map(sponsored => ({
    id: `sponsored-${sponsored.id}`,
    image: sponsored.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    title: sponsored.title,
    type: 'sponsored',
    link: sponsored.link,
    vendor: sponsored.vendor
  }));

  // Create ad items
  const adItems = activeAds.map(ad => ({
    id: `ad-${ad.id}`,
    image: ad.image,
    title: ad.title,
    description: ad.description,
    type: 'ad',
    link: ad.link,
    priority: ad.priority
  }));

  // Combine all items with priority sorting
  const allItems = [...sponsoredItems, ...adItems, ...defaultImages]
    .sort((a, b) => {
      // Sponsored items first
      if (a.type === 'sponsored' && b.type !== 'sponsored') return -1;
      if (b.type === 'sponsored' && a.type !== 'sponsored') return 1;
      
      // Then high priority ads
      if (a.type === 'ad' && b.type === 'ad') {
        const priorityOrder = { urgent: 4, high: 3, normal: 2, low: 1 };
        return (priorityOrder[b.priority] || 2) - (priorityOrder[a.priority] || 2);
      }
      
      // Ads before default items
      if (a.type === 'ad' && b.type === 'default') return -1;
      if (b.type === 'ad' && a.type === 'default') return 1;
      
      return 0;
    });

  // Take first 12 items for display (will be duplicated for seamless scroll)
  const topPickImages = allItems.slice(0, 12);

  return (
    <section className="bg-white py-6 md:py-12 border-b">
      <div className="max-w-7xl mx-auto px-2 md:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-8 px-2 md:px-0">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Top Picks from Northern Nigeria</h2>
          <p className="text-gray-600 text-sm md:text-base">Discover the best products and services from local vendors</p>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll space-x-4 md:space-x-6">
            {/* First set of images */}
            {topPickImages.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 relative group cursor-pointer w-60 h-40 md:w-80 md:h-48"
                onClick={() => {
                  if (item.link) {
                    window.open(item.link, '_blank');
                  }
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl md:rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-300"
                />
                
                {/* Sponsored/Ad badges */}
                {item.type === 'sponsored' && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-yellow-500 text-white text-xs">
                      Sponsored
                    </Badge>
                  </div>
                )}
                {item.type === 'ad' && item.priority === 'urgent' && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-red-500 text-white text-xs">
                      Featured
                    </Badge>
                  </div>
                )}
                {item.type === 'ad' && item.priority === 'high' && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-blue-500 text-white text-xs">
                      Priority
                    </Badge>
                  </div>
                )}

                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl md:rounded-lg flex items-end">
                  <div className="p-3 md:p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-base md:text-lg font-semibold">{item.title}</h3>
                    {item.description && (
                      <p className="text-xs md:text-sm text-gray-200 mt-1 line-clamp-2">{item.description}</p>
                    )}
                    {item.vendor && (
                      <p className="text-xs text-gray-300 mt-1">by {item.vendor}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Duplicate set for seamless scrolling */}
            {topPickImages.map((item) => (
              <div
                key={`duplicate-${item.id}`}
                className="flex-shrink-0 relative group cursor-pointer w-60 h-40 md:w-80 md:h-48"
                onClick={() => {
                  if (item.link) {
                    window.open(item.link, '_blank');
                  }
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl md:rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-300"
                />
                
                {/* Sponsored/Ad badges */}
                {item.type === 'sponsored' && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-yellow-500 text-white text-xs">
                      Sponsored
                    </Badge>
                  </div>
                )}
                {item.type === 'ad' && item.priority === 'urgent' && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-red-500 text-white text-xs">
                      Featured
                    </Badge>
                  </div>
                )}
                {item.type === 'ad' && item.priority === 'high' && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-blue-500 text-white text-xs">
                      Priority
                    </Badge>
                  </div>
                )}

                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl md:rounded-lg flex items-end">
                  <div className="p-3 md:p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-base md:text-lg font-semibold">{item.title}</h3>
                    {item.description && (
                      <p className="text-xs md:text-sm text-gray-200 mt-1 line-clamp-2">{item.description}</p>
                    )}
                    {item.vendor && (
                      <p className="text-xs text-gray-300 mt-1">by {item.vendor}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </section>
  );
}