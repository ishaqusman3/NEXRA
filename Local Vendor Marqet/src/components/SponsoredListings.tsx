// This component has been deprecated - sponsored content is now integrated directly into ProductGrid and ServiceGrid
// with priority placement in the main listings

export function SponsoredListings({ sponsoredPosts = [], products = [], services = [], onBackClick, onItemClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  // Combine sponsored products and services with their details
  const sponsoredItems = sponsoredPosts.map(sponsored => {
    // Find the original product or service
    const product = products.find(p => p.id === sponsored.postId);
    const service = services.find(s => s.id === sponsored.postId);
    const item = product || service;
    
    if (!item) return null;

    return {
      ...item,
      ...sponsored,
      type: product ? 'product' : 'service',
      isSponsored: true,
      sponsoredAt: sponsored.sponsoredAt,
      sponsoredPriority: sponsored.priority,
      sponsoredBudget: sponsored.budget,
      sponsoredImpressions: sponsored.impressions,
      sponsoredClicks: sponsored.clicks
    };
  }).filter(Boolean);

  // Filter items based on search and filters
  const filteredItems = sponsoredItems.filter(item => {
    const matchesSearch = !searchQuery || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vendor?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  // Sort by priority and performance
  const sortedItems = filteredItems.sort((a, b) => {
    // Priority order: urgent > high > normal > low
    const priorityOrder = { urgent: 4, high: 3, normal: 2, low: 1 };
    const aPriority = priorityOrder[a.sponsoredPriority] || 2;
    const bPriority = priorityOrder[b.sponsoredPriority] || 2;
    
    if (aPriority !== bPriority) return bPriority - aPriority;
    
    // Then by performance (CTR)
    const aCTR = a.sponsoredImpressions > 0 ? (a.sponsoredClicks / a.sponsoredImpressions) : 0;
    const bCTR = b.sponsoredImpressions > 0 ? (b.sponsoredClicks / b.sponsoredImpressions) : 0;
    
    return bCTR - aCTR;
  });

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-100 text-red-800">Urgent</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800">High Priority</Badge>;
      case 'normal':
        return <Badge className="bg-blue-100 text-blue-800">Normal</Badge>;
      case 'low':
        return <Badge className="bg-gray-100 text-gray-800">Low Priority</Badge>;
      default:
        return null;
    }
  };

  const getUniqueCategories = () => {
    const categories = new Set();
    sponsoredItems.forEach(item => {
      if (item.category) categories.add(item.category);
    });
    return Array.from(categories);
  };

  const ItemCard = ({ item }) => {
    const ctr = item.sponsoredImpressions > 0 ? 
      ((item.sponsoredClicks / item.sponsoredImpressions) * 100).toFixed(1) : '0.0';

    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="relative">
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-2 left-2">
            <Badge className="bg-yellow-500 text-white">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Sponsored
            </Badge>
          </div>
          <div className="absolute top-2 right-2">
            {getPriorityBadge(item.sponsoredPriority)}
          </div>
          <div className="absolute bottom-2 left-2">
            <Badge variant="outline" className="bg-white/80 backdrop-blur-sm">
              {item.type === 'product' ? 'Product' : 'Service'}
            </Badge>
          </div>
        </div>
        
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
            <div className="text-right ml-2">
              <p className="text-lg font-bold text-green-600">
                ₦{item.price.toLocaleString()}
                {item.priceUnit && <span className="text-sm font-normal text-gray-500">/{item.priceUnit}</span>}
              </p>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
          
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              {item.vendor?.avatar && (
                <img 
                  src={item.vendor.avatar} 
                  alt={item.vendor.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              )}
              <span className="text-sm text-gray-600">{item.vendor?.name || 'Unknown Vendor'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-yellow-500">★</span>
              <span className="text-sm text-gray-600">{item.rating || 'New'}</span>
            </div>
          </div>

          {/* Sponsored Performance Metrics */}
          <div className="bg-yellow-100 rounded-lg p-3 mb-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-xs text-gray-600">Impressions</p>
                <p className="font-semibold text-sm">{item.sponsoredImpressions.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Clicks</p>
                <p className="font-semibold text-sm">{item.sponsoredClicks.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">CTR</p>
                <p className="font-semibold text-sm">{ctr}%</p>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button 
              className="flex-1" 
              onClick={() => onItemClick && onItemClick(item)}
            >
              View Details
            </Button>
            <Button variant="outline" size="icon">
              <TrendingUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const ListView = ({ items }) => (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id} className="p-4 border-2 border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50">
          <div className="flex items-center space-x-4">
            <ImageWithFallback
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">{item.name}</h3>
                  <Badge className="bg-yellow-500 text-white text-xs">
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    Sponsored
                  </Badge>
                  {getPriorityBadge(item.sponsoredPriority)}
                </div>
                <p className="text-lg font-bold text-green-600">
                  ₦{item.price.toLocaleString()}
                  {item.priceUnit && <span className="text-sm font-normal text-gray-500">/{item.priceUnit}</span>}
                </p>
              </div>
              
              <p className="text-gray-600 text-sm mb-2 line-clamp-1">{item.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{item.vendor?.name || 'Unknown Vendor'}</span>
                  <span>★ {item.rating || 'New'}</span>
                  <span>{item.sponsoredImpressions.toLocaleString()} impressions</span>
                </div>
                <Button size="sm" onClick={() => onItemClick && onItemClick(item)}>
                  View Details
                </Button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBackClick}
          className="flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Marqet
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sponsored Listings</h1>
            <p className="text-gray-600">Premium products and services with priority placement</p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-yellow-100 text-yellow-800 text-lg px-3 py-1">
              <Star className="h-4 w-4 mr-1 fill-current" />
              {sortedItems.length} Sponsored Items
            </Badge>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search sponsored listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex space-x-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-32 border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="all">All Types</option>
              <option value="product">Products</option>
              <option value="service">Services</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-40 border border-gray-300 rounded-md px-3 py-2 bg-white"
            >
              <option value="all">All Categories</option>
              {getUniqueCategories().map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <div className="flex border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Results */}
      {sortedItems.length === 0 ? (
        <Card className="p-12 text-center">
          <Star className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No sponsored listings found</h3>
          <p className="text-gray-600 mb-6">
            {searchQuery || categoryFilter !== 'all' || typeFilter !== 'all'
              ? 'Try adjusting your search criteria.'
              : 'No items are currently sponsored.'}
          </p>
          {(searchQuery || categoryFilter !== 'all' || typeFilter !== 'all') && (
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setTypeFilter('all');
              }}
            >
              Clear Filters
            </Button>
          )}
        </Card>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <ListView items={sortedItems} />
      )}

      {/* Performance Summary */}
      {sortedItems.length > 0 && (
        <Card className="mt-8 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sponsored Performance Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {sortedItems.reduce((sum, item) => sum + item.sponsoredImpressions, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600">Total Impressions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {sortedItems.reduce((sum, item) => sum + item.sponsoredClicks, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600">Total Clicks</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {sortedItems.reduce((sum, item) => sum + item.sponsoredBudget, 0).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600">Total Budget (₦)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-600">
                {(sortedItems.reduce((sum, item) => sum + (item.sponsoredImpressions > 0 ? (item.sponsoredClicks / item.sponsoredImpressions) * 100 : 0), 0) / sortedItems.length).toFixed(1)}%
              </p>
              <p className="text-sm text-gray-600">Average CTR</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}