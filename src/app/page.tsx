import { LoginForm } from '@/components/auth/LoginForm';
import { MangroveIcon } from '@/components/icons/MangroveIcon';

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
            <MangroveIcon className="h-12 w-12 text-primary" />
            <h1 className="text-3xl font-bold text-foreground mt-4">Mangrove Sentinel</h1>
            <p className="text-muted-foreground">Sign in to access the community dashboard.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
