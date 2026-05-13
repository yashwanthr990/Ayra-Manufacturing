export default function Marquee() {
  const items = [
    "CNC Machining", "✦", 
    "Laser Cutting", "✦", 
    "3D Printing", "✦", 
    "Surface Finishing", "✦", 
    "Rapid Prototyping", "✦", 
    "Global Export", "✦",
    "CNC Machining", "✦", 
    "Laser Cutting", "✦", 
    "3D Printing", "✦", 
    "Surface Finishing", "✦", 
    "Rapid Prototyping", "✦", 
    "Global Export", "✦"
  ];

  return (
    <div className="bg-brand-500 border-y border-brand-600 py-3 overflow-hidden relative">
      <div className="marquee-track flex items-center space-x-8">
        {items.map((item, index) => (
          <span 
            key={index} 
            className={`whitespace-nowrap ${item === "✦" ? "text-dark-900 opacity-50" : "text-dark-950 font-bold uppercase tracking-wider text-sm"}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
