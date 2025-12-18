import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Download, MessageSquare, Loader2, Save, Image, Trash2, X, Share2, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface SavedDesign {
  id: string;
  image_url: string;
  material: string;
  cloth_type: string;
  cloth_detail: string | null;
  usage: string;
  color_pref: string;
  blend_color: string | null;
  pattern: string;
  pattern_density: number;
  adjustments: Record<string, string>;
  created_at: string;
  share_id: string | null;
}
const materialTypes = ["Cotton", "Neon", "Silk", "Polyester", "Linen", "Wool", "Denim"];
const clothTypes = ["Shirt", "T-Shirt", "Pant", "Saree", "Blouse", "Skirt", "Jacket"];
const usageTypes = ["Sports Wear", "Casual", "Formal", "Party Wear", "Traditional"];
const colors = ["Red", "Blue", "Green", "Yellow", "Black", "White", "Purple", "Orange", "Pink"];
const patterns = ["Striped", "Dotted", "Printed", "Floral", "Geometric", "Solid"];

const clothDetails: Record<string, string[]> = {
  "Shirt": ["Quarter Sleeve", "Half Sleeve", "Full Sleeve"],
  "T-Shirt": ["Quarter Sleeve", "Half Sleeve", "Full Sleeve"],
  "Pant": ["Full", "Boxers", "Trousers", "Shorts"],
  "Jacket": ["Zipped Jacket", "Buttoned Jacket", "Plain Jacket"],
  "Blouse": ["Boat Neck", "Backless", "Strappy", "Sleeveless"],
  "Saree": ["Full", "Half"],
  "Skirt": ["Mini", "Box Pleats", "Pencil", "Tiered", "Circle"]
};

const shirtAdjustments = [
  { category: "Collar", options: ["Mandarin/Grandad", "High Stand", "Open V-Neck Collarless", "Hidden Button", "Cuban"] },
  { category: "Placket", options: ["Concealed/Hidden", "Extended", "Cross", "Shoulder", "Popover"] },
  { category: "Hemline", options: ["Asymmetrical", "Raw Edge/Frayed", "High-Low", "Rounded", "Straight"] },
  { category: "Sleeve", options: ["Bishop", "Balloon", "Dropped Shoulder", "Raglan", "Puff"] }
];

const pantAdjustments = [
  { category: "Fit", options: ["Wide-Leg", "Baggy"] },
  { category: "Length", options: ["Cropped"] },
  { category: "Hem", options: ["Raw Edge/Frayed", "Side Slit/Vent"] },
  { category: "Waist", options: ["Drawstring/Elasticated", "Side Tab Adjusters", "Gurkha Closure"] },
  { category: "Details", options: ["Cargo Pockets", "Pintuck Seam", "Stirrup"] }
];

export default function Design() {
  const [material, setMaterial] = useState("");
  const [clothType, setClothType] = useState("");
  const [clothDetail, setClothDetail] = useState("");
  const [usage, setUsage] = useState("");
  const [colorPref, setColorPref] = useState("");
  const [blendColor, setBlendColor] = useState("#ffffff");
  const [pattern, setPattern] = useState("");
  const [patternDensity, setPatternDensity] = useState([50]);
  const [generatedImage, setGeneratedImage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [selectedAdjustments, setSelectedAdjustments] = useState<Record<string, string>>({});
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchSavedDesigns();
  }, []);

  const fetchSavedDesigns = async () => {
    const { data, error } = await supabase
      .from('saved_designs')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error && data) {
      setSavedDesigns(data as SavedDesign[]);
    }
  };

  const saveDesign = async () => {
    if (!generatedImage) {
      toast.error("No design to save");
      return;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase.from('saved_designs').insert({
        image_url: generatedImage,
        material,
        cloth_type: clothType,
        cloth_detail: clothDetail || null,
        usage,
        color_pref: colorPref,
        blend_color: blendColor !== "#ffffff" ? blendColor : null,
        pattern,
        pattern_density: patternDensity[0],
        adjustments: selectedAdjustments
      });

      if (error) throw error;
      
      toast.success("Design saved to gallery!");
      fetchSavedDesigns();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save design");
    } finally {
      setIsSaving(false);
    }
  };

  const deleteDesign = async (id: string) => {
    try {
      const { error } = await supabase.from('saved_designs').delete().eq('id', id);
      if (error) throw error;
      
      toast.success("Design deleted");
      fetchSavedDesigns();
    } catch (error) {
      toast.error("Failed to delete design");
    }
  };

  const generateShareId = () => {
    return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
  };

  const shareDesign = async (design: SavedDesign) => {
    try {
      let shareId = design.share_id;
      
      if (!shareId) {
        shareId = generateShareId();
        const { error } = await supabase
          .from('saved_designs')
          .update({ share_id: shareId })
          .eq('id', design.id);
        
        if (error) throw error;
        fetchSavedDesigns();
      }
      
      const shareUrl = `${window.location.origin}?design=${shareId}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(design.id);
      setTimeout(() => setCopiedId(null), 2000);
      toast.success("Share link copied to clipboard!");
    } catch (error) {
      toast.error("Failed to create share link");
    }
  };

  // Load shared design from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shareId = params.get('design');
    
    if (shareId) {
      const loadSharedDesign = async () => {
        const { data, error } = await supabase
          .from('saved_designs')
          .select('*')
          .eq('share_id', shareId)
          .single();
        
        if (!error && data) {
          loadDesign(data as SavedDesign);
          toast.success("Shared design loaded!");
          // Clean URL
          window.history.replaceState({}, '', window.location.pathname);
        }
      };
      loadSharedDesign();
    }
  }, []);

  const loadDesign = (design: SavedDesign) => {
    setGeneratedImage(design.image_url);
    setMaterial(design.material);
    setClothType(design.cloth_type);
    setClothDetail(design.cloth_detail || "");
    setUsage(design.usage);
    setColorPref(design.color_pref);
    setBlendColor(design.blend_color || "#ffffff");
    setPattern(design.pattern);
    setPatternDensity([design.pattern_density]);
    setSelectedAdjustments(design.adjustments || {});
    setGalleryOpen(false);
    toast.success("Design loaded");
  };

  const getMeasurements = () => {
    if (!clothType || !material) return null;
    
    const measurements: Record<string, any> = {
      "Shirt": {
        fabric: "2.5 meters x 1.5 meters",
        chest: "42 inches",
        length: "29 inches",
        shoulder: "17.5 inches",
        stitchTime: "4-5 hours",
        stitchCount: "~850 stitches",
        buttons: "7-8 buttons",
        threadLength: "~25 meters"
      },
      "T-Shirt": {
        fabric: "1.8 meters x 1.2 meters",
        chest: "40 inches",
        length: "27 inches",
        shoulder: "16 inches",
        stitchTime: "2-3 hours",
        stitchCount: "~650 stitches",
        buttons: "None",
        threadLength: "~18 meters"
      },
      "Pant": {
        fabric: "2.8 meters x 1.4 meters",
        waist: "32 inches",
        length: "42 inches",
        inseam: "32 inches",
        stitchTime: "5-6 hours",
        stitchCount: "~1200 stitches",
        closure: "Zipper + button",
        threadLength: "~30 meters"
      },
      "Blouse": {
        fabric: "1.5 meters x 1 meter",
        bust: "36 inches",
        length: "16 inches",
        shoulder: "14 inches",
        stitchTime: "3-4 hours",
        stitchCount: "~700 stitches",
        hooks: "6-8 hooks",
        threadLength: "~20 meters"
      },
      "Saree": {
        fabric: "6 meters x 1.2 meters",
        blouseFabric: "1 meter x 1 meter",
        length: "5.5-6 meters",
        width: "44-48 inches",
        stitchTime: "1-2 hours (border)",
        stitchCount: "~400 stitches",
        fallPatti: "6 meters",
        threadLength: "~15 meters"
      },
      "Skirt": {
        fabric: "2 meters x 1.2 meters",
        waist: "28 inches",
        length: "24-26 inches",
        hip: "38 inches",
        stitchTime: "3-4 hours",
        stitchCount: "~600 stitches",
        closure: "Zipper",
        threadLength: "~22 meters"
      },
      "Jacket": {
        fabric: "3 meters x 1.5 meters",
        chest: "44 inches",
        length: "26-28 inches",
        shoulder: "18 inches",
        stitchTime: "6-8 hours",
        stitchCount: "~1500 stitches",
        buttons: "4-6 buttons",
        threadLength: "~35 meters"
      }
    };

    return measurements[clothType] || null;
  };

  const generateDesign = async () => {
    if (!material || !clothType || !usage || !colorPref || !pattern) {
      toast.error("Please fill all required fields");
      return;
    }

    setIsGenerating(true);
    try {
      const adjustmentsText = Object.entries(selectedAdjustments)
        .map(([cat, opt]) => `${cat}: ${opt}`)
        .join(", ");

      const prompt = `Create a highly detailed ${pattern.toLowerCase()} pattern textile design for a ${clothDetail || clothType.toLowerCase()}. 
Material: ${material}. Usage: ${usage}. 
Primary color: ${colorPref}. ${blendColor !== "#ffffff" ? `Blend seamlessly with secondary color ${blendColor}.` : ""}
Pattern density: ${patternDensity[0]}%. 
${adjustmentsText ? `Design modifications: ${adjustmentsText}.` : ""}
Display the design ON a realistic ${clothType.toLowerCase()} garment silhouette with proper shape and form.
${clothDetail ? `Specific style: ${clothDetail}.` : ""}
Show front view with clear pattern visibility. Ultra high resolution fashion illustration.`;

      const { data, error } = await supabase.functions.invoke('generate-textile-design', {
        body: { prompt }
      });

      if (error) {
        console.error("Edge function error:", error);
        throw new Error(error.message || "Failed to generate design");
      }

      if (data?.imageUrl) {
        setGeneratedImage(data.imageUrl);
        toast.success("Design generated successfully!");
      } else {
        console.error("Response data:", data);
        throw new Error("No image in response");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate design. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadDesign = async (format: "jpg" | "pdf") => {
    if (!generatedImage) {
      toast.error("No design to download");
      return;
    }

    try {
      const link = document.createElement("a");
      link.href = generatedImage;
      link.download = `textile-design-${Date.now()}.${format === "jpg" ? "jpg" : "pdf"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success(`Downloaded as ${format.toUpperCase()}`);
    } catch (error) {
      toast.error("Download failed");
    }
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = { role: "user", content: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput("");

    try {
      const { data, error } = await supabase.functions.invoke('design-assistant', {
        body: {
          message: chatInput,
          context: { material, clothType, usage, colorPref, pattern }
        }
      });

      if (error) {
        throw error;
      }

      setChatMessages(prev => [...prev, { role: "assistant", content: data?.response || "Sorry, couldn't process that." }]);
    } catch (error) {
      setChatMessages(prev => [...prev, { role: "assistant", content: "Error connecting to assistant." }]);
    }
  };

  const measurements = getMeasurements();

  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #141e30, #2a6c56)" }}>
      {/* Left Panel - Controls */}
      <div className="w-80 bg-gray-900/95 p-6 overflow-y-auto border-r border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-[#03f484]">Design Controls</h2>
        
        <div className="space-y-4">
          <div>
            <Label className="text-white">Material Type</Label>
            <Select value={material} onValueChange={setMaterial}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select material" />
              </SelectTrigger>
              <SelectContent>
                {materialTypes.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-white">Cloth Type</Label>
            <Select value={clothType} onValueChange={(v) => { setClothType(v); setClothDetail(""); }}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select cloth type" />
              </SelectTrigger>
              <SelectContent>
                {clothTypes.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {clothType && clothDetails[clothType] && (
            <div>
              <Label className="text-white">Cloth Detail</Label>
              <Select value={clothDetail} onValueChange={setClothDetail}>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select detail" />
                </SelectTrigger>
                <SelectContent>
                  {clothDetails[clothType].map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label className="text-white">Usage</Label>
            <Select value={usage} onValueChange={setUsage}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select usage" />
              </SelectTrigger>
              <SelectContent>
                {usageTypes.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-white">Color Preference</Label>
            <Select value={colorPref} onValueChange={setColorPref}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select color" />
              </SelectTrigger>
              <SelectContent>
                {colors.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-white">Pattern</Label>
            <Select value={pattern} onValueChange={setPattern}>
              <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Select pattern" />
              </SelectTrigger>
              <SelectContent>
                {patterns.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-white">Pattern Density</Label>
            <Slider value={patternDensity} onValueChange={setPatternDensity} max={100} step={1} className="mt-2" />
            <span className="text-sm text-[#03f484]">{patternDensity[0]}%</span>
          </div>

          <Button onClick={generateDesign} disabled={isGenerating} className="w-full bg-[#03f484] text-black hover:bg-[#02d975]">
            {isGenerating ? <><Loader2 className="animate-spin mr-2" /> Generating...</> : "Generate Design"}
          </Button>

          <Button onClick={() => setGalleryOpen(true)} variant="outline" className="w-full border-[#03f484] text-white hover:bg-[#03f484] hover:text-black">
            <Image className="mr-2 h-4 w-4" /> Gallery ({savedDesigns.length})
          </Button>
        </div>
      </div>

      {/* Center - Design Display */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-auto">
        <div ref={canvasRef} className="bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-4xl w-full">
          {generatedImage ? (
            <img src={generatedImage} alt="Generated Design" className="w-full h-auto rounded-lg object-contain max-h-[600px]" />
          ) : (
            <div className="w-full h-[600px] flex items-center justify-center text-white/60 text-xl">
              Configure options and click "Generate Design"
            </div>
          )}
        </div>

        {measurements && generatedImage && (
          <div className="mt-6 bg-gray-900/90 rounded-lg p-6 max-w-4xl w-full border border-[#03f484]/30">
            <h3 className="text-xl font-bold text-[#03f484] mb-4">Material & Manufacturing Details</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
              {Object.entries(measurements).map(([key, value]) => (
                <div key={key}>
                  <p className="text-sm text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  <p className="font-semibold text-[#03f484]">{String(value)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - Edit Tools */}
      <div className="w-80 bg-gray-900/95 p-6 overflow-y-auto border-l border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-[#03f484]">Edit Tools</h2>

        <div className="space-y-6">
          <div>
            <Label className="text-white">Blend Color (Optional)</Label>
            <input
              type="color"
              value={blendColor}
              onChange={(e) => setBlendColor(e.target.value)}
              className="w-full h-12 rounded cursor-pointer mt-2"
            />
          </div>

          {(clothType === "Shirt" || clothType === "T-Shirt") && (
            <div>
              <Label className="text-white mb-2 block">Cloth Adjustments</Label>
              <ScrollArea className="h-64 bg-gray-800 rounded-lg p-3">
                {shirtAdjustments.map(adj => (
                  <div key={adj.category} className="mb-3">
                    <Label className="text-[#03f484] text-sm">{adj.category}</Label>
                    <Select value={selectedAdjustments[adj.category]} onValueChange={(v) => setSelectedAdjustments(prev => ({ ...prev, [adj.category]: v }))}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white mt-1">
                        <SelectValue placeholder={`Select ${adj.category.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {adj.options.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </ScrollArea>
            </div>
          )}

          {clothType === "Pant" && (
            <div>
              <Label className="text-white mb-2 block">Cloth Adjustments</Label>
              <ScrollArea className="h-64 bg-gray-800 rounded-lg p-3">
                {pantAdjustments.map(adj => (
                  <div key={adj.category} className="mb-3">
                    <Label className="text-[#03f484] text-sm">{adj.category}</Label>
                    <Select value={selectedAdjustments[adj.category]} onValueChange={(v) => setSelectedAdjustments(prev => ({ ...prev, [adj.category]: v }))}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white mt-1">
                        <SelectValue placeholder={`Select ${adj.category.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {adj.options.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </ScrollArea>
            </div>
          )}

          <div className="pt-4 border-t border-gray-700 space-y-2">
            <Label className="text-[#03f484]">Actions</Label>
            <Button onClick={saveDesign} disabled={!generatedImage || isSaving} className="w-full bg-gray-800 border border-[#03f484] text-[#03f484] hover:bg-[#03f484] hover:text-black">
              {isSaving ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Save className="mr-2 h-4 w-4" />} Save to Gallery
            </Button>
            <Button onClick={() => downloadDesign("jpg")} className="w-full bg-gray-800 border border-[#03f484] text-[#03f484] hover:bg-[#03f484] hover:text-black">
              <Download className="mr-2 h-4 w-4" /> Download JPG
            </Button>
            <Button onClick={() => downloadDesign("pdf")} className="w-full bg-gray-800 border border-[#03f484] text-[#03f484] hover:bg-[#03f484] hover:text-black">
              <Download className="mr-2 h-4 w-4" /> Download PDF
            </Button>
          </div>
        </div>
      </div>

      {/* AI Assistant Chat */}
      <div className="fixed bottom-6 right-6 z-50">
        {chatOpen ? (
          <div className="bg-gray-900 border border-[#03f484] rounded-lg w-80 shadow-2xl">
            <div className="bg-[#03f484] text-black p-3 rounded-t-lg flex justify-between items-center">
              <span className="font-bold">AI Assistant</span>
              <button onClick={() => setChatOpen(false)} className="text-black hover:text-gray-700">✕</button>
            </div>
            <ScrollArea className="h-64 p-3">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`mb-2 ${msg.role === "user" ? "text-right" : "text-left"}`}>
                  <span className={`inline-block px-3 py-1 rounded-lg ${msg.role === "user" ? "bg-[#03f484] text-black" : "bg-gray-800 text-white"}`}>
                    {msg.content}
                  </span>
                </div>
              ))}
            </ScrollArea>
            <div className="p-3 border-t border-gray-700 flex gap-2">
              <Textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask for suggestions..."
                className="bg-gray-800 border-gray-700 text-white resize-none"
                rows={2}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendChatMessage())}
              />
              <Button onClick={sendChatMessage} size="sm" className="bg-[#03f484] text-black hover:bg-[#02d975]">
                Send
              </Button>
            </div>
          </div>
        ) : (
          <Button onClick={() => setChatOpen(true)} size="icon" className="h-14 w-14 rounded-full bg-[#03f484] text-black hover:bg-[#02d975] shadow-lg">
            <MessageSquare size={24} />
          </Button>
        )}
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-[#03f484] rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="bg-[#03f484] text-black p-4 flex justify-between items-center">
              <span className="font-bold text-xl">Saved Designs Gallery</span>
              <Button onClick={() => setGalleryOpen(false)} size="icon" variant="ghost" className="text-black hover:bg-black/20">
                <X size={20} />
              </Button>
            </div>
            <ScrollArea className="h-[60vh] p-4">
              {savedDesigns.length === 0 ? (
                <div className="text-center text-white/60 py-12">
                  No saved designs yet. Generate and save your first design!
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {savedDesigns.map((design) => (
                    <div key={design.id} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-[#03f484] transition-colors">
                      <img
                        src={design.image_url}
                        alt={`${design.cloth_type} design`}
                        className="w-full h-40 object-cover cursor-pointer"
                        onClick={() => loadDesign(design)}
                      />
                      <div className="p-3">
                        <p className="text-white font-semibold text-sm">{design.cloth_type}</p>
                        <p className="text-gray-400 text-xs">{design.material} • {design.pattern}</p>
                        <p className="text-gray-500 text-xs mt-1">{new Date(design.created_at).toLocaleDateString()}</p>
                        <div className="flex gap-2 mt-2">
                          <Button onClick={() => loadDesign(design)} size="sm" className="flex-1 bg-[#03f484] text-black hover:bg-[#02d975] text-xs">
                            Load
                          </Button>
                          <Button onClick={() => shareDesign(design)} size="sm" className="bg-gray-700 text-[#03f484] hover:bg-[#03f484] hover:text-black">
                            {copiedId === design.id ? <Check size={14} /> : <Share2 size={14} />}
                          </Button>
                          <Button onClick={() => deleteDesign(design.id)} size="sm" className="bg-gray-700 text-red-500 hover:bg-red-500 hover:text-white">
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      )}
    </div>
  );
}
