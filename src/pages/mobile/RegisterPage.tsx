import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignUpForm } from '../../components/auth/SignUpForm'

export function MobileRegisterPage() {
  return (
    <AuthPageChrome
      headerPrompt="Already have an account?"
      headerActionLabel="Sign In"
      headerActionTo="/m/auth"
    >
      <SignUpForm basePath="/m" />
    </AuthPageChrome>
  )
}
