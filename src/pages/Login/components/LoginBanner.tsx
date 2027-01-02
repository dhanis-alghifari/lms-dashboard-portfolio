import { Icon } from '@/components/icons';
import imgContainer from '@/assets/img-container.png';

export function LoginBanner() {
  return (
    <section className="bg-main text-foreground flex flex-col justify-between p-5">
      <div className="border-line flex h-full flex-col overflow-hidden rounded-xl border">
        <div className="mb-6.75 p-16">
          <Icon.LogoKodingUp className="mb-4" />
          <h1 className="text-foreground mb-3 text-2xl/8 font-semibold">Secure Access Portal</h1>
          <p className="text-foreground max-w-90 text-base/6 font-medium">
            Continue your learning journey and master the skills that matter.
          </p>
        </div>

        <div className="relative min-h-0 flex-1">
          <img
            className="absolute inset-0 size-full object-cover"
            src={imgContainer}
            alt="People Coding"
          />
        </div>
      </div>
    </section>
  );
}
