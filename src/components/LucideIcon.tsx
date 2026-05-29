/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function LucideIcon({ name, className, size = 20 }: LucideIconProps) {
  // Safe dynamic lookup on Lucide React Icons
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) {
    // Fallback if icon is missing
    return <Icons.HelpCircle className={className} size={size} />;
  }
  return <IconComponent className={className} size={size} />;
}
