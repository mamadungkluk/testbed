// TypeScript declaration for X3DOM custom elements
import 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      x3d: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      scene: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      inline: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & { url?: string; namespacename?: string };
      // Tambahkan elemen X3D lain jika perlu
    }
  }
}
