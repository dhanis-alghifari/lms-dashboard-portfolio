import { Icon } from '@/components/icons';
import imgContainer from '@/assets/img-container.png';

export function LoginBanner() {
  return (
    <section className="bg-main text-foreground flex flex-col justify-between p-5">
      <div className="border-line flex h-full flex-col overflow-hidden rounded-xl border">
        <div className="mb-6.5 p-16">
          <Icon.LogoKodingUp className="mb-4" />
          <h1 className="text-foreground mb-3 text-2xl/8 font-semibold">Secure Access Portal</h1>
          <p className="text-foreground mt-2 text-base/6 font-medium">
            Continue your learning journey and master the skills that matter.
          </p>
        </div>

        <div className="flex w-full flex-1">
          <img
            className="h-full w-full rounded-b-xl object-cover"
            src={imgContainer}
            alt="People Coding"
          />
        </div>
      </div>
    </section>
  );
}
