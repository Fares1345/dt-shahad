interface ShahadSettings { shahad_motion?: boolean; shahad_particles?: boolean }

export function shahadSettings(settings: unknown): Required<ShahadSettings> {
  const values = settings as ShahadSettings | undefined;
  return { shahad_motion: values?.shahad_motion !== false, shahad_particles: values?.shahad_particles !== false };
}
