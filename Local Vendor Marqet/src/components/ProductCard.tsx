import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Star } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  vendor: {
    name: string;
    avatar: string;
    location: string;
    rating: number;
  };
  inStock: boolean;
  isSponsored?: boolean;
  sponsoredPriority?: 'urgent' | 'high' | 'normal' | 'low';
  sponsoredAt?: string;
  sponsoredBudget?: number;
  sponsoredImpressions?: number;
  sponsoredClicks?: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewProduct?: (productId: string) => void;
  showViewButton?: boolean;
}

export function ProductCard({ product, onAddToCart, onViewProduct, showViewButton = true }: ProductCardProps) {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-500 text-white text-xs">Featured</Badge>;
      case 'high':
        return <Badge className="bg-blue-500 text-white text-xs">Priority</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className={`h-full flex flex-col hover:shadow-lg transition-all duration-300 md:hover:scale-105 ${
      product.isSponsored ? 'border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50' : ''
    } md:rounded-lg rounded-2xl overflow-hidden`}>
      <div className="relative cursor-pointer" onClick={() => onViewProduct?.(product.id)}>
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover md:rounded-t-lg rounded-t-2xl"
        />
        
        {/* Stock Status Badge */}
        <Badge 
          variant={product.inStock ? "default" : "secondary"} 
          className="absolute top-2 right-2"
        >
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </Badge>

        {/* Sponsored Badges */}
        {product.isSponsored && (
          <div className="absolute top-2 left-2 space-y-1">
            <Badge className="bg-yellow-500 text-white text-xs">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Sponsored
            </Badge>
            {getPriorityBadge(product.sponsoredPriority)}
          </div>
        )}
      </div>
      
      <CardContent className="flex-1 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline">{product.category}</Badge>
            <span className="font-semibold">₦{product.price.toLocaleString()}</span>
          </div>
          
          <h3 className="font-semibold line-clamp-2 cursor-pointer hover:text-primary" 
              onClick={() => onViewProduct?.(product.id)}>
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          
          {/* Vendor Info */}
          <div className="flex items-center space-x-2 pt-2 border-t">
            <Avatar className="h-6 w-6">
              <AvatarImage src={product.vendor.avatar} alt={product.vendor.name} />
              <AvatarFallback>{product.vendor.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{product.vendor.name}</p>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span className="truncate">{product.vendor.location}</span>
                <Star className="h-3 w-3 fill-current" />
                <span>{product.vendor.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex flex-col space-y-2">
        {showViewButton && (
          <Button 
            variant="outline" 
            className="w-full md:rounded-md rounded-xl h-10 md:h-9" 
            onClick={() => onViewProduct?.(product.id)}
          >
            View Details
          </Button>
        )}
        <Button 
          className="w-full md:rounded-md rounded-xl h-10 md:h-9" 
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </CardFooter>
    </Card>
  );
}