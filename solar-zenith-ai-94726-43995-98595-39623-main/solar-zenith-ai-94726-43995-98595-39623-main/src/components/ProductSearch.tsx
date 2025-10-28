import { useState } from "react";
import { Search, ShoppingCart, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";

export const ProductSearch = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [products, setProducts] = useState<any[]>([]);

  const searchProducts = async () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter a search term");
      return;
    }

    setIsSearching(true);
    try {
      const { data, error } = await supabase.functions.invoke('search-products', {
        body: { query: searchQuery }
      });

      if (error) throw error;

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setProducts(data.products || []);
      if (data.products?.length === 0) {
        toast.info("No products found. Try different keywords.");
      }
    } catch (error: any) {
      console.error('Search error:', error);
      toast.error("Failed to search products. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isSearching) {
      searchProducts();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="default"
          size="lg"
          className="fixed bottom-24 right-6 z-40 rounded-full shadow-[0_0_30px_rgba(0,255,255,0.5)] bg-gradient-to-r from-primary to-primary-dark hover:shadow-[0_0_40px_rgba(0,255,255,0.7)] animate-fade-in hover-scale transition-all duration-300"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          {t('button.searchProducts')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto animate-scale-in backdrop-blur-sm bg-background/95">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {t('search.title')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="flex gap-2">
            <Input
              placeholder={t('search.placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button onClick={searchProducts} disabled={isSearching}>
              {isSearching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>

          {isSearching && (
            <div className="flex items-center justify-center py-12 animate-pulse">
              <div className="text-center">
                <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
                <p className="text-muted-foreground">{t('search.searching')}</p>
              </div>
            </div>
          )}

          {!isSearching && products.length > 0 && (
            <div className="grid gap-4 animate-fade-in">
              {products.map((product, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition-all duration-300 hover-scale border-primary/20"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          {product.name}
                        </CardTitle>
                        <CardDescription className="mt-2 line-clamp-2">
                          {product.description}
                        </CardDescription>
                      </div>
                      {product.retailer && (
                        <Badge 
                          variant="outline" 
                          className="ml-2 bg-primary/10 border-primary/30 text-primary shrink-0"
                        >
                          {product.retailer}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <div className="space-y-1">
                        {product.price && (
                          <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                        )}
                        {product.rating && (
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <span className="text-yellow-500">★</span> {product.rating}
                          </p>
                        )}
                      </div>
                      {product.link && (
                        <Button 
                          asChild 
                          size="lg"
                          className="bg-gradient-to-r from-primary to-primary-dark hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300"
                        >
                          <a 
                            href={product.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            {t('button.viewProduct')} <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!isSearching && products.length === 0 && searchQuery && (
            <div className="text-center py-12 text-muted-foreground animate-fade-in">
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>{t('search.noResults')}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
