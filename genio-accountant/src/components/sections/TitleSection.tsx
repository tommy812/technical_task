import React from "react";
import Button from "../ui/Button";
import Container from "../ui/Container";

const TitleSection: React.FC = () => (
  <Container className="relative z-10 pt-24 md:pt-56 pb-10 px-8 md:px-16 lg:px-24">
    <div className="text-center space-y-8">
      <h1 className=" font-bold text-white leading-tight ">
        <span
          className="block text-center text-[50px] md:text-[64px]"
          style={{
            fontFamily: "Rubik, sans-serif",
            fontStyle: "normal",
            fontWeight: 700,
            lineHeight: "normal",
            color: "#fff",
          }}
        >
          Cracking Complexity:
        </span>
        <span
          className="block text-center text-[50px] md:text-[64px]"
          style={{
            fontFamily: "Rubik, sans-serif",
            fontStyle: "normal",
            fontWeight: 700,
            lineHeight: "normal",
            background: "linear-gradient(180deg, #FFF 37%, #F49ECC 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            marginTop: 0,
            paddingTop: 0,
          }}
        >
          Unravelling Financial Puzzles
        </span>
      </h1>

      <p
        className="text-xl md:text-2xl mx-auto leading-relaxed px-2 md:px-4"
        style={{
          background: "linear-gradient(180deg, #FFF 37%, #F49ECC 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }}
      >
        Whether you&apos;re a small startup, a growing SME, or a seasoned
        entrepreneur, we&apos;ve got you covered with a range of comprehensive
        accounting services.
      </p>

      <div className="flex flex-row items-center justify-center gap-6 pt-8">
        <Button design="gradient-pill" size="lg">
          Contact Us
        </Button>
        <Button design="outline-pill" size="lg">
          Factsheets
        </Button>
      </div>
    </div>
  </Container>
);

export default TitleSection;
