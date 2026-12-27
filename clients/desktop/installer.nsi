Unicode true
!include "MUI2.nsh"
Name "OrboBot"
OutFile "dist/OrboBot-Setup-1.1.0.exe"
InstallDir "$LOCALAPPDATA\OrboBot"
RequestExecutionLevel user
!define MUI_ABORTWARNING
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_LANGUAGE "English"
Section "Install"
  SetOutPath "$INSTDIR"
  File /r "dist/win-unpacked/*.*"
  CreateShortcut "$DESKTOP\OrboBot.lnk" "$INSTDIR\OrboBot.exe"
  CreateDirectory "$SMPROGRAMS\OrboBot"
  CreateShortcut "$SMPROGRAMS\OrboBot\OrboBot.lnk" "$INSTDIR\OrboBot.exe"
  CreateShortcut "$SMPROGRAMS\OrboBot\Uninstall.lnk" "$INSTDIR\Uninstall.exe"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
SectionEnd
Section "Uninstall"
  Delete "$DESKTOP\OrboBot.lnk"
  Delete "$SMPROGRAMS\OrboBot\OrboBot.lnk"
  Delete "$SMPROGRAMS\OrboBot\Uninstall.lnk"
  RMDir "$SMPROGRAMS\OrboBot"
  RMDir /r "$INSTDIR"
SectionEnd
