import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignInForm } from '../../components/auth/SignInForm'

interface MobileAuthProps {
  isDarkMode: boolean
  toggleDarkMode: () => void
}

export function MobileAuthenticationPage({ isDarkMode, toggleDarkMode }: MobileAuthProps) {
  return (
    <AuthPageChrome
      headerPrompt="Don't have an account?"
      headerActionLabel="Create account"
      headerActionTo="/m/register"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <SignInForm basePath="/m" />
    </AuthPageChrome>
  )
}
