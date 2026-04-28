import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignUpForm } from '../../components/auth/SignUpForm'

interface AuthPageProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function DesktopRegisterPage({ isDarkMode, toggleDarkMode }: AuthPageProps) {
  return (
    <AuthPageChrome 
      headerPrompt="Already have an account?"
      headerActionLabel="Sign In"
      headerActionTo="/desktop/auth"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <SignUpForm basePath="/desktop" />
    </AuthPageChrome>
  )
}
