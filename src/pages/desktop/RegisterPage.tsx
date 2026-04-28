import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignUpForm } from '../../components/auth/SignUpForm'

export function DesktopRegisterPage() {
  return (
    <AuthPageChrome
      headerPrompt="Already have an account?"
      headerActionLabel="Sign In"
      headerActionTo="/desktop/auth"
    >
      <SignUpForm basePath="/desktop" />
    </AuthPageChrome>
  )
}
