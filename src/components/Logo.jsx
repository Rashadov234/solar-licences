import common from '../content/components/common.json';
import logo from '../assets/logo.svg';
import './Logo.css';

export default function Logo({ className = '' }) {
  return <img className={`logo ${className}`} src={logo} alt={common.logoAlt} />;
}
