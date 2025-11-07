import { GalleryVerticalEnd } from 'lucide-react';

import { SignupForm } from '@/components/signup-form';
import Image from 'next/image';
export default function SignupPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-bold text-2xl">
            <div className="bg-primary text-primary-foreground flex size-11 items-center justify-center rounded-md p-1">
              <Image
                src="/logoBee.png"
                alt="Logo Icon"
                width={50}
                height={50}
              />
            </div>
            The Hive
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <SignupForm />
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <Image
          src="/hive-background.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
          fill
        />
      </div>
    </div>
  );
}
