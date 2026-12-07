param(
  [Parameter(Mandatory = $true)]
  [string]$Destination
)

$ErrorActionPreference = "Stop"
$clientRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$workspaceRoot = Split-Path -Parent $clientRoot
$serverRoot = Join-Path $workspaceRoot "hospital-server"

if (-not (Test-Path -LiteralPath $serverRoot -PathType Container)) {
  throw "Expected sibling hospital-server folder was not found."
}

$destinationPath = [System.IO.Path]::GetFullPath($Destination)
foreach ($sourceRoot in @($clientRoot, $serverRoot)) {
  $sourcePath = [System.IO.Path]::GetFullPath($sourceRoot).TrimEnd("\")
  if (
    $destinationPath.Equals($sourcePath, [System.StringComparison]::OrdinalIgnoreCase) -or
    $destinationPath.StartsWith(
      "$sourcePath\",
      [System.StringComparison]::OrdinalIgnoreCase
    )
  ) {
    throw "Destination must be outside both source repositories."
  }
}

if (Test-Path -LiteralPath $destinationPath) {
  if (Get-ChildItem -LiteralPath $destinationPath -Force | Select-Object -First 1) {
    throw "Destination already exists and is not empty."
  }
} else {
  New-Item -ItemType Directory -Path $destinationPath | Out-Null
}

$excludedDirectories = @(
  ".git",
  "node_modules",
  "dist",
  "build",
  "coverage",
  ".vercel",
  ".vscode",
  ".idea",
  ".cache",
  ".vite",
  ".turbo",
  "logs",
  "tmp",
  "temp",
  "test-results",
  "playwright-report"
)
$excludedExtensions = @(
  ".log",
  ".bson",
  ".dump",
  ".archive",
  ".sql",
  ".csv",
  ".xlsx",
  ".tmp",
  ".bak",
  ".orig",
  ".swp"
)
$textExtensions = @(
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".json",
  ".md",
  ".txt",
  ".html",
  ".css",
  ".ps1",
  ".yml",
  ".yaml",
  ".example",
  ".gitignore"
)
$secretPatterns = @(
  "-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----",
  "mongodb(?:\+srv)?://[^\s/:]+:[^\s/@]+@",
  "\b(?:gh[pousr]_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,})\b",
  "(?im)^\s*(?:ACCESS_TOKEN_SECRET|GOOGLE_CLIENT_SECRET|PRIVATE_KEY|API_KEY)\s*=\s*(?!your_|replace_|<|example)[^\s]{20,}"
)

function Get-PackageFiles([string]$Root) {
  foreach ($entry in Get-ChildItem -LiteralPath $Root -Force) {
    if ($entry.PSIsContainer) {
      if ($excludedDirectories -notcontains $entry.Name) {
        Get-PackageFiles $entry.FullName
      }
      continue
    }

    $name = $entry.Name
    $extension = $entry.Extension.ToLowerInvariant()
    if (
      $name -eq ".env" -or
      ($name.StartsWith(".env.") -and $name -ne ".env.example") -or
      $name -eq "project_structure.txt" -or
      $excludedExtensions -contains $extension
    ) {
      continue
    }

    $entry
  }
}

function Find-PossibleExposures($Files) {
  $found = @()
  foreach ($file in $Files) {
    if ($textExtensions -notcontains $file.Extension.ToLowerInvariant() -and $file.Name -ne ".env.example") {
      continue
    }

    $content = [System.IO.File]::ReadAllText($file.FullName)
    foreach ($pattern in $secretPatterns) {
      if ([regex]::IsMatch($content, $pattern)) {
        $found += $file.FullName
        break
      }
    }
  }
  $found
}

$sources = @(
  @{ Name = "hospital-client"; Path = $clientRoot },
  @{ Name = "hospital-server"; Path = $serverRoot }
)
$sourceFiles = @()
foreach ($source in $sources) {
  $sourceFiles += Get-PackageFiles $source.Path
}

$possibleExposures = Find-PossibleExposures $sourceFiles

if ($possibleExposures.Count -gt 0) {
  Write-Output "Potential credential-like content found (values withheld):"
  $possibleExposures | Sort-Object -Unique | ForEach-Object { Write-Output " - $_" }
  throw "Resolve the listed files before creating the delivery package."
}

$packageRoot = Join-Path $destinationPath "Vitaora-Health-Client-Delivery"
New-Item -ItemType Directory -Path $packageRoot | Out-Null
foreach ($source in $sources) {
  $targetRoot = Join-Path $packageRoot $source.Name
  foreach ($file in (Get-PackageFiles $source.Path)) {
    $relativePath = $file.FullName.Substring($source.Path.Length).TrimStart([char[]]@("\", "/"))
    $targetPath = Join-Path $targetRoot $relativePath
    $targetDirectory = Split-Path -Parent $targetPath
    if (-not (Test-Path -LiteralPath $targetDirectory)) {
      New-Item -ItemType Directory -Path $targetDirectory -Force | Out-Null
    }
    Copy-Item -LiteralPath $file.FullName -Destination $targetPath
  }
}

$packagedFiles = Get-PackageFiles $packageRoot
$packageExposures = Find-PossibleExposures $packagedFiles
if ($packageExposures.Count -gt 0) {
  Write-Output "Potential credential-like content in packaged files (values withheld):"
  $packageExposures | Sort-Object -Unique | ForEach-Object { Write-Output " - $_" }
  throw "Resolve the listed files before creating the delivery archive."
}

$archivePath = Join-Path $destinationPath "Vitaora-Health-Client-Delivery.zip"
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory(
  $packageRoot,
  $archivePath,
  [System.IO.Compression.CompressionLevel]::Optimal,
  $false
)

Write-Output "Package folder: $packageRoot"
Write-Output "Package archive: $archivePath"
Write-Output "Secret scan: no likely embedded credentials found in packaged text files."
