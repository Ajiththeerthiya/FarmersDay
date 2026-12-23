import CertificateForm from './certificate-form';
import ShareQr from './share-qr';

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">✦</span>
            Farmers’ Day
          </a>
          <ShareQr />
        </div>
      </header>
      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span aria-hidden="true">✦</span> A SCHOOL TRIBUTE</p>
            <h1 id="hero-title">Honouring our <em>farmers.</em></h1>
            <p className="hero-description">Celebrate the farmer in your family with a personalised certificate of appreciation.</p>
            <a className="hero-link" href="#certificate">Create a certificate <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" role="img" aria-label="Illustration of an Indian farmer holding a bundle of wheat" />
        </section>
        <CertificateForm />
      </main>
      <footer className="site-footer"><div className="shell">Farmers’ Day <span aria-hidden="true">✦</span> A school tribute to the people who grow our food.</div></footer>
    </>
  );
}
