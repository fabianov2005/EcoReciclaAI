import { ArrowLeft, Leaf, Package, Wine, Wrench, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface MaterialResultProps {
  onBack: () => void;
  onViewOptions: () => void;
  imageUrl: string;
  materialType: "plastic" | "glass" | "paper" | "metal" | "organic";
}

const materialConfig = {
  plastic: {
    icon: Package,
    label: "Plástico",
    color: "text-blue-500",
    recyclability: 75,
    decomposition: "450 anos",
  },
  glass: {
    icon: Wine,
    label: "Vidro",
    color: "text-green-500",
    recyclability: 95,
    decomposition: "4000 anos",
  },
  paper: {
    icon: Leaf,
    label: "Papel",
    color: "text-amber-500",
    recyclability: 85,
    decomposition: "6 meses",
  },
  metal: {
    icon: Wrench,
    label: "Metal",
    color: "text-gray-500",
    recyclability: 90,
    decomposition: "100 anos",
  },
  organic: {
    icon: Apple,
    label: "Orgânico",
    color: "text-green-600",
    recyclability: 100,
    decomposition: "2-6 meses",
  },
};

export default function MaterialResult({ 
  onBack, 
  onViewOptions, 
  imageUrl,
  materialType 
}: MaterialResultProps) {
  const config = materialConfig[materialType];
  const Icon = config.icon;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center gap-4 px-4 h-14 border-b border-border">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="font-display font-semibold text-lg">Resultado da Análise</h1>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-0">
            <div className="aspect-video overflow-hidden bg-muted">
              <img 
                src={imageUrl} 
                alt="Produto escaneado" 
                className="w-full h-full object-cover"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`h-12 w-12 rounded-full bg-muted flex items-center justify-center ${config.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Material Identificado</div>
                  <div className="font-display font-semibold text-2xl">{config.label}</div>
                </div>
              </div>
              <Badge variant="secondary">IA 95%</Badge>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Reciclabilidade</span>
                  <span className="text-sm font-semibold">{config.recyclability}%</span>
                </div>
                <Progress value={config.recyclability} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Decomposição</div>
                  <div className="font-semibold">{config.decomposition}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Categoria</div>
                  <div className="font-semibold capitalize">{config.label}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          className="w-full" 
          size="lg"
          onClick={onViewOptions}
          data-testid="button-view-options"
        >
          Ver Opções de Reciclagem
        </Button>
      </div>
    </div>
  );
}
