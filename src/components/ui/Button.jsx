import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Button({ to, href, children, variant = 'primary', showArrow = false, className = '', onClick }) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200';
  const variants = {
    primary: 'bg-[#8B6B0A] text-white hover:bg-[#6B5108] shadow-sm hover:shadow-md',
    outline: 'border-2 border-[#8B6B0A] text-[#8B6B0A] hover:bg-[#8B6B0A] hover:text-white',
    white: 'bg-white text-[#8B6B0A] hover:bg-gray-50 shadow-sm',
    'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-[#8B6B0A]',
  };

  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={16} />}
    </>
  );

  if (to) return <Link to={to} className={classes}>{content}</Link>;
  if (href) return <a href={href} className={classes}>{content}</a>;
  return <button onClick={onClick} className={classes}>{content}</button>;
}
