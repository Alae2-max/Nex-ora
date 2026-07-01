import { AppLayout } from "@/components/layout/AppLayout";
import { products } from "@/data/mockData";
import { ShoppingBag, Star, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Marketplace() {
  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto py-8 px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold flex items-center gap-3 mb-2">
              <ShoppingBag className="w-8 h-8 text-primary" /> Aura Market
            </h1>
            <p className="text-muted-foreground">Discover curated products from creators.</p>
          </div>
          <Button variant="outline" className="gap-2 rounded-full self-start md:self-auto">
            <Filter className="w-4 h-4" /> Filters
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-card rounded-2xl border border-border/50 overflow-hidden group cursor-pointer hover:border-primary/50 transition">
              <div className="aspect-square bg-muted relative overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-white text-xs font-bold">
                  ${product.price}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm md:text-base mb-1 truncate">{product.name}</h3>
                <div className="flex items-center gap-1 text-xs text-amber-500 mb-3">
                  <Star className="w-3 h-3 fill-amber-500" /> {product.rating}
                </div>
                <Button className="w-full h-8 text-xs rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition">
                  Buy Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
