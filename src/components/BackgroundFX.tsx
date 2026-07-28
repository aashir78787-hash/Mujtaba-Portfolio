export function BackgroundFX() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Light Base */}
      <div className="absolute inset-0 bg-slate-50" />
      
      {/* Ambient Gradient Mesh */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-300/40 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] rounded-full bg-teal-300/30 blur-[100px]" />
        <div className="absolute bottom-[-20%] left-[20%] w-[50%] h-[40%] rounded-full bg-indigo-400/20 blur-[120px]" />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10L40 10M10 0L10 40' stroke='%23000' fill='none'/%3E%3C/svg%3E")` }} 
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-50/80 via-transparent to-transparent opacity-80" />
    </div>
  );
}
