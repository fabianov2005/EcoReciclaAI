import { ArrowLeft, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import bottleImage from "@assets/generated_images/Plastic_bottle_recycling_step_4b2b0557.png";
import cardboardImage from "@assets/generated_images/Cardboard_preparation_tutorial_step_2212a6ad.png";
import glassImage from "@assets/generated_images/Glass_cleaning_tutorial_step_30a88d82.png";

interface TutorialStep {
  id: number;
  title: string;
  description: string;
  image: string;
  completed: boolean;
}

interface TutorialViewProps {
  onBack: () => void;
  tutorialTitle: string;
}

export default function TutorialView({ onBack, tutorialTitle }: TutorialViewProps) {
  const [steps, setSteps] = useState<TutorialStep[]>([
    {
      id: 1,
      title: "Remover tampas e rótulos",
      description: "Retire todas as tampas, rótulos e etiquetas do produto. Esses itens podem ser de materiais diferentes.",
      image: bottleImage,
      completed: false,
    },
    {
      id: 2,
      title: "Lavar com água",
      description: "Lave bem o item com água para remover resíduos. Isso evita contaminação e mau cheiro.",
      image: glassImage,
      completed: false,
    },
    {
      id: 3,
      title: "Secar completamente",
      description: "Deixe o item secar naturalmente ou use um pano limpo. Produtos secos evitam fungos.",
      image: cardboardImage,
      completed: false,
    },
    {
      id: 4,
      title: "Amassar ou achatar",
      description: "Se possível, amasse garrafas plásticas ou achate caixas para economizar espaço na lixeira.",
      image: bottleImage,
      completed: false,
    },
  ]);

  const toggleStep = (id: number) => {
    setSteps(steps.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    ));
  };

  const completedCount = steps.filter(s => s.completed).length;
  const progress = (completedCount / steps.length) * 100;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-4 px-4 h-14">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-display font-semibold text-lg">{tutorialTitle}</h1>
            <p className="text-xs text-muted-foreground">
              {completedCount} de {steps.length} concluídos
            </p>
          </div>
        </div>
        <div className="px-4 pb-3">
          <Progress value={progress} className="h-2" />
        </div>
      </header>

      <div className="p-4 space-y-4">
        {steps.map((step, index) => (
          <Card 
            key={step.id}
            className={`hover-elevate ${step.completed ? 'border-primary' : ''}`}
          >
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start gap-4">
                <button
                  onClick={() => toggleStep(step.id)}
                  className="flex-shrink-0 mt-1"
                  data-testid={`step-checkbox-${step.id}`}
                >
                  {step.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground" />
                  )}
                </button>
                <div className="flex-1 space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                        {index + 1}
                      </span>
                      <h3 className={`font-semibold text-lg ${step.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className={`text-sm ${step.completed ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {step.description}
                    </p>
                  </div>

                  <div className="aspect-video rounded-md overflow-hidden bg-muted">
                    <img 
                      src={step.image} 
                      alt={step.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {completedCount === steps.length && (
          <Card className="bg-primary/5 border-primary">
            <CardContent className="p-6 text-center space-y-2">
              <CheckCircle2 className="h-12 w-12 text-primary mx-auto" />
              <h3 className="font-display font-semibold text-xl">
                Tutorial Concluído!
              </h3>
              <p className="text-sm text-muted-foreground">
                Parabéns! Você aprendeu como reciclar corretamente.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
