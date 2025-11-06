import ImpactDashboard from "@/components/ImpactDashboard";
import BottomNav from "@/components/BottomNav";
import { useLocation } from "wouter";

export default function Impact() {
  const [, setLocation] = useLocation();

  return (
    <div>
      <ImpactDashboard onBack={() => setLocation("/")} />
      <BottomNav />
    </div>
  );
}
