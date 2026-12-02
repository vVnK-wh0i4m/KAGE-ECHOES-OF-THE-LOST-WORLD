// afterPack hook: replaces Wine/rcedit resource editing with resedit (pure JS).
// Sets icon + version info on the packaged KAGE executable.

import fs from 'node:fs'
import path from 'node:path'
import { NtExecutable, NtExecutableResource, Data, Resource } from 'resedit'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))

export default async function afterPack(context) {
  const appOutDir = context.appOutDir
  const exeName = `${context.packager.appInfo.productFilename}.exe`
  const exePath = path.join(appOutDir, exeName)
  if (!fs.existsSync(exePath)) {
    console.log(`[kage-resedit] exe not found: ${exePath} (skipped)`)
    return
  }
  const data = fs.readFileSync(exePath)
  const exe = NtExecutable.from(data, { ignoreCert: true })
  const res = NtExecutableResource.from(exe)

  // --- icon ---
  const iconData = fs.readFileSync(path.join(here, 'build', 'icon.ico'))
  const iconFile = Data.IconFile.from(iconData)
  const groups = Resource.IconGroupEntry.fromEntries(res.entries)
  const groupId = groups.length > 0 ? groups[0].id : 1
  Resource.IconGroupEntry.replaceIconsForResource(res.entries, groupId, 1033, iconFile.icons.map((item) => item.data))

  // --- version info ---
  const viList = Resource.VersionInfo.fromEntries(res.entries)
  let vi = viList[0]
  if (!vi) {
    vi = Resource.VersionInfo.createEmpty()
  }
  vi.setFileVersion(1, 0, 0, 0, 1033)
  vi.setProductVersion(1, 0, 0, 0, 1033)
  vi.setStringValues(
    { lang: 1033, codepage: 1200 },
    {
      FileDescription: 'KAGE: Echoes of the Lost World',
      ProductName: 'KAGE Echoes of the Lost World',
      CompanyName: 'KAGE Studio',
      LegalCopyright: 'Copyright (c) 2026 KAGE Studio',
      OriginalFilename: exeName,
      InternalName: exeName.replace('.exe', ''),
      FileVersion: '1.0.0.0',
      ProductVersion: '1.0.0',
    }
  )
  vi.outputToResourceEntries(res.entries)

  res.outputResource(exe)
  fs.writeFileSync(exePath, Buffer.from(exe.generate()))
  console.log(`[kage-resedit] icon + version info applied to ${exeName}`)
}
