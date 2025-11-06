import { ArrowLeft, TrendingUp, Award, Users, Leaf, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import ThemeToggle from "./ThemeToggle";

interface ImpactDashboardProps {
  onBack: () => void;
}

export default function ImpactDashboard({ onBack }: ImpactDashboardProps) {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onBack}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="font-display font-semibold text-lg">Impacto Ambiental</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Sua Região</div>
                <div className="font-semibold">São Paulo, SP</div>
              </div>
            </div>
            <div className="aspect-video rounded-md bg-muted flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p className="text-sm">Mapa da região</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div>
          <h2 className="font-display font-semibold text-xl mb-4">
            Seu Impacto Pessoal
          </h2>
          <div className="grid gap-4 grid-cols-2">
            <Card>
              <CardContent className="p-6 space-y-2">
                <Leaf className="h-8 w-8 text-primary mb-2" />
                <div className="text-3xl font-bold">24</div>
                <div className="text-sm text-muted-foreground">Itens Reciclados</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-2">
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <div className="text-3xl font-bold">12kg</div>
                <div className="text-sm text-muted-foreground">CO₂ Evitado</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-2">
                <Award className="h-8 w-8 text-primary mb-2" />
                <div className="text-3xl font-bold">7º</div>
                <div className="text-sm text-muted-foreground">Ranking Local</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-2">
                <Users className="h-8 w-8 text-primary mb-2" />
                <div className="text-3xl font-bold">156</div>
                <div className="text-sm text-muted-foreground">Pontos</div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Impacto Regional</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Plástico</span>
                  <span className="text-sm font-semibold">65%</span>
                </div>
                <Progress value={65} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Papel</span>
                  <span className="text-sm font-semibold">45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Vidro</span>
                  <span className="text-sm font-semibold">30%</span>
                </div>
                <Progress value={30} className="h-2" />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Metal</span>
                  <span className="text-sm font-semibold">20%</span>
                </div>
                <Progress value={20} className="h-2" />
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Taxa de reciclagem na sua região:</strong> Em São Paulo, apenas 2% do lixo doméstico é reciclado. O descarte inadequado causa poluição de rios e enchentes. Sua contribuição ajuda a reduzir esses impactos!
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary">
          <CardContent className="p-6 space-y-3">
            <div className="flex items-start gap-3">
              <Award className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <h3 className="font-semibold">Desafio da Semana</h3>
                <p className="text-sm text-muted-foreground">
                  Recicle 5 itens de plástico para ganhar 50 pontos extras!
                </p>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progresso</span>
                    <span className="font-semibold">3/5</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
