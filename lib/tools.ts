export const categories = ['All tools', 'Resize & crop', 'Compress & convert', 'Filters & color', 'Text & mockups', 'Developer & utility'] as const;
export type ToolCategory = Exclude<(typeof categories)[number], 'All tools'>;
export type Tool = { slug: string; name: string; description: string; category: ToolCategory; icon: string; popular?: boolean };

export const tools: Tool[] = [
  {slug:'image-resizer',name:'Image Resizer',description:'Change image dimensions with precision.',category:'Resize & crop',icon:'Maximize2',popular:true},
  {slug:'image-cropper',name:'Image Cropper',description:'Crop images to any shape or ratio.',category:'Resize & crop',icon:'Crop'},
  {slug:'social-media-resizer',name:'Social Media Resizer',description:'Perfect sizes for every social platform.',category:'Resize & crop',icon:'PanelsTopLeft'},
  {slug:'rotate-flip',name:'Rotate & Flip',description:'Rotate, mirror and straighten images.',category:'Resize & crop',icon:'RotateCw'},
  {slug:'circle-rounded-cropper',name:'Circle & Rounded Cropper',description:'Create circular and rounded PNG images.',category:'Resize & crop',icon:'Circle'},
  {slug:'image-grid-splitter',name:'Image Grid Splitter',description:'Split one image into downloadable tiles.',category:'Resize & crop',icon:'Grid2X2'},
  {slug:'no-crop-ratio-padder',name:'No-Crop Ratio Padder',description:'Fit images into a new ratio without cropping.',category:'Resize & crop',icon:'Frame'},
  {slug:'image-compressor',name:'Image Compressor',description:'Reduce file size while keeping quality.',category:'Compress & convert',icon:'Gauge',popular:true},
  {slug:'bulk-image-compressor',name:'Bulk Image Compressor',description:'Compress multiple images in one go.',category:'Compress & convert',icon:'Files'},
  {slug:'jpg-to-png',name:'JPG to PNG Converter',description:'Convert JPG images into PNG files.',category:'Compress & convert',icon:'FileImage'},
  {slug:'png-to-jpg',name:'PNG to JPG Converter',description:'Convert transparent PNGs to JPG.',category:'Compress & convert',icon:'FileImage'},
  {slug:'image-to-webp',name:'Image to WebP Converter',description:'Create lightweight WebP images.',category:'Compress & convert',icon:'FileImage'},
  {slug:'webp-to-jpg-png',name:'WebP to JPG / PNG',description:'Convert WebP images to common formats.',category:'Compress & convert',icon:'Repeat'},
  {slug:'image-to-pdf',name:'Image to PDF',description:'Combine images into a clean PDF.',category:'Compress & convert',icon:'FileText'},
  {slug:'image-base64',name:'Image ↔ Base64',description:'Encode images or decode Base64 data.',category:'Compress & convert',icon:'Code'},
  {slug:'photo-filters',name:'Photo Filters & Adjustments',description:'Tune brightness, contrast and color.',category:'Filters & color',icon:'SlidersHorizontal',popular:true},
  {slug:'black-white',name:'Black & White',description:'Create balanced grayscale images.',category:'Filters & color',icon:'Contrast'},
  {slug:'blur-pixelate',name:'Blur & Pixelate',description:'Blur or pixelate selected image areas.',category:'Filters & color',icon:'Scan'},
  {slug:'color-picker-palette',name:'Color Picker & Palette',description:'Pick pixel colors and extract palettes.',category:'Filters & color',icon:'Pipette'},
  {slug:'color-inverter',name:'Color Inverter',description:'Create a negative color effect.',category:'Filters & color',icon:'Blend'},
  {slug:'sharpen-vignette',name:'Sharpen & Vignette',description:'Add crispness and subtle edge shading.',category:'Filters & color',icon:'Aperture'},
  {slug:'duotone-maker',name:'Duotone Effect Maker',description:'Turn photos into two-tone artwork.',category:'Filters & color',icon:'Palette'},
  {slug:'background-remover',name:'Color Background Remover',description:'Remove a solid-color background.',category:'Filters & color',icon:'Eraser'},
  {slug:'add-watermark',name:'Add Watermark',description:'Protect images with text or logo marks.',category:'Text & mockups',icon:'Stamp'},
  {slug:'meme-generator',name:'Meme Generator',description:'Add bold captions to your images.',category:'Text & mockups',icon:'Type'},
  {slug:'screenshot-mockup',name:'Screenshot Mockup Frame',description:'Present screenshots in device-style frames.',category:'Text & mockups',icon:'Monitor'},
  {slug:'polaroid-border',name:'Polaroid & Border Frame',description:'Add a classic photo print border.',category:'Text & mockups',icon:'Image'},
  {slug:'photo-collage',name:'Photo Collage & Merger',description:'Combine multiple photos into one canvas.',category:'Text & mockups',icon:'LayoutGrid'},
  {slug:'favicon-generator',name:'Favicon Generator',description:'Create a complete favicon size bundle.',category:'Developer & utility',icon:'Globe'},
  {slug:'exif-stripper',name:'Privacy EXIF Stripper',description:'Inspect image details and remove metadata.',category:'Developer & utility',icon:'ShieldCheck'},
  {slug:'before-after',name:'Before / After Comparison',description:'Compare two images with a split slider.',category:'Developer & utility',icon:'Columns2'},
  {slug:'qr-code-generator',name:'QR Code Generator',description:'Create QR codes from links or text.',category:'Developer & utility',icon:'QrCode'},
  {slug:'image-to-ascii',name:'Image to ASCII Art',description:'Turn pictures into text-based artwork.',category:'Developer & utility',icon:'Terminal'},
  {slug:'svg-raster-converter',name:'SVG to PNG / WebP',description:'Rasterize SVG graphics at high resolution.',category:'Developer & utility',icon:'FileCode'},
];

export function getTool(slug: string) { return tools.find((tool) => tool.slug === slug); }
