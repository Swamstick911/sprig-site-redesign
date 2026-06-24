import { defineConfig } from 'astro/config';

// Clean Sprig marketing site. Static by default, no SSR data dependencies.
export default defineConfig({
  site: 'https://sprig.hackclub.com',
  vite: {
    // Pre-bundle three and its addons so Vite does not re-optimize mid-load
    // (which otherwise causes transient 504 "Outdated Optimize Dep" errors).
    optimizeDeps: {
      include: [
        'three',
        'three/addons/loaders/GLTFLoader.js',
        'three/addons/loaders/DRACOLoader.js',
        'three/addons/environments/RoomEnvironment.js',
      ],
    },
  },
});
