
### Prerequisites
- Node.js 18+ 
- npm or yarn


To Run the project simply locate the GENIO-ACCOUNTANT folder 

#Install dependencies
npm install

# Run development server
npm run dev

Open [http://localhost:3000](http://localhost:3000) to view the website.



## Design Choices & Assumptions

I tried to replicate as closely as possible the provided figma design as per task breif and made assumptions only about animations and mobile adaptation.

To improve the navbar readability I have added an extra blurried background to the navbar which appears only when scrolling. I wanted to stay in line with the provided design, I would have gone for a solid color otherwise, to maximise readability, specially in the enquiry section where the white background really limits the readability of the navbar.

I have assumend that the hero drawing would be dynamic and the active 'branch' would be the hovered one.

I have assumed that for the scope of this progect the chosen project structure would have been fine, although in a full project would I have added a pages folder with relevat sections provided in there.


##Structure 

The main page is page.tsx, that calls all the sections:
-Title
-Hero
-Enquiry
-Testimonials
-News

Layouts:
-Header
-Footer

reusable components include:
-button which is reused along all sections 
-Card
-Container (sections container)
-ResourceBox, used in the hero section for the drawing





