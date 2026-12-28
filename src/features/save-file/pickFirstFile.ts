export function pickFirstFile(
  files: FileList | readonly File[] | null,
): File | null {
  if (!files || files.length === 0) {
    return null
  }

  return files[0] ?? null
}
