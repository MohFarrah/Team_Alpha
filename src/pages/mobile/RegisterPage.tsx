import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignUpForm } from '../../components/auth/SignUpForm'

interface MobileRegisterProps {
  isDarkMode: boolean
  toggleDarkMode: () => void
}

export function MobileRegisterPage({ isDarkMode, toggleDarkMode }: MobileRegisterProps) {
  return (
    <AuthPageChrome
      headerPrompt="Already have an account?"
      headerActionLabel="Sign In"
      headerActionTo="/m/auth"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <SignUpForm basePath="/m" />
    </AuthPageChrome>
  )
}
