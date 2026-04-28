import { AuthPageChrome } from '../../components/auth/AuthPageChrome'
import { SignUpForm } from '../../components/auth/SignUpForm'

// تعريف الأنواع لضمان توافق TypeScript ومنع الخطأ السابق
interface MobileRegisterProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function MobileRegisterPage({ isDarkMode, toggleDarkMode }: MobileRegisterProps) {
  return (
    <AuthPageChrome
      headerPrompt="Already have an account?"
      headerActionLabel="Sign In"
      headerActionTo="/m/auth"
      // تمرير الخصائص ليعمل زر التبديل في الهيدر
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      <SignUpForm basePath="/m" />
    </AuthPageChrome>
  )
}