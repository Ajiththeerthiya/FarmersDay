'use client';

import { useEffect, useRef, useState } from 'react';
import { certificateSize, drawCertificateArt } from './certificate-art';
import { loadPhoto, makeCertificate } from './certificate';

const fields = [
  { id: 'farmer', label: 'Name of the Farmer', placeholder: 'e.g. Ramesh Kumar', maxLength: 100 },
  { id: 'village', label: 'Village', placeholder: 'e.g. Rampur', maxLength: 100 },
  { id: 'student', label: 'Parent of', placeholder: 'Student’s full name', maxLength: 100 },
  { id: 'grade', label: 'Grade', placeholder: 'e.g. 7 or VII-B', maxLength: 24 },
];
const emptyDetails = { farmer: '', village: '', student: '', grade: '' };

export default function CertificateForm() {
  const [details, setDetails] = useState(emptyDetails);
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const [download, setDownload] = useState(null);
  const fileInput = useRef(null);
  const previewArt = useRef(null);
  const schoolLogo = useRef(null);
  const fiestaBadge = useRef(null);
  const selection = useRef(0);

  useEffect(() => {
    const canvas = previewArt.current;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawCertificateArt(ctx);
  }, []);

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url); }, [photo]);
  useEffect(() => () => { if (download) URL.revokeObjectURL(download.url); }, [download]);

  async function choosePhoto(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const currentSelection = ++selection.current;
    setDownload(null);
    setPhoto(null);
    setPhotoError('');
    setChecking(false);
    if (file.size > 10 * 1024 * 1024) {
      setPhotoError('Choose a photo that is 10 MB or smaller.');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPhotoError('Choose a JPG, PNG or WebP photo.');
      return;
    }

    setChecking(true);
    const url = URL.createObjectURL(file);
    try {
      const image = await loadPhoto(url);
      if (selection.current === currentSelection) setPhoto({ url, image, name: file.name });
      else URL.revokeObjectURL(url);
    } catch {
      URL.revokeObjectURL(url);
      if (selection.current === currentSelection) setPhotoError('This photo could not be opened. Try a different file.');
    } finally {
      if (selection.current === currentSelection) setChecking(false);
    }
  }

  function updateDetails(event) {
    const { name, value } = event.target;
    event.target.setCustomValidity('');
    setDetails((previous) => ({ ...previous, [name]: value }));
    setDownload(null);
    setError('');
  }

  async function submit(event) {
    event.preventDefault();
    if (checking) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(fields.map(({ id }) => [id, details[id].trim()]));
    const blank = fields.find(({ id }) => !values[id]);
    if (blank) {
      const input = form.elements.namedItem(blank.id);
      input.setCustomValidity('Please fill out this field.');
      input.reportValidity();
      return;
    }
    if (!photo) {
      setPhotoError('Choose a photo of the farmer to continue.');
      fileInput.current.focus();
      return;
    }

    setError('');
    try {
      const logos = [schoolLogo.current, fiestaBadge.current];
      const loading = logos.filter((logo) => !logo.complete || !logo.naturalWidth);
      if (loading.length) await Promise.all(loading.map((logo) => logo.decode()));
      const pdf = makeCertificate(values, photo.image, ...logos);
      const name = values.farmer.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').trim();
      const filename = name ? `Farmers Day - ${name}.pdf` : 'Farmers Day Certificate.pdf';
      const url = URL.createObjectURL(pdf);
      setDownload({ url, filename });
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
    } catch {
      setError('The certificate could not be made. Please try again.');
    }
  }

  return (
    <section className="work-area" id="certificate" aria-labelledby="form-title">
      <div className="form-card">
        <h2 id="form-title">Create a certificate</h2>
        <p className="section-description">Add the farmer’s details to personalise their certificate.</p>
        <form onSubmit={submit}>
          <fieldset>
            <label className="photo-label" htmlFor="photo">Upload Photo</label>
            <div className="upload-area" data-invalid={Boolean(photoError)}>
              <input ref={fileInput} id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={choosePhoto} aria-describedby={photoError ? 'photo-error' : 'photo-help'} aria-invalid={Boolean(photoError)} aria-required="true" />
              {photo ? <img src={photo.url} className="photo-thumb" alt="" /> : <span className="upload-icon" aria-hidden="true">↑</span>}
              <span className="upload-copy"><strong>{checking ? 'Opening photo…' : photo ? photo.name : 'Choose a photo'}</strong><small id="photo-help">{photo ? 'Tap to replace' : 'JPG, PNG or WebP · Up to 10 MB'}</small></span>
            </div>
            {photoError && <p className="error" id="photo-error" role="alert">{photoError}</p>}
            <div className="field-grid">
              {fields.map(({ id, label, placeholder, maxLength }) => (
                <label key={id} className="field" htmlFor={id}>
                  <span>{label}</span>
                  <input id={id} name={id} value={details[id]} onChange={updateDetails} placeholder={placeholder} maxLength={maxLength} required />
                </label>
              ))}
            </div>
            <button className="primary-button submit-button" type="submit" disabled={checking}>Submit &amp; download certificate <span aria-hidden="true">↓</span></button>
          </fieldset>
          {error && <p className="error" role="alert">{error}</p>}
          {download && <p className="download-status" role="status">Your certificate is ready. <a href={download.url} download={download.filename}>Download again</a></p>}
        </form>
        <p className="privacy-note"><span aria-hidden="true">◇</span> Your photo and details stay on this device.</p>
      </div>

      <aside className="preview-panel" aria-labelledby="preview-title">
        <h2 id="preview-title">Certificate preview</h2>
        <p className="section-description">Updates as you fill in the form.</p>
        <div className="preview-stage">
          <div className="certificate-preview">
            <canvas ref={previewArt} className="certificate-art" width={certificateSize.width} height={certificateSize.height} aria-hidden="true" />
            <div className="certificate-border">
              <div className="certificate-school-logo"><img ref={schoolLogo} src="/universal-institutions.jpg" alt="Universal Institutions, Idappadi" /></div>
              <img ref={fiestaBadge} className="certificate-fiesta-badge" src="/universal-fiesta-2026.png" alt="Universal World Records Fiesta 2026 anniversary badge" />
              <p className="certificate-kicker">FARMERS’ DAY</p>
              <p className="certificate-title">Certificate of Appreciation</p>
              <p className="certificate-presented">PROUDLY PRESENTED TO</p>
              <div className="certificate-portrait">{photo ? <img src={photo.url} alt="Farmer" /> : <span aria-hidden="true">✦</span>}</div>
              <p className="certificate-name">{details.farmer.trim() || 'Farmer’s Name'}</p>
              <p className="certificate-village">{details.village.trim() || 'Village'}</p>
              <p className="certificate-message">In gratitude for your dedication to the land<br />and for the care you bring to our community.</p>
              <p className="certificate-student">Parent of {details.student.trim() || 'Student’s Name'} <span aria-hidden="true">•</span> Grade {details.grade.trim() || '—'}</p>
            </div>
          </div>
          <p className="paper-size">A4 landscape PDF</p>
        </div>
      </aside>
    </section>
  );
}
