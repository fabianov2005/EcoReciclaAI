import { Camera, Recycle, TrendingUp, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "./ThemeToggle";
import heroImage from "@assets/generated_images/Hero_recycling_sorting_scene_4009bda0.png";
import binsImage from "@assets/generated_images/Organized_recycling_bins_scene_8111e12c.png";

interface HomePageProps {
  onScanClick: () => void;
}

export default function HomePage({ onScanClick }: HomePageProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-2">
            <Recycle className="h-6 w-6 text-primary" />
            <h1 className="font-display font-bold text-lg">EducaRecicla</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="relative h-64 md:h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
        <img 
          src={heroImage} 
          alt="Reciclagem sustentável" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-primary-foreground mb-4 drop-shadow-lg">
            Recicle Melhor com IA
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-6 max-w-md drop-shadow-md">
            Identifique materiais e aprenda a reciclar corretamente
          </p>
          <Button 
            size="lg" 
            onClick={onScanClick}
            className="gap-2 shadow-lg"
            data-testid="button-scan-hero"
          >
            <Camera className="h-5 w-5" />
            Escanear Produto
          </Button>
        </div>
      </div>

      <div className="px-4 py-8 space-y-8">
        <section>
          <h3 className="font-display font-semibold text-2xl mb-4">
            Como Funciona
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="hover-elevate">
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Camera className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-lg">1. Tire uma Foto</h4>
                <p className="text-sm text-muted-foreground">
                  Fotografe o produto que deseja reciclar
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Recycle className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-lg">2. IA Identifica</h4>
                <p className="text-sm text-muted-foreground">
                  Nossa IA reconhece o tipo de material instantaneamente
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-lg">3. Aprenda & Recicle</h4>
                <p className="text-sm text-muted-foreground">
                  Siga tutoriais e veja seu impacto positivo
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <h3 className="font-display font-semibold text-2xl mb-4">
            Dicas de Reciclagem
          </h3>
          <Card>
            <CardContent className="p-0">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={binsImage} 
                  alt="Lixeiras organizadas" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Dica do Dia</Badge>
                </div>
                <h4 className="font-semibold text-lg">
                  Organize suas lixeiras em casa
                </h4>
                <p className="text-sm text-muted-foreground">
                  Separe seus resíduos em diferentes categorias para facilitar a reciclagem. Use lixeiras coloridas para plástico, papel, vidro e metal.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <h3 className="font-display font-semibold text-2xl mb-4">
            Seu Impacto
          </h3>
          <div className="grid gap-4 grid-cols-2">
            <Card>
              <CardContent className="p-6 space-y-2">
                <Award className="h-8 w-8 text-primary mb-2" />
                <div className="text-3xl font-bold">0</div>
                <div className="text-sm text-muted-foreground">Itens Reciclados</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-2">
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <div className="text-3xl font-bold">0kg</div>
                <div className="text-sm text-muted-foreground">CO₂ Evitado</div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
