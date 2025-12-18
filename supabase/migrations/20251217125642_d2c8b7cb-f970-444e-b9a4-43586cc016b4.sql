-- Add share_id column for public sharing
ALTER TABLE public.saved_designs 
ADD COLUMN share_id TEXT UNIQUE DEFAULT NULL;

-- Create index for faster lookups
CREATE INDEX idx_saved_designs_share_id ON public.saved_designs(share_id);