import { readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const manifestPath = process.argv[2] ?? 'docs/harness/visual-comparisons.json'
const outputDir = 'artifacts/visual/results'
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'))
if (!Array.isArray(manifest) || manifest.length === 0) {
  throw new Error('비교할 화면 목록이 필요합니다.')
}
await mkdir(outputDir, { recursive: true })
const results = []
for (const entry of manifest) {
    if (!/^[a-zA-Z0-9_-]+$/.test(entry.id)) throw new Error('잘못된 비교 ID')
    const result = { id: entry.id, status: 'NOT RUN' }
    results.push(result)
    let reference
    let actual
    try {
      reference = PNG.sync.read(await readFile(entry.reference))
    } catch {
      result.reason = '원본 PNG가 없거나 읽을 수 없습니다.'
      continue
    }
    try {
      actual = PNG.sync.read(await readFile(entry.capture))
      result.actual = entry.capture
    } catch {
      result.reason = 'Storybook 또는 앱 캡처 PNG가 없거나 읽을 수 없습니다.'
      continue
    }

    if (reference.width !== actual.width || reference.height !== actual.height) {
      result.reason = '원본과 캡처 크기가 다릅니다.'
      result.referenceSize = [reference.width, reference.height]
      result.actualSize = [actual.width, actual.height]
      continue
    }

    const diff = new PNG({ width: reference.width, height: reference.height })
    const differentPixels = pixelmatch(reference.data, actual.data, diff.data, reference.width, reference.height, {
      threshold: 0,
      includeAA: true,
    })
    const diffPath = path.join(outputDir, entry.id + '-diff.png')
    await writeFile(diffPath, PNG.sync.write(diff))
    result.differentPixels = differentPixels
    result.totalPixels = reference.width * reference.height
    result.diff = diffPath
    result.status = differentPixels === 0 ? 'PASS' : 'FAIL'
}
await writeFile(path.join(outputDir, 'summary.json'), JSON.stringify(results, null, 2))
for (const result of results) {
  console.log(result.id, result.status, result.reason ?? (result.differentPixels + ' / ' + result.totalPixels))
}
if (results.some((result) => result.status !== 'PASS')) process.exitCode = 1
