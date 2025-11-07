import { LoginForm } from '@/components/login-form';

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-[url('/hive-background.svg')] bg-cover bg-center">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  );
}
