import { useCallback, useState, useRef } from "react";
import { Upload, Image as ImageIcon, Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";

interface UploadZoneProps {
  onImageSelect: (file: File, dataUrl: string, imageType: string) => void;
  disabled?: boolean;
}

export const UploadZone = ({ onImageSelect, disabled }: UploadZoneProps) => {
  const { t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState("general");
  
  const fileInputRefs = {
    general: useRef<HTMLInputElement>(null),
    mounting: useRef<HTMLInputElement>(null),
    wiring: useRef<HTMLInputElement>(null),
    angle: useRef<HTMLInputElement>(null),
  };
  
  const cameraInputRefs = {
    general: useRef<HTMLInputElement>(null),
    mounting: useRef<HTMLInputElement>(null),
    wiring: useRef<HTMLInputElement>(null),
    angle: useRef<HTMLInputElement>(null),
  };

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  const handleFile = useCallback((file: File, imageType: string) => {
    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      toast.error('Please upload a JPEG, PNG, or WebP image');
      return;
    }
    
    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      toast.error(`Image must be less than 10MB. Your image is ${(file.size / 1024 / 1024).toFixed(1)}MB`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      onImageSelect(file, dataUrl, imageType);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent, imageType: string) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (disabled) return;
    
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file, imageType);
  }, [disabled, handleFile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, imageType: string) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file, imageType);
  };

  const renderUploadSection = (imageType: string, title: string, description: string) => (
    <div className="space-y-6">
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => handleDrop(e, imageType)}
        onClick={() => !disabled && fileInputRefs[imageType as keyof typeof fileInputRefs].current?.click()}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 cursor-pointer",
          "flex flex-col items-center justify-center gap-4 min-h-[280px]",
          isDragging && !disabled
            ? "border-primary bg-primary/10 scale-[1.02] shadow-[0_0_30px_rgba(0,255,255,0.4)]"
            : "border-border hover:border-primary/50 hover:bg-muted/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]",
          disabled && "opacity-60 cursor-not-allowed"
        )}
      >
        <div className="rounded-full bg-gradient-to-br from-primary via-accent to-primary-dark p-6 shadow-[0_0_30px_rgba(0,255,255,0.5)] animate-pulse">
          {isDragging ? (
            <ImageIcon className="w-10 h-10 text-primary-foreground" />
          ) : (
            <Upload className="w-10 h-10 text-primary-foreground" />
          )}
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-foreground">
            {isDragging ? t('upload.drop') : title}
          </h3>
          <p className="text-muted-foreground text-sm max-w-sm">
            {description}
          </p>
        </div>

        <input
          ref={fileInputRefs[imageType as keyof typeof fileInputRefs]}
          type="file"
          accept="image/*"
          onChange={(e) => handleChange(e, imageType)}
          disabled={disabled}
          className="hidden"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
        <span className="text-sm text-muted-foreground font-medium">OR</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      </div>

      <Button
        onClick={() => !disabled && cameraInputRefs[imageType as keyof typeof cameraInputRefs].current?.click()}
        disabled={disabled}
        className="w-full h-14 bg-gradient-to-r from-secondary via-secondary-light to-secondary hover:opacity-90 shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:shadow-[0_0_35px_rgba(168,85,247,0.7)] transition-all"
        size="lg"
      >
        <Camera className="w-5 h-5 mr-2" />
        {t('upload.camera')}
      </Button>
      
      <input
        ref={cameraInputRefs[imageType as keyof typeof cameraInputRefs]}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => handleChange(e, imageType)}
        disabled={disabled}
        className="hidden"
      />
    </div>
  );

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6 bg-muted/50">
          <TabsTrigger value="general">{t('upload.general')}</TabsTrigger>
          <TabsTrigger value="mounting">{t('upload.mounting')}</TabsTrigger>
          <TabsTrigger value="wiring">{t('upload.wiring')}</TabsTrigger>
          <TabsTrigger value="angle">{t('upload.angle')}</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general">
          {renderUploadSection("general", t('upload.general'), t('upload.dragDrop'))}
        </TabsContent>
        
        <TabsContent value="mounting">
          {renderUploadSection("mounting", t('upload.mounting'), "Upload a clear photo of the mounting structure and brackets")}
        </TabsContent>
        
        <TabsContent value="wiring">
          {renderUploadSection("wiring", t('upload.wiring'), "Upload a photo showing the electrical wiring and connections")}
        </TabsContent>
        
        <TabsContent value="angle">
          {renderUploadSection("angle", t('upload.angle'), "Upload a side view showing the tilt angle of the panels")}
        </TabsContent>
      </Tabs>
    </div>
  );
};