import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Category } from "@shared/schema";
import { ArrowLeft, Book, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CategoryDetail() {
  const params = useParams();
  const categoryId = params.id;

  const { data: category, isLoading } = useQuery<Category>({
    queryKey: ["/api/categories", categoryId],
    enabled: !!categoryId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 h-10 w-32 bg-muted rounded animate-pulse"></div>
          <div className="h-12 bg-muted rounded mb-6 animate-pulse"></div>
          <Card className="p-8">
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded animate-pulse"></div>
              <div className="h-4 bg-muted rounded animate-pulse"></div>
              <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-background py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/" data-testid="link-back-home-error">
            <Button variant="ghost" className="mb-8" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au dashboard
            </Button>
          </Link>
          
          <div className="text-center py-16">
            <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              Catégorie introuvable
            </h2>
            <p className="text-muted-foreground">
              Cette catégorie n'existe pas ou a été supprimée.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const contentParagraphs = category.content.split('\n').filter(p => p.trim());

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/" data-testid="link-back-home-top">
          <Button variant="ghost" className="mb-8" data-testid="button-back-home">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au dashboard
          </Button>
        </Link>

        <div className="mb-8 flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Book className="w-8 h-8 text-primary" />
          </div>
          <h1 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
            data-testid="text-category-title"
          >
            {category.title}
          </h1>
        </div>

        <Card className="p-8 md:p-12">
          <div className="prose prose-lg max-w-none">
            <p 
              className="text-lg text-muted-foreground mb-8 pb-8 border-b"
              data-testid="text-category-description"
            >
              {category.description}
            </p>

            <div className="space-y-6" data-testid="content-tutorial">
              {contentParagraphs.map((paragraph, index) => {
                if (paragraph.startsWith('##')) {
                  return (
                    <h2 key={index} className="text-2xl font-semibold text-foreground mt-8 mb-4">
                      {paragraph.replace('##', '').trim()}
                    </h2>
                  );
                }
                
                if (paragraph.match(/^\d+\./)) {
                  return (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                        <span className="text-primary font-semibold text-sm">
                          {paragraph.match(/^\d+/)?.[0]}
                        </span>
                      </div>
                      <p className="text-foreground leading-relaxed flex-1 pt-1">
                        {paragraph.replace(/^\d+\.\s*/, '')}
                      </p>
                    </div>
                  );
                }
                
                return (
                  <p key={index} className="text-foreground leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        </Card>

        <div className="mt-12 text-center">
          <Link href="/" data-testid="link-back-home-bottom">
            <Button size="lg" data-testid="button-back-bottom">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
