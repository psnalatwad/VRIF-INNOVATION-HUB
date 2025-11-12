
const Gallery = () => {
  return (
    <section id="gallery" className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-primary mb-6">VRIF Gallery</h2>
      <p className="mb-8">Explore our facilities and events through these images from VRIF, VTU Belagavi:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBag84z-xFnHnKsKIlI9Xkv-247h5fs3MquQ&s" 
              alt="VRIF Lab 1"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary">Research Laboratory</h3>
          </div>
        </div>
        
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS06hOpuEFH_cD370gmINlX_aoK493FIr3l9Q&s" 
              alt="VRIF Event"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary">Innovation Workshop</h3>
          </div>
        </div>
        
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw3RXxcoRYCY7zx6gzaqmdAtUpcBUvQr_Oug&s" 
              alt="VRIF Startup"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary">Startup Pitch Session</h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
