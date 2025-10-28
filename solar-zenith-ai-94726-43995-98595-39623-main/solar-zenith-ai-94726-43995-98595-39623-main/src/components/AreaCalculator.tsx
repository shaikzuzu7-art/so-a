import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator, Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";

export const AreaCalculator = () => {
  const { t } = useLanguage();
  const [area, setArea] = useState<string>("");
  const [result, setResult] = useState<{
    panels: number;
    capacity: number;
    estimatedCost: string;
  } | null>(null);

  const calculatePanels = () => {
    const areaNum = parseFloat(area);
    if (isNaN(areaNum) || areaNum <= 0) {
      return;
    }

    // Modern high-efficiency panel specs (2025):
    // Panel size: 1.85 sq meters (450W panel - latest standard)
    // Considering 75% usable space (improved mounting techniques)
    const usableArea = areaNum * 0.75;
    const panelsNeeded = Math.floor(usableArea / 1.85);
    const capacityKW = (panelsNeeded * 450) / 1000;
    
    // Updated 2025 Indian market costs: ₹42,000 - ₹52,000 per kW (all inclusive)
    const minCost = Math.round(capacityKW * 42000);
    const maxCost = Math.round(capacityKW * 52000);

    setResult({
      panels: panelsNeeded,
      capacity: parseFloat(capacityKW.toFixed(2)),
      estimatedCost: `₹${minCost.toLocaleString('en-IN')} - ₹${maxCost.toLocaleString('en-IN')}`
    });
  };

  return (
    <Card className="border-accent/30 bg-card/50 backdrop-blur-sm shadow-[0_0_30px_rgba(251,191,36,0.2)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-6 h-6 text-accent" />
          {t('calc.title')}
        </CardTitle>
        <CardDescription>
          {t('calc.subtitle')}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="area" className="flex items-center gap-2">
            <Maximize2 className="w-4 h-4" />
            {t('calc.areaLabel')}
          </Label>
          <div className="flex gap-2">
            <Input
              id="area"
              type="number"
              placeholder="e.g., 100"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              min="0"
              step="0.1"
              className="flex-1"
            />
            <Button 
              onClick={calculatePanels}
              className="bg-accent hover:bg-accent/80"
            >
              {t('calc.calculate')}
            </Button>
          </div>
        </div>

        {result && (
          <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/30 space-y-3 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">{t('calc.panelsNeeded')}</p>
                <Badge className="text-lg bg-accent/20 text-accent border-accent/50">
                  {result.panels} Panels
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">{t('calc.capacity')}</p>
                <Badge className="text-lg bg-primary/20 text-primary border-primary/50">
                  {result.capacity} kW
                </Badge>
              </div>
            </div>
            
            <div className="pt-3 border-t border-accent/20">
              <p className="text-xs text-muted-foreground mb-1">{t('calc.cost')}</p>
              <p className="text-xl font-bold text-accent">{result.estimatedCost}</p>
              <p className="text-xs text-muted-foreground mt-1">
                *Based on ₹42,000-₹52,000 per kW (2025 rates, all inclusive)
              </p>
            </div>

            <div className="text-xs text-muted-foreground pt-2 border-t border-accent/20">
              <p className="font-semibold mb-1">{t('calc.note')}:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>450W high-efficiency panels (1.85 sq meters each)</li>
                <li>75% usable area with modern mounting systems</li>
                <li>Prices based on 2025 Indian market rates</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
