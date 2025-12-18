-- Create saved_designs table for gallery
CREATE TABLE public.saved_designs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  material TEXT NOT NULL,
  cloth_type TEXT NOT NULL,
  cloth_detail TEXT,
  usage TEXT NOT NULL,
  color_pref TEXT NOT NULL,
  blend_color TEXT,
  pattern TEXT NOT NULL,
  pattern_density INTEGER DEFAULT 50,
  adjustments JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.saved_designs ENABLE ROW LEVEL SECURITY;

-- Public read access for gallery
CREATE POLICY "Anyone can view saved designs"
ON public.saved_designs
FOR SELECT
USING (true);

-- Public insert access (no auth)
CREATE POLICY "Anyone can save designs"
ON public.saved_designs
FOR INSERT
WITH CHECK (true);

-- Public delete access
CREATE POLICY "Anyone can delete designs"
ON public.saved_designs
FOR DELETE
USING (true);