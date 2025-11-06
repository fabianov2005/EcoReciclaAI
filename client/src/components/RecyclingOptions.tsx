import { ArrowLeft, Clock, Wrench, Recycle, Sprout, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RecyclingOption {
  id: string;
  title: string;
  difficulty: "Fácil" | "Médio" | "Avançado";
  time: string;
  icon: typeof Recycle;
  description: string;
}

interface RecyclingOptionsProps {
  onBack: () => void;
  onSelectOption: (optionId: string) => void;
  materialType: string;
}

const recyclingOptions: RecyclingOption[] = [
  {
    id: "home-recycle",
    title: "Coleta Seletiva",
    difficulty: "Fácil",
    time: "5 min",
    icon: Recycle,
    description: "Prepare o item para coleta seletiva domiciliar",
  },
  {
    id: "compost",
    title: "Compostagem",
    difficulty: "Médio",
    time: "30 dias",
    icon: Sprout,
    description: "Transforme em adubo orgânico para plantas",
  },
  {
    id: "craft",
    title: "Artesanato",
    difficulty: "Médio",
    time: "1-2 horas",
    icon: Palette,
    description: "Crie objetos decorativos reutilizáveis",
  },
  {
    id: "repair",
    title: "Reparo e Reuso",
    difficulty: "Avançado",
    time: "2-4 horas",
    icon: Wrench,
    description: "Conserte e reutilize o produto",
  },
];

const difficultyColors = {
  "Fácil": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  "Médio": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  "Avançado": "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
};

export default function RecyclingOptions({ 
  onBack, 
  onSelectOption,
  materialType 
}: RecyclingOptionsProps) {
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
        <div>
          <h1 className="font-display font-semibold text-lg">Opções de Reciclagem</h1>
          <p className="text-xs text-muted-foreground capitalize">{materialType}</p>
        </div>
      </header>

      <div className="p-4 space-y-4">
        <div className="space-y-2">
          <h2 className="font-display font-semibold text-xl">
            Escolha como reciclar
          </h2>
          <p className="text-sm text-muted-foreground">
            Selecione o método mais adequado para você
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {recyclingOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Card 
                key={option.id} 
                className="hover-elevate active-elevate-2 cursor-pointer"
                onClick={() => onSelectOption(option.id)}
                data-testid={`option-${option.id}`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge className={difficultyColors[option.difficulty]}>
                      {option.difficulty}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{option.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {option.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{option.time}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
