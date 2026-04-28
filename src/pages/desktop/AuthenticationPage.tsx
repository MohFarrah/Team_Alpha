import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignInForm } from '../../components/auth/SignInForm'

interface AuthPageProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function DesktopAuthenticationPage({ isDarkMode, toggleDarkMode }: AuthPageProps) {
  return (
    <AuthPageChrome 
      headerPrompt="Don't have an account?"
      headerActionLabel="Sign Up"
      headerActionTo="/desktop/register"
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <SignInForm basePath="/desktop" />
    </AuthPageChrome>
  )
}
