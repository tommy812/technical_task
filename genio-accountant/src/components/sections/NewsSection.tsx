import React from 'react';
import Image from 'next/image';
import Container from '../ui/Container';

interface NewsArticle {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
}

const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "Tax-free child care",
    description: " HMRC is reminding parents that they may be eligible for Tax-Free Childcare (TFC) to help pay for Easter school holidays",
    image: "/news1.jpg",
    date: "21/03/2024"
  },
  {
    id: 2,
    title: "Invest and save tax",
    description: "The Annual Investment Allowance (AIA) is a generous tax relief that allows for the total amount of qualifying",
    image: "/news2.jpg",
    date: "21/03/2024",

  },
  {
    id: 3,
    title: "Check your National Insurance record",
    description: "There is an online service available on HMRC to check your National Insurance Contributions (NIC) record online. The",
    image: "/news3.jpg",
    date: "21/03/2024",

  },
  {
    id: 4,
    title: "Workplace pension responsibilities",
    description: "Automatic enrolment for workplace pensions has helped many employees make provision for their retirement, with employers",
    image: "/news4.jpg",
    date: "21/03/2024",
  }
];

const NewsSection: React.FC = () => {
  return (
    <section className="pt-6 pb-24 md:py-24">
      <Container>
        <div className="text-center mb-10">
          <h2
            className="mb-6 text-transparent bg-clip-text font-normal leading-none"
            style={{
              background: 'linear-gradient(180deg, #FFF 37%, #F49ECC 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'Rubik, sans-serif',
              fontSize: '40px',
              fontStyle: 'normal',
              fontWeight: 400,
              lineHeight: 'normal',
              textAlign: 'center',
            }}
          >
            Latest news
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {newsArticles.map((article) => (
            <div key={article.id} className="group cursor-pointer">

              <div
                className="rounded-[50px] w-[280px] h-[280px] mx-auto"
                style={{
                  background: 'linear-gradient(180deg, #96227A 0%, #AB5B9A 46%, #C092AB 100%)',
                  padding: '1px',
                  boxShadow: '0 18px 40px rgba(171, 91, 154, 0.25)',
                }}
              >
                <div className="rounded-[42px] overflow-hidden w-full h-full">
                  <Image
                    src={article.image}
                    alt={article.title}
                    width={280}
                    height={280}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              <div className="px-6 md:px-1 pt-6 space-y-3">
                <h3
                  className="line-clamp-2 font-normal"
                  style={{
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
                  }}
                >
                  {article.title}
                </h3>
          
                <p
                  style={{
                    color: '#FFF',
                    fontFamily: 'Rubik, sans-serif',
                    fontSize: '16px',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    lineHeight: 'normal',
                  }}
                >
                  {article.date} - {article.description}
                  <a href="#" className="ml-1 align-baseline" style={{ color: '#FFF', textDecoration: 'underline' }}>... More...</a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default NewsSection;
