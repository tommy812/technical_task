### Prerequisites
- Node.js 18+ 
- npm or yarn

To run the project, simply locate the GENIO-ACCOUNTANT folder.

# Install dependencies
npm install

# Run development server
npm run dev

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Design Choices & Assumptions

I tried to replicate the provided Figma design as closely as possible, following the task brief and making assumptions only about animations and mobile adaptation.

To improve navbar readability, I added an extra blurred background to the navbar, which appears only when scrolling. I wanted to stay in line with the provided design; otherwise, I would have chosen a solid color to maximize readability, especially in the enquiry section where the white background limits navbar readability.

I assumed that the hero drawing would be dynamic and the active 'branch' would be the hovered one.

For the scope of this project, I considered the chosen project structure sufficient. However, in a full project, I would add a pages folder with relevant sections provided there.

## Structure

The main page is `page.tsx`, which calls all the sections:
- Title
- Hero
- Enquiry
- Testimonials
- News

Layouts:
- Header
- Footer

Reusable components include:
- Button (used throughout all sections)
- Card
- Container (section container)
- ResourceBox (used in the hero section for the drawing)