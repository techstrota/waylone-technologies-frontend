import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Waylone Technologies home page, logo.png, and video-only hero background', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  expect(screen.getByText(/Precision Electronics/i)).toBeInTheDocument();
  const logos = screen.getAllByAltText(/Waylone Technologies Logo/i);
  expect(logos.length).toBeGreaterThan(0);
  expect(logos[0].getAttribute('src')).toContain('logo.png');
  expect(document.querySelector('.hero-image-card')).not.toBeInTheDocument();
  const videoSource = document.querySelector('.hero-bg-video source');
  expect(videoSource).toBeInTheDocument();
  expect(videoSource.getAttribute('src')).toContain('home-video.mp4');
  expect(screen.getByText(/Custom PCB & Schematics/i)).toBeInTheDocument();
  expect(screen.getByText(/254–405 nm UV LED Tech/i)).toBeInTheDocument();
});

test('navigates to Services subpage PCB Designing & Fabrication', () => {
  window.history.pushState({}, '', '/services/pcb-designing-fabrication');
  render(<App />);
  expect(screen.getByRole('heading', { name: /PCB Designing & Fabrication/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Designs built for tomorrow/i).length).toBeGreaterThan(0);
});

test('navigates to Industry subpage Pharma Industry', () => {
  window.history.pushState({}, '', '/industry/pharma-industry');
  render(<App />);
  expect(screen.getByRole('heading', { name: /Pharma Industry/i })).toBeInTheDocument();
  expect(screen.getByText(/Regulatory Excellence \(FDA \/ EU\)/i)).toBeInTheDocument();
});

test('navigates to Contact page and displays Vadodara details', () => {
  window.history.pushState({}, '', '/contact');
  render(<App />);
  expect(screen.getAllByText(/sales@waylonetechnologies.com/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/\+91 8866732130/i).length).toBeGreaterThan(0);
});

test('opens quick quote modal from header CTA', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  const quoteBtn = screen.getByRole('button', { name: /Get Quote/i });
  fireEvent.click(quoteBtn);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});

test('renders About page with full-bleed about-hero.jpg background and Vision/Mission cards', () => {
  window.history.pushState({}, '', '/about');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Where innovation meets excellence in electrical engineering/i })
  ).toBeInTheDocument();
  expect(screen.getByText('OUR VISION')).toBeInTheDocument();
  expect(screen.getByText('OUR MISSION')).toBeInTheDocument();
  expect(screen.getByText('Integrity')).toBeInTheDocument();
  const heroSection = document.querySelector('.page-hero-bg');
  expect(heroSection).toBeInTheDocument();
  expect(heroSection.style.backgroundImage).toContain('about-hero.jpg');
  const apartWatermark = document.querySelector('.about-apart-watermark');
  expect(apartWatermark).toBeInTheDocument();
  expect(apartWatermark.style.backgroundImage).toContain('pcb-design.jpg');
});

test('renders Products page with right-side products-hero.jpg showcase and Buy Now link to Login', async () => {
  window.history.pushState({}, '', '/products');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /UV LEDs, PCB assemblies & industrial components/i })
  ).toBeInTheDocument();
  const prodImg = screen.getByAltText(/Waylone Technologies UV LED arrays, Star LEDs/i);
  expect(prodImg.getAttribute('src')).toContain('products-hero.jpg');
  const buyNowLinks = screen.getAllByRole('link', { name: /Buy Now/i });
  expect(buyNowLinks.length).toBeGreaterThan(0);
  fireEvent.click(buyNowLinks[buyNowLinks.length - 1]);
  expect(await screen.findByRole('heading', { name: /^LOGIN$/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Username or E-mail/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Keep me signed in/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Forgot your password\?/i })).toBeInTheDocument();
});

test('renders Services main page with isometric services-hero.jpg visual', () => {
  window.history.pushState({}, '', '/services');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /End-to-end electronics, UV & automation services/i })
  ).toBeInTheDocument();
  const srvImg = screen.getByAltText(/Isometric 3D hardware engineering illustration/i);
  expect(srvImg.getAttribute('src')).toContain('services-hero.jpg');
  expect(screen.getByRole('heading', { name: /How We Deliver Precision/i })).toBeInTheDocument();
  expect(document.querySelector('.services-lineart-bg.is-left')).toBeInTheDocument();
  expect(document.querySelector('.services-lineart-bg.is-right')).toBeInTheDocument();
});

test('renders Industry main page with panoramic industry-hero.jpg and quick-jump bar', () => {
  window.history.pushState({}, '', '/industry');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Engineering precision across 8 specialized industries/i })
  ).toBeInTheDocument();
  const heroSection = document.querySelector('.industry-pano-hero');
  expect(heroSection).toBeInTheDocument();
  expect(heroSection.style.backgroundImage).toContain('industry-hero.jpg');
  expect(screen.getByLabelText(/Quick jump to industry pages/i)).toBeInTheDocument();
});

test('renders Gallery page with Waylone odd-even frames and opens image popup', () => {
  window.history.pushState({}, '', '/gallery');
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /Our Work Across Circuits, UV Tech & Industry/i })
  ).toBeInTheDocument();
  expect(document.querySelectorAll('.waylone-frame-card').length).toBe(18);
  expect(document.querySelectorAll('.is-odd-slot').length).toBe(9);
  expect(document.querySelectorAll('.is-even-slot').length).toBe(9);
  expect(document.querySelectorAll('.hero-photo-deck .deck-card').length).toBe(3);

  const deckPreviewBtn = screen.getByRole('button', {
    name: /Preview Ultraviolet Systems from photo deck/i,
  });
  fireEvent.click(deckPreviewBtn);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByText('1 / 18')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Next image/i }));
  expect(screen.getByText('2 / 18')).toBeInTheDocument();
});

test('header Services and Industry dropdowns open and navigate to subpages', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  const servicesToggle = screen.getByRole('button', { name: /Toggle Services menu/i });
  fireEvent.click(servicesToggle);
  const megaLink = document.querySelector('.nav-mega-menu a[href="/services/schematic-design"]');
  expect(megaLink).toBeInTheDocument();
  fireEvent.click(megaLink);
  expect(screen.getByRole('heading', { name: /Schematic Design/i })).toBeInTheDocument();

  const industryToggle = screen.getByRole('button', { name: /Toggle Industry menu/i });
  fireEvent.click(industryToggle);
  const industryLink = document.querySelector('.nav-mega-menu a[href="/industry/healthcare"]');
  expect(industryLink).toBeInTheDocument();
  fireEvent.click(industryLink);
  expect(screen.getByRole('heading', { name: /Healthcare/i })).toBeInTheDocument();
});

test('renders Career page with highlighted tagline and right-side career-hero.jpg image', () => {
  window.history.pushState({}, '', '/career');
  render(<App />);
  const tagline = document.querySelector('.career-tagline-highlight');
  expect(tagline).toBeInTheDocument();
  expect(tagline).toHaveTextContent(
    /Waylone Technologies is at the forefront of revolutionizing electronics and UV tech/i
  );
  const careerImg = screen.getByAltText(/Waylone Technologies hardware and UV engineering team/i);
  expect(careerImg.getAttribute('src')).toContain('career-hero.jpg');
});
