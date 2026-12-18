import { Link, type LinkProps } from 'react-router-dom';
import { isEnabled } from '../../config/features';

/**
 * Feature-aware internal router Link wrapper.
 * Automatically suppresses navigation links targeting disabled feature routes.
 */
export function SafeLink({ to, ...props }: LinkProps) {
  const targetPath = typeof to === 'string' ? to : to.pathname ?? '';
  if (targetPath && !isEnabled(targetPath)) {
    return null;
  }

  return <Link to={to} {...props} />;
}
