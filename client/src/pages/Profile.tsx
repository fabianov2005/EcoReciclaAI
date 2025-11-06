import { ArrowLeft, User, Settings, Info, LogOut, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import ThemeToggle from "@/components/ThemeToggle";
import BottomNav from "@/components/BottomNav";
import { useLocation } from "wouter";

export default function Profile() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setLocation("/")}
              data-testid="button-back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="font-display font-semibold text-lg">Perfil</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="p-4 space-y-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  U
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="font-display font-semibold text-xl">Usuário</h2>
                <p className="text-sm text-muted-foreground">usuario@email.com</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold">24</div>
                <div className="text-xs text-muted-foreground">Reciclados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">156</div>
                <div className="text-xs text-muted-foreground">Pontos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">7º</div>
                <div className="text-xs text-muted-foreground">Ranking</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-2">
          <h3 className="font-display font-semibold text-lg px-2">Conquistas</h3>
          <Card className="hover-elevate">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">Primeiro Passo</div>
                <div className="text-sm text-muted-foreground">Reciclou seu primeiro item</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-2">
          <h3 className="font-display font-semibold text-lg px-2">Configurações</h3>
          
          <Card className="hover-elevate active-elevate-2">
            <CardContent className="p-4 flex items-center gap-4">
              <User className="h-5 w-5 text-muted-foreground" />
              <span className="flex-1">Editar Perfil</span>
              <ArrowLeft className="h-4 w-4 rotate-180 text-muted-foreground" />
            </CardContent>
          </Card>

          <Card className="hover-elevate active-elevate-2">
            <CardContent className="p-4 flex items-center gap-4">
              <Settings className="h-5 w-5 text-muted-foreground" />
              <span className="flex-1">Preferências</span>
              <ArrowLeft className="h-4 w-4 rotate-180 text-muted-foreground" />
            </CardContent>
          </Card>

          <Card className="hover-elevate active-elevate-2">
            <CardContent className="p-4 flex items-center gap-4">
              <Info className="h-5 w-5 text-muted-foreground" />
              <span className="flex-1">Sobre o App</span>
              <ArrowLeft className="h-4 w-4 rotate-180 text-muted-foreground" />
            </CardContent>
          </Card>

          <Card className="hover-elevate active-elevate-2 border-destructive/20">
            <CardContent className="p-4 flex items-center gap-4">
              <LogOut className="h-5 w-5 text-destructive" />
              <span className="flex-1 text-destructive">Sair</span>
              <ArrowLeft className="h-4 w-4 rotate-180 text-destructive" />
            </CardContent>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
