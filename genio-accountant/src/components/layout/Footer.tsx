import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '../ui/Container';

const Footer: React.FC = () => {
  const headingStyle: React.CSSProperties = {
    background: 'linear-gradient(180deg, #FFF 37%, #F49ECC 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent',
    fontFamily: 'Rubik, sans-serif',
    fontSize: '24px',
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: 'normal',
  };

  const bodyTextStyle: React.CSSProperties = {
    color: '#FFF',
    fontFamily: 'Rubik, sans-serif',
    fontSize: '16px',
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: 'normal',
  };

  return (
    <footer style={{ backgroundColor: '#150311' }} className="text-white">
      <Container>
        <div className="py-16 space-y-12">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Contact panel */}
            <div className="lg:col-span-3">
              <div
                className="rounded-[50px]"
                style={{
                  border: '1px solid #96227A',
                }}
              >
                <div
                  className="rounded-[50px] p-8 md:p-12"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(28, 28, 28, 0.75) 0%, rgba(25, 25, 25, 0.75) 100%)',
                    ...bodyTextStyle,
                  }}
                >
                  <div className="grid md:grid-cols-3 gap-10">
                    <div>
                      <h3 style={headingStyle}>Contact us</h3>
                      <div className="mt-6 space-y-1" style={bodyTextStyle}>
                        <div className="font-semibold">Main Office</div>
                        <div>33a Portsmouth Rd</div>
                        <div>Woolston</div>
                        <div>Southampton</div>
                        <div>SO19 9BA</div>
                      </div>
                      <div className="mt-6 space-y-2" style={bodyTextStyle}>
                        <div>Tel: 02382 123 336</div>
                        <div>
                          E: <a href="mailto:hello@genio-accountants.co.uk" className="underline">hello@genio-accountants.co.uk</a>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 style={headingStyle}>Hampshire</h3>
                      <div className="mt-6 space-y-1" style={bodyTextStyle}>
                        <div className="font-semibold">Satellite Office</div>
                        <div>The Old Bond Store</div>
                        <div>Back of the Walls</div>
                        <div>Hampshire</div>
                        <div>Southampton</div>
                        <div>SO14 3BH</div>
                      </div>
                      <div className="mt-6" style={bodyTextStyle}>
                        Tel: 0345 222 1066 / 02382 123 336
                      </div>
                    </div>

                    <div>
                      <h3 style={headingStyle}>Wartling</h3>
                      <div className="mt-6 space-y-1" style={bodyTextStyle}>
                        <div className="font-semibold">Satellite Office</div>
                        <div>Well House</div>
                        <div>Wartling Road</div>
                        <div>Wartling</div>
                        <div>Eastbourne</div>
                        <div>BN27 1RX</div>
                      </div>
                      <div className="mt-6" style={bodyTextStyle}>
                        Tel: 0345 222 1066 / 02382 123 336
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            <div style={bodyTextStyle} className="md:mt-12">
              <h3 style={headingStyle}>Visit Us</h3>
              <div className="mt-6 space-y-2">
                <div>Monday - Friday 09:00– 1730</div>
                <div>Evening and Weekend appointments</div>
                <div>are available on request.</div>
              </div>
              <div className="mt-6 space-y-2">
                <div>To make an appointment, please email</div>
                <div>hello@genio-accountants</div>
                <div>or call us on 02382 123 336</div>
              </div>
            </div>


            <div style={bodyTextStyle} className="md:mt-12">
              <h3 style={headingStyle}>Newsletter Sign-Up</h3>
              <div className="mt-6">
                With our newsletter, you automatically receive our latest news by e-mail and get access to the archive including advanced search options!
              </div>
              <div className=" flex items-center w-full max-w-[520px] rounded-full px-2 py-2 cursor-text mt-10" style={{ border: '1px solid #96227A' }}>
                <input
                  className="flex-1 min-w-0 bg-transparent outline-none text-white placeholder:text-[rgba(255,255,255,0.75)]"
                  placeholder="Your email address"
                  style={{ fontFamily: 'Rubik, sans-serif', fontSize: '16px', fontStyle: 'normal', fontWeight: 400, lineHeight: 'normal' }}
                />
                <button aria-label="submit" className="ml-3 w-8 h-8 shrink-0 flex items-center justify-center cursor-pointer bg-transparent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="20" viewBox="0 0 23 26" fill="none">
                    <path d="M23 13L0.499997 25.9904L0.499996 0.00961903L23 13Z" fill="white" />
                  </svg>
                </button>
              </div>
            </div>
          </div>


          <div className="flex items-center gap-10">
            <Image
              src="/freeAgentLogo.png"
              alt="FreeAgent"
              width={120}
              height={40}
              style={{ height: 'auto', width: 'auto' }}
            />
            <Image
              src="/SageLogo.png"
              alt="Sage"
              width={120}
              height={40}
              style={{ height: 'auto', width: 'auto' }}
            />
          </div>

          <div className="text-white/70 text-sm space-y-1">
            <div>Copyright © 2019-{new Date().getFullYear()} GEN10 Ltd T/A Genio Accountants VAT Number: GB306428811</div>
            <div>Company Number: 11269181 Address: 33a Portsmouth Road, Southampton, SO19 9BA</div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
