'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface Testimonial {
  id: number;
  name: string;
  content: string;
  rating: number;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Mark Crowley',
    content:
      'Jeremy has been doing my partners accounts for over 3 years now and we are very happy with the top level of service he provides.',
    rating: 5,
    date: '15/02/2024',
  },
  {
    id: 2,
    name: 'Leanne',
    content:
      'Jeremy and his staff are very professional; easy communication, always available and willing to go the extra mile to help. Running a business is no easy task but with Genio Accountants on your side it makes life so much easier. Jeremy has also helped with some great advice helping my wife on a separate issue i.e. contract work.',
    rating: 5,
    date: '25/03/2024',
  },
  {
    id: 3,
    name: 'Dave Hughes',
    content:
      'Jeremy was superb. He explained exactly what his services offered and listened to any questions I had. Set my worries at ease. I look forward to the future under Genio’s.',
    rating: 5,
    date: '16/02/2024',
  },
  
];

const TestimonialsSection: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState<number>(2);

  const total = testimonials.length;
  const activeIndex = useMemo(
    () => testimonials.findIndex((t) => t.id === activeTestimonial),
    [activeTestimonial]
  );

  const goPrev = () => {
    const prevIndex = (activeIndex - 1 + total) % total;
    setActiveTestimonial(testimonials[prevIndex].id);
  };

  const goNext = () => {
    const nextIndex = (activeIndex + 1) % total;
    setActiveTestimonial(testimonials[nextIndex].id);
  };

  const renderStars = (rating: number, size: 'sm' | 'md' = 'sm') => {
    const starClass = size === 'md' ? 'w-7 h-7' : 'w-4 h-4';
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`${starClass} ${index < rating ? 'text-white fill-current' : 'text-white/30'} `}
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
      </svg>
    ));
  };

  return (
    <section className="relative py-28 text-white overflow-visible">
      <Image
        src="/Untitled design (8) 2-2.png"
        alt="Testimonials background"
        fill
        className="object-center -z-20"
        priority
      />
      <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(60%_60%_at_50%_40%,rgba(137,26,120,0.35)_0%,rgba(28,28,28,0.65)_70%,rgba(28,28,28,0.8)_100%)]" />

      <Container>
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-5xl font-bold mb-6"
            style={{
              background: 'linear-gradient(180deg, #FFF 37%, #F49ECC 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              fontFamily: 'Rubik, sans-serif',
            }}
          >
            Customer testimonials
          </h2>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">{renderStars(5, 'md')}</div>
            <div className="text-lg md:text-xl">Excellent</div>
            <div className="text-xs md:text-sm text-white/70">Based on 125 reviews</div>
            <div className="text-xs md:text-sm text-white/70">Google Maps</div>
          </div>
        </div>

        <div className="relative">
          {/* Navigation arrows */}
          <button
            aria-label="Previous testimonial"
            onClick={goPrev}
            className="group hidden md:flex absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 items-center justify-center w-9 h-9 cursor-pointer transition-all duration-200 hover:scale-110"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="26" viewBox="0 0 23 26" fill="none" aria-hidden="true" className="transition-colors duration-200 group-hover:opacity-80">
              <path d="M-6.55671e-07 13L22.5 0.00961778L22.5 25.9904L-6.55671e-07 13Z" fill="white"/>
            </svg>
          </button>

          <div className="grid md:grid-cols-3 items-center justify-center max-w-[1200px] mx-auto">
            {testimonials.map((testimonial, idx) => {
              const isActive = activeTestimonial === testimonial.id;
              // Desktop card sizes: center 336x474, sides 314x444
              const sizeClass = isActive
                ? 'md:min-w-[336px] md:min-h-[474px] md:max-w-[336px] md:max-h-[474px]'
                : 'md:min-w-[314px] md:min-h-[444px] md:max-w-[314px] md:max-h-[444px]';
              const innerBg = isActive
                ? { background: 'linear-gradient(180deg, #1C1C1C 0%, #191919 100%)' }
                : { background: 'linear-gradient(180deg, rgba(28, 28, 28, 0.75) 0%, rgba(25, 25, 25, 0.75) 100%)' };
              return (
                <div
                  key={testimonial.id}
                  className={`w-full ${sizeClass} transition-all duration-300 mx-auto mt-1.5`}
                >
                  <Card
                    borderTheme="gradient"
                    innerStyle={innerBg}
                    className="p-8 md:p-10 h-full"
                    hover={false}
                    
                  >
                    <div className="flex items-center justify-center gap-1 mt-2 mb-6">{renderStars(testimonial.rating)}</div>
                    <div className="text-center mb-4">
                      <div className={`${isActive ? 'text-2xl' : 'text-base'} font-semibold`}>{testimonial.name}</div>
                    </div>
                    <blockquote className={`${isActive ? 'text-base' : 'text-sm'} leading-relaxed text-white/90 italic text-center`}>
                      &ldquo;{testimonial.content}&rdquo;
                    </blockquote>

                    {isActive ? (
                      <div className="mt-10 flex justify-center">
                        <Button size="lg" design="gradient-pill" color="white">
                          Contact Us
                        </Button>
                      </div>
                    ) : (
                      <div className="mt-5 text-center text-xs text-white/60">{testimonial.date}</div>
                    )}

                  </Card>
                </div>
              );
            })}
          </div>

          <button
            aria-label="Next testimonial"
            onClick={goNext}
            className="group hidden md:flex absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 items-center justify-center w-9 h-9 cursor-pointer transition-all duration-200 hover:scale-110 "
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="26" viewBox="0 0 23 26" fill="none" aria-hidden="true" className="transition-colors duration-200 group-hover:opacity-80">
              <path d="M23 13L0.499997 25.9904L0.499996 0.00961903L23 13Z" fill="white"/>
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
};

export default TestimonialsSection;
