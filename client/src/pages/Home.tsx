import HomePage from "@/components/HomePage";
import ScanInterface from "@/components/ScanInterface";
import MaterialResult from "@/components/MaterialResult";
import RecyclingOptions from "@/components/RecyclingOptions";
import TutorialView from "@/components/TutorialView";
import BottomNav from "@/components/BottomNav";
import { useState } from "react";

type View = "home" | "scan" | "result" | "options" | "tutorial";

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [scannedImage, setScannedImage] = useState<string>("");
  const [materialType, setMaterialType] = useState<"plastic" | "glass" | "paper" | "metal" | "organic">("plastic");

  const handleImageCapture = (imageData: string) => {
    setScannedImage(imageData);
    setMaterialType("plastic");
    setCurrentView("result");
  };

  const handleViewOptions = () => {
    setCurrentView("options");
  };

  const handleSelectOption = (optionId: string) => {
    setCurrentView("tutorial");
  };

  return (
    <div>
      {currentView === "home" && (
        <HomePage onScanClick={() => setCurrentView("scan")} />
      )}
      
      {currentView === "scan" && (
        <ScanInterface 
          onBack={() => setCurrentView("home")}
          onImageCapture={handleImageCapture}
        />
      )}
      
      {currentView === "result" && (
        <MaterialResult 
          onBack={() => setCurrentView("home")}
          onViewOptions={handleViewOptions}
          imageUrl={scannedImage}
          materialType={materialType}
        />
      )}
      
      {currentView === "options" && (
        <RecyclingOptions 
          onBack={() => setCurrentView("result")}
          onSelectOption={handleSelectOption}
          materialType="plástico"
        />
      )}
      
      {currentView === "tutorial" && (
        <TutorialView 
          onBack={() => setCurrentView("options")}
          tutorialTitle="Coleta Seletiva - Plástico"
        />
      )}
      
      {currentView !== "scan" && <BottomNav />}
    </div>
  );
}
