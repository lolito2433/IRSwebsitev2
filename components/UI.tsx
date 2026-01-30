
import React from 'react';

export const Button: React.FC<{
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}> = ({ children, variant = 'primary', className = '', onClick, type = 'button' }) => {
  const baseStyles = "px-10 py-4 font-bold transition-all duration-300 rounded-sm inline-block text-center uppercase tracking-widest text-[0.75rem] active:scale-95";
  const variants = {
    primary: "bg-irs-green text-white hover:bg-[#1e3d1a] border border-irs-green shadow-lg shadow-irs-green/10",
    secondary: "bg-white text-irs-green hover:bg-gray-50 border border-gray-100 shadow-sm",
    outline: "border-2 border-irs-green text-irs-green hover:bg-irs-green hover:text-white"
  };
  
  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export const MeshGraphic: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative ${className}`}>
    <svg width="400" height="400" viewBox="0 0 400 400" fill="none" className="opacity-20 text-irs-green">
      <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
      <circle cx="200" cy="200" r="120" stroke="currentColor" strokeWidth="0.5" />
      <path d="M200 20V380M20 200H380" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.3" />
      <g className="animate-pulse">
        <circle cx="200" cy="20" r="3" fill="currentColor" />
        <circle cx="380" cy="200" r="3" fill="currentColor" />
        <circle cx="200" cy="380" r="3" fill="currentColor" />
        <circle cx="20" cy="200" r="3" fill="currentColor" />
      </g>
      <path d="M110 110 L290 290 M110 290 L290 110" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.2" />
    </svg>
  </div>
);

export const Section: React.FC<{
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  bg?: 'white' | 'gray' | 'blueprint';
  className?: string;
  id?: string;
}> = ({ children, title, subtitle, bg = 'white', className = '', id }) => (
  <section id={id} className={`py-20 md:py-24 relative overflow-hidden ${
    bg === 'gray' ? 'bg-[#F9FAFB]' : bg === 'blueprint' ? 'bg-white bg-blueprint' : 'bg-white'
  } ${className}`}>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      {(title || subtitle) && (
        <div className="mb-12 md:mb-16 flex flex-col items-start text-left">
          {title && (
            <div className="flex flex-col mb-4 w-full">
              <span className="accent-line !mb-6"></span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tighter uppercase leading-[1.1]">{title}</h2>
            </div>
          )}
          {subtitle && <p className="text-xl text-gray-800 max-w-4xl leading-relaxed font-medium">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  </section>
);

export const Card: React.FC<{
  title: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}> = ({ title, children, className = '', icon }) => (
  <div className={`group p-10 bg-white border border-gray-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-irs-green/20 relative overflow-hidden ${className}`}>
    <div className="absolute top-0 left-0 w-1 h-0 bg-irs-green transition-all duration-500 group-hover:h-full"></div>
    {icon && <div className="mb-8 p-4 bg-irs-green-light w-fit rounded-sm group-hover:bg-irs-green group-hover:text-white transition-colors duration-300">{icon}</div>}
    <h3 className="text-[0.7rem] font-black mb-4 text-gray-400 tracking-[0.3em] uppercase group-hover:text-irs-green transition-colors">{title}</h3>
    <div className="text-gray-800 leading-relaxed text-[1rem] font-medium">{children}</div>
  </div>
);

export const Input: React.FC<{
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  name?: string;
}> = ({ label, type = 'text', required, placeholder, name }) => (
  <div className="mb-6">
    <label className="block text-[0.7rem] font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">
      {label} {required && <span className="text-irs-green">*</span>}
    </label>
    <input
      type={type}
      name={name}
      required={required}
      placeholder={placeholder}
      className="w-full px-5 h-[58px] border border-gray-200 rounded-sm focus:border-irs-green focus:ring-1 focus:ring-irs-green/10 outline-none transition-all text-base bg-gray-50/30 font-medium placeholder:text-gray-300"
    />
  </div>
);

export const TextArea: React.FC<{
  label: string;
  required?: boolean;
  placeholder?: string;
  name?: string;
}> = ({ label, required, placeholder, name }) => (
  <div className="mb-6">
    <label className="block text-[0.7rem] font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">
      {label} {required && <span className="text-irs-green">*</span>}
    </label>
    <textarea
      name={name}
      required={required}
      placeholder={placeholder}
      rows={4}
      className="w-full px-5 py-4 border border-gray-200 rounded-sm focus:border-irs-green focus:ring-1 focus:ring-irs-green/10 outline-none transition-all text-base bg-gray-50/30 font-medium placeholder:text-gray-300"
    />
  </div>
);

export const Select: React.FC<{
  label: string;
  options: string[];
  required?: boolean;
  name?: string;
  placeholder?: string;
}> = ({ label, options, required, name, placeholder }) => (
  <div className="mb-6 relative">
    <label className="block text-[0.7rem] font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">
      {label} {required && <span className="text-irs-green">*</span>}
    </label>
    <div className="relative">
      <select
        name={name}
        required={required}
        className="w-full px-5 h-[58px] border border-gray-200 rounded-sm focus:border-irs-green focus:ring-1 focus:ring-irs-green/10 outline-none transition-all text-base bg-gray-50/30 font-medium appearance-none cursor-pointer pr-12"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </div>
);

export const MultiSelect: React.FC<{
  label: string;
  options: string[];
  required?: boolean;
  placeholder?: string;
  maxSelected?: number;
  onChange?: (selected: string[]) => void;
}> = ({ label, options, required, placeholder, maxSelected = 4, onChange }) => {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (opt: string) => {
    let next: string[];
    if (selected.includes(opt)) {
      next = selected.filter(s => s !== opt);
    } else {
      if (selected.length >= maxSelected) return;
      next = [...selected, opt];
    }
    setSelected(next);
    onChange?.(next);
  };

  return (
    <div className="mb-6 relative" ref={containerRef}>
      <label className="block text-[0.7rem] font-black text-gray-400 mb-2 uppercase tracking-[0.2em]">
        {label} {required && <span className="text-irs-green">*</span>}
        {maxSelected > 1 && <span className="ml-2 lowercase font-medium opacity-60">(1 à {maxSelected} choix)</span>}
      </label>
      <div 
        className="w-full px-5 h-[58px] border border-gray-200 rounded-sm bg-gray-50/30 font-medium cursor-pointer flex justify-between items-center hover:border-irs-green transition-colors overflow-hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-wrap gap-2 pr-2 overflow-hidden items-center h-full">
          {selected.length > 0 ? (
            selected.map(s => (
              <span key={s} className="bg-irs-green text-white px-2 py-1 rounded-sm text-[0.6rem] font-bold uppercase tracking-wider flex items-center gap-1 shrink-0">
                {s}
                <svg onClick={(e) => { e.stopPropagation(); toggleOption(s); }} className="w-3 h-3 hover:text-white/70" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
            ))
          ) : (
            <span className="text-gray-300 text-base">{placeholder}</span>
          )}
        </div>
        <svg className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      
      {isOpen && (
        <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 shadow-2xl rounded-sm py-1 animate-in fade-in slide-in-from-top-1 duration-150">
          {options.map(opt => {
            const isSelected = selected.includes(opt);
            const isMaxReached = !isSelected && selected.length >= maxSelected;
            return (
              <div 
                key={opt}
                className={`px-5 py-3 flex items-center gap-3 transition-colors ${isMaxReached ? 'opacity-40 cursor-not-allowed grayscale' : 'hover:bg-gray-50 cursor-pointer'}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isMaxReached) toggleOption(opt);
                }}
              >
                <div className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-all ${isSelected ? 'bg-irs-green border-irs-green' : 'border-gray-300'}`}>
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className={`text-[0.9rem] ${isSelected ? 'text-gray-900 font-bold' : 'text-gray-600'}`}>
                  {opt}
                </span>
              </div>
            );
          })}
        </div>
      )}
      <input type="hidden" required={required} value={selected.join(',')} />
    </div>
  );
};
