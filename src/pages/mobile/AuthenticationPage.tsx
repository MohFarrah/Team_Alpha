import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignInForm } from '../../components/auth/SignInForm'

export function MobileAuthenticationPage() {
  return (
    <AuthPageChrome
      headerPrompt="Don't have an account?"
      headerActionLabel="Create account"
      headerActionTo="/m/register"
    >
      <SignInForm basePath="/m" />
    </AuthPageChrome>
  )
}
