import { useState } from "react";
import { Sun, Sparkles, Loader2, Info, Zap, Shield, TrendingUp, LayoutGrid, LayoutList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UploadZone } from "@/components/UploadZone";
import { AnalysisResults } from "@/components/AnalysisResults";
import { AreaCalculator } from "@/components/AreaCalculator";
import { SupportChat } from "@/components/SupportChat";
import { ProductSearch } from "@/components/ProductSearch";
import { LanguageSelector } from "@/components/LanguageSelector";
import { LoadingAnimation } from "@/components/LoadingAnimation";
import { VoiceAssistant } from "@/components/VoiceAssistant";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";

const Index = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'detailed' | 'compact'>('detailed');
  const [imageType, setImageType] = useState<string>("general");

  const handleImageSelect = async (file: File, dataUrl: string, type: string) => {
    setSelectedImage(dataUrl);
    setImageType(type);
    setAnalysis(null);
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-solar', {
        body: { imageData: selectedImage, imageType }
      });

      if (error) throw error;

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setAnalysis(data.analysis);
      toast.success(t('message.success'));
    } catch (error: any) {
      console.error('Analysis error:', error);
      toast.error(error.message || t('message.error'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setAnalysis(null);
    setImageType("general");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Loading Animation */}
      {isAnalyzing && <LoadingAnimation message={t('message.analyzing')} />}
      
      {/* Futuristic Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-accent py-20 border-b border-primary/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtNi42MjcgMC0xMiA1LjM3My0xMiAxMnM1LjM3MyAxMiAxMiAxMiAxMi01LjM3MyAxMi0xMi01LjM3My0xMi0xMi0xMnptMCA0YzQuNDE4IDAgOCAzLjU4MiA4IDhzLTMuNTgyIDgtOCA4LTgtMy41ODItOC04IDMuNTgyLTggOC04eiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuMSIvPjwvZz48L3N2Zz4=')] opacity-30 animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
        
        {/* Language Selector */}
        <div className="absolute top-4 right-4 z-10">
          <LanguageSelector />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/50 shadow-[0_0_20px_rgba(0,255,255,0.3)]">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-medium bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                AI-Powered Verification System
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
              SolarVerify
            </h1>
            <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
              {t('hero.tagline')}
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Badge className="bg-primary/20 text-primary border-primary/50 shadow-[0_0_15px_rgba(0,255,255,0.3)] hover-scale">
                <Zap className="w-3 h-3 mr-1" />
                {t('hero.feature1')}
              </Badge>
              <Badge className="bg-secondary/20 text-secondary border-secondary/50 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover-scale">
                <Shield className="w-3 h-3 mr-1" />
                {t('hero.feature2')}
              </Badge>
              <Badge className="bg-accent/20 text-accent border-accent/50 shadow-[0_0_15px_rgba(251,191,36,0.3)] hover-scale">
                <TrendingUp className="w-3 h-3 mr-1" />
                {t('hero.feature3')}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          {!analysis ? (
            <>
              {/* Instructions Card */}
              <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,255,0.2)] animate-in fade-in slide-in-from-bottom-4 duration-700">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10 shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                      <Info className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {t('howto.title')}
                      </h3>
                      <ol className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">1.</span>
                          <span>{t('howto.step1desc')}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">2.</span>
                          <span>{t('howto.step2desc')}</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">3.</span>
                          <span>{t('howto.step3desc')}</span>
                        </li>
                      </ol>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 shadow-[0_0_10px_rgba(0,255,255,0.2)] hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all">
                      <Zap className="w-8 h-8 text-primary mb-2" />
                      <h4 className="font-semibold text-sm mb-1">Lightning Fast</h4>
                      <p className="text-xs text-muted-foreground">Results in under 30 seconds with AI processing</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20 shadow-[0_0_10px_rgba(168,85,247,0.2)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all">
                      <Shield className="w-8 h-8 text-secondary mb-2" />
                      <h4 className="font-semibold text-sm mb-1">Safety Focused</h4>
                      <p className="text-xs text-muted-foreground">Comprehensive compliance and safety checks</p>
                    </div>
                    <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 shadow-[0_0_10px_rgba(251,191,36,0.2)] hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all">
                      <TrendingUp className="w-8 h-8 text-accent mb-2" />
                      <h4 className="font-semibold text-sm mb-1">Expert Insights</h4>
                      <p className="text-xs text-muted-foreground">Professional recommendations and analysis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  Upload Installation Image
                </h2>
                <p className="text-muted-foreground">
                  Get instant AI-powered analysis of your solar panel installation
                </p>
              </div>

              <AreaCalculator />

              <UploadZone 
                onImageSelect={handleImageSelect} 
                disabled={isAnalyzing}
              />

              {selectedImage && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  <div className="relative rounded-xl overflow-hidden shadow-2xl max-w-2xl mx-auto">
                    <img 
                      src={selectedImage} 
                      alt="Selected" 
                      className="w-full"
                    />
                  </div>
                  
                  <div className="flex justify-center gap-4">
                    <Button
                      onClick={analyzeImage}
                      disabled={isAnalyzing}
                      size="lg"
                      className="min-w-[200px] bg-gradient-to-r from-primary to-primary-dark hover:shadow-solar"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          {t('message.analyzing')}
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5 mr-2" />
                          {t('button.analyze')}
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={reset}
                      disabled={isAnalyzing}
                      variant="outline"
                      size="lg"
                    >
                      {t('button.reset')}
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
                <Button
                  onClick={reset}
                  variant="outline"
                  size="lg"
                  className="shadow-[0_0_15px_rgba(0,255,255,0.3)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] border-primary/50 w-full sm:w-auto"
                >
                  {t('button.reset')}
                </Button>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button
                    onClick={() => setViewMode('detailed')}
                    variant={viewMode === 'detailed' ? 'default' : 'outline'}
                    size="sm"
                    className={`flex-1 sm:flex-initial ${viewMode === 'detailed' ? 'shadow-[0_0_15px_rgba(0,255,255,0.5)]' : ''}`}
                  >
                    <LayoutGrid className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">{t('button.detailed')}</span>
                  </Button>
                  <Button
                    onClick={() => setViewMode('compact')}
                    variant={viewMode === 'compact' ? 'default' : 'outline'}
                    size="sm"
                    className={`flex-1 sm:flex-initial ${viewMode === 'compact' ? 'shadow-[0_0_15px_rgba(0,255,255,0.5)]' : ''}`}
                  >
                    <LayoutList className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">{t('button.compact')}</span>
                  </Button>
                </div>
              </div>
              <AnalysisResults analysis={analysis} imageUrl={selectedImage!} imageType={imageType} viewMode={viewMode} />
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2025 SolarVerify. AI-powered solar installation verification platform.</p>
        </div>
      </footer>

      <ProductSearch />
      <SupportChat />
      <VoiceAssistant />
    </div>
  );
};

export default Index;
