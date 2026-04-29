# PowerShell script to fix en.ts translations

$filePath = "c:\Users\Apocaliptyco\Desktop\Skylos\Landing-page-v2\src\translations\en.ts"
$content = Get-Content $filePath -Raw

# Fix 1: Replace trackRecord nested structure and add innovation
$oldPattern1 = @"
      trackRecord: \{
        ml: \{
          title: 'Machine Learning & AI',
          description: 'Advanced ML algorithms for predictive analytics, automation, and intelligent decision making'
        \},
        nlp: \{
          title: 'Natural Language Processing',
          description: 'Sophisticated text analysis and conversational AI systems for enhanced communication'
        \},
        vision: \{
          title: 'Computer Vision & Real-time Processing',
          description: 'Image recognition and visual data processing with high-performance real-time capabilities'
        \}
      \}
"@

$newPattern1 = @"
      trackRecord: {
        title: 'Proven Track Record',
        description: 'Collective experience across industries with measurable business impact and ROI'
      },
      innovation: {
        title: 'Innovation Focus',
        description: 'Background in cutting-edge research combined with practical implementation expertise'
      }
"@

$content = $content -replace [regex]::Escape($oldPattern1), $newPattern1

# Fix 2: Move footer from inside briefing to root level
# First, extract the footer object
$footerPattern = @"
      footer: \{[\s\S]*?termsOfService: 'Terms of Service'[\s\S]*?\}
      \}
"@

if ($content -match $footerPattern) {
    $footerContent = $matches[0]
    # Remove footer from briefing
    $content = $content -replace [regex]::Escape($footerContent), '      }'
$footerContent = $footerContent.TrimEnd() -replace '^\s{6}', '  ' # Adjust indentation
    # Add footer at root level (before final closing brace)
    $content = $content -replace '(\}\s*)$', "$footerContent`r`n`$1"
}

# Write back to file
Set-Content -Path $filePath -Value $content -NoNewline

Write-Host "Translations fixed successfully!"
"@
