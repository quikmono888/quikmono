
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

interface AdminGuardDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  categoryTitle: string;
}

export function AdminGuardDialog({
  isOpen,
  onOpenChange,
  onSuccess,
  categoryTitle,
}: AdminGuardDialogProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Code administrateur simple (à personnaliser)
    if (code === "ADMIN2024") {
      onSuccess();
      setCode("");
      setError("");
    } else {
      setError("Code administrateur incorrect");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="w-5 h-5" />
            Accès Restreint
          </DialogTitle>
          <DialogDescription>
            <strong>"{categoryTitle}"</strong> nécessite un accès administrateur.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
              ⚠️ Attention : Cette action ne peut être exécutée que par un administrateur.
            </p>
            
            <div className="space-y-1">
              <label htmlFor="admin-code" className="text-sm font-medium">
                Code Administrateur
              </label>
              <Input
                id="admin-code"
                type="password"
                placeholder="Entrez le code"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError("");
                }}
                className="font-mono"
              />
            </div>
            
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
          </div>
          
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setCode("");
                setError("");
              }}
            >
              Annuler
            </Button>
            <Button type="submit" variant="destructive">
              Valider
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
