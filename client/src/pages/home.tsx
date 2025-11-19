
import { useQuery } from "@tanstack/react-query";
import { Category } from "@shared/schema";
import { ChevronDown, Book, AlertCircle, Lock } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AdminGuardDialog } from "@/components/admin-guard-dialog";
import { useState } from "react";

export default function Home() {
  const [, navigate] = useLocation();
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const [guardDialog, setGuardDialog] = useState<{
    isOpen: boolean;
    category: Category | null;
  }>({ isOpen: false, category: null });

  const scrollToCategories = () => {
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCategoryClick = (category: Category, e: React.MouseEvent) => {
    if (category.requiresAdmin) {
      e.preventDefault();
      setGuardDialog({ isOpen: true, category });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight"
            data-testid="text-hero-title"
          >
            Bienvenue dans votre dashboard
          </h1>
          <p 
            className="text-lg md:text-xl italic text-muted-foreground"
            data-testid="text-brand-signature"
          >
            by Quikmono
          </p>
        </div>
        
        <button
          onClick={scrollToCategories}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer animate-bounce"
          aria-label="Défiler vers les catégories"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </section>

      <section id="categories" className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
            Catégories
          </h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {[1, 2].map((i) => (
                <Card key={i} className="p-8 min-h-64 animate-pulse">
                  <div className="h-12 w-12 bg-muted rounded-lg mb-6"></div>
                  <div className="h-8 bg-muted rounded mb-4 w-3/4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-5/6"></div>
                </Card>
              ))}
            </div>
          ) : categories && categories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {categories.map((category, index) => (
                <Link 
                  key={category.id} 
                  href={`/category/${category.id}`}
                  data-testid={`link-category-${category.id}`}
                  onClick={(e) => handleCategoryClick(category, e)}
                >
                  <Card 
                    className={`p-8 min-h-64 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group relative ${
                      category.requiresAdmin ? 'border-destructive/20' : ''
                    }`}
                    data-testid={`card-category-${category.id}`}
                  >
                    {category.requiresAdmin && (
                      <div className="absolute top-4 right-4">
                        <Lock className="w-5 h-5 text-destructive" />
                      </div>
                    )}
                    
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-semibold text-xl shrink-0 ${
                        category.requiresAdmin 
                          ? 'bg-destructive/10 text-destructive' 
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {index + 1}
                      </div>
                      <Book className={`w-12 h-12 shrink-0 ${
                        category.requiresAdmin ? 'text-destructive' : 'text-primary'
                      }`} />
                    </div>
                    
                    <h3 
                      className={`text-xl md:text-2xl font-semibold text-foreground mb-4 transition-colors ${
                        category.requiresAdmin 
                          ? 'group-hover:text-destructive' 
                          : 'group-hover:text-primary'
                      }`}
                      data-testid={`text-category-title-${category.id}`}
                    >
                      {category.title}
                    </h3>
                    
                    <p 
                      className="text-muted-foreground leading-relaxed mb-6 line-clamp-3"
                      data-testid={`text-category-description-${category.id}`}
                    >
                      {category.description}
                    </p>
                    
                    <div className={`flex items-center font-medium group-hover:gap-2 transition-all ${
                      category.requiresAdmin ? 'text-destructive' : 'text-primary'
                    }`}>
                      <span>En savoir plus</span>
                      <ChevronDown className="w-4 h-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                Aucune catégorie disponible pour le moment.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="py-12 px-6 border-t">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 Quikmono. Tous droits réservés.
          </p>
        </div>
      </footer>

      <AdminGuardDialog
        isOpen={guardDialog.isOpen}
        onOpenChange={(open) => setGuardDialog({ isOpen: open, category: null })}
        onSuccess={() => {
          if (guardDialog.category) {
            navigate(`/category/${guardDialog.category.id}`);
          }
          setGuardDialog({ isOpen: false, category: null });
        }}
        categoryTitle={guardDialog.category?.title || ""}
      />
    </div>
  );
}
