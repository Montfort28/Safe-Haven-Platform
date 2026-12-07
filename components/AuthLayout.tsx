import Image from 'next/image';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

type AuthLayoutProps = {
  panelTitle: string;
  panelDescription: string;
  googleLabel: string;
  footer: React.ReactNode;
  children: React.ReactNode;
};

export default function AuthLayout({
  panelTitle,
  panelDescription,
  googleLabel,
  footer,
  children,
}: AuthLayoutProps) {
  return (
    <main className="auth-page min-h-screen">
      <div className="auth-layout">
        <section className="auth-panel" aria-labelledby="auth-panel-title">
          <Link href="/" aria-label="Safe Haven home" className="auth-panel-brand">
            <BrandLogo />
          </Link>
          <h2 id="auth-panel-title">{panelTitle}</h2>
          <p className="auth-panel-intro">{panelDescription}</p>
          {children}
          <div className="auth-google-divider" aria-hidden="true">
            <span>or</span>
          </div>
          <button className="auth-google-button" type="button" disabled>
            <Image
              src="/images/google-icon-transparent.png"
              alt=""
              aria-hidden="true"
              width={17}
              height={17}
              unoptimized
            />
            <span>{googleLabel}</span>
          </button>
          <div className="auth-footnote">{footer}</div>
        </section>
      </div>
    </main>
  );
}
