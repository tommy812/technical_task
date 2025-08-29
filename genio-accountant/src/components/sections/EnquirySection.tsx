import React from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Button from '../ui/Button';

const EnquirySection: React.FC = () => {
  return (
    <section className="py-16 md:py-24">
      <Container>
        {/* Fixed canvas size on lg+, responsive below */}
        <div className="mx-auto w-full lg:w-[1196px]">
          <Card
            shadow="sm"
            className="
              bg-[#F6F3E9] text-[#191919]
              border-transparent backdrop-blur-0 ring-1 ring-black/5
              rounded-[32px] md:rounded-[44px] lg:rounded-[56px]
              p-6 sm:p-8 md:p-12 lg:p-16
              overflow-hidden
              lg:h-[659px]
            "
          >
            {/* FLEX LAYOUT: text left, image right */}
            <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-10 md:gap-14 lg:gap-20 h-full">
              {/* Left: copy (always first; on lg it stays on the left) */}
              <div className="order-1 flex-1 lg:basis-[56%] flex flex-col justify-between">
                <h2 className="font-bold leading-tight text-3xl md:text-4xl lg:text-5xl">
                  Tax Planning Meetings
                </h2>

                <div className="mt-6 space-y-5 text-lg md:text-[19px] leading-relaxed text-[#333]">
                  <p>Most accountants now are proactive in their tax planning and advice</p>
                  <p>
                    We demonstrate this with our clients benefiting from tax advice and planning
                    during the financial year – not after it…!
                  </p>
                  <p>
                    This service also includes an estimate of your potential tax liabilities to
                    ensure there are no nasty surprises.
                  </p>
                </div>

                <div className="mt-20 ">
                  <Button design="gradient-pill" size="lg" color="charcoal" className="shadow-none">
                    Enquire now
                  </Button>
                </div>
              </div>

              {/* Right: framed image */}
              <div className="order-2 flex-1 lg:basis-[44%] w-full flex lg:justify-center items-center">
                <div className="w-full max-w-[560px] rounded-[26px] bg-white p-3 md:p-4 shadow-sm ring-1 ring-black/5">
                  <div className="overflow-hidden rounded-[20px] md:rounded-[22px] aspect-[4/3] bg-gray-200">
                    <Image
                      src="/enquiry.jpg"
                      alt="Professional tax planning meeting with financial advisors"
                      width={900}
                      height={675}
                      className="h-full w-full object-cover "
                      priority
                  
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default EnquirySection;
