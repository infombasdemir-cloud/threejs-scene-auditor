export function auditScene(scene) {
  const stats = { geometries: 0, materials: 0, textures: 0 };
  scene.traverse((obj) => {
    if (obj.geometry) stats.geometries += 1;
    if (obj.material) {
      const list = Array.isArray(obj.material) ? obj.material : [obj.material];
      stats.materials += list.length;
      for (const mat of list) {
        if (mat.map) stats.textures += 1;
      }
    }
  });
  return stats;
}
