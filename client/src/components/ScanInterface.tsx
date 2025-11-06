import { Camera, Upload, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useRef } from "react";

interface ScanInterfaceProps {
  onBack: () => void;
  onImageCapture: (imageData: string) => void;
}

export default function ScanInterface({ onBack, onImageCapture }: ScanInterfaceProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setTimeout(() => {
          onImageCapture(reader.result as string);
          setIsProcessing(false);
        }, 1500);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="flex items-center gap-4 px-4 h-14 border-b border-border">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="font-display font-semibold text-lg">Escanear Produto</h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-4 gap-8">
        <Card className="w-full max-w-md aspect-square flex items-center justify-center bg-muted/30">
          <div className="text-center p-8 space-y-4">
            {isProcessing ? (
              <>
                <Loader2 className="h-16 w-16 mx-auto text-primary animate-spin" />
                <p className="text-sm text-muted-foreground">
                  Analisando imagem com IA...
                </p>
              </>
            ) : (
              <>
                <Camera className="h-16 w-16 mx-auto text-muted-foreground" />
                <div className="space-y-2">
                  <p className="font-medium">Tire uma foto do produto</p>
                  <p className="text-sm text-muted-foreground">
                    Centralize o item na câmera para melhor identificação
                  </p>
                </div>
              </>
            )}
          </div>
        </Card>

        <div className="flex gap-4 w-full max-w-md">
          <Button
            className="flex-1 gap-2"
            size="lg"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            data-testid="button-camera"
          >
            <Camera className="h-5 w-5" />
            Câmera
          </Button>
          <Button
            variant="outline"
            className="flex-1 gap-2"
            size="lg"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            data-testid="button-upload"
          >
            <Upload className="h-5 w-5" />
            Galeria
          </Button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileSelect}
          data-testid="input-file"
        />
      </div>
    </div>
  );
}
