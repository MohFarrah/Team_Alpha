import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignInForm } from '../../components/auth/SignInForm'

export function DesktopAuthenticationPage() {
  return (
    <AuthPageChrome
      headerPrompt="Don't have an account?"
      headerActionLabel="Create account"
      headerActionTo="/desktop/register"
    >
      <SignInForm basePath="/desktop" />
    </AuthPageChrome>
  )
}
