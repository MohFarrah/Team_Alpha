import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignInForm } from '../../components/auth/SignInForm'

// تعريف الأنواع (Types) لضمان عدم ظهور أخطاء TypeScript
interface MobileAuthProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileAuthenticationPage({ isDarkMode, toggleDarkMode }: MobileAuthProps) {
  return (
    <AuthPageChrome
      headerPrompt="Don't have an account?"
      headerActionLabel="Create account"
      headerActionTo="/m/register"
      // تمرير الخصائص لزر التبديل
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <SignInForm basePath="/m" />
    </AuthPageChrome>
  )
}