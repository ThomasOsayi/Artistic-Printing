// Print-buying guides at /guides/[slug]. Code-based on purpose (no Firestore write needed),
// so new guides ship with a normal git push. Newest first.
// Body format: "## " = heading, "- " = bullet, anything else = paragraph.
// Only state facts about Artistic Printing that already appear on the live site.

export interface Guide {
  slug: string
  title: string
  description: string
  date: string // YYYY-MM-DD, original publish date (list order)
  updated?: string // YYYY-MM-DD, set only after a substantive content update
  keywords: string[]
  shortAnswer: string // answer-first block AI tools can quote verbatim
  related: { href: string; label: string }[] // service/industry pages on this site
  faqs: { q: string; a: string }[]
  body: string
}

export const guides: Guide[] = [
  {
    slug: 'pdf-vs-ai-vs-eps-vs-png-vs-jpg-best-file-format-for-printing',
    title: 'PDF vs AI vs EPS vs PNG vs JPG: which file format should you send to a printer?',
    description: 'A side-by-side comparison of print file formats: PDF, AI, EPS, SVG, PSD, TIFF, PNG and JPG, vector vs raster, which logo files to keep, and which format to send for cards, flyers, brochures, banners and forms.',
    date: '2027-01-01',
    keywords: ['best file format for printing', 'PDF vs JPG for printing', 'vector vs raster for print', 'what file format do printers want', 'logo file types for printing', 'AI vs EPS vs PDF'],
    shortAnswer:
      'Send a print-ready PDF whenever you can: it keeps vector text and logos sharp, embeds fonts and images, and holds bleed and CMYK settings. Use AI, EPS or SVG for logo masters, TIFF or high-resolution JPG for photos, and PNG only for web graphics or when a transparent background is needed in a layout.',
    related: [
      { href: '/services', label: 'All printing services' },
      { href: '/guides/print-ready-file-setup-bleed-safe-zone-300-dpi-cmyk', label: 'Guide: print-ready file setup (bleed, 300 DPI, CMYK)' },
      { href: '/guides/pantone-vs-cmyk-spot-color-vs-process-printing', label: 'Guide: Pantone vs CMYK' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What is the best file format to send a printer?', a: 'A PDF exported at the finished size with 0.125 inch bleed, embedded fonts and 300 DPI images is the best format for almost every print job.' },
      { q: 'Can I print from a JPG?', a: 'Yes, if the JPG is at least 300 DPI at the size it will print and saved at high quality, but text and logos will be softer than in a vector PDF.' },
      { q: 'Is PNG good for printing?', a: 'PNG works for printing only at 300 DPI at full size, and it is RGB by design, so it is better kept for web use or for placing a transparent graphic inside a layout file.' },
      { q: 'What logo file should I give my printer?', a: 'Give a vector logo file, such as AI, EPS, SVG or a vector PDF, because it scales to any size from a business card to a banner without blurring.' },
      { q: 'Can I send a Word or Canva file?', a: 'Export it to PDF first: Word and Canva can both save a print PDF, and Canva offers a PDF Print option with crop marks and bleed.' },
    ],
    body: `Almost every file problem we see at the shop comes down to format: a logo pulled from a website, a flyer saved as a small JPG, or a Word file that reflows on another computer. Here is how the common formats compare and which one to send for each kind of job.
## What is the difference between vector and raster files?
Vector files describe shapes with math, so they stay sharp at any size, while raster files are grids of pixels that blur or show jagged edges when enlarged. Logos, text, line art and most illustrations should be vector, which is why a vector logo can print on a 2 inch business card and a 10 foot banner from the same file. Photos are always raster, because a camera records pixels. What matters for a raster image is its resolution at the size it prints: 300 DPI for cards, flyers, brochures and booklets, and roughly 100 to 150 DPI at full size for banners and large signs seen from a distance. A 3000 x 2000 pixel photo prints sharp at 10 x 6.7 inches at 300 DPI, but only at about 20 x 13 inches at 150 DPI. Opening a small raster file in a vector program does not turn it into vector; it only places the same pixels in a new container.
## How do PDF, AI, EPS, SVG, PSD, TIFF, PNG and JPG compare?
Each format has a job, and only a few are good final print files.
- PDF: best for final print files of almost anything; holds vector and raster together, embeds fonts, keeps bleed and CMYK; pros are that it prints the same on any system; cons are that editing needs the original design file
- AI (Adobe Illustrator): best for logo masters, signs and layouts built in Illustrator; vector and fully editable; cons are that it needs Illustrator or a compatible program to open
- EPS: best for older vector logo files; widely accepted; cons are that it is an aging format with weak transparency support
- SVG: best for vector logos shared between web and print; cons are that some print workflows convert it first
- PSD (Photoshop): best for layered photo work; cons are large files and text that is raster unless kept as live type
- TIFF: best for high-quality photos and scans; lossless and CMYK-capable; cons are large files
- JPG: best for photos; small files; cons are lossy compression and no transparency
- PNG: best for web graphics and transparent backgrounds; cons are RGB only and large files at print resolution
## Which file format should you send for each type of job?
For almost every job, send a PDF. The difference is in how that PDF is built.
- Business cards, flyers, postcards and brochures: a PDF at the finished size plus 0.125 inch bleed, with text at least 0.125 inch inside the trim and all fonts embedded
- Booklets, catalogs and programs: one PDF of single pages in reading order, not spreads, so the pages can be imposed for the press
- Banners, posters and large format: a PDF or TIFF at full size, or at a set scale such as 25 percent with images at 4 times the target DPI, with grommet and pocket areas kept clear of text
- Carbonless and office forms: a PDF with fields and lines as vector, so thin rules and small type stay crisp on every part
- Logos for any of the above: an AI, EPS, SVG or vector PDF master
If your designer works in Canva, Word or Publisher, export to PDF rather than sending the working file, because fonts and layout can shift when the file opens on a different computer.
## Why do JPG and PNG files cause problems in print?
JPG and PNG are screen formats first, so they often arrive too small, in the wrong color mode or with artifacts. A logo saved from a website is usually 72 to 150 pixels tall, which prints at well under an inch at 300 DPI before it turns soft. JPG compression throws away detail each time the file is saved, leaving blocky halos around text and logos that show clearly on a flyer. PNG files are RGB, so bright web colors such as electric blue or lime green shift when converted to CMYK ink. Both formats flatten text into pixels, so small type and thin lines lose their crisp edges. They are fine inside a layout when used correctly: a 300 DPI photo as a JPG, or a transparent PNG placed over a colored background. What causes trouble is sending a whole flyer or menu as a low-resolution JPG screenshot and expecting it to print like the design on screen.
## What logo files should every business keep?
Every business should keep a small logo kit so that any printer, sign maker or web designer can get the right file without a redraw. Ask your designer for these and keep them in one shared folder.
- A vector master in AI, EPS or vector PDF, with fonts converted to outlines
- An SVG copy for web use and for printers who accept it
- Full-color, one-color black and one-color white (reversed) versions
- The exact brand colors written down as Pantone, CMYK, RGB and HEX values
- A high-resolution PNG with a transparent background, at least 2000 pixels wide, for slides and documents
If all you have is a low-resolution JPG, the logo can usually be redrawn as vector before printing; redrawing once is cheaper than reprinting blurry cards, banners and forms.
## Which format should you choose?
Choose PDF as the file you send, vector files as the masters you keep, and high-resolution TIFF or JPG for photos.
- Sending a finished design for print: a print-ready PDF
- Sharing a logo with a printer or sign maker: AI, EPS, SVG or a vector PDF
- Supplying photos for a designer to place: TIFF or a high-quality JPG at 300 DPI at print size
- Placing a graphic with a transparent background: PNG inside the layout, not as the final file
- Working in Word, Canva or Publisher: export a PDF, and choose the print or high-quality setting
When you are not sure whether a file will print well, send what you have with your quote request and ask before the job goes to press. A logo that needs a vector version or a photo that is too small for the size you want is quick to fix at the file stage and expensive to fix after printing.`,
  },
  {
    slug: 'raffle-ticket-printing-size-numbering-perforated-stubs',
    title: 'How should you print raffle tickets? Size, paper, numbering and perforated stubs',
    description: 'How to print raffle tickets: standard ticket and stub sizes, card stock weights, sequential numbering, perforation, matching stub fields, single vs 2-part vs booked tickets compared, and California raffle rules to check first.',
    date: '2027-01-01',
    keywords: ['raffle ticket printing', 'raffle ticket size', 'numbered raffle tickets', 'raffle tickets with stubs', 'event ticket printing Los Angeles', 'how to print raffle tickets'],
    shortAnswer:
      'Most raffle tickets print at about 5.5 x 2.125 inches, on 10 pt to 14 pt card stock, with a perforated stub of roughly 1.5 to 2 inches. The ticket and its stub carry the same sequential number, the buyer keeps the ticket, and the stub with the buyer name and phone goes in the drawing drum.',
    related: [
      { href: '/education-printing-los-angeles', label: 'School and education printing in Los Angeles' },
      { href: '/guides/variable-data-printing-how-it-works', label: 'Guide: variable data printing and numbering' },
      { href: '/carbonless-forms-printing-los-angeles', label: 'Numbered carbonless forms in Los Angeles' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What size is a standard raffle ticket?', a: 'A common raffle ticket is about 5.5 x 2.125 inches including the stub, and 4 x 2 or 4.25 x 1.75 inch tickets are popular smaller sizes.' },
      { q: 'How are raffle tickets numbered?', a: 'Each ticket and its stub print the same number in sequence, such as 0001 to 1000, so every sold ticket can be matched to its stub at the drawing.' },
      { q: 'What paper should raffle tickets be printed on?', a: 'Use a 10 pt to 14 pt card stock, uncoated or matte on the stub side so buyers can write their name and phone in ballpoint.' },
      { q: 'How many raffle tickets should I print?', a: 'Print about 20 to 30 percent more than you expect to sell, in one numbered run, so the numbers stay continuous and you do not need a second batch.' },
      { q: 'Who can hold a raffle in California?', a: 'In California, raffles are generally limited to eligible nonprofit organizations that register with the Attorney General before the raffle, so check the current rules before printing.' },
    ],
    body: `Schools, booster clubs, churches, nonprofits and associations across Los Angeles sell raffle tickets at fundraisers, galas and game nights. A good ticket is simple: easy to tear, easy to write on, and numbered so nobody argues at the drawing. Here is how to set one up.
## What size should a raffle ticket be?
Most raffle tickets are about 5.5 x 2.125 inches, which includes a ticket of roughly 3.5 to 4 inches and a stub of about 1.5 to 2 inches, split by a perforation. That size gives the stub enough room for three write-in lines and keeps the ticket close to business card size, so buyers can slip it in a wallet. Smaller 4 x 2 inch and 4.25 x 1.75 inch tickets work for low-price, high-volume raffles such as a 50/50 at a game, where the stub only needs a name and a phone number. Larger 7 x 2.75 inch tickets suit galas that print a photo of the grand prize, sponsor logos and the drawing details on the ticket. Keep the stub at least 1.5 inches wide; narrower stubs leave no room to write clearly and are hard to pull from a drum. Leave 0.125 inch bleed if the design runs to the edge, and keep numbers and text at least 0.125 inch away from the perforation and the trim.
## What should a raffle ticket and its stub say?
The ticket is the buyer's receipt, and the stub is the organizer's entry record, so each side carries different information. Put on the ticket:
- The organization name and the event or raffle name
- The ticket number
- The drawing date, time and place, and whether the winner must be present
- The prize or prizes
- The ticket price
- Any registration or license details your organization is required to show
Put on the stub:
- The same ticket number
- Write-in lines for name, phone and email
- Optional lines for the seller name, useful when students or volunteers sell
Set the write-in lines at least 0.25 inch apart so handwriting fits. If the raffle has several prize tiers, list them on the ticket rather than the stub, which keeps the stub clean and readable when it is pulled. Bilingual English and Spanish tickets work well in LA; keep both languages on the ticket side and use short bilingual labels on the stub.
## How does sequential numbering work?
Sequential numbering prints a different number on every ticket in order, with the same number repeated on the ticket and its stub. A run of 1,000 tickets would read 0001 to 1000, with leading zeros so every number is the same width. The numbers are printed digitally as part of the run, the same variable data process we use on numbered carbonless forms, so there are no duplicates and no gaps. You can start at any number, which helps when a second run must continue the first, and you can add a letter prefix such as A0001 for a second prize category or a second event. Keep a simple log of which number ranges went to which seller or table, because it makes it easy to account for unsold tickets at the end. Print numbers in black or a dark color at 10 to 12 point so they are readable at a glance under event lighting.
## Should raffle tickets be single, 2-part or in books?
Choose the format by how the tickets are sold.
- Single tickets with a perforated stub: best for most school, church and gala raffles; printed on card stock and cut to size; pros are low cost and quick tearing; cons are that loose stacks need rubber bands and a seller log
- Booked or padded tickets: best for volunteers selling door to door or at tables; tickets are glued or stapled into books of 10, 25 or 50 with a numbered range per book; pros are easy tracking by book; cons are slightly more finishing
- 2-part carbonless tickets: best when the buyer writes details once and both parties need a copy; pros are no double writing; cons are that the paper stock is thinner and less wallet-friendly than card stock
- Roll tickets: best for door prizes and quick 50/50 draws where buyers do not write details; pros are speed; cons are generic designs and no write-in space
For most fundraisers, single tickets with a perforated stub on 10 pt to 14 pt card, bound in books for each seller, give the best mix of cost and control.
## What paper and finish work best for raffle tickets?
Use a card stock between 10 pt and 14 pt, with an uncoated or matte surface on the stub side. Card stock tears cleanly along the perforation, stands up to handling in pockets and drums, and keeps stubs from sticking together. Uncoated and matte stocks take ballpoint pen and pencil, while gloss coatings smear and push buyers to use markers that bleed. Bright colored card stocks are a simple way to separate prize tiers or events, and they make counterfeit tickets easier to spot; a colored background printed on white card does the same. Perforation should be a micro-perf or a tear line with enough ties to hold through handling but tear in one motion. Skip heavy coatings and laminates, which make tearing harder. If the ticket includes a photo of the prize, a matte finish keeps it looking good without giving up writability.
## What should you check before printing raffle tickets?
Check the rules, the quantity and the numbering plan before you send the file. In California, raffles are generally limited to eligible nonprofit organizations, which must register with the Attorney General's Registry of Charities and Fundraisers before the raffle and report afterwards, so confirm your organization's status and any required ticket details before printing. Then settle the count: print about 20 to 30 percent more than you expect to sell, in one continuous run, so no second batch has to pick up the numbering later. Decide the number range and any prefix, and whether tickets will be booked per seller. Finally, proof one ticket and stub at actual size and tear it, write on it and read the number from arm's length. When you request a quote, tell us the size, the quantity, the number range, single or booked, and the paper, and we can have the tickets ready for pickup or free delivery across Los Angeles.`,
  },
  {
    slug: 'conference-printing-checklist-badges-programs-signage',
    title: 'What does a conference need printed? A checklist from registration to the closing session',
    description: 'A conference and association event printing checklist: name badge insert sizes, programs and agendas, directional and session signs, banners, sponsor pieces and take-home materials, with sizes, stocks and quantity tips.',
    date: '2027-01-01',
    keywords: ['conference printing checklist', 'event printing checklist', 'association event printing', 'conference signage printing', 'name badge insert size', 'conference printing Los Angeles'],
    shortAnswer:
      'Most conferences need print in five groups: registration (name badges, lanyard inserts, check-in signs), programs and agendas, wayfinding and session signs, brand and sponsor pieces (banners, step-and-repeat, sponsor boards) and take-home materials (folders, flyers, certificates). Lock attendee names and the schedule last, and print the pieces that never change first.',
    related: [
      { href: '/banner-printing-los-angeles', label: 'Banner printing in Los Angeles' },
      { href: '/large-format-printing-los-angeles', label: 'Large format printing in Los Angeles' },
      { href: '/guides/retractable-banner-vs-x-banner-vs-tabletop-vs-step-and-repeat', label: 'Guide: event display options compared' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What size are conference name badges?', a: 'The most common badge holder takes a 4 x 3 inch landscape insert, and 3 x 4 inch portrait and 4 x 6 inch inserts are popular for larger names and agendas on the back.' },
      { q: 'How big should directional signs be at a conference?', a: 'Use 18 x 24 inch signs for easels and doors and 24 x 36 inch signs for main hallways, with arrows and room names readable from about 20 feet.' },
      { q: 'How many programs should we print for a conference?', a: 'Print about one program per registered attendee plus 5 to 10 percent for walk-ins and speakers, and put the schedule in a mobile version too.' },
      { q: 'What can be printed in advance for an annual conference?', a: 'Banners, sponsor-neutral signs, folders and branded backdrops can be printed early and reused, while badges, programs and session signs wait for final details.' },
      { q: 'What paper is best for name badges?', a: 'Use 80 lb to 100 lb cover stock for badges in plastic holders, and 12 pt or 14 pt card for badges worn without a holder.' },
    ],
    body: `A conference runs on print: badges at check-in, a program in every hand, signs at every turn and banners behind every speaker. We print programs, banners, signage and collateral for associations, schools, healthcare groups and businesses in Los Angeles, and this checklist covers what most events need, in the order attendees see it.
## What does conference registration need printed?
Registration needs badges, check-in signs and anything attendees pick up on arrival. These pieces set the first impression, and badges are the one item that depends on the final attendee list.
- Name badge inserts: 4 x 3 inch landscape for standard holders, 3 x 4 inch portrait or 4 x 6 inch for larger names and an agenda on the back
- Lanyard or holder inserts for ribbons, such as Speaker, Sponsor and Staff
- Check-in signs: A to Z name ranges or ticket types, 11 x 17 or 18 x 24 inches
- Welcome sign or banner behind the registration table
- Attendee bag or folder with the program and sponsor inserts
- Wi-Fi and app cards, about 3.5 x 2 inches
Print names at 36 to 48 point and first names larger than last names, because badges are read from across a conversation. Use 80 lb to 100 lb cover stock for inserts in holders and a heavier 12 pt or 14 pt card for badges worn on their own.
## How should you print a conference program or agenda?
Print a program as a folded card for a one-day event and as a saddle-stitched booklet when it carries sessions, speaker bios, maps and sponsors. A one-day agenda fits on an 8.5 x 11 inch sheet folded to 5.5 x 8.5 inches, printed on 80 lb or 100 lb text or a light cover stock. A multi-day program is usually a 5.5 x 8.5 or 8.5 x 11 inch booklet with a page count in multiples of 4, such as 16, 24 or 32 pages, on 70 lb or 80 lb text inside and an 80 lb to 100 lb cover. Put the day-by-day schedule near the front, the venue map inside the back cover and sponsor acknowledgments in one section rather than scattered through. Print session times and room names at 10 to 11 point minimum, since people read them standing in hallways. Because agendas change, publish the same schedule online or in the event app and print the program only after speakers and rooms are confirmed. Our event program guide covers page counts and paper in more detail.
## What signs does a conference venue need?
A venue needs directional signs that get attendees to the right room without asking staff, plus a sign at each session door. Plan signs by walking the path from the entrance to every room.
- Directional signs: 18 x 24 inches on easels at decision points, 24 x 36 inches in main halls, with bold arrows and room names
- Session door signs: 11 x 17 or 18 x 24 inches with the room name and a slot or dry-erase strip for session titles
- Floor and exhibit maps: 24 x 36 inches or larger near entrances and the exhibit hall
- Restroom, coat check and quiet room signs
- Table numbers and reserved signs for meals
Foam board is light and inexpensive for single-use signs, while PVC or coroplast holds up when the same signs come back every year. Use high-contrast colors and at least 2 inch tall letters for room names on 18 x 24 inch signs. Check the venue's rules on tape and stands first; many hotels require easels or floor stands.
## What brand and sponsor pieces should you print?
Brand and sponsor pieces make the event look finished in photos and deliver what sponsors paid for. Most of them are large format and reusable if designed without a year or date.
- Stage banner or backdrop behind the speaker, sized to the stage width
- Step-and-repeat backdrop for photos, commonly 8 x 8 feet
- Retractable banner stands, typically 33 x 80 inches, for registration, sponsors and exhibitors
- Sponsor recognition boards: 24 x 36 inch or larger boards with sponsor logos by tier
- Podium signs and table throws
- Sponsor inserts and ads in the program
Ask sponsors for vector logo files early, since low-resolution logos are the most common cause of late changes. Keep year-specific text on a separate header strip or board, so the main banners and stands can be reused for several years. Our event display guide compares retractable banners, X-banners, tabletop displays and step-and-repeats side by side.
## What take-home materials do attendees expect?
Attendees expect a few pieces that help them act after the event, not a bag of paper. Keep take-home print focused on what people will actually use.
- Presentation folders holding the program, handouts and sponsor inserts; 9 x 12 inches with two pockets and business card slits
- Session handouts and slide notes, printed on 8.5 x 11 inch paper and hole punched if attendees use binders
- Certificates of attendance or continuing education credit, on 8.5 x 11 inch cover stock with each name printed
- Flyers and rack cards for the next event or membership
- Business cards for staff and speakers who need them
Print handouts only for sessions that need paper, such as workshops, and share the rest online. Certificates with attendee names are a good fit for variable data printing from the registration list.
## When should each conference print item be ordered?
Order the pieces that never change first and the pieces that depend on final names and times last. That sequence avoids reprints when speakers, rooms or registrations change in the final weeks.
- First: reusable banners, backdrops, retractable stands, folders and directional signs without dates
- Next: sponsor boards and program ads, once the sponsor list closes
- Then: the program and session signs, once speakers and rooms are confirmed
- Last: name badges, meal table numbers and certificates from the final attendee list
Keep one spreadsheet of every item with its size, stock, quantity and file status, and agree on the final file dates with your printer so each group has time for a proof round. Print badges for late registrants on blank inserts you keep on hand, rather than reprinting the set. With free pickup and delivery across Los Angeles, signs and programs can arrive at the venue ready to set up.`,
  },
  {
    slug: 'pamphlet-vs-brochure-vs-booklet-which-to-print',
    title: 'Pamphlet vs brochure vs booklet: what is the difference and which should you print?',
    description: 'A side-by-side comparison of pamphlets, brochures and booklets: page counts, folds and binding, common sizes, paper weights, typical uses, and a recommendation for clinics, schools, hotels and businesses.',
    date: '2026-12-29',
    keywords: ['pamphlet vs brochure', 'pamphlet vs booklet', 'brochure vs booklet', 'what is a pamphlet', 'pamphlet printing Los Angeles', 'booklet printing Los Angeles'],
    shortAnswer:
      'A brochure is a single folded sheet that promotes a business or service, a pamphlet is a short informational piece on one topic, usually folded and unbound, and a booklet is several sheets bound together, usually saddle-stitched in multiples of 4 pages. Print a brochure to sell, a pamphlet to explain one subject, and a booklet when the content needs more than about 6 panels.',
    related: [
      { href: '/brochure-printing-los-angeles', label: 'Brochure and booklet printing in Los Angeles' },
      { href: '/guides/tri-fold-vs-bi-fold-vs-z-fold-vs-gate-fold-brochures', label: 'Guide: tri-fold vs bi-fold vs Z-fold vs gate fold brochures' },
      { href: '/guides/saddle-stitch-vs-perfect-binding-vs-spiral-vs-wire-o', label: 'Guide: booklet binding types compared' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'Is a pamphlet the same as a brochure?', a: 'Not quite: both are usually folded and unbound, but a brochure promotes a business or service while a pamphlet informs readers about a single topic, such as a health condition or a policy.' },
      { q: 'How many pages does a booklet need?', a: 'A saddle-stitched booklet needs a page count that is a multiple of 4, such as 8, 12, 16 or 24 pages, because every folded sheet makes 4 pages.' },
      { q: 'What size is a standard tri-fold brochure?', a: 'A standard tri-fold brochure starts as an 8.5 x 11 inch sheet and folds to about 3.67 x 8.5 inches, which fits a 4 x 9 inch rack pocket.' },
      { q: 'When should a brochure become a booklet?', a: 'Move to a booklet when your content no longer fits the 6 panels of a tri-fold without shrinking type below about 9 point, or when readers need to look things up by page.' },
      { q: 'What paper is best for pamphlets?', a: 'Most pamphlets print on 80 lb or 100 lb gloss or matte text, and uncoated text is better when readers need to write notes on the piece.' },
    ],
    body: `People use the words pamphlet, brochure and booklet interchangeably, and print buyers often find out mid-order that they meant something different. We print all three for clinics, schools, hotels and dealerships across Los Angeles, so here is how they differ and how to pick the right one.
## What is the difference between a pamphlet, a brochure and a booklet?
The difference is purpose and construction. A brochure is a single sheet folded into panels, written to promote a business, a service or an event. A pamphlet is a short, unbound informational piece on one subject, such as a health condition, a school policy or a set of instructions, and it is often printed as a folded sheet too. A booklet is several sheets folded and bound together, usually with staples through the spine, so it reads like a small book. Libraries and publishers use a stricter definition: UNESCO describes a pamphlet as a non-periodical publication of at least 5 and at most 48 pages, excluding covers. In everyday print buying, though, most people mean a folded informational leaflet when they say pamphlet. The quickest way to avoid confusion is to describe the piece by its specs when you order: flat size, folded size, number of pages or panels, and whether it is folded or bound.
## How do pamphlets, brochures and booklets compare side by side?
Each format suits a different amount of content and a different job.
- Brochure: best for marketing a business, service or property; built from one sheet folded into 4 to 8 panels; typical sizes are 8.5 x 11 tri-fold, 8.5 x 14 tri-fold and 11 x 17 bi-fold; pros are low cost, fast to read and rack-friendly; cons are limited space and a sales tone that does not suit detailed information
- Pamphlet: best for patient education, safety instructions, policies and how-to information; usually one folded sheet, sometimes a small stapled piece; typical sizes are 8.5 x 11 tri-fold and 5.5 x 8.5 folded; pros are focused, easy to hand out and easy to reprint as information changes; cons are room for only one topic
- Booklet: best for catalogs, event programs, handbooks and menus with many items; several sheets bound by saddle stitching or perfect binding; typical finished sizes are 5.5 x 8.5 and 8.5 x 11; pros are lots of room, page numbers and a table of contents; cons are higher cost per piece and longer production
## When should you print a brochure?
Print a brochure when the main goal is to make someone want to call, visit or buy. A brochure has to work in a few seconds: a strong front panel, a short list of what you offer, a few photos and clear contact details. The most common format is an 8.5 x 11 inch sheet folded into a tri-fold of about 3.67 x 8.5 inches per panel, which fits a 4 x 9 inch rack pocket and a #10 envelope. An 11 x 17 inch sheet folded once to 8.5 x 11 makes a larger bi-fold with four full pages, which works well for real estate, schools and service menus. Brochures usually print on 100 lb gloss text for a crisp, photo-friendly finish, or on 80 lb or 100 lb cover when the piece should feel stiffer and last longer on a counter. Keep text 0.125 inch inside each fold and trim line, and plan the panel order before you design, because the panel a reader sees first is not the first panel on the flat sheet.
## When should you print a pamphlet?
Print a pamphlet when the reader needs information on one topic and the piece is not mainly selling. Healthcare is the clearest example: patient education pamphlets on a procedure, aftercare or a condition, handed over at the front desk or in the exam room. Schools use pamphlets for enrollment steps, safety procedures and parent guides, and businesses use them for warranty, care or safety instructions. A pamphlet is usually an 8.5 x 11 inch tri-fold or a 5.5 x 8.5 inch piece folded or lightly stapled, printed on 80 lb or 100 lb text. Choose uncoated or matte text if people will write on it or take notes, since gloss coatings resist ballpoint ink. Because information changes, keep a version date in small type on the back panel so staff can tell old stock from new. For bilingual audiences, print separate English and Spanish versions rather than crowding both languages into six panels, which keeps the type at a readable 10 to 12 point size.
## When should you print a booklet?
Print a booklet when the content needs more space than a folded sheet can hold, or when readers will look things up rather than read once. Catalogs, event and graduation programs, student handbooks, training guides, menus with many sections and annual reports are all booklets. The most common binding is saddle stitching, where folded sheets nest inside each other and are stapled through the spine. Because each folded sheet makes 4 pages, a saddle-stitched booklet must have a page count that is a multiple of 4, such as 8, 12, 16, 20 or 24 pages, including the cover. Thicker books with many pages are usually perfect bound, with a glued flat spine that can carry a title. Interior pages typically print on 70 lb or 80 lb text, with a heavier 80 lb or 100 lb cover for durability, or on the same stock throughout as a self-cover booklet. Our binding guide compares saddle stitching, perfect binding, spiral and Wire-O in detail.
## Which one should you choose?
Choose by what the reader needs to do with the piece.
- Introduce a business, service or location: tri-fold or bi-fold brochure
- Explain one procedure, policy or set of instructions: pamphlet, usually a tri-fold on writable text stock
- List products, classes, events or a schedule: booklet, saddle-stitched up to a moderate page count and perfect bound beyond that
- Fill a lobby or hotel rack: tri-fold brochure or a 4 x 9 inch rack card
- Hand out at an event with a program and sponsors: booklet with a cover on heavier stock
If you are unsure, count your content. If it fits 6 panels at a comfortable 9 to 11 point body size with room for photos, a tri-fold will do. If it needs 8 or more pages, plan a booklet from the start rather than squeezing it into a brochure. When you request a quote, give us the flat or finished size, the number of panels or pages, the paper you want and the quantity, and we can price a brochure and a booklet version side by side.`,
  },
  {
    slug: 'catalog-printing-size-page-count-paper-binding',
    title: 'How do you print a product catalog? Size, page count, paper, binding and mailing',
    description: 'A practical guide to catalog printing: common catalog sizes, page counts in multiples of 4, text and cover paper weights, saddle stitch vs perfect binding, file setup with bleed and creep, and how catalogs mail.',
    date: '2026-12-29',
    keywords: ['catalog printing', 'product catalog printing', 'catalog printing Los Angeles', 'catalog page count', 'catalog paper weight', 'catalog size'],
    shortAnswer:
      'Most product catalogs print at 8.5 x 11 inches or 5.5 x 8.5 inches, with a page count in multiples of 4, interior pages on 70 lb to 100 lb gloss or matte text, and a cover on 80 lb to 100 lb cover stock. Saddle stitching suits catalogs up to a moderate page count, and perfect binding suits thicker catalogs that need a flat spine.',
    related: [
      { href: '/brochure-printing-los-angeles', label: 'Brochure and booklet printing in Los Angeles' },
      { href: '/guides/saddle-stitch-vs-perfect-binding-vs-spiral-vs-wire-o', label: 'Guide: saddle stitch vs perfect binding vs spiral vs Wire-O' },
      { href: '/guides/digital-vs-offset-printing-which-to-choose', label: 'Guide: digital vs offset printing' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What is the most common catalog size?', a: 'The most common catalog size in the US is 8.5 x 11 inches, followed by the smaller 5.5 x 8.5 inch digest size.' },
      { q: 'Why does my catalog page count have to be a multiple of 4?', a: 'Each sheet in a saddle-stitched catalog is folded in half to make 4 pages, so the total, including the cover, must divide evenly by 4.' },
      { q: 'What paper weight is best for a catalog?', a: 'Most catalogs use 80 lb or 100 lb gloss text inside for sharp product photos, with a 100 lb cover for a heavier, more durable feel.' },
      { q: 'Should I send my catalog as spreads or single pages?', a: 'Send a single PDF of individual pages in reading order with 0.125 inch bleed, and let the printer arrange the pages for the press.' },
      { q: 'Does a catalog mail as a letter or a flat?', a: 'An 8.5 x 11 inch catalog mails as a flat, because USPS letters can be no larger than 6.125 x 11.5 inches and 0.25 inch thick.' },
    ],
    body: `A catalog is a booklet with a job: show products or services clearly enough that someone orders. Manufacturers, distributors, schools with course catalogs, dealerships and wholesalers all print them, and the same handful of decisions come up every time. Here is how we walk customers through them.
## What size should a printed catalog be?
Most catalogs print at 8.5 x 11 inches, because it gives large product photos room, files cleanly in a binder or a desk drawer, and is the size most people expect from a catalog. The second most common size is 5.5 x 8.5 inches, a digest format built from 8.5 x 11 inch sheets folded in half, which suits short price lists, menus of services and catalogs that travel in a bag or a glovebox. A 6 x 9 inch catalog is a middle option that feels like a small book. Landscape 11 x 8.5 inch catalogs work well for wide products such as furniture, signage or vehicles, but they cost a little more to bind and mail. Pick the size before design starts, because changing size later means reflowing every page. If you will mail the catalog, check postal sizing at the same time, since a small change in size can move the piece into a different postage category.
## How many pages should a catalog have?
A saddle-stitched catalog must have a page count in multiples of 4, including the cover, because every sheet is folded in half to make 4 pages. Common counts are 8, 12, 16, 24, 32 and 48 pages. Start by listing everything the catalog has to carry: cover, an introduction or how-to-order page, product sections, an index or price list, contact details and the back cover. Then estimate how many products fit per page; a clean 8.5 x 11 layout usually holds 4 to 8 products with photos, names, item numbers and short descriptions. If your total lands between multiples of 4, either add useful content, such as a best sellers page, an order form or a FAQ, or tighten a section, rather than leaving blank pages. Perfect bound catalogs do not need multiples of 4 in the same strict way, but they still print in signatures, so ask before finalizing an unusual page count.
## Which paper should you use for a catalog?
Choose paper for how photos should look and how long the catalog needs to last.
- 70 lb text: lighter and lower in mailing weight; good for price lists and long catalogs with many pages
- 80 lb gloss or matte text: the most common interior stock; sharp photos, good opacity and a solid feel
- 100 lb gloss or matte text: richer feel and less show-through for image-heavy, premium catalogs
- 80 lb to 100 lb cover: a separate heavier cover, called a plus cover, that protects the catalog and feels substantial
- Self-cover: the cover prints on the same text stock as the interior, which saves cost on short-life catalogs
Gloss makes product colors pop, matte reads more comfortably for text-heavy pages, and uncoated text is the right choice for any page customers will write on, such as an order form. Heavier paper also adds thickness and weight, which affects both the binding choice and postage.
## Should a catalog be saddle-stitched or perfect bound?
Saddle stitching suits most catalogs up to a moderate page count, and perfect binding suits thicker catalogs. In saddle stitching, folded sheets nest inside each other and are stapled through the spine. It is economical, lies fairly flat when open and works from 8 pages up until the book gets too thick to fold cleanly, which on 80 lb text is usually somewhere above 64 pages. Perfect binding glues the pages into a flat spine, like a paperback. It looks more like a publication, can carry the catalog title and season on the spine so it stands out on a shelf, and handles a high page count, but it needs enough pages to form a spine and does not lie as flat when open. Spiral and Wire-O binding are useful for catalogs and spec books that must lie completely flat on a counter, such as parts catalogs. Our binding guide compares all four methods in more detail.
## How should you set up catalog files for print?
Send one PDF with individual pages in reading order, not printer spreads, at the finished page size plus a 0.125 inch bleed on every side. Keep text, prices and item numbers at least 0.25 inch inside the trim, and a little more near the spine. In saddle-stitched catalogs, the inner sheets push slightly outward as pages nest, an effect called creep, so content near the outer edge of center pages gets trimmed closer than on outer pages; generous margins absorb it. Images should be 300 DPI at their printed size, in CMYK, with fonts embedded. Use the same template for every page so product grids, item numbers and headers line up through the whole book. If your catalog shows specific brand colors, ask whether they will print in CMYK or as Pantone spot colors. For catalogs with seasonal updates, keep a master file where prices sit on their own layer or in a separate price insert, so a price change does not mean reprinting the whole book.
## How do catalogs mail, and how many should you print?
An 8.5 x 11 inch catalog mails as a flat, because USPS letter-size mail can be no larger than 6.125 x 11.5 inches and no thicker than 0.25 inch. Flats can be up to 12 x 15 inches and 0.75 inch thick, and postage depends on weight, so paper choice and page count change the mailing cost. A 5.5 x 8.5 inch catalog can sometimes mail at letter size if it is thin enough and sealed according to USPS rules for booklets, so ask before you design if postage matters. Catalogs can also be addressed directly on the back cover with variable data, which skips the envelope. For quantity, short runs of a few hundred usually print digitally, and longer runs are often more economical on an offset press, as our digital vs offset guide explains. Print enough for the season plus trade shows and walk-in customers, and plan a smaller reprint rather than a large stockpile if prices change often.`,
  },
  {
    slug: 'patient-recall-reminder-postcards-dental-medical',
    title: 'What should a dental or medical recall postcard include? Size, paper, wording and HIPAA',
    description: 'How to print patient recall and appointment reminder postcards for dental and medical offices: USPS postcard sizes, card stock, address side layout, what to print and what to leave off for privacy, and variable data mailing.',
    date: '2026-12-29',
    keywords: ['dental recall postcards', 'patient reminder postcards', 'healthcare postcard printing', 'medical recall postcards', 'appointment reminder postcard', 'dental postcard printing Los Angeles'],
    shortAnswer:
      'A recall postcard should include the patient name and address, your practice name and logo, a short reminder such as "It is time for your next checkup", your phone number and website, and your office address. Print it at 4 x 6 or 4.25 x 6 inches on 14 pt or 16 pt card stock to mail at the USPS postcard price, and leave off diagnoses, procedures and other health details.',
    related: [
      { href: '/healthcare-printing-los-angeles', label: 'Healthcare printing in Los Angeles' },
      { href: '/guides/postcard-sizes-4x6-vs-5x7-vs-6x9-vs-6x11', label: 'Guide: postcard sizes for mailing' },
      { href: '/guides/dental-office-printed-forms-checklist', label: 'Guide: dental office printing checklist' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'Are appointment reminder postcards allowed under HIPAA?', a: 'Yes, the US Department of Health and Human Services says providers may send appointment reminders without patient authorization, but the card should show only the minimum information needed.' },
      { q: 'What size is a recall postcard?', a: 'Most recall postcards are 4 x 6 or 4.25 x 6 inches, which are within the USPS postcard price limits of 3.5 x 5 to 4.25 x 6 inches.' },
      { q: 'What card stock should recall postcards use?', a: 'Use 14 pt or 16 pt card stock, which falls within the USPS postcard thickness range of 0.007 to 0.016 inch, with a writable matte or uncoated back if staff will handwrite cards.' },
      { q: 'Can you print the patient names and addresses for us?', a: 'Yes, we do variable data addressing, postal presorting and CASS certification, so each card can be printed with the patient name and address from your list.' },
      { q: 'Should recall postcards say what treatment is due?', a: 'Keep it general, such as "your next visit" or "your checkup", because anyone who handles the card can read the address side.' },
    ],
    body: `Recall and reminder postcards bring patients back for cleanings, checkups, eye exams and follow-up visits, and they are one of the most common healthcare mail pieces we print. A postcard is cheap to mail and easy to read, but it is also open for anyone to see, so the layout and wording need some care. Here is how dental and medical offices set them up.
## What should a recall postcard include?
A recall postcard should give the patient one clear message and an easy way to act on it. On the address side, print the patient name and mailing address, your practice name and return address, and postage or a permit indicia. On the message side, include a friendly headline such as "It is time for your next checkup", one or two short lines on why regular visits matter, your phone number in large type, your website or online booking address, office hours if they help, and your logo. Many practices add a photo of the office or the team, which makes the card feel personal and helps new patients recognize the building. If you offer online booking, a short booking URL or a QR code that opens the scheduling page saves the patient a phone call. Keep the whole card to about 30 to 50 words of message text, so it reads in a few seconds at the mailbox.
## What should you leave off a recall postcard?
Leave off anything that reveals health information beyond the fact that the person is a patient. The US Department of Health and Human Services says providers may send appointment reminders without patient authorization, and postcards are acceptable, but practices should limit what the card discloses to the minimum necessary. Avoid diagnoses, procedure names, test results, medication names and specialty details that hint at a condition. "Your next visit is due" or "time for your checkup" is safer than "your periodontal maintenance is due" or "your diabetic eye exam is overdue". Be careful with practice names too: a specialist practice whose name itself reveals a sensitive condition may prefer to send reminders in a sealed envelope instead. If your recall card is printed with patient names and addresses, your print vendor is handling patient data, so put a business associate agreement in place and send the list through a secure transfer method. This is general guidance, so confirm your wording with your compliance lead.
## What size and card stock should recall postcards use?
Use a size and thickness that qualifies for the USPS postcard price. To mail at that price, a card must be rectangular, between 3.5 x 5 and 4.25 x 6 inches, and between 0.007 and 0.016 inch thick.
- 4 x 6 inch: the most common recall card; room for a headline, a photo, your phone number and a short message
- 4.25 x 6 inch: the largest size at the postcard price, with a little more room for the message
- 5 x 7 or 6 x 9 inch: more space and more presence in the mailbox, but these mail at letter or flat prices instead of the postcard price
Print on 14 pt or 16 pt card stock, which is about 0.014 or 0.016 inch thick and survives sorting machines. Gloss or UV coating on the front makes photos look bright, and a matte or uncoated back keeps the address and any handwriting readable. If staff handwrite cards or fill in a date, choose an uncoated back, because gloss and UV coatings resist ballpoint ink. Our postcard sizes guide compares the larger formats in more detail.
## How should the address side be laid out?
Lay out the address side so USPS sorting equipment can read it. On a horizontal card, put your return address in the upper left corner, the postage stamp or permit indicia in the upper right, and the patient address block in the right half of the card, roughly centered top to bottom. Keep the bottom 5/8 inch of the card clear across the rightmost 4.75 inches, because that strip is reserved for the Intelligent Mail barcode that is added by the post office or during presort. Use a clean sans serif font at 10 point or larger for addresses, in black on a white or very light background, with no text or images behind the address. The left half of the address side can carry your message, office hours or a short list of services. Build the file at the trim size plus a 0.125 inch bleed on every side, at 300 DPI, and keep logos and text at least 0.125 inch inside the trim.
## Should you print blank recall cards or fully addressed mailings?
There are two ways to run recall cards, and the right one depends on how your office works.
- Blank cards: printed in bulk with your design on the front and a blank address area; best for small offices that send a handful each week; pros are a low cost per card and flexible timing; cons are staff time to address, stamp and mail each card
- Addressed mailings: printed with each patient name and address from a list exported from your practice software; best for monthly or quarterly recall runs; pros are no staff time, CASS address checks and presort postage; cons are a minimum list size for presort discounts and the need for a secure file transfer
We do variable data addressing, postal presorting and CASS certification, and we can drop the finished mailing at the postal facility. Presorted First-Class Mail prices require at least 500 pieces, so a monthly run that size is often more economical than stamping cards by hand.
## How often should a practice send recall postcards?
Send recall cards on the same schedule as your recall interval, usually a few weeks before each patient is due. Dental offices commonly recall hygiene patients every six months, and many medical, optometry and specialty practices recall once a year or after a set follow-up period. A simple routine is to export the list of patients due next month, print and mail the cards, then send a second, differently worded card to anyone who has not booked a few weeks later. Keep the design consistent from card to card so patients recognize your practice, but change the photo or headline seasonally to keep it fresh. Order blank card stock in a quantity that covers several months, and keep the artwork file ready so a reprint is quick. When you request a quote, tell us the size, stock, one or two sided printing, whether the cards will be addressed from a list, and roughly how many patients you recall each month.`,
  },
  {
    slug: 'business-card-sizes-standard-vs-square-vs-slim',
    title: 'Standard vs square vs slim business cards: which business card size should you choose?',
    description: 'A side-by-side comparison of the three common business card sizes: standard 3.5 x 2 inch, square 2 x 2 inch and slim 3.5 x 1.75 inch, with file sizes including bleed, what fits on each, and a recommendation by use.',
    date: '2026-12-19',
    keywords: ['business card sizes', 'standard business card size', 'square business cards', 'slim business cards', 'business card dimensions with bleed', 'business card printing Los Angeles'],
    shortAnswer:
      'Choose the standard 3.5 x 2 inch card for almost every business, because it fits every wallet, card holder and scanner. Pick a square 2 x 2 inch card when the design is mostly a logo or image and you want it to stand out, and a slim 3.5 x 1.75 inch card when you need only a name, title and one or two contact lines.',
    related: [
      { href: '/business-card-printing-los-angeles', label: 'Business card printing in Los Angeles' },
      { href: '/guides/16pt-vs-18pt-vs-22pt-vs-32pt-business-cards', label: 'Guide: 16 pt vs 18 pt vs 22 pt vs 32 pt business cards' },
      { href: '/guides/matte-vs-gloss-vs-soft-touch-business-cards', label: 'Guide: matte vs gloss vs soft-touch business cards' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What is the standard business card size in the US?', a: 'The standard US business card is 3.5 x 2 inches, which is 3.75 x 2.25 inches when you add a 0.125 inch bleed on every side.' },
      { q: 'Do square business cards fit in a wallet?', a: 'A 2 x 2 inch square card fits in a wallet card slot, but it sits loose in standard 3.5 x 2 inch card holders and display trays.' },
      { q: 'What size file should I send for a slim business card?', a: 'Send a 3.75 x 2 inch file for a 3.5 x 1.75 inch slim card, which includes a 0.125 inch bleed on all four sides.' },
      { q: 'Are square and slim cards more expensive than standard cards?', a: 'They can be, because standard 3.5 x 2 inch cards gang up efficiently on a press sheet; ask for a quote on both sizes before you decide.' },
      { q: 'Can the front and back of a card be different sizes?', a: 'No, both sides of a card are printed on the same trimmed piece, so set up both sides of the file at the same size and orientation.' },
    ],
    body: `Business card size decides how much you can fit, how the card behaves in a wallet or card holder, and how well it stands out on a desk. Our business card page lists three standard sizes: 3.5 x 2 inch standard, 2 x 2 inch square and 3.5 x 1.75 inch slim, plus custom sizes. Here is how they compare.
## What are the standard business card sizes?
The three common business card sizes in the US are standard 3.5 x 2 inches, square 2 x 2 inches and slim 3.5 x 1.75 inches. Standard is by far the most common, and it matches the slots in wallets, card holders, Rolodex style files and most card scanners. Square cards trade height and width for a bold, compact shape that suits a logo or a single image. Slim cards keep the standard 3.5 inch width but lose a quarter inch of height, which makes them feel modern and lean but leaves less room for text. Any of the three can be printed in portrait or landscape orientation, on one side or both sides (4/0 or 4/4). Custom sizes are possible too, but stick with one of these three unless the card has a specific reason to be different, because odd sizes do not fit standard holders and envelopes.
## How do standard, square and slim cards compare side by side?
Standard cards are the safe default, square cards are the attention choice, and slim cards are the minimal choice.
- Standard 3.5 x 2 in: best for nearly every business, staff cards and appointment cards; fits every wallet slot and card holder; room for logo, name, title, phone, email, website and address; the only downside is that it looks like every other card
- Square 2 x 2 in: best for designers, salons, restaurants, retail brands and image-led logos; stands out on a table and in a hand; room for a logo and three or four short lines; it rattles in standard card holders and has little space for a full address
- Slim 3.5 x 1.75 in: best for consultants, executives and brands with a minimal look; fits wallet slots with a little room to spare; room for a name, title and two or three contact lines; text must be smaller or fewer lines, and it can get lost in a stack of standard cards
If you need more than five lines of contact information, standard is the only size that keeps everything readable without shrinking type.
## What file size should you send for each business card?
Send each card file at the trim size plus a 0.125 inch bleed on every side, at 300 DPI, with important text kept inside a safe zone.
- Standard 3.5 x 2 in card: file 3.75 x 2.25 in; keep text inside 3.25 x 1.75 in
- Square 2 x 2 in card: file 2.25 x 2.25 in; keep text inside 1.75 x 1.75 in
- Slim 3.5 x 1.75 in card: file 3.75 x 2 in; keep text inside 3.25 x 1.5 in
The safe zone here is 0.125 inch inside the trim line, and 0.1875 inch is safer still for borders and small type, because a thin border placed right at the trim will show uneven margins after cutting. Bleed means any background color or photo extends past the trim line so no white edge appears after cutting. Our business card page asks for PDF, AI, INDD or PSD files at 300 DPI with 0.125 inch bleed, and our designers can also set up a card from your logo or an old card if you do not have a print-ready file.
## How much text fits on each size?
A standard card comfortably holds a logo plus six or seven lines of contact text at 7 to 9 point type, a square card holds a logo plus three or four short lines, and a slim card holds two or three lines beside or under a name. The practical limit is readability: body text below about 7 point becomes hard to read for many people, especially on textured or uncoated stock. If your square or slim design keeps forcing you to drop below that, move the secondary details to the back of the card or switch to the standard size. A useful pattern for square and slim cards is to put the logo or brand image alone on the front and the name and contact details on the back. For staff cards in medical, dental and service offices, a standard card is usually best, because the back can carry an appointment grid or a short list of services, as our appointment card guide explains.
## Which business card size should you choose?
Choose by how the card will be used, not only by how it looks on screen.
- Sales teams, healthcare, dental, legal, real estate, auto dealerships: standard 3.5 x 2 in, so cards fit holders at the front desk and in client wallets
- Restaurants, salons, boutiques, creative studios, image-led brands: square 2 x 2 in, especially with a thick stock or a special finish
- Consultants, executives, architects, minimalist brands: slim 3.5 x 1.75 in, with very little text
- Appointment and reminder cards: standard 3.5 x 2 in on a writable matte or uncoated stock
- Loyalty and punch cards: standard 3.5 x 2 in, so they live in a wallet slot without bending
If you are unsure, order the standard size and spend the difference on a better stock or finish. Card thickness and finish, such as 16 pt to 32 pt stock, matte, soft-touch, spot UV, foil or rounded corners, change how a card feels far more than a small change in size.
## Do size, stock and finish affect each other?
Yes. A small card on thin stock can feel flimsy, so square and slim cards usually look best on 16 pt or thicker stock, and they pair well with soft-touch lamination, spot UV or foil stamping. Rounded corners work on all three sizes and keep cards from fraying in a wallet. Very thick stocks such as 32 pt triple-layer cards are a good match for square cards, because the extra weight makes a small card feel substantial. If staff will write on the card, choose an uncoated or matte surface rather than a gloss or soft-touch one, since some coatings resist ballpoint ink. Order every card in the same family at the same size and on the same stock, so a new hire's cards match the rest of the team. When you request a quote, list the size, stock, finish, one or two sided printing and quantity per name, and we can quote standard and square side by side if you are still deciding.`,
  },
  {
    slug: 'flyer-sizes-8-5x11-vs-5-5x8-5-vs-4x6-vs-11x17',
    title: 'Which flyer size should you print? 8.5 x 11 vs 5.5 x 8.5 vs 4 x 6 vs 11 x 17 compared',
    description: 'A side-by-side comparison of the most common flyer sizes, letter 8.5 x 11, half-letter 5.5 x 8.5, 4 x 6 and 5 x 7 handbills, and tabloid 11 x 17, with best uses, file sizes with bleed, paper stocks and a recommendation by job.',
    date: '2026-12-19',
    keywords: ['flyer sizes', 'standard flyer size', 'half page flyer size', '8.5 x 11 vs 5.5 x 8.5 flyer', 'what size flyer should I print', 'flyer printing Los Angeles'],
    shortAnswer:
      'Print 8.5 x 11 inch flyers when you need room for details or will post them on bulletin boards, and 5.5 x 8.5 inch half-letter flyers for most handouts, since two fit on a letter sheet. Use 4 x 6 or 5 x 7 inch handbills for counter stacks and bag stuffers, and 11 x 17 inch tabloid flyers when the piece works like a small poster in a window.',
    related: [
      { href: '/flyer-printing-los-angeles', label: 'Flyer printing in Los Angeles' },
      { href: '/guides/best-paper-weight-for-flyers-text-vs-cover-stock', label: 'Guide: best paper weight for flyers' },
      { href: '/guides/rack-cards-vs-brochures-vs-flyers', label: 'Guide: rack cards vs brochures vs flyers' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What is the standard flyer size?', a: 'The standard flyer size in the US is 8.5 x 11 inches, the same as letter paper, with 5.5 x 8.5 inch half-letter flyers a close second.' },
      { q: 'What size is a half page flyer?', a: 'A half page flyer is 5.5 x 8.5 inches, which is a letter sheet cut in half; the print file is 5.75 x 8.75 inches with a 0.125 inch bleed.' },
      { q: 'What size flyer is best for handing out?', a: 'A 5.5 x 8.5 inch half-letter or a 4 x 6 inch handbill is best for handing out, because it fits in a hand, a bag or a pocket without folding.' },
      { q: 'Is 11 x 17 a flyer or a poster?', a: 'An 11 x 17 inch tabloid piece is the largest common flyer size and the smallest common poster size, so it works for both window flyers and small posters.' },
      { q: 'Can a flyer be mailed without an envelope?', a: 'Yes, but a mailed flyer must meet USPS size and thickness rules for its mail class, so a heavier card stock and a set size such as 6 x 9 or 6 x 11 inches are common for self-mailers.' },
    ],
    body: `Flyer size affects what fits, how people carry the flyer and how many pieces you get from each press sheet. Our flyer page lists 8.5 x 11, 5.5 x 8.5 (half letter), 4 x 6, 5 x 7 and 11 x 17 inch flyers as standard sizes, plus custom cuts. Here is how to choose between them.
## What are the standard flyer sizes in the US?
The standard flyer sizes in the US are 8.5 x 11 inches (letter), 5.5 x 8.5 inches (half letter), 4 x 6 and 5 x 7 inches (handbills), and 11 x 17 inches (tabloid). These sizes exist because they divide or match standard paper sheets cleanly. Two half-letter flyers fit on one letter sheet, and two letter flyers fit on one tabloid sheet, so standard sizes waste less paper and are usually the most economical to print. Letter flyers are the default for notices, events and promotions with real detail. Half-letter flyers are the default handout. Handbills at 4 x 6 and 5 x 7 inches are closer to postcards and suit quick offers. Tabloid flyers are big enough to read from a few feet away, so they double as small posters. Custom sizes such as 4 x 9 inch rack cards or 6 x 11 inch mailers are possible when a flyer has to fit a rack or a postal size.
## How do the flyer sizes compare side by side?
Each size suits a different job, and the right choice depends on where the flyer will be seen.
- 8.5 x 11 in (letter): best for event details, menus of services, community notices and bulletin boards; room for a headline, image, several paragraphs and a map; fits folders and three-ring binders; too big for a pocket
- 5.5 x 8.5 in (half letter): best for handouts, counter stacks, class and clinic notices and bag stuffers; room for a headline, image and five to eight short lines; fits a hand or bag; less room for maps and fine detail
- 4 x 6 in and 5 x 7 in (handbills): best for coupons, grand openings, takeout inserts and street teams; room for a headline, offer and contact details; often printed on card stock; very little space for detail
- 11 x 17 in (tabloid): best for storefront windows, lobbies, school hallways and event posting; readable from across a room; usually posted rather than handed out; costs more per piece
If the flyer will be handed out, go small. If it will be posted, go big.
## What file size should you send for each flyer?
Send each flyer at the trim size plus a 0.125 inch bleed on all sides, at 300 DPI, with text kept at least 0.125 inch, and ideally 0.25 inch, inside the trim.
- 8.5 x 11 in flyer: file 8.75 x 11.25 in
- 5.5 x 8.5 in flyer: file 5.75 x 8.75 in
- 4 x 6 in flyer: file 4.25 x 6.25 in
- 5 x 7 in flyer: file 5.25 x 7.25 in
- 11 x 17 in flyer: file 11.25 x 17.25 in
Our flyer page asks for PDF, AI, PSD or JPG files at 300 DPI with a 0.125 inch bleed. A common mistake is designing at letter size and asking for a half-letter flyer, which shrinks every line of type by about 30 percent. Design at the final size from the start so headline and body text stay readable. Our print-ready file setup guide covers bleed, safe zones, CMYK color and fonts in more detail.
## Which paper stock works for each flyer size?
Larger flyers work on lighter text stocks, while small flyers and handbills feel better on heavier stock. Our flyer page lists 70 lb text, 100 lb gloss text, 100 lb matte text, 14 pt card and 100 lb cover.
- 8.5 x 11 in: 70 lb text for notices and high-volume handouts, 100 lb gloss or matte text for promotional pieces with photos
- 5.5 x 8.5 in: 100 lb gloss or matte text for most handouts, 100 lb cover when it should feel sturdier
- 4 x 6 in and 5 x 7 in: 14 pt card or 100 lb cover, so a small piece does not feel like scrap paper
- 11 x 17 in: 100 lb gloss text for posting, or 100 lb cover if it will be handled or reused
Choose matte or uncoated stock if people will write on the flyer, such as sign-up sheets or class schedules, and gloss for photo-heavy promotions. Our flyer paper weight guide compares text and cover stocks in detail.
## Which flyer size should you choose?
Choose the flyer size from how people will meet the flyer.
- Handing out at events, on the street or at a counter: 5.5 x 8.5 in, or 4 x 6 in for a simple offer
- Posting on community boards, in clinics or in school hallways: 8.5 x 11 in
- Storefront windows, lobbies and event entrances: 11 x 17 in
- Takeout bags, shopping bags and order inserts: 4 x 6 or 5 x 7 in on card stock
- Coupons with a tear-off: 8.5 x 11 or 5.5 x 8.5 in with a perforated strip
- Bilingual English and Spanish flyers: 8.5 x 11 in, or a 5.5 x 8.5 in flyer with one language per side
If you are printing two sizes from the same design, such as a posted letter flyer and a half-letter handout, ask us to adapt the layout for each size instead of scaling, so the headline stays large on both.
## Should a flyer be printed on one side or two?
Print on one side (4/0) for posted flyers and on both sides (4/4) for handouts. A posted flyer only ever shows one side, so the back is wasted money. A handout gets turned over, which makes the back useful for a map, a menu, a schedule, a coupon or the same message in a second language. Two-sided printing on a 5.5 x 8.5 inch flyer gives you about the same space as one side of a letter flyer, in a size that is easier to carry. On text weight paper, a dark full-bleed background on one side can show through slightly on the other, so use 100 lb text or a cover stock for heavy two-sided designs. When you request a quote, list the size, stock, one or two sided printing, quantity, and whether you need perforation, folding or direct mail addressing, and we can quote two sizes side by side.`,
  },
  {
    slug: 'certificate-and-diploma-printing-paper-size-foil-seals',
    title: 'How should you print certificates and diplomas? Size, paper, foil seals and names compared',
    description: 'A guide to printing award certificates and diplomas: 8.5 x 11 vs 11 x 14 vs 5.5 x 8.5 sizes, 65 lb to 100 lb cover, parchment, linen and cotton stocks, foil stamping vs embossed vs foil seal stickers, and printing names on preprinted blanks vs fully printed certificates.',
    date: '2026-12-19',
    keywords: ['certificate printing', 'diploma printing', 'award certificate paper', 'certificate paper weight', 'foil stamped certificates', 'certificate printing Los Angeles'],
    shortAnswer:
      'Most award certificates and high school diplomas print at 8.5 x 11 inches in landscape on 65 lb to 100 lb cover stock, often parchment, linen or a cotton paper, while many college diplomas use 11 x 14 inches. Add gold or silver foil stamping or an embossed seal for official documents, and print names with variable data, or order foil-stamped blanks if your staff will add names later.',
    related: [
      { href: '/education-printing-los-angeles', label: 'Printing for schools and education in Los Angeles' },
      { href: '/guides/foil-stamping-vs-spot-uv-vs-embossing', label: 'Guide: foil stamping vs spot UV vs embossing' },
      { href: '/guides/variable-data-printing-how-it-works', label: 'Guide: how variable data printing works' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What size is a standard certificate?', a: 'The standard certificate size in the US is 8.5 x 11 inches, usually printed landscape, because it fits standard frames, folders and document covers.' },
      { q: 'What paper weight is best for certificates?', a: '65 lb to 80 lb cover suits most award certificates, and 100 lb cover or a heavy cotton paper is better for diplomas and documents meant to be framed or kept for years.' },
      { q: 'Can I print names on foil-stamped certificates in my office printer?', a: 'Often yes, if the stock is laser or inkjet compatible and the foil is suited to it, but test one sheet first because printer heat and rollers can affect some foils and textured papers.' },
      { q: 'What is the difference between foil stamping and a foil seal sticker?', a: 'Foil stamping presses metallic foil into the paper with heat and a die, while a foil seal sticker is a separate adhesive seal applied by hand after printing.' },
      { q: 'How many extra certificates should I order?', a: 'Order a few extra blanks beyond your final list, because late additions, misspelled names and reprints happen at almost every ceremony.' },
    ],
    body: `Certificates and diplomas are some of the few printed pieces people keep for decades, so paper, size and finish matter more than usual. Our education page lists diplomas and certificates, foil and embossed, alongside programs and other school printing. This guide covers the choices for schools, training programs, healthcare employers and businesses that hand out awards.
## What size should a certificate or diploma be?
Most certificates and high school diplomas are 8.5 x 11 inches, usually in landscape orientation, and many college and university diplomas are 11 x 14 inches. Smaller awards and recognition cards are often 5.5 x 8.5 inches, and some programs use 8 x 10 inches to fit photo frames.
- 8.5 x 11 in: awards, training and course completion certificates, continuing education, employee recognition and most high school diplomas; fits standard document frames, 9 x 12 inch folders and diploma covers
- 11 x 14 in: college and university diplomas, licenses and certificates meant for a wall; fits 11 x 14 inch frames and larger diploma covers
- 5.5 x 8.5 in: classroom awards, attendance and honor roll certificates and small recognition pieces
- 8 x 10 in: certificates meant for ready-made photo frames
Pick the size of the frame or diploma cover first, then print to match it, because a certificate that is even slightly larger than the frame opening will not fit.
## Which paper is best for certificates?
Choose a cover weight stock between 65 lb and 100 lb, with a texture or tone that feels official. Common choices compare like this:
- 65 lb cover parchment: best for school awards and training certificates; a classic mottled look; light enough for many office printers; the least formal of these options
- 80 lb cover smooth or linen: best for employee recognition and course completion; crisp, clean and professional; takes foil well; linen texture can make fine type slightly less sharp
- 100 lb cover or heavy cotton paper: best for diplomas, licenses and certificates meant for framing; feels substantial and lasts; may need testing before it runs through an office printer
- Uncoated or matte stocks in natural white or cream: best when a signature in ink must not smear
For any certificate that people will sign by hand, avoid gloss coated stock, because ink can sit on top of the coating and smudge. If certificates need to last in a frame for years, ask for an acid-free paper.
## Foil stamping, embossing or a foil seal sticker: which should you use?
Use foil stamping for crests, borders and titles, embossing for a raised official seal, and foil seal stickers for small runs or last-minute certificates.
- Foil stamping: metallic gold, silver or colored foil pressed into the paper with heat and a die; looks premium and stays sharp; best for runs where the same crest or border appears on every sheet; needs a die, so it suits recurring designs
- Embossing: the paper itself is pressed into a raised shape, often a seal or crest; can be combined with foil (foil embossing) for the most formal look; best for diplomas and licenses
- Foil seal stickers: separate adhesive seals applied by hand after printing; low setup and flexible; best for small batches; they can peel or catch over time
Full color printing alone can imitate a gold border, but printed gold ink does not shine like foil. Our foil stamping vs spot UV vs embossing guide explains how each finish is made and when it is worth the cost.
## Should names be printed by us or added later?
Have names printed with the certificate when you have a final list in advance, and order blank foil-stamped certificates when names will be added later. With variable data printing, each certificate is printed with its own name, date, course or honor from a spreadsheet, so every sheet comes out finished and in order. Send one row per person with separate columns for each field, check spelling against official records, and confirm how names with accents, hyphens or two last names should appear. Preprinted blanks suit organizations that hand out certificates all year, such as training programs and clinics, because staff can print names on a laser or inkjet printer as needed. If you plan to do that, tell us your printer model so we can suggest a stock and foil that suit it, and always test one blank before running a full stack. Our variable data printing guide covers how to set up the data file.
## What should a certificate or diploma include?
A certificate should state who earned it, what it is for, who issued it and when, plus signatures. Most include:
- The issuing organization's name, logo or crest
- A title such as "Certificate of Completion," "Certificate of Achievement" or "Diploma"
- The recipient's full name, set as the largest text after the title
- What was completed or achieved, such as a course, program, honor or number of hours
- Date, and city or campus if relevant
- One to three signature lines with printed names and titles
- A seal area for foil, embossing or a seal sticker
- An optional certificate or serial number for records
Keep text at least 0.5 inch inside the trim on framed pieces, because frame lips and mats cover the outer edge. Ask for a proof with the longest name on your list, so you know it fits on one line.
## How many certificates should you order, and how should they be finished?
Order a small percentage of extra blanks beyond your final list, because late enrollments, name changes and misprints happen at nearly every ceremony. For graduation and award events, plan the order backward from the event date, leaving time for a proof round, for any personalization and for signatures. Pair each certificate with a presentation option: a 9 x 12 inch pocket folder, a padded diploma cover or a frame. If certificates will be signed by hand, sign with a pigment-based pen and let them dry flat before stacking. Deliver them flat in boxes, never rolled, so they do not curl. Schools often order certificates alongside graduation or awards programs, so ask for both at once and keep the fonts and colors consistent. When you request a quote, include the size, orientation, stock, foil or embossing, number of names, and whether names should be printed or left blank.`,
  },
  {
    slug: "matte-vs-gloss-vs-anti-graffiti-vs-slip-resistant-laminate",
    title: "Matte vs gloss vs anti-graffiti vs slip-resistant laminate: which overlaminate does your sign or graphic need?",
    description: "A side-by-side comparison of the four overlaminates used on large format prints: matte, gloss, anti-graffiti and floor-rated slip-resistant film, with when each one is worth it, when you can skip laminate, and how floor decals are specified.",
    date: "2026-12-17",
    keywords: ["matte vs gloss laminate", "overlaminate for signs", "anti-graffiti laminate", "floor graphic laminate", "slip resistant floor decals", "large format lamination los angeles"],
    shortAnswer: "Choose matte laminate for signs and wall graphics read under bright or direct light, because it cuts glare. Choose gloss when color punch matters more than glare, such as posters and photo graphics behind glass. Use anti-graffiti laminate on outdoor walls and storefronts that get tagged, and use a floor-rated slip-resistant laminate on every floor decal people will walk on.",
    related: [
      { href: "/large-format-printing-los-angeles", label: "Large format printing: posters, wall murals, floor and window graphics" },
      { href: "/guides/perforated-window-film-vs-vinyl-decals-vs-static-cling", label: "Guide: which window graphic should you choose?" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is matte or gloss laminate better for signs?", a: "Matte is better for most signs that must be read, because it reduces glare from windows and overhead lights, while gloss is better for photo-heavy graphics where rich color matters most." },
      { q: "Does every large format print need to be laminated?", a: "No, short-term indoor posters and many rigid signs printed with UV-cured ink can go without laminate, but anything handled, cleaned, walked on or displayed outdoors long term should be laminated." },
      { q: "What laminate do floor decals need?", a: "Floor decals need a textured, floor-rated slip-resistant overlaminate, ideally one tested to a slip-resistance standard such as UL 410, applied over a vinyl made for floors." },
      { q: "How does anti-graffiti laminate work?", a: "It is a hard, chemical-resistant film that keeps spray paint and marker on the surface, so the graffiti can be cleaned off with a recommended cleaner without destroying the print underneath." },
      { q: "Can you laminate a print after it is installed?", a: "Not practically, so decide on laminate before production; we apply it to the printed vinyl or poster before it is mounted or installed." },
    ],
    body: `Laminate is the clear film we apply over a printed poster, wall graphic or floor decal before it goes up. It is easy to overlook on a quote, but it decides how a graphic looks under your lighting and how long it survives cleaning, sun and foot traffic. Our large format department offers four laminates: matte, gloss, anti-graffiti and floor-rated slip-resistant. This guide compares them side by side.
## What does an overlaminate actually do?
An overlaminate protects the ink from scratches, moisture, cleaning chemicals and UV light, and it sets the final surface finish. Most overlaminates are thin clear films, commonly about 1.5 to 3 mil thick, with a pressure-sensitive adhesive that bonds them to the printed vinyl or paper. The film you pick changes three things. First, appearance: gloss makes color look deeper, matte flattens reflections. Second, durability: a laminated graphic resists scuffs and can be wiped down, while bare ink scratches and fades faster, especially outdoors. Third, function: specialty films add properties plain film does not have, such as a textured surface that grips shoe soles on a floor or a hard coat that lets spray paint be cleaned off. Laminate also adds a little stiffness, which helps wall graphics and posters lie flat. The trade-off is cost and a small change in feel, so it is worth matching the film to the job rather than laminating everything the same way.
## Matte vs gloss vs anti-graffiti vs slip-resistant: how do they compare?
Each laminate solves a different problem. Here is a side-by-side view.
- Matte laminate. Best for: signs and graphics people must read. Durability: good scratch and moisture protection indoors and out. Typical use: wayfinding, menu boards, lobby walls, posters in bright rooms. Pros: cuts glare, hides fingerprints, looks modern. Cons: colors look slightly softer than under gloss.
- Gloss laminate. Best for: color and photo impact. Durability: similar protection to matte. Typical use: retail posters, photo prints, graphics behind glass or in low light. Pros: richest blacks and most saturated color. Cons: glare under windows and ceiling lights, shows fingerprints.
- Anti-graffiti laminate. Best for: surfaces that get tagged. Durability: hard, chemical-resistant surface. Typical use: exterior walls, storefront panels, outdoor signs at street level. Pros: paint and marker can be cleaned off. Cons: higher cost, usually only needed outdoors.
- Slip-resistant floor laminate. Best for: anything walked on. Durability: built for foot traffic and floor cleaning. Typical use: floor decals, directional arrows, event and retail floor graphics. Pros: textured grip, protects the print from scuffing. Cons: textured look, only for floor use.
## When should you choose matte over gloss?
Choose matte when the graphic will be read under bright or direct light, and gloss when color impact matters more than readability. The deciding factor is almost always the lighting at the install site. A wayfinding sign across from a window, a menu board under track lights, or a wall graphic in a lobby with skylights will bounce light straight into people's eyes if it is glossy, and the text washes out from some angles. Matte avoids that, which is why it is our default for signs that carry information, and it is also friendlier to photography because it does not throw hot spots in pictures. Gloss earns its place on posters and photo graphics where deep color sells the image, and on prints displayed behind glass, where the glass already reflects light and gloss film adds little extra glare. If you are unsure, send us a photo of the wall or window at the time of day it matters most and we will recommend a finish.
## When do you need anti-graffiti laminate?
You need anti-graffiti laminate when a graphic sits outdoors within reach of the street and the area sees tagging. Standard laminate protects against weather but absorbs spray paint and permanent marker, and solvents strong enough to remove them often damage the print underneath. An anti-graffiti film has a harder, chemical-resistant surface, so paint stays on top and can be removed with the cleaner recommended for that film. That turns a full reprint into a cleanup. It is worth the extra cost on exterior wall murals, storefront panels below about 8 feet, construction hoarding, bus shelter style displays and outdoor rigid signs in parking lots and alleys. Indoors, standard matte or gloss is usually enough unless the graphic is in a public restroom, stairwell or school hallway where marker is a known problem. Tell us where the graphic will live when you request a quote and we will flag whether anti-graffiti film makes sense.
## What do floor decals and floor graphics need?
Floor decals need two things: a vinyl made for floors and a textured, slip-resistant overlaminate rated for foot traffic. A regular glossy laminate on a floor is a slip hazard, especially when wet, so never put an ordinary wall graphic on the ground. Look for a floor laminate tested to a slip-resistance standard such as UL 410, and ask whether the film is rated for indoor use, outdoor use or both, since outdoor concrete and asphalt need a more aggressive material. Most indoor floor graphics go on smooth, sealed surfaces like vinyl tile, polished concrete, sealed wood or laminate flooring, not on carpet. Common sizes are 12, 18 and 24 inch circles or squares for directional and spacing markers, and larger custom shapes for retail and event branding. Clean the floor of wax build-up and dust before application, keep edges rounded or die-cut to reduce peeling, and plan for removal and replacement as part of the job when the graphic is temporary.
## When can you skip laminate entirely?
You can skip laminate on short-term indoor pieces that will not be handled or cleaned. A poster for a one-week event, a sign that lives in a frame, or a rigid sign printed directly on PVC or foam board with UV-cured ink often looks fine without film. Skipping laminate saves cost and turnaround. But we recommend laminate whenever a graphic will be touched, wiped, walked on, hung outdoors, or kept up for more than a few months, and for any piece in direct sun, since UV fades unprotected ink faster. When you request a quote, tell us four things: where the graphic goes (indoor or outdoor, wall, window or floor), the lighting, how long it needs to last, and whether it will be cleaned. With that we can choose the laminate, match the substrate from our list (adhesive vinyl, foam board, PVC, corrugated plastic, aluminum composite or acrylic) and quote it in one pass.`,
  },
  {
    slug: "training-manual-printing-paper-binding-tabs",
    title: "How should you print a training manual? Paper, binding, tabs and page count",
    description: "How to print employee and school training manuals: page size, paper weight, double-sided layout, a side-by-side comparison of 3-ring binders, coil, Wire-O, perfect binding and saddle stitch, tab dividers, gutter margins and keeping versions current.",
    date: "2026-12-17",
    keywords: ["training manual printing", "employee handbook printing", "school training materials printing", "training binder printing", "manual binding options"],
    shortAnswer: "Most training manuals print at 8.5 x 11 inches, double-sided on 20 to 24 lb bond or 60 to 70 lb uncoated text, with a heavier 80 to 100 lb cover. Use a 3-ring binder when pages will be updated, coil or Wire-O when the manual must lie flat at a desk, perfect binding for a stable manual of about 40 pages or more, and saddle stitch for short guides up to about 48 pages.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing with in-house bindery" },
      { href: "/education-printing-los-angeles", label: "Education printing for schools and districts" },
      { href: "/guides/saddle-stitch-vs-perfect-binding-vs-spiral-vs-wire-o", label: "Guide: saddle stitch vs perfect binding vs spiral vs Wire-O" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What paper is best for a training manual?", a: "20 to 24 lb bond or 60 to 70 lb uncoated text is best for pages people write on, because it takes pen and highlighter without smearing and is opaque enough for double-sided printing." },
      { q: "Should a training manual be printed single or double-sided?", a: "Double-sided is standard because it halves the page count and thickness, as long as the paper is at least 20 lb bond so print does not show through." },
      { q: "What size are tab dividers for an 8.5 x 11 manual?", a: "Standard tab dividers are about 9 x 11 inches, so the tab sticks out about 1/2 inch past the pages, and they come in common sets of 5, 8 or 10 tabs." },
      { q: "How much margin do I need for binder holes or coil binding?", a: "Leave an inside margin of at least 0.5 inch, and preferably 0.75 inch, so 3-hole punching or coil holes do not cut into text." },
      { q: "Which binding is best for a manual that changes every year?", a: "A 3-ring binder, because you can reprint and swap only the sections that changed instead of the whole manual." },
    ],
    body: `Training manuals are working documents. New hires write in them, managers flip to a section during a shift review, and HR replaces pages when a policy changes. That makes paper, binding and layout choices different from a brochure or catalog. Our shop runs high-speed black and white and full-color digital printing with in-house bindery, which is how most training manuals are produced, and these are the specs we walk through with clients before quoting.
## What size and paper should a training manual use?
Most training manuals are 8.5 x 11 inches, because that is the size people print updates on, fits standard binders and file drawers, and leaves room for notes. A 5.5 x 8.5 inch half-letter manual works for pocket references and quick-start guides. For inside pages, 20 to 24 lb bond (the same weight as good office paper) or 60 to 70 lb uncoated text is the right range: it takes ballpoint, pencil and highlighter without smearing, and is opaque enough for double-sided printing. Avoid gloss paper for pages people write on, because ink smears and glare makes long reading tiring. Covers should be heavier, typically 80 to 100 lb cover, or 10 to 14 pt card stock for perfect-bound manuals, often with a matte finish so the manual survives months of handling. If the manual includes photos or diagrams that must be sharp, a 70 lb uncoated or 80 lb matte text is a good compromise.
## Which binding should a training manual use?
The binding depends on whether pages will change and how the manual is used. Here is a side-by-side view.
- 3-ring binder. Best for: manuals updated often. Durability: high, pages can be replaced. Typical use: employee handbooks, safety and compliance manuals, school staff binders. Pros: update one section at a time, add tabs and sheet protectors. Cons: bulky, pages tear out at the holes without reinforcement.
- Coil (spiral) binding. Best for: manuals used open on a desk. Durability: good, coil flexes rather than cracks. Typical use: workshop workbooks, classroom training. Pros: lies flat and folds back 360 degrees. Cons: pages cannot be swapped, coil can snag.
- Wire-O binding. Best for: a more finished look that still lies flat. Durability: good. Typical use: client-facing training, onboarding guides. Pros: lies flat, clean appearance. Cons: does not fold all the way back as easily as coil.
- Perfect binding. Best for: stable manuals of about 40 pages or more. Durability: good for reading, weaker when forced flat. Typical use: printed handbooks and reference guides. Pros: printed spine, looks like a book. Cons: does not lie flat, every change means a reprint.
- Saddle stitch. Best for: short guides up to about 48 pages. Typical use: quick-start guides. Pros: lowest cost. Cons: page count must be a multiple of 4.
## Do you need tab dividers, and how are they sized?
Tab dividers are worth it once a manual has more than about four sections or is used as a reference. Standard dividers for an 8.5 x 11 manual are about 9 x 11 inches, so the tab extends about 1/2 inch beyond the page edge, and they come in common bank sets of 5, 8 or 10 tabs. Printed tabs with the section names are easier to use than blank tabs with stickers, and a clear Mylar-reinforced tab lasts much longer in a binder that is opened every day. Dividers are usually printed on heavier stock than the pages, around 90 to 110 lb index, so they stand up to handling. If you use dividers in a coil or Wire-O manual, the tabs still extend past the pages, so the cover needs to be wider or the tabs will be exposed. Plan the section order before ordering tabs: the divider set is printed once, and a reordered manual with the wrong tab labels is a common reprint.
## How do you lay out pages for printing and binding?
Lay out the manual as a double-sided document with an inside margin wide enough for the binding. For 3-ring binders and coil or Wire-O binding, keep at least 0.5 inch, and preferably 0.75 inch, of clear space on the binding edge so holes do not cut through text. Standard 3-hole punching uses holes about 5/16 inch in diameter, 4.25 inches apart, so nothing important should sit near the left edge of a right-hand page or the right edge of a left-hand page. Start each new section on a right-hand page, adding a blank or notes page where needed, so dividers and section openers line up. For perfect-bound manuals, keep text at least 0.375 inch from the spine side, since the binding glues into the inside margin. For saddle-stitched guides, the total page count, including covers, must be a multiple of 4. Send a single PDF with pages in reading order and we arrange the imposition.
## How do you keep printed manuals up to date?
Plan for change from the start, because most training manuals are revised within a year. Put a version number and date in the footer of every page, so trainers can tell at a glance whether a binder is current. If content changes often, a 3-ring binder with section-based page numbers (such as 3-1, 3-2) lets you reprint one section without renumbering the whole manual. Print quantities close to what you need for the next hiring or training cycle rather than a large stock that goes out of date, since short digital runs make reprints affordable. For manuals that rarely change, perfect binding or Wire-O gives a more finished result. Keep the master file in one place and send us the updated PDF with the changed pages marked. For school training materials, many districts print a core binder once and add yearly inserts, which keeps costs down and gives every staff member the same structure.`,
  },
  {
    slug: "clinic-marketing-materials-what-to-print",
    title: "What marketing materials should a medical clinic print? A checklist by where patients see them",
    description: "A practical checklist of printed marketing for medical and dental clinics: storefront and wayfinding signs, waiting room rack cards, brochures and posters, front desk cards and welcome kits, referral partner leave-behinds and community mailers, with sizes, stocks and the HIPAA rule for patient testimonials.",
    date: "2026-12-17",
    keywords: ["clinic marketing materials printing", "medical practice marketing materials", "medical office printing checklist", "healthcare marketing print los angeles", "doctor office rack cards"],
    shortAnswer: "A clinic's core printed marketing is a clear exterior sign and window graphics, a waiting room rack of 4 x 9 inch rack cards or tri-fold brochures, clinician business cards and appointment cards at the front desk, a patient welcome folder for new patients, and leave-behinds for referring offices. Add postcards or mailers and a retractable banner for health fairs when you want to reach new patients in the neighborhood.",
    related: [
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing in Los Angeles" },
      { href: "/guides/rack-cards-vs-brochures-vs-flyers", label: "Guide: rack cards vs brochures vs flyers" },
      { href: "/guides/patient-education-brochure-printing-guide", label: "Guide: patient education brochure printing" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the most useful printed marketing piece for a clinic?", a: "A 4 x 9 inch rack card or tri-fold brochure for each main service, displayed in the waiting room and given to referring offices, does the most work for the least cost." },
      { q: "Can a clinic use patient testimonials or photos in printed marketing?", a: "Only with the patient's written authorization, because HIPAA treats using a patient's information or likeness in marketing as a use that requires signed permission." },
      { q: "What should go in a new patient welcome kit?", a: "A 9 x 12 pocket folder with a welcome letter, office hours and map, insurance and billing information, a clinician business card and any forms the patient must return." },
      { q: "Should clinic marketing be printed in Spanish?", a: "In most Los Angeles neighborhoods, yes, and printing separate English and Spanish versions of each piece is usually clearer than cramming both languages onto one." },
    ],
    body: `Clinics usually print forms first and marketing later, if at all. But the printed pieces patients see at the door, in the waiting room and on the way out shape whether they come back and whether they send their family. We print for LA hospitals, clinics, hospices and home health agencies, and this checklist is organized by where patients and referral partners actually see each piece. Forms are covered separately in our dental office forms checklist.
## What should a clinic print for the outside of the building?
Start with what new patients see before they walk in, because a hard-to-find clinic loses appointments. That usually means an exterior or suite sign with the practice name and suite number, window graphics with hours, phone and services, and clear wayfinding inside the building. Perforated window film lets you cover a whole window with a printed graphic while staff can still see out, and cut vinyl lettering works for hours and phone numbers on glass doors. Inside a medical building, directional signs and suite signs should follow ADA rules: permanent room and suite signs need tactile characters and Grade 2 Braille, while directional signs need non-glare finishes and strong contrast. Keep exterior messaging short: name, specialty, phone and website are enough to read from a car or across a parking lot. If you are in a shared medical plaza, ask property management for the sign specifications before you design, since many buildings dictate size, material and color.
## What belongs in the waiting room?
The waiting room is where patients have time to read, so it is the best place for service information. A literature rack with one piece per service, such as physical therapy, cosmetic treatments or a new specialist, lets patients take what is relevant. Here is how the three common handouts compare.
- Rack card. Best for: one service or offer. Size: 4 x 9 inches on 14 or 16 pt card stock. Pros: fits standard racks, cheap to print per service. Cons: limited space.
- Tri-fold brochure. Best for: explaining a treatment or condition. Size: 8.5 x 11 folded to about 3.67 x 8.5 inches on 80 to 100 lb text. Pros: room for detail and photos. Cons: more to write and update.
- Poster. Best for: one message seen from across the room. Size: 18 x 24 or 24 x 36 inches. Pros: high visibility. Cons: one message at a time.
Write at about a 6th grade reading level, use 12 point or larger body text, and print English and Spanish versions side by side in the rack.
## What should the front desk hand out?
The front desk hands patients the pieces they keep: clinician business cards, appointment cards and, for new patients, a welcome kit. Business cards for each doctor, nurse practitioner or therapist make it easy for patients to call back or refer someone, and a writable matte or uncoated back turns the same card into an appointment reminder. Appointment cards are usually 3.5 x 2 inches with lines for date and time. A new patient welcome kit is typically a 9 x 12 inch pocket folder holding a welcome letter, office hours and a map, insurance and billing policies, a clinician card in a card slit and any forms to return at the next visit. Keep a small stack of the waiting room rack cards at the desk too, since staff can hand the right one to a patient asking about a service. These pieces are reordered often, so set them up as templates with names and titles as the only variables, and reorders become a quick proof and print.
## What should you leave with referring offices?
Referral partners are physicians, dentists, therapists and case managers who send patients to you, and they need printed pieces that make referring easy. A simple leave-behind kit works well: a presentation folder with a one-page overview of your services and specialties, insurance accepted, how to send a referral, and the direct phone and fax for the referral coordinator. Add clinician business cards and a supply of rack cards the referring office can hand to patients, so the patient leaves with your name and number in hand. Keep the referral instructions on their own sheet, because they change more often than the overview. When a new provider joins or you add a service, print a short insert rather than reprinting the whole kit. For hospitals and multi-location groups, keep the same design across locations with only addresses changing, which keeps the brand consistent and makes each location's reorder straightforward.
## How do clinics reach new patients in the neighborhood?
Clinics reach new patients nearby with direct mail, event displays and community handouts. Postcards are the workhorse: a 6 x 9 or 6 x 11 inch postcard announcing a new location, extended hours or a new specialist can go to every household in nearby carrier routes through EDDM, or to a targeted list. For health fairs, school events and community days, a retractable banner stand with the clinic name and services, a tablecloth or table sign, and a stack of rack cards or flyers cover most needs. Door hangers work in residential neighborhoods around a new location. Whatever you mail or hand out, measure it: give each piece its own phone extension, QR code or landing page so you can tell which ones bring in appointments. One compliance point matters for all marketing: do not use patient names, photos or testimonials without the patient's signed authorization, since HIPAA requires written permission to use patient information in marketing.`,
  },
  {
    slug: "ada-signs-braille-tactile-vs-visual-signs",
    title: "Which signs need Braille? ADA tactile signs vs visual-only signs compared",
    description: "A side-by-side comparison of ADA sign types: which signs need raised tactile text and Grade 2 Braille, which only need readable visual characters, which are exempt, and the exact character heights, mounting heights and placement rules to give your sign printer.",
    date: "2026-12-15",
    keywords: ["which signs need braille", "ADA sign requirements", "ADA tactile signs", "braille room signs", "ADA signage los angeles", "ADA mounting height signs"],
    shortAnswer: "Under the 2010 ADA Standards, signs that identify a permanent room or space, such as room numbers, restroom signs and exit stair doors, need raised tactile characters with Grade 2 Braille below them. Directional and informational signs, such as hours, arrows and rules, only need visual characters with a non-glare finish and good contrast. Temporary signs posted 7 days or less, building directories, company names and menus are exempt.",
    related: [
      { href: "/large-format-printing-los-angeles", label: "Large format printing, including ADA-compliant wayfinding signage" },
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing: wayfinding signage for clinics and hospitals" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Do all ADA signs need Braille?", a: "No, only signs that identify permanent rooms and spaces, exit doors and a few elevator and transit uses need tactile characters and Braille, while directional and informational signs need only visual characters." },
      { q: "What height should an ADA room sign be mounted at?", a: "Tactile characters must sit between 48 inches above the floor, measured to the baseline of the lowest tactile line, and 60 inches, measured to the baseline of the highest tactile character." },
      { q: "Which side of the door does an ADA sign go on?", a: "On a single door the sign goes on the wall on the latch side, and on double doors with two active leaves it goes to the right of the doors." },
      { q: "What type of Braille is required on ADA signs?", a: "Grade 2, also called contracted Braille, placed below the raised text with at least 3/8 inch of space between them." },
      { q: "Are there extra sign rules in California?", a: "Yes, California projects follow the California Building Code Chapter 11B, which adds requirements on top of the federal standards, so confirm the final layout with your architect or a CASp inspector." },
    ],
    body: `ADA signage questions come up every time a clinic opens a new suite, a school renumbers classrooms or an office adds restrooms. We produce ADA-compliant signage with tactile lettering and Grade 2 Braille, and the first thing we sort out with a client is which signs actually need tactile text and which only need to be readable. This guide follows the 2010 ADA Standards for Accessible Design, sections 216 and 703.
## Which signs need tactile text and Braille?
Signs that identify a permanent room or space need raised tactile characters with Braille. The test is whether the room's function or name is likely to stay the same, not whether the sign is metal or plastic. In practice that means the signs a person who is blind would need to find by touch at the door.
- Room numbers and room names, such as Exam 3, Conference Room or Room 214
- Restroom signs, including family and single-user restrooms
- Doors at exit stairways, exit passageways and exit discharge, such as EXIT STAIR or EXIT
- Elevator floor designations and car controls (usually supplied by the elevator vendor)
If a sign shows a pictogram to label a permanent room, such as a restroom symbol, the pictogram needs a clear field at least 6 inches high, and the matching words go below that field in tactile characters and Braille. A room sign can also carry changeable information, like an occupant name, which does not need to be tactile, as long as the permanent part of the sign is.
## Tactile signs vs visual-only signs vs exempt signs: how do they compare?
The three groups differ in what they must include and where they go. Here is a side-by-side view.
- Tactile and Braille signs. Best for: permanent room and space identification and exit doors. Durability: built to be touched every day, usually acrylic or photopolymer with raised characters. Typical use: exam rooms, classrooms, restrooms, stair doors. Pros: meets the strictest requirement, also serves sighted visitors. Cons: tighter rules on font, size, spacing and mounting height, and costs more than a flat sign.
- Visual-only signs. Best for: directional and informational messages. Durability: wide choice, from printed PVC and aluminum composite to vinyl on walls. Typical use: arrows to Radiology, hours of operation, Employees Only, wayfinding boards. Pros: no Braille, more design freedom, can be printed in full color. Cons: still has rules on finish, contrast and character height for the viewing distance.
- Exempt signs. Best for: messages that are temporary or not about the building. Typical use: signs posted 7 days or less, building directories, company names and logos, menus, seat and row numbers. Pros: no ADA sign rules apply. Cons: a long-term sign posted as temporary is not exempt.
## What are the size and font rules for tactile characters?
Tactile characters have the tightest specifications on any sign. They must be raised at least 1/32 inch, all upper case, in a plain sans serif font with no italic, script or decorative styles. Character height, measured on the uppercase letter I, must be between 5/8 inch and 2 inches. Stroke width can be no more than 15 percent of that height, and spacing between characters must be between 1/8 inch and four times the stroke width. Line spacing is 135 to 170 percent of the character height. The Braille must be Grade 2 (contracted), with domed dots, placed below the entire block of raised text, with at least 3/8 inch between the Braille and the characters above it and between the Braille and any border. The finish of the sign and its characters must be non-glare, with dark characters on a light background or light on dark. When you send artwork for a tactile sign, give us the exact wording, the room number format and whether a pictogram is needed, and we lay out the Braille translation to match.
- Raised: 1/32 inch minimum
- Height: 5/8 to 2 inches, uppercase sans serif
- Braille: Grade 2, below the text, 3/8 inch minimum separation
- Finish: non-glare, high contrast
## Where should an ADA room sign be mounted?
Mounting height and location matter as much as the sign itself, because a correct sign in the wrong place still fails. Tactile characters must be at least 48 inches above the floor, measured to the baseline of the lowest tactile line, and no more than 60 inches above the floor, measured to the baseline of the highest tactile character. For a single door, the sign goes on the wall on the latch side, not on the door. If the door has a closer and no hold-open device, the sign may go on the push side of the door itself. For double doors with one active leaf, the sign goes on the inactive leaf; with two active leaves, it goes on the wall to the right of the doors. The sign also needs an 18 by 18 inch clear floor space centered on the tactile characters, outside the swing of the door, so a person reading the sign by touch is not hit by the door. Wall-mounted signs that stick out into a hallway between 27 and 80 inches high may protrude no more than 4 inches.
## How big should text be on directional and overhead signs?
Visual characters are sized by how far away the reader is and how high the sign hangs. For a sign mounted 40 to 70 inches above the floor and read from less than 6 feet away, the minimum character height is 5/8 inch, adding 1/8 inch for every foot of viewing distance beyond 6 feet. Signs mounted higher than 70 inches and up to 10 feet need characters at least 2 inches tall for viewing distances under 15 feet, and signs above 10 feet need at least 3 inches for distances under 21 feet, again growing with distance. Overhead signs that hang over a hallway or walkway need at least 80 inches of headroom to their bottom edge. Visual-only characters can be upper and lower case, but they still need a conventional font, a stroke width of 10 to 30 percent of the character height, a non-glare finish and strong contrast. That is why directional signs printed on glossy acrylic often fail in bright lobbies: glare makes them hard to read.
## What do Los Angeles projects need beyond the federal standards?
Projects in Los Angeles also have to meet the California Building Code, Chapter 11B, which adopts the federal rules and adds several of its own. California has additional requirements for things like Braille dot spacing, tactile exit signs at exit doors, and the geometric symbols on restroom doors (a circle for women, a triangle for men, and a triangle inside a circle for unisex restrooms), centered 58 to 60 inches above the floor. Because local inspectors check the California rules, we recommend confirming the final sign schedule with your architect or a Certified Access Specialist (CASp) before production. A sign schedule that lists each room, the exact wording, the sign type (tactile or visual), the size and the mounting location makes the job fast to quote and easy to proof. Our role is to print and produce the signs to the specification you approve, with a proof showing the Braille and layout before anything is made.`,
  },
  {
    slug: "how-many-to-print-programs-brochures-business-cards-forms",
    title: "How many should you print? Quantity planning for event programs, brochures, business cards and forms",
    description: "A practical way to decide print quantities: how many event and conference programs to order per expected guest, how many brochures and rack cards to print for a display or mailing, how many business cards per person, and how to size a carbonless form reorder so you never run out.",
    date: "2026-12-15",
    keywords: ["how many programs to print", "how many conference programs to print", "how many business cards to order", "how many brochures to print", "print quantity planning", "how many forms to order"],
    shortAnswer: "Order event programs for your confirmed attendance plus about 10 percent, brochures for one to three months of real use, and business cards for roughly six months to a year per person. For forms, multiply weekly usage by the number of weeks between reorders and add a two to four week safety stock, so the next order arrives before the shelf is empty.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/education-printing-los-angeles", label: "Printing for schools: event programs, handbooks and enrollment forms" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "How many programs should I print for a conference?", a: "Start from registered attendees, subtract your usual no-show share, and add about 10 percent for walk-ins, speakers, staff and spares." },
      { q: "Is it cheaper to print more copies at once?", a: "Usually the price per piece drops as quantity rises because setup is shared across more copies, but extra copies that are never used are not savings." },
      { q: "How many business cards should I order?", a: "Most people use a box of 250 or 500 in six months to a year, while people who network or sell every day may go through 1,000." },
      { q: "How do I avoid running out of carbonless forms?", a: "Track how many books or pads you use each month and reorder when you reach a set minimum, called a reorder point, instead of when the shelf is empty." },
    ],
    body: `Print quantity is one of the first things we ask on every quote, and one of the hardest for buyers to answer. Order too few and you reprint at a higher price per piece; order too many and boxes of outdated brochures sit in a closet. This guide gives simple planning rules for the pieces we print most often, so you can pick a number with confidence.
## How many event or conference programs should you print?
Most events should print programs for confirmed attendance plus about 10 percent. Start with the most reliable number you have: tickets sold, RSVPs, or registered attendees. If your event usually has no-shows, subtract that share first, using your own history from past years if you have it. Then add a buffer for walk-ins, speakers, volunteers, staff, sponsors, and the copies people take home for a family member. A 10 percent buffer covers most school ceremonies and conferences; free community events with walk-up traffic may need 15 to 20 percent. For multi-day conferences, plan one program per attendee, not one per day, because most people keep the same copy. Graduations and award ceremonies are the exception where families often want extra copies as keepsakes, so a larger buffer makes sense. If your attendance number is uncertain, ask for prices at two quantities, such as 300 and 400, so you can see what the extra copies really cost before you decide.
- Confirmed attendance minus expected no-shows
- Plus 10 percent for most events
- Plus 15 to 20 percent for open or walk-up events and keepsake events
## How many brochures and rack cards should you print?
Print brochures for one to three months of real use, unless the content will not change for a year. The right number depends on where they go. For a display rack or front counter, count how many you hand out or restock in a typical week and multiply by the number of weeks until the content may change, such as a price, a staff name or a seasonal offer. For a mailing, the quantity is your mailing list count plus a few percent for samples and file copies. For a trade show, plan on a share of expected booth traffic rather than total attendance, because most visitors walk past. A common mistake is ordering a year of brochures that include phone extensions, staff photos or services that change in month three. If parts of the brochure change often, a shorter run on a digital press, or a rack card for the changeable part, keeps the main brochure accurate.
- Counter or rack: weekly handout count x weeks until the next content change
- Mailing: list count plus 2 to 5 percent
- Events: a share of expected booth traffic, not total attendance
## How many business cards should each person order?
Most people do well with a box of 250 or 500 business cards, which usually lasts six months to a year. Sales staff, real estate agents, dealership staff and anyone who networks or leaves a card at every appointment may use 1,000 in the same time. Clinicians and office staff who mostly hand cards to patients or visitors often use fewer. Two things should shorten the run: an upcoming change to a title, phone number, address or logo, and a new hire who may not stay long. Because cards for a whole office are usually set up from one template, adding a person later is quick, so there is little reason to overorder for people who rarely use them. For offices with many staff, ordering the same quantity for everyone at once keeps reorders simple, and keeping the approved template on file means the next order is a name and title change, not a new design.
- Light use: 250 per person
- Typical office use: 500 per person
- Heavy daily use: 1,000 per person
## How do you size a reorder of carbonless or office forms?
For forms, the goal is to never run out, so plan by usage, not by a round number. First, find how many forms you use in a typical week, by counting books, pads or sets used over a month and dividing by four. Second, decide how many weeks you want between orders; many offices reorder every three to six months. Third, multiply weekly usage by those weeks. Finally, set a reorder point: the stock level at which you place the next order, usually two to four weeks of usage, which covers production and delivery time plus a margin for a busy month. For example, an office that uses 40 numbered work orders a week and reorders every 12 weeks needs about 480 sets per order, and should reorder when stock falls to about 120. Numbered forms add one more step: note the last number used, so the next run continues the sequence without gaps or duplicates.
- Weekly usage x weeks between orders = order quantity
- Reorder point = 2 to 4 weeks of usage
- For numbered forms, record the last number on every order
## When does a bigger print run actually save money?
A bigger run lowers the price per piece, but it only saves money if the extra pieces get used. Every print job has fixed setup work, such as preparing files, plates or press setup, and trimming and finishing setup, which is spread across the run. That is why the price per piece drops as quantity rises, and why the drop is steep on offset presses and flatter on digital presses. Digital printing is usually more economical for short runs and versioned pieces, while offset becomes more economical as quantities climb into the thousands of the same design. The hidden costs of overprinting are storage space, pieces that go out of date and the temptation to keep using a brochure after it is wrong. When a quote shows a large price break at a higher quantity, ask yourself whether you will use the extra pieces before the content changes. If the answer is yes, take the break; if not, the smaller run is cheaper in practice.
## What should you tell your printer when you are not sure of the quantity?
Tell us how the piece will be used and we can help you pick a number. The most useful details are the expected audience or usage per week, how long the content will stay accurate, whether the piece is mailed, handed out or applied to something, and your deadline. We can then quote two or three quantities side by side, for example 250, 500 and 1,000 business cards or 300 and 400 programs, so you can see the real price difference. If you are unsure between two quantities for an event, it is usually safer to choose the higher number for one-time pieces like programs, because a reprint the week of the event is the most expensive outcome, and the lower number for pieces that change often, like rack cards and price lists. For repeat items like forms and business cards, we keep your approved files ready, so reordering is quick when the reorder point is reached.`,
  },
  {
    slug: "patient-intake-form-printing-layout-paper-bilingual",
    title: "How should a patient intake form be printed? Size, layout, paper and bilingual versions",
    description: "How to lay out and print a patient intake form that patients can fill in quickly and staff can read and scan: page size, field and checkbox sizes, writing space, paper weight, single sheet vs padded vs carbonless formats, and how to set up English and Spanish versions.",
    date: "2026-12-15",
    keywords: ["patient intake form printing", "medical intake form layout", "printed patient registration forms", "bilingual patient forms", "intake form paper", "clinic forms printing los angeles"],
    shortAnswer: "Most clinics print patient intake forms on 8.5 x 11 inch paper, one or two sides, on 20 or 24 lb bond, with writing lines at least 3/8 inch apart, checkboxes about 1/8 to 3/16 inch square and body text at 10 to 12 pt. Print them as padded single sheets for clipboards, as 2-part carbonless only when the patient needs a copy, and as separate English and Spanish versions with matching layouts so staff can find each field in either language.",
    related: [
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing: patient intake forms, consents and bilingual materials" },
      { href: "/carbonless-forms-printing-los-angeles", label: "Carbonless NCR forms printing in Los Angeles" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size should a patient intake form be?", a: "8.5 x 11 inches is the standard, because it fits clipboards, copiers, scanners and file folders, and most intake forms fit on one or two sides." },
      { q: "What paper weight is best for intake forms?", a: "20 lb bond is fine for single-sided forms, and 24 lb bond reduces show-through when the form is printed on both sides." },
      { q: "Should intake forms be carbonless?", a: "Only if the patient or another office needs an exact copy at the time of the visit; otherwise a single sheet is cheaper and easier to scan." },
      { q: "Should bilingual forms be one form or two?", a: "Two matching versions, one in English and one in Spanish, are usually easier to read than a side-by-side form, as long as fields sit in the same place on both." },
      { q: "Does the printer need a BAA for blank intake forms?", a: "No, blank forms contain no patient information, so a business associate agreement is only needed when a printer handles completed forms or patient data." },
    ],
    body: `Even practices that use online check-in still hand out printed intake forms every day, for walk-ins, patients without a smartphone, and anyone who prefers paper. We print patient intake forms, single and multi-part, in English and Spanish for clinics, hospices and home health agencies across Los Angeles. This guide covers the layout and print choices that make a form faster to fill in and easier for staff to read, enter and scan.
## What size and page count should a patient intake form be?
Most patient intake forms should be 8.5 x 11 inches, on one or two sides of a single sheet. Letter size fits standard clipboards, copiers, scanners, file folders and the trays of document scanners used for electronic records, so it moves through the office without folding or trimming. A one-page form, printed on both sides, is usually enough for demographics, insurance, emergency contact and a short medical history. Longer packets, such as a full medical history, consent, financial policy and privacy acknowledgment, work best as separate sheets in a set order rather than one dense page, because staff can scan and file each one by type. If you need two or more sheets, number every page (Page 1 of 3) and repeat the patient name and date of birth fields at the top of each, so a loose page can always be matched to the right chart. Half-letter 5.5 x 8.5 inch forms are better kept for short slips, such as sign-in or update forms.
## How much writing space should each field have?
Give every field more room than you think, because patients write larger on a clipboard than at a desk. A good starting point is a writing line height of at least 3/8 inch, and 1/2 inch for fields where people write a lot, like address, medications and allergies. Name and address fields should run most of the page width. Checkboxes should be about 1/8 to 3/16 inch square, with the label right next to the box, so it is clear which box goes with which answer. Body text and labels read best at 10 to 12 pt in a plain sans serif or serif font; going smaller to fit more questions makes the form slower to fill in, especially for older patients. Group related questions under clear headings, such as Patient Information, Insurance, Emergency Contact and Medical History, and keep the order the same as the screens your staff type into, so data entry follows the form from top to bottom. Leave at least 0.5 inch margins, which keeps text clear of clipboards and scanner edges.
- Line height: 3/8 inch minimum, 1/2 inch for long answers
- Checkboxes: 1/8 to 3/16 inch, label beside the box
- Text: 10 to 12 pt
- Margins: 0.5 inch minimum
## Single sheet vs padded vs carbonless intake forms: which should you choose?
The right format depends on who needs a copy and how the form is handed out. Here is a side-by-side view.
- Loose single sheets. Best for: forms that are scanned and filed. Durability: standard bond paper. Typical use: registration and history forms handed out with a clipboard. Pros: lowest cost, easy to scan, easy to update. Cons: can get mixed up in a busy front office.
- Padded single sheets. Best for: front desks that tear off forms as patients arrive. Durability: pads of 25, 50 or 100 sheets with a chipboard back. Typical use: sign-in, update and short history forms. Pros: tidy, easy to count, quick to grab. Cons: the glued edge leaves a slight strip on each sheet.
- 2-part carbonless sets. Best for: forms where the patient or another office needs an exact copy right away. Durability: CB and CF paper, white and canary. Typical use: financial agreements, receipts, referral or transport forms. Pros: instant copy with no copier. Cons: costs more, and the copy should not be used for long-term records because carbonless images can fade.
For most clinics, the answer is single sheets or pads for intake, and carbonless only for the forms that truly need a copy.
## What paper should intake forms be printed on?
Use 20 lb bond for single-sided forms and 24 lb bond when the form is printed on both sides. Both are uncoated papers that take ballpoint pen, pencil and gel pen without smearing, and both run cleanly through office copiers, laser printers and scanners if you ever need to print extra copies in house. 24 lb bond (about 60 lb offset) is slightly heavier and more opaque, so handwriting on the back does not show through the front, and it holds up better on a clipboard. Avoid coated gloss or silk paper for any form people write on: ink can sit on the surface and smudge, and glare can make scanned images harder to read. White paper gives the best contrast for scanning. If you want to tell forms apart at a glance, use a colored header bar or a small color tab in the corner instead of colored paper, because pale colored paper reduces contrast in scans and copies.
## How should you set up English and Spanish versions?
Most clinics are best served by two matching forms, one in English and one in Spanish, rather than one crowded form with both languages side by side. Matching means the same page size, the same field order and the same position for each field on the page, so staff who read only one language can still find the date of birth or insurance ID on either version. Put a small form code and version date in the footer of each, such as INT-01 EN Rev 12/2026 and INT-01 ES Rev 12/2026, so the front desk knows the two belong together and reorders the right pair. Have a qualified translator, ideally one familiar with medical terms, review the Spanish wording, because a literal translation can change the meaning of medical history questions. Spanish text usually runs longer than English, so design the English layout with some spare space in each label. We produce bilingual patient forms routinely and lay out both versions from one master design, so updates stay in step.
## What should go on the form so staff can process it quickly?
A few small details save staff time on every form. Put the practice name, logo and phone number at the top, and the form name in large type, so a form left in a stack is easy to identify. Add an Office Use Only box in a consistent spot, usually the top right or bottom of the first page, for chart number, date received and staff initials. Repeat the patient name and date of birth at the top of every page. Use the date format your system uses, such as MM/DD/YYYY, printed as a guide in the field. End with a signature and date line, with enough length for a real signature, about 3 inches. Print a version date in the footer of every form, so outdated copies are easy to find and pull when you update a question. When you send us a form to reprint, include any changes since the last version, and we will send a proof to approve before anything goes on press. Blank forms contain no patient information, so no business associate agreement is needed to print them.`,
  },
  {
    slug: "die-cut-vs-kiss-cut-vs-sheet-vs-roll-stickers",
    title: "Die-cut vs kiss-cut vs sheet vs roll stickers: which should you order?",
    description: "A side-by-side comparison of die-cut, kiss-cut, sheet and roll stickers and labels: how each is cut, what it is best for, how to set up a cut line with bleed and a safe zone, common sizes, and which format to choose for giveaways, packaging, product labels and events.",
    date: '2026-12-12',
    keywords: ["die cut vs kiss cut stickers", "kiss cut stickers", "sticker sheets vs roll labels", "custom shape stickers", "cut line setup for stickers", "sticker printing los angeles"],
    shortAnswer: "A die-cut sticker is cut all the way through the sticker and its backing, so each one comes out as a loose piece in the shape of your design. A kiss-cut sticker is cut only through the sticker layer, leaving a larger backing around it, which makes it easier to peel and gives you room to print on the backing. Choose die-cut for handouts and giveaways, kiss-cut sheets when you want several stickers together, and roll labels when you apply hundreds or thousands by hand or with an applicator.",
    related: [
      { href: "/services", label: "All print services, including labels and stickers in any size and quantity" },
      { href: "/guides/paper-vs-vinyl-vs-bopp-vs-polyester-labels", label: "Guide: paper vs vinyl vs BOPP vs polyester labels" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Are kiss-cut stickers easier to peel than die-cut stickers?", a: "Usually yes, because the extra backing around a kiss-cut sticker lets you bend the liner and lift the edge, while a die-cut sticker has backing only exactly under the design." },
      { q: "Can a sticker be any shape?", a: "Yes, both die-cut and kiss-cut stickers can follow a custom outline, but very thin points and tight inside corners can tear, so keep shapes simple with a smooth border." },
      { q: "What is a cut line?", a: "A cut line is a separate vector path in your file, usually set as a named spot color, that tells the cutter exactly where to cut around your design." },
      { q: "Should I order stickers on sheets or rolls?", a: "Order sheets for small batches handed out or applied by hand in small numbers, and rolls for larger quantities applied to products, packages or mailers." },
      { q: "How much bleed does a sticker need?", a: "Plan on 1/8 inch of bleed beyond the cut line on any color that touches the edge, and keep text and logos at least 1/8 inch inside it." },
    ],
    body: `Stickers and labels look simple, but the way they are cut changes how they peel, how they ship and how fast your team can use them. We print labels and stickers in any size and quantity, and the first question we ask is how they will be used. This guide explains the four formats you will hear about and when each one makes sense.
## What is the difference between die-cut and kiss-cut stickers?
The difference is how deep the blade goes. A die-cut sticker is cut through both the sticker material and the paper backing (the liner), so every sticker comes out as a separate piece in the exact shape of your design. A kiss-cut sticker is cut only through the top sticker layer, leaving the liner intact, so the sticker sits on a larger rectangle or shape of backing. Both can follow a custom outline such as a logo, a circle or a rounded rectangle. In practice, die-cut stickers look cleaner as a single loose piece, which is why they are popular as giveaways, laptop stickers and inserts in a bag or box. Kiss-cut stickers are easier to peel because you can bend the extra backing and lift the corner, and the backing can carry printing of its own, such as instructions, a website or a second logo. Both use the same materials, so the choice of vinyl, paper or film is a separate decision.
## Die-cut vs kiss-cut vs sheet vs roll: how do they compare?
Each format suits a different way of handing out or applying stickers. Here is a side-by-side view.
- Die-cut singles. Best for: giveaways, swag bags, mailers and retail counters. Durability: depends on material; vinyl lasts outdoors. Typical use: logo stickers and event handouts. Pros: clean custom shape, feels like a product. Cons: harder to start peeling, slower to apply in bulk.
- Kiss-cut singles. Best for: stickers that need easy peeling or a printed backing. Durability: same as die-cut for the same material. Typical use: product inserts with instructions, promotional stickers. Pros: easy to peel, backing can be printed. Cons: the extra backing makes each piece larger.
- Kiss-cut sheets. Best for: several stickers or labels together on one page, often 4 x 6 or 8.5 x 11 inches. Durability: same as the material. Typical use: name labels, sticker packs, classroom and office labeling. Pros: many designs in one piece, easy to store and distribute. Cons: slower for very large application jobs.
- Roll labels. Best for: hundreds or thousands of identical labels. Durability: same as the material. Typical use: product, packaging, shipping and food labels. Pros: fastest to apply by hand or with an applicator. Cons: less suited to handing out as individual stickers.
## When should you choose roll labels instead of sheets or singles?
Choose roll labels when the labels go onto something, rather than into someone's hand. Rolls keep labels in a continuous strip on a liner, so a person can peel one after another without handling loose pieces, and larger operations can load the roll into a labeling machine. As a rough guide, sheets or singles work well up to a few hundred pieces applied by hand, while product and packaging labels used every day are usually easier on rolls. If you plan to use an applicator or a label printer, check its requirements before you order: the core size (3 inch cores are common for applicators, 1 inch cores for many desktop dispensers), the maximum roll diameter, and the unwind direction, which tells the machine which edge of the label leaves the roll first. Getting these three details right avoids rewinding rolls by hand or labels that come off upside down. If you are not sure, tell us what you are labeling and how, and we will help confirm the format before printing.
## How should you set up a file for a custom shape sticker?
A custom shape sticker needs artwork with bleed plus a separate cut line. Build the design at final size and extend any background color or image 1/8 inch beyond the cut line, so slight shifts during cutting do not leave a white sliver at the edge. Keep text, logos and important details at least 1/8 inch inside the cut line. The cut line itself should be a single closed vector path on its own layer, usually set as a named spot color (CutContour is a common name), stroked thinly and set to overprint so it does not print. Very sharp points, thin necks and deep inside corners can tear or lift, so most shapes look and last better with a smooth offset border of about 1/16 to 1/8 inch around the design, often in white. Images should be 300 DPI at final size, and text is safest converted to outlines or with fonts embedded in the PDF.
- Bleed: 1/8 inch beyond the cut line
- Safe zone: 1/8 inch inside the cut line
- Cut line: one closed vector path on its own layer, named spot color, set to overprint
- Border: about 1/16 to 1/8 inch offset for complex shapes
- Images: 300 DPI at final size
## What sizes do businesses usually order?
Most business stickers fall into a few practical sizes. Logo stickers for giveaways and packaging are often 2 x 2 or 3 x 3 inches as circles or squares, which are big enough to read and small enough for a laptop, water bottle or box flap. Rectangular stickers of 2 x 3.5 inches match a business card and fit nicely in a mailer. Product labels vary with the container, so measure the flat area of the bottle, jar or box and leave about 1/8 inch of clearance from seams and curves. Sheet formats are usually 4 x 6 inches for small sticker packs or 8.5 x 11 inches for name and file labels. Common order quantities start in the hundreds for events and run into the thousands for product labels, and the price per sticker usually drops as quantity rises because setup is shared across more pieces.
- Giveaway logo stickers: 2 x 2 or 3 x 3 inches, die-cut or kiss-cut
- Mailer and bag stickers: 2 x 3.5 inches
- Sticker packs: 4 x 6 inch kiss-cut sheets
- Office and name labels: 8.5 x 11 inch sheets
- Product labels: sized to the container, on rolls
## Which sticker format should you choose?
Pick the format by who handles the sticker and how many you need. If the sticker is a gift or a handout, die-cut singles feel most like a finished product. If people need to peel it quickly or you want instructions on the back, choose kiss-cut. If several designs belong together, use kiss-cut sheets. If your team applies the same label over and over, use rolls.
- Events, trade shows and swag bags: die-cut singles in vinyl
- Product inserts with instructions or a website on the backing: kiss-cut singles
- School, office and classroom labeling: kiss-cut sheets on paper
- Product, food and shipping labels: roll labels sized to the container
- Outdoor use on equipment or vehicles: vinyl or polyester, with a laminate
Send us your artwork and tell us where the sticker will go and how many you need, and we will suggest the format and material and send a proof showing the cut line before anything is printed.`,
  },
  {
    slug: "notepad-sizes-and-sheets-per-pad",
    title: "What size custom notepad should you order? 4.25 x 5.5 vs 5.5 x 8.5 vs 8.5 x 11, and 25, 50 or 100 sheets",
    description: "A comparison of the common custom notepad sizes (4.25 x 5.5, 5.5 x 8.5, 8.5 x 11 and 3.5 x 8.5 list pads), how many sheets per pad to choose, which paper and chipboard backing to use, how to design the writing area, and which notepad fits giveaways, offices, clinics and real estate.",
    date: '2026-12-12',
    keywords: ["custom notepad sizes", "notepad printing", "how many sheets in a notepad", "branded notepads for business", "notepad paper weight", "notepad printing los angeles"],
    shortAnswer: "The most popular custom notepad is 4.25 x 5.5 inches (a quarter letter sheet) with 50 sheets, because it is cheap to produce, fits on any desk and works as a giveaway. Choose 5.5 x 8.5 inches (half letter) for notes and instructions people keep, 8.5 x 11 inches for desk pads and meeting notes, and a narrow 3.5 x 8.5 or 4.25 x 11 inch list pad for to-do and shopping lists. Notepads are usually printed on uncoated 20 lb or 24 lb bond, glued along the top edge and backed with stiff chipboard.",
    related: [
      { href: "/services", label: "All print services, including custom branded notepads" },
      { href: "/guides/letterhead-paper-24lb-bond-vs-28lb-vs-70lb-text-vs-80lb-text", label: "Guide: what paper should your letterhead be printed on?" },
      { href: "/guides/padded-vs-booked-vs-snap-set-carbonless-forms", label: "Guide: padded vs booked carbonless forms" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "How many sheets are in a custom notepad?", a: "Custom notepads are usually made with 25, 50 or 100 sheets per pad, and 50 sheets is the most common choice for branded giveaway pads." },
      { q: "What paper is best for notepads?", a: "Uncoated paper such as 20 lb or 24 lb bond is best, because ballpoint pens, pencils and markers write cleanly on it and it tears off neatly." },
      { q: "Can notepads be printed in full color?", a: "Yes, notepads can be printed in full color or in one or two spot colors, and lighter backgrounds keep the writing area readable." },
      { q: "Do notepads need bleed?", a: "Only if color runs to the edge of the sheet, in which case add 1/8 inch of bleed and keep text and logos 1/4 inch inside the trim." },
      { q: "Should I order notepads or carbonless forms?", a: "Order notepads when each sheet is a single original, and carbonless forms when you need one or more copies of what is written." },
    ],
    body: `A branded notepad is one of the few printed pieces people keep within arm's reach for weeks. We print custom branded notepads and pad them in our own bindery, and most of the planning comes down to three choices: size, sheet count and paper. This guide walks through each one.
## What sizes do custom notepads come in?
Most custom notepads are cut from standard letter size paper, which keeps them efficient to print. The four sizes we see most often are 4.25 x 5.5 inches (a quarter of a letter sheet), 5.5 x 8.5 inches (half letter), 8.5 x 11 inches (full letter) and narrow list pads of 3.5 x 8.5 or 4.25 x 11 inches. Square pads of 3 x 3 or 4 x 4 inches are also possible for short notes. Because four quarter letter pads or two half letter pads come from one sheet, these sizes waste the least paper, which usually helps the price. Odd sizes are possible, but they can leave more trim waste on each sheet. Think about where the pad will live before choosing: a reception counter, a car dashboard, a refrigerator door and a conference table all suit different shapes.
## 4.25 x 5.5 vs 5.5 x 8.5 vs 8.5 x 11 vs list pads: how do they compare?
Each size trades writing space against how easy it is to carry and how many you can afford to give away. Here is a side-by-side view.
- 4.25 x 5.5 inches (quarter letter). Best for: giveaways, phone messages, quick notes. Durability: good with a chipboard back. Typical use: real estate, insurance, banks, trade shows. Pros: lowest cost per pad, fits any desk. Cons: small writing area.
- 5.5 x 8.5 inches (half letter). Best for: instructions, intake notes and notes people keep. Durability: good. Typical use: medical and dental offices, service counters, hotels. Pros: room for several lines and a logo. Cons: costs more per pad than quarter letter.
- 8.5 x 11 inches (full letter). Best for: desk pads, meeting notes, planning sheets. Durability: very good with a heavy back. Typical use: offices, schools, conference rooms. Pros: largest writing area, can carry a printed grid or schedule. Cons: highest cost per pad, not portable.
- 3.5 x 8.5 or 4.25 x 11 inches (list pads). Best for: to-do and shopping lists. Durability: good. Typical use: refrigerator and kitchen gifts, real estate closings. Pros: long, narrow shape suits lists. Cons: less space for wide logos.
## How many sheets should a notepad have?
Choose 25, 50 or 100 sheets per pad depending on how long you want the pad to last and how much you want to spend. Fifty sheets is the most common choice for branded pads: it feels substantial, lasts several weeks of normal use and keeps the cost per pad reasonable. Twenty-five sheets suits event giveaways where you want to hand out more pads for the same budget, and 100 sheets suits desk pads and office supply pads that should last months. On 20 lb bond, a 50 sheet pad is roughly 1/4 inch thick and a 100 sheet pad roughly 1/2 inch, before the backing. If the pad goes into a mailer or a folder pocket, check that thickness against the space you have. For giveaways, it often makes more sense to print more pads with fewer sheets, since every recipient sees your logo on the first page.
- 25 sheets: event and trade show giveaways
- 50 sheets: the standard branded notepad
- 100 sheets: desk pads and pads used every day
## What paper and backing do notepads use?
Notepads are almost always printed on uncoated paper, because ballpoint pens, pencils, gel pens and markers write cleanly on it and do not smear. Common choices are 20 lb bond (about 75 gsm), which is copy paper weight and tears off easily, and 24 lb bond (about 90 gsm), which feels a little more premium and shows less ink through from the sheet below. Heavier 60 lb or 70 lb uncoated text is used for pads where each sheet is kept, such as recipe or planning pads. After printing, the sheets are stacked with a stiff chipboard backer, then a padding adhesive is brushed along one edge so each sheet tears away cleanly. Most pads are glued along the top edge; side gluing is common on list pads and some desk pads. Avoid gloss coated paper for any notepad, since pen ink can bead and smudge on it.
- Standard: 20 lb bond, top glued, chipboard back
- Premium: 24 lb bond or 70 lb uncoated text
- Avoid: gloss or silk coated paper for writing surfaces
## How do you design a notepad people actually use?
Leave most of the page for writing. Put the logo and contact details in a band about 1 to 1.5 inches deep at the top or bottom, and keep the rest of the sheet light. If you add writing lines, print them as a pale tint, around 10 to 20 percent of a color, so they guide handwriting without competing with it; standard ruled spacing is about 9/32 inch (college ruled) or 11/32 inch (wide ruled). Full color background images can look striking but make writing hard to read, so keep any image very light or limited to the header. Keep text and logos at least 1/4 inch inside the trim, and add 1/8 inch of bleed if color touches the edge. Remember that the top 1/4 inch or so of a top-glued pad is covered by the padding adhesive.
- Header or footer band: 1 to 1.5 inches deep
- Writing lines: 10 to 20 percent tint, 9/32 or 11/32 inch spacing
- Safe zone: 1/4 inch from trim; bleed 1/8 inch if color touches the edge
- Glue edge: leave the top 1/4 inch clear of important details on top-glued pads
## Which notepad should you choose?
Choose by where the pad will be used and whether it is a gift or a working tool. For a giveaway that keeps your name on a desk, quarter letter pads with 50 sheets are the best value. For a working pad at a front desk or clinic, half letter pads with a simple ruled area are more useful. For an office desk or meeting room, full letter pads with 50 or 100 sheets work best.
- Real estate, insurance and bank giveaways: 4.25 x 5.5 inches, 50 sheets, 20 lb bond
- Medical, dental and service counters: 5.5 x 8.5 inches, 50 sheets, light ruled lines
- Offices and conference rooms: 8.5 x 11 inches, 50 or 100 sheets
- Kitchen and to-do list gifts: 3.5 x 8.5 or 4.25 x 11 inches, side or top glued
- Need copies of what is written: use carbonless forms instead of a notepad
Send us your logo and tell us how the pads will be used, and we will suggest a size and sheet count and show you a proof before printing.`,
  },
  {
    slug: "appointment-card-printing-size-stock-and-layout",
    title: "How should you print appointment cards? Size, writable stock and layout for medical and dental offices",
    description: "How to print appointment cards that staff can write on: the standard 3.5 x 2 inch size and folded options, uncoated vs matte vs gloss vs soft-touch stock for pen writing, what information to include, line spacing and layout, and whether to combine appointment cards with clinician business cards.",
    date: '2026-12-12',
    keywords: ["appointment card printing", "appointment cards for dental office", "medical appointment cards", "writable business card stock", "appointment reminder cards", "appointment card printing los angeles"],
    shortAnswer: "Most appointment cards are printed at the standard business card size of 3.5 x 2 inches, with the practice's logo and contact details on the front and blank lines for the date and time on the back. The writing side must be uncoated or have a pen-friendly finish, because gloss coatings, UV and soft-touch laminates make ballpoint ink skip or smear. Many offices print the appointment layout on the back of each clinician's business card, so one card does both jobs.",
    related: [
      { href: "/business-card-printing-los-angeles", label: "Business card printing in Los Angeles" },
      { href: "/healthcare-printing-los-angeles", label: "Healthcare and medical printing in Los Angeles" },
      { href: "/guides/dental-office-printed-forms-checklist", label: "Guide: which printed forms does a dental office need?" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size is an appointment card?", a: "The standard appointment card is 3.5 x 2 inches, the same as a business card, so it fits in a wallet and a standard card holder." },
      { q: "Can you write on matte business cards?", a: "Ballpoint pen usually writes on matte coated card stock, but an uncoated stock or an uncoated back is the most reliable choice for every kind of pen." },
      { q: "Can you write on gloss or soft-touch cards?", a: "Not reliably, because ballpoint ink tends to skip on gloss and UV coatings and can smear on soft-touch laminate, so keep those finishes on the front only." },
      { q: "How many lines should an appointment card have?", a: "One appointment needs lines for date, day and time; practices that book a series of visits often print three to six rows instead." },
      { q: "Should appointment cards be bilingual?", a: "For many Los Angeles practices yes, and English and Spanish labels side by side on the writing lines usually fit on a standard card." },
    ],
    body: `An appointment card is small, but it is handled by staff dozens of times a day and kept by patients until the next visit. We print business cards and clinician cards for medical and dental practices, and appointment cards follow the same specs with one extra requirement: someone has to write on them quickly with whatever pen is at the front desk.
## What size is a standard appointment card?
The standard appointment card is 3.5 x 2 inches, the same size as a business card. That size fits wallets, phone cases and the card holders already on most front desks, and it can be printed alongside staff business cards on the same order. If you need more room, there are two common options. A folded card is printed flat at 3.5 x 4 inches and folded to 3.5 x 2 inches, which gives four panels: the front for your logo, the inside for one or more appointments, and the back for directions, a cancellation policy or a second language. A larger 4 x 6 inch reminder card works when the card goes into a bag with aftercare instructions rather than a wallet. Square 2 x 2 inch cards look modern but leave very little writing space, so they are rarely a good fit for appointments.
- Standard: 3.5 x 2 inches
- Folded: 3.5 x 4 inches flat, folds to 3.5 x 2
- Larger reminder card: 4 x 6 inches
## Uncoated vs matte vs gloss vs soft-touch: which card stock can you write on?
The writing side decides the stock. Ink has to soak into or grip the surface, and many premium finishes are designed to repel it. Here is a side-by-side view.
- Uncoated stock. Best for: the writing side of any appointment card. Durability: good, edges can soften with handling. Typical use: medical, dental and therapy offices. Pros: every pen and pencil writes cleanly, no smearing. Cons: colors print slightly softer than on coated stock.
- Matte coated stock. Best for: cards with a full color front and occasional writing. Durability: good. Typical use: practices that want sharper photos or brand colors. Pros: sharper color than uncoated, ballpoint usually works. Cons: gel and felt pens can smear before the ink dries.
- Gloss coated or UV. Best for: the front only. Durability: very good. Typical use: image-heavy designs. Pros: vivid color. Cons: ballpoint ink skips and smears on the coating.
- Soft-touch laminate. Best for: the front only on premium cards. Durability: very good. Typical use: specialty and cosmetic practices. Pros: velvety premium feel. Cons: ink sits on top and smudges.
If you want a premium finish, ask for it on the front only and leave the back uncoated, so the card still feels upscale but writes like paper.
## What information should an appointment card include?
An appointment card needs enough to get the patient back on the right day and to reach you if plans change. On the front, include the practice name and logo, phone number, address and website. On the writing side, give clear labels and enough space for the details staff fill in. Practices that book several visits at once, such as orthodontic, physical therapy or hygiene recall patients, often print a small table with three to six rows instead of a single set of lines. Many offices add a one-line note about their cancellation or rescheduling policy, worded in their own terms, and a line for the provider's name in multi-doctor practices.
- Front: logo, practice name, phone, address, website
- Writing side: patient name, day, date, time, provider
- Multi-visit cards: three to six rows of date and time
- Optional: a short rescheduling note in your own wording
- Optional: English and Spanish labels side by side
## How should you lay out the writing side?
Design the writing side for a fast hand at a busy desk. Leave at least 1/4 inch between writing lines, since tighter spacing forces tiny handwriting, and print the lines as a medium gray rather than black so the handwriting stands out. Keep labels such as Date and Time at 7 to 8 point type or larger, and keep the writing side white or a very pale tint, never a dark background. Keep all text and lines at least 1/8 inch inside the trim. If any color runs off the edge on the front, add 1/8 inch of bleed. Logos should be vector artwork or images at 300 DPI at final size. Test the proof the way staff will use it: print it, cut it to size and write on it with the pens your front desk actually uses.
- Line spacing: at least 1/4 inch
- Line color: medium gray, not black
- Label type: 7 to 8 point minimum
- Safe zone: 1/8 inch inside the trim; bleed 1/8 inch on the front if color touches the edge
## Should appointment cards be combined with business cards?
For many practices, yes. Printing the appointment layout on the back of each clinician's business card means one card does both jobs, and patients keep the name of the person they saw. The front carries the clinician's name, title and contact details, and the back carries the appointment lines on an uncoated surface. Practices with several providers often use one shared appointment back and change only the front for each person, which keeps reorders simple. We keep approved files on record and can set up templates for multi-staff practices, so individual cards can be reordered without redesigning anything. Business cards start at 100 cards, and typical quantities are 250, 500, 1,000, 2,500 and 5,000. A busy front desk goes through appointment cards quickly, so it is worth ordering enough to avoid running out mid-month.
## Which appointment card setup should you choose?
Choose by how often you write on the card and how many visits you book at once. For most medical and dental offices, a standard 3.5 x 2 inch card with an uncoated writing side is the right answer. Add a premium finish only on the front, and choose a folded card when one visit is not enough space.
- General medical and dental offices: 3.5 x 2 inches, matte or uncoated front, uncoated back with one appointment
- Hygiene recall and multi-visit care: 3.5 x 2 inches with three to six rows, or a folded card
- Multi-provider practices: clinician business cards with a shared appointment back
- Specialty and cosmetic practices: soft-touch or spot UV front, uncoated back
- Bilingual patient base: English and Spanish labels on the writing lines
Send us your logo, the information you want on the card and the pens your staff use, and we will set up the layout and send a proof before anything is printed.`,
  },
  {
    slug: "letterhead-paper-24lb-bond-vs-28lb-vs-70lb-text-vs-80lb-text",
    title: "24 lb bond vs 28 lb vs 70 lb text vs 80 lb text: what paper should your letterhead be printed on?",
    description: "A side-by-side comparison of the common letterhead papers (24 lb bond, 28 lb bond, 70 lb text and 80 lb text), with the weight equivalents in gsm, smooth vs linen vs cotton finishes, laser printer compatibility, and which paper to choose for offices, law firms, medical practices and schools.",
    date: '2026-12-10',
    keywords: ["letterhead paper weight", "24 lb vs 28 lb letterhead", "best paper for letterhead", "70 lb text letterhead", "laser compatible letterhead", "letterhead printing los angeles"],
    shortAnswer: "For most businesses, 24 lb bond (about 90 gsm) is the right letterhead paper: it feels a step above copy paper, runs reliably through office laser and inkjet printers, and matches a standard #10 envelope. Choose 28 lb bond or 70 lb text (about 105 gsm) when you want a noticeably heavier, more premium sheet, and keep 80 lb text (about 120 gsm) for letterhead that is mostly handwritten or sent in small numbers, since heavier sheets can feed less reliably in some office printers.",
    related: [
      { href: "/services", label: "All print services, including letterhead and envelopes" },
      { href: "/guides/envelope-sizes-10-vs-9-vs-6x9-vs-9x12", label: "Guide: which envelope size should your business use?" },
      { href: "/guides/coated-vs-uncoated-paper-gloss-vs-matte-vs-uncoated", label: "Guide: coated vs uncoated paper" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is 24 lb bond the same as 60 lb text?", a: "Yes, they are close equivalents: both are about 90 gsm, because bond and text weights are measured on different basis sheet sizes." },
      { q: "Can I run printed letterhead through my office laser printer?", a: "Yes, flat-printed letterhead on uncoated paper runs through most laser printers; tell your printer you will laser print it so the inks are chosen for the heat, and avoid raised thermography on sheets that go through a laser." },
      { q: "Should letterhead be coated or uncoated?", a: "Uncoated, because coated gloss or silk paper resists pen ink and can smear or reject toner in office printers." },
      { q: "Do I need second sheets?", a: "If your letters often run longer than one page, order matching blank second sheets on the same paper so page two looks and feels like page one." },
      { q: "What size is standard letterhead?", a: "In the United States, standard letterhead is 8.5 x 11 inches, which folds in thirds to fit a #10 envelope." },
    ],
    body: `Letterhead is one of the few printed pieces that goes through your own office printer, gets signed by hand and lands on someone else's desk. The paper has to do all three jobs well. We print letterhead and matching envelopes, and this is how we help offices choose the sheet.
## What paper weight is standard for letterhead?
The standard letterhead paper in the United States is 24 lb bond, which is about 90 grams per square meter (gsm). Everyday copy paper is usually 20 lb bond, about 75 gsm, so 24 lb feels slightly thicker and more opaque without being stiff. That small step is why it became the default: letters look more finished, text on the back of a page shows through less, and the sheet still feeds smoothly through almost every laser and inkjet printer. The confusing part is that paper is sold in two weight systems. Bond weights (20, 24, 28, 32 lb) and text weights (50, 60, 70, 80 lb) describe similar papers measured on different basis sheet sizes, so the numbers do not line up. Here is how they match:
- 20 lb bond is about 50 lb text, about 75 gsm (copy paper)
- 24 lb bond is about 60 lb text, about 90 gsm (standard letterhead)
- 28 lb bond is about 70 lb text, about 105 gsm (premium letterhead)
- 32 lb bond is about 80 lb text, about 120 gsm (heavy letterhead)
## 24 lb vs 28 lb vs 70 lb text vs 80 lb text: how do they compare?
Each weight trades feel against everyday practicality. Here is a side-by-side view.
- 24 lb bond (about 90 gsm). Best for: everyday business letters, invoices, notices. Durability: good. Typical use: general offices, medical and dental practices, schools. Pros: feeds reliably, affordable, matches standard envelopes. Cons: feels standard rather than premium.
- 28 lb bond (about 105 gsm). Best for: client-facing letters, proposals, cover letters. Durability: very good. Typical use: law, accounting and real estate offices. Pros: noticeably heavier hand, less show-through. Cons: costs more, and some older printers feed it less smoothly.
- 70 lb text (about 105 gsm). Best for: letterhead that matches a brochure or other text-weight pieces in the same paper family. Durability: very good. Typical use: brand sets with matching envelopes and inserts. Pros: wide choice of colors and finishes. Cons: same feed caution as 28 lb.
- 80 lb text (about 120 gsm). Best for: short runs, mostly handwritten or ceremonial letters. Durability: excellent. Typical use: certificates of thanks, executive notes. Pros: feels substantial. Cons: can misfeed in desktop printers and adds postage weight.
## Should letterhead be smooth, linen or cotton paper?
Choose the finish by the impression you want and how the sheet will be printed. Smooth uncoated paper is the safest choice for office laser and inkjet printers, takes a signature cleanly and keeps small type and logos sharp. Linen finish paper has a fine crosshatch texture you can see and feel, which reads as traditional and professional, though very fine lines in a logo can look slightly broken on the texture. Cotton content paper, often 25 percent cotton, has a soft, substantial feel and is the classic choice for law firms and formal correspondence. Whatever the finish, letterhead should be uncoated: gloss and silk coated papers resist pen ink, can smear when signed, and can reject toner in office printers. A plain white or soft natural white is the most flexible color, because letters are often scanned, copied and faxed, and bright tinted papers reproduce poorly.
- Smooth uncoated: most printer-friendly, sharpest logos
- Linen: classic texture, keep logo lines bold
- Cotton content: formal feel for legal and executive letters
- Avoid: coated gloss or silk for any sheet that gets written on
## Will printed letterhead work in an office laser printer?
Yes, flat-printed letterhead on uncoated paper works in most office laser printers, as long as the printer knows that is how you will use it. A laser printer fuses toner with heat, so the inks or toner already on the sheet must tolerate that heat without smearing or transferring onto the printer rollers. When you order, tell us you will run the sheets through a laser printer so the job is set up with that in mind. A few finishes need more care. Raised thermography printing can soften in a laser fuser, so it is better kept for letterhead you write by hand. Heavy foil or embossing can also catch in some printers, so keep those effects small and away from the paper path where possible. Before a long run, test a handful of sheets in your actual printer, including double-sided pages if you print on both sides.
- Tell your printer the sheets will go through a laser printer
- Keep foil and embossing small, or use them on hand-signed letters
- Skip thermography for laser-printed sheets
- Test sheets in your own printer before committing to a large run
## How should you set up a letterhead design for printing?
Design the letterhead at 8.5 x 11 inches and leave the writing area generous. Most letterheads put the logo and name at the top and contact details at the top or bottom, using about the top 1.5 to 2 inches of the page. Keep text and logos at least 1/4 inch inside the trim, and add a 1/8 inch bleed only if color runs off the edge. Remember that your office software will print the letter body, so set your word processor margins to clear the printed header and footer. Letterhead often prints well in one or two spot colors, which is a good fit for offset printing on larger runs; full color logos print digitally or offset depending on quantity.
- Size: 8.5 x 11 inches, folds in thirds for a #10 envelope
- Safe zone: at least 1/4 inch from the trim; bleed 1/8 inch if color touches the edge
- Header and footer: keep within about the top and bottom 2 inches
- Logo files: vector artwork, or images at 300 DPI at final size
- Order matching second sheets and #10 envelopes in the same paper
## Which letterhead paper should you choose?
Choose by how the letterhead will be used day to day. If staff print letters from the office printer every day, choose 24 lb smooth bond. If the letterhead represents the firm to clients and is printed in smaller numbers, step up to 28 lb bond or 70 lb text, or a cotton paper for legal work.
- Medical, dental and school offices printing notices daily: 24 lb smooth bond, white
- Law, accounting and financial offices: 28 lb bond or 25 percent cotton, white or natural
- Brand sets matching brochures or folders: 70 lb text in the same paper family
- Hand-signed thank you or executive letters in small runs: 80 lb text
- Any sheet going through a laser printer: uncoated, flat printed, tested first
If you send us your logo and tell us how you print your letters, we can recommend the paper, match the envelopes and show you a proof before anything is printed.`,
  },
  {
    slug: "presentation-folder-sizes-pockets-card-slits-capacity",
    title: "What size presentation folder do you need? 9 x 12 pockets, card slits, capacity and paper stock",
    description: "How to choose a printed presentation (pocket) folder: standard 9 x 12 vs mini 6 x 9 vs legal size, pocket heights, business card slits, how many sheets each style holds, capacity spines, 14 pt vs 16 pt stock, coatings and file setup.",
    date: '2026-12-10',
    keywords: ["presentation folder sizes", "pocket folder printing", "9x12 presentation folder", "presentation folder capacity", "business card slits folder", "pocket folders los angeles"],
    shortAnswer: "Most businesses need a standard 9 x 12 inch presentation folder with two 4 inch pockets and a business card slit, which holds 8.5 x 11 inch inserts and roughly 10 to 25 sheets. Choose a folder with a 1/4 inch or larger capacity spine for thicker packets, a mini 6 x 9 folder for half-letter inserts, and a 14 pt or 16 pt coated cover stock so the folder holds its shape through repeated handling.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure, booklet and folder printing in Los Angeles" },
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing, including new patient packets" },
      { href: "/guides/foil-stamping-vs-spot-uv-vs-embossing", label: "Guide: foil stamping vs spot UV vs embossing" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the standard size of a presentation folder?", a: "The standard presentation folder is 9 x 12 inches closed, sized to hold 8.5 x 11 inch letter sheets in its pockets." },
      { q: "How many pages fit in a pocket folder?", a: "A standard flat-pocket folder holds roughly 10 to 25 sheets in total, and a folder with a 1/4 inch or 1/2 inch capacity spine holds a noticeably thicker packet." },
      { q: "Where should the business card slits go?", a: "Business card slits usually go on the right inside pocket, sized for a standard 3.5 x 2 inch card, and can be added to one or both pockets." },
      { q: "What paper is best for presentation folders?", a: "A 14 pt or 16 pt coated cover stock is the common choice because it is stiff enough to stay flat and protect the inserts, with lamination added for heavy handling." },
      { q: "Can the inside of a folder be printed?", a: "Yes, the inside and the pockets can be printed, which is a good place for a map, contact details, a checklist or a short welcome message." },
    ],
    body: `A presentation folder, also called a pocket folder, is the piece that holds everything else together: proposals, price sheets, new patient forms, enrollment packets or a welcome kit. Getting the size, pockets and capacity right matters more than the cover design, because a folder that is too thin or the wrong size gets replaced with a plain one. Here is how we help customers choose.
## What is the standard presentation folder size?
The standard presentation folder is 9 x 12 inches when closed, built to hold 8.5 x 11 inch letter-size inserts with a little room around them. It opens to a two-panel spread with a pocket glued or locked along the bottom of each inside panel. This is the size that fits standard filing, mailing envelopes and most desk drawers, so it is the right default for proposals, sales kits, real estate packets, school enrollment kits and medical new patient packets. Two other sizes cover the common exceptions:
- Standard: 9 x 12 inches, holds 8.5 x 11 inch inserts
- Mini or small: about 6 x 9 inches, holds 5.5 x 8.5 inch inserts, postcards and rack cards
- Legal: about 9.5 x 14.5 inches, holds 8.5 x 14 inch legal documents
- Mailing: a 9 x 12 folder fits a 10 x 13 inch envelope, which allows for the folder's thickness and contents
## Which pocket height and card slit options should you choose?
Choose pockets that let the top of every insert show, and add card slits wherever the main contact person will hand out a card. The most common pocket height is 4 inches, which holds letter sheets securely while leaving the headings of each page visible. Shorter 3 inch pockets show more of each insert and suit a stepped or tiered set of pages. Business card slits are small die-cut slots sized for a standard 3.5 x 2 inch card, usually placed on the right pocket, and they keep the card visible the moment the folder opens.
- Two pockets (left and right): the standard layout for most kits
- One pocket: lower cost, suits short packets and single proposals
- 4 inch pockets: the common default, secure and tidy
- 3 inch pockets: show more of each page, good for tiered inserts
- Card slits: one or both pockets, for a 3.5 x 2 inch card
- Pocket shape: straight, curved or angled edges are die options
## How many pages does a presentation folder hold?
A standard flat-pocket 9 x 12 folder holds roughly 10 to 25 sheets of ordinary paper in total, depending on the paper weight and how full you are willing to make the pockets. Above that, the folder bulges, the pockets start to pull away from the panel and the cover will not close flat. For thicker packets, choose a folder with a capacity spine, a narrow scored spine of about 1/4 inch or 1/2 inch that lets the folder close around the contents, or expandable pockets that open out to hold more. Count your actual packet before you order: a new patient packet or enrollment kit with intake forms, policies, a brochure and a few loose cards can easily pass 20 sheets.
- Up to about 10 sheets: standard flat pockets, one or two pockets
- About 10 to 25 sheets: standard pockets, spread across both sides
- More than about 25 sheets: capacity spine or expandable pockets
- Booklets or catalogs inside: allow for the booklet thickness, not just page count
## Which paper stock and coating should a presentation folder use?
Use a heavy cover stock so the folder protects the inserts and stays flat after being handled many times. The common choice is a 14 pt coated cover, and 16 pt gives a stiffer, more premium feel for folders that are carried around or reused. Heavy uncoated cover stocks give a natural, textured look that suits law firms, architects and hospitality brands, though they mark more easily. Coating changes how the folder wears. Aqueous coating adds basic protection; gloss or matte lamination resists scuffs and moisture, which helps for folders carried into job sites, dealerships or clinics. Soft-touch lamination gives a velvety feel and pairs well with spot UV or foil on the cover logo.
- 14 pt coated cover: the standard, stiff enough for most kits
- 16 pt coated cover: stiffer and more premium
- Heavy uncoated cover: natural look, less scuff resistant
- Lamination (gloss, matte or soft-touch): best for heavy handling
- Finishes: foil, spot UV or embossing on the cover logo
## How should you set up presentation folder artwork?
Start from the printer's die line template, because a folder is printed flat and then cut, scored and folded into shape, and every panel has its own orientation. The template shows the cover, back, inside panels, pockets, glue areas and card slits in their exact positions. Place your design on that template rather than building a flat page from scratch.
- Bleed: extend background color 1/8 inch past every cut edge on the template
- Safe zone: keep text and logos at least 1/8 inch inside trim and away from score lines
- Pockets: remember the pocket artwork prints upside down on the flat sheet so it reads correctly when folded
- Resolution: photos at 300 DPI at final size; logos as vector art
- Inside panels: use them for contact details, a map or a short checklist, since they are visible the moment the folder opens
- Proof: always check a folded proof or mockup before the full run
## Which presentation folder should you order?
Order the simplest folder that holds your real packet. For most sales kits and proposals, that is a 9 x 12 folder in 14 pt coated stock with two 4 inch pockets and a card slit on the right. Step up to a capacity spine for thick packets, and add lamination when the folder will be carried and reused.
- Sales kits and proposals: 9 x 12, two pockets, card slit, 14 pt coated
- Medical and dental new patient packets: 9 x 12, two pockets, capacity spine if the packet is thick
- School enrollment and orientation kits: 9 x 12, two pockets, 14 pt with aqueous or matte coating
- Hotel welcome and event kits: 9 x 12 or mini 6 x 9, soft-touch with foil logo
- Rack cards and postcards only: mini 6 x 9 folder
Send us a sample of what goes inside and we can confirm the size, pockets and capacity before you approve a proof.`,
  },
  {
    slug: "a-frame-vs-tri-fold-table-tents-vs-acrylic-sign-holders",
    title: "A-frame vs tri-fold table tents vs acrylic sign holders: which should a restaurant use?",
    description: "A side-by-side comparison of folded A-frame table tents, three-sided tri-fold table tents, acrylic holders with printed inserts and rigid printed signs: common sizes (4 x 6, 5 x 7), card stock, lamination and synthetic options, and which to choose for specials, QR codes, events and hotel rooms.",
    date: '2026-12-10',
    keywords: ["table tent printing", "a-frame vs tri-fold table tent", "table tent sizes", "acrylic table sign holder inserts", "restaurant table tents los angeles", "table tent card stock"],
    shortAnswer: "Use folded A-frame table tents for low-cost, two-sided messages that change often, such as weekly specials or an event night; use three-sided tri-fold tents when the table is seen from several directions and needs a steadier card; and use acrylic holders with printed 4 x 6 or 5 x 7 inserts, or rigid printed signs, for messages that stay up for months, such as QR menus, Wi-Fi details or hotel room information.",
    related: [
      { href: "/hospitality-printing-los-angeles", label: "Restaurant and hospitality printing in Los Angeles (table tents, menus, signage)" },
      { href: "/guides/laminated-vs-synthetic-vs-paper-restaurant-menus", label: "Guide: laminated vs synthetic vs paper menus" },
      { href: "/guides/hotel-printing-checklist-front-desk-rooms-events", label: "Guide: what a hotel needs printed" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the most common table tent size?", a: "The most common table tent sizes are about 4 x 6 inches and 5 x 7 inches per visible panel, which are readable across a table without crowding place settings." },
      { q: "What paper should table tents be printed on?", a: "Folded table tents are usually printed on a heavy coated cover stock such as 14 pt or 16 pt, which stands up straight after scoring and folding." },
      { q: "How do I make table tents wipeable?", a: "Choose lamination or a synthetic stock, both of which can be wiped with a damp cloth, instead of uncoated or aqueous-coated paper." },
      { q: "Are acrylic holders better than paper table tents?", a: "Acrylic holders cost more up front but protect the printed insert and let you swap messages cheaply, so they are better for messages that stay up for months." },
      { q: "Where should a QR code go on a table tent?", a: "Put the QR code on the panel facing the guest, print it at least about 1 inch square with a clear margin around it, and test it from seated distance before the full run." },
    ],
    body: `Table tents are the small signs that stand on a table, bar or counter: daily specials, happy hour, a QR code for the menu, Wi-Fi details, a dessert or wine feature, or event and room information in a hotel. They are cheap to print and easy to get slightly wrong, either too flimsy to stand up or too permanent for a message that changes every week. We print table tents and specials cards for restaurants, hotels and event venues, and this is how we help choose the format.
## What are the main types of table tents?
There are four common formats, and they differ in how many sides they show, how steady they are and how often you can change the message. A folded A-frame table tent is a single card scored once and folded into an upside-down V, showing two panels, one to each side of the table. A tri-fold table tent is scored twice and folded into a triangle with a base flap, showing three panels so it reads from three directions and sits more steadily. An acrylic sign holder is a clear plastic stand that holds a separately printed paper insert, usually 4 x 6, 5 x 7 or 8.5 x 11 inches. A rigid sign is printed directly on a thin plastic or board and stands on its own or in a base.
- A-frame folded card: two sides, lowest cost per piece
- Tri-fold folded card: three sides, steadier on the table
- Acrylic holder with insert: reusable stand, replaceable insert
- Rigid printed sign: durable, for messages that rarely change
## A-frame vs tri-fold vs acrylic holder vs rigid sign: how do they compare?
Each format fits a different message lifespan and budget. Here is a side-by-side comparison.
- A-frame folded tent. Best for: weekly specials, promotions, event nights. Durability: days to weeks on coated stock, longer with lamination. Typical use: restaurant and bar tables, conference tables. Pros: least expensive, quick to reprint, two message panels. Cons: can tip over on busy tables; paper versions stain.
- Tri-fold folded tent. Best for: tables seen from several sides, such as round tables and bar tops. Durability: weeks, longer when laminated. Typical use: dessert and drink features, banquet tables. Pros: three panels, more stable base. Cons: slightly more paper and folding than an A-frame.
- Acrylic holder with printed insert. Best for: QR menus, Wi-Fi details, standing promotions. Durability: the holder lasts years; inserts last weeks to months. Typical use: cafes, hotel rooms, front desks, waiting rooms. Pros: protects the print, cheap to update. Cons: higher upfront cost for the holders.
- Rigid printed sign. Best for: permanent table information. Durability: months to years. Typical use: hotel rooms, reserved and table number signs. Pros: wipeable, does not bend. Cons: costs more to change.
## What size should a table tent be?
Most table tents show panels about 4 x 6 inches or 5 x 7 inches, which is large enough to read from a seat and small enough to leave room for plates and glasses. A 4 x 6 tent suits small cafe and bar tables and short messages, such as a single special and a QR code. A 5 x 7 tent gives room for a photo, a headline and three or four lines of copy, which suits wine features, dessert menus and banquet tables. Larger 8.5 x 11 inch signs in acrylic holders work on counters, hostess stands and buffet lines rather than dining tables. Keep the message short: a headline of a few words in large type, one supporting line, a price or offer if it applies, and one call to action.
- 4 x 6 inches: small tables, single special, QR code
- 5 x 7 inches: photo plus short copy, banquet and dining tables
- 8.5 x 11 inches: counters, buffets and front desks, usually in a holder
- Headline type: large enough to read from across the table, often 36 pt or more
- QR code: at least about 1 inch square with a quiet margin
## Which paper or material should table tents be printed on?
Folded table tents need a heavy cover stock so they stand up straight after scoring, and the coating should match how often they are handled and wiped. A 14 pt or 16 pt coated cover is the usual choice for folded tents; lighter stocks bow in the middle and tip over. For tables that get wiped between guests, add gloss or matte lamination, or print on a synthetic stock, which resists water and grease and can be wiped clean. Uncoated stock looks natural but marks easily, so it suits short events rather than daily service. Inserts for acrylic holders can be printed on lighter cover stock, since the holder does the work of standing up and protecting them.
- Folded tents: 14 pt or 16 pt coated cover, always scored before folding
- Wipeable tents: laminated or synthetic stock
- Acrylic holder inserts: cover stock, sized exactly to the holder
- Rigid signs: printed plastic or board for long-term use
- Eco option: FSC-certified or recycled stock for short promotions
## How should table tent artwork be set up?
Set up the artwork on the flat layout with each panel in its correct orientation, because folded tents are printed flat and then scored and folded. On an A-frame, the two panels face opposite directions, so one panel prints upside down on the flat sheet relative to the other. On a tri-fold, the base flap is usually left blank or used for small print. Ask for the template that matches your size and fold.
- Bleed: 1/8 inch past every trim edge
- Safe zone: keep text 1/8 inch inside the trim and away from score lines
- Resolution: food photos at 300 DPI at final size
- Panels: check the orientation of each panel on a folded proof
- QR codes: test from seated distance on a printed proof, and link to a page you can update
## Which table tent format should you choose?
Choose by how long the message will stay on the table and how much handling it gets. Short-lived offers belong on inexpensive folded tents; information that stays for months belongs in a holder or on a rigid sign.
- Weekly or daily specials: A-frame folded tents, 14 pt coated, reprinted as needed
- Round tables, bar tops and banquets: tri-fold tents, laminated if reused
- QR menu and ordering codes: acrylic holder with a 4 x 6 insert, or a rigid sign
- Hotel rooms and front desks: acrylic holders or rigid signs with Wi-Fi and service details
- One-night events and fundraisers: A-frame tents on coated or FSC-certified stock
If you tell us your table sizes, how often the message changes and how the tables are cleaned, we can recommend the format and send a proof before printing.`,
  },
  {
    slug: "foil-stamping-vs-spot-uv-vs-embossing",
    title: "Foil stamping vs spot UV vs embossing: which print finish should you choose?",
    description: "A side-by-side comparison of foil stamping, spot UV and embossing or debossing: how each looks and feels, which paper stocks they need, file setup rules, run-length economics, and which finish to choose for business cards, brochure covers, certificates and folders.",
    date: '2026-12-08',
    keywords: ["foil stamping vs spot uv", "spot uv vs embossing", "embossing vs debossing", "print finishes comparison", "foil business cards los angeles", "specialty print finishes"],
    shortAnswer: "Choose foil stamping when you want real metallic shine (gold, silver, copper or holographic) on a logo or name, spot UV when you want a glossy, slightly raised highlight against a matte or soft-touch background, and embossing or debossing when you want a texture people feel rather than see. Foil and embossing need a custom die, so they suit runs where the setup cost spreads out, while spot UV is often the most affordable way to add contrast to a short run.",
    related: [
      { href: "/business-card-printing-los-angeles", label: "Business card printing in Los Angeles (spot UV, foil, soft-touch)" },
      { href: "/guides/matte-vs-gloss-vs-soft-touch-business-cards", label: "Guide: matte vs gloss vs soft-touch business cards" },
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: '/guides/certificate-and-diploma-printing-paper-size-foil-seals', label: 'Guide: printing certificates and diplomas' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is foil stamping or spot UV more expensive?", a: "Foil stamping usually costs more on short runs because it needs a custom metal die and a separate press pass, while spot UV can often be applied without a die." },
      { q: "Can you combine foil and embossing?", a: "Yes, foil and embossing are often combined in one registered pass so the metallic area is also raised, which is common on certificates, seals and premium business cards." },
      { q: "Does embossing show on the back of the card?", a: "Yes, embossing pushes the paper up from behind, so the back shows a matching recess; plan to keep that area of the back free of text." },
      { q: "What is the difference between embossing and debossing?", a: "Embossing raises the design above the paper surface, and debossing presses it below the surface; both are usually done without ink, which is called blind embossing or debossing." },
      { q: "How small can text be for foil or spot UV?", a: "Keep foil and spot UV text at about 8 pt or larger and lines at least 0.5 pt thick, because finer detail tends to fill in or break up." },
    ],
    body: `Foil, spot UV and embossing are the finishes that make people pick up a card or a brochure cover and run a thumb across it. They are also easy to choose for the wrong reasons. We apply spot UV, foil stamping in gold, silver, copper and holographic, embossing and die-cutting in-house, and this is how we help customers decide which one fits the piece.
## What is the difference between foil stamping, spot UV and embossing?
The difference is what each one adds: foil adds metal, spot UV adds gloss, and embossing adds shape. Foil stamping uses a heated metal die to press a thin metallic or pigmented film onto the paper, leaving a bright, reflective area that ink cannot match. Spot UV is a clear coating applied only to selected areas and cured with ultraviolet light, so those areas look glossy and feel slightly raised against a matte background. Embossing presses the paper between a male and female die to raise a design above the surface; debossing presses it down into the surface. Embossing is often done blind, with no ink or foil, so the design shows only through light and shadow. All three are applied after printing, and all three work best on a small, deliberate part of the design, such as a logo, a name, a seal or a single headline, rather than across the whole sheet.
## Foil vs spot UV vs embossing: how do they compare side by side?
Each finish suits a different goal, budget and stock. Here is how they compare.
- Foil stamping. Best for: logos, names, seals and borders that should shine. Durability: high, though foil can scuff on heavily handled pieces. Typical use: business cards, certificates, invitations, presentation folders. Pros: true metallic shine, strong luxury signal, works on dark stocks where ink would disappear. Cons: needs a custom die, so setup cost is higher on short runs; fine detail can fill in.
- Spot UV. Best for: contrast between gloss and matte on the same surface. Durability: high, and the coating also protects the area. Typical use: business cards, brochure and catalog covers, dealership brochures. Pros: often the most affordable specialty finish, subtle and modern, no die needed on many presses. Cons: needs a matte or soft-touch base to show contrast; nearly invisible on gloss stock.
- Embossing or debossing. Best for: texture people feel. Durability: very high. Typical use: letterhead, certificates, diplomas, folders, premium cards. Pros: tactile, timeless, can be blind or combined with foil. Cons: needs a die, shows on the reverse, and needs a thick stock.
## Which paper stocks work best for each finish?
Each finish needs a stock that lets it stand out, so pick the paper and the finish together. Spot UV shows best over a matte laminate or soft-touch laminate, because the contrast between the flat base and the glossy coating is the whole effect; on gloss coated stock it almost disappears. Foil needs a smooth surface for a clean edge, so it performs well on coated stocks and on smooth uncoated or soft-touch stocks, and it is one of the few ways to put a bright mark on black or navy card stock. Embossing needs thickness and fiber to hold its shape: heavy cover stocks and thick cards, such as 16 pt and up, give a crisp raised edge, while thin text weight paper can crack or barely show the design.
- Spot UV: matte laminate or soft-touch base, 14 pt to 32 pt cards, brochure covers
- Foil: smooth coated, smooth uncoated or soft-touch stocks, including dark colored stocks
- Embossing: heavy cover and thick card stocks, uncoated stocks for a classic look
- Avoid: spot UV on gloss stock, embossing on light text weight paper
## How should you set up artwork for foil, spot UV or embossing?
Set up the finish as its own separate layer or file, matched exactly to the printed artwork. The finish layer tells the press, or the die maker, precisely where the foil, coating or raised area goes, so it must be clean vector art in 100 percent of a single solid color, usually black, with no gradients or soft shadows.
- Put the finish on its own layer or page and name it, for example SPOT UV or FOIL GOLD
- Use vector shapes and outlined fonts, not a photo or a low-resolution image
- Keep text at about 8 pt or larger and lines at least 0.5 pt thick
- Keep the finished area about 1/8 inch inside the trim line, the same safe zone as your text
- Allow for slight registration movement: do not butt a foil edge exactly against a printed edge
- For embossing, keep the reverse side clear in that spot, since the back shows a recess
- Send a PDF proof that shows the finish in a visible color so we can check placement
## Which finish should you choose for your project?
Choose by what the piece needs to do and how many you are printing. A single finish used with restraint almost always looks better than several finishes competing on one card.
- Business cards for a design, real estate or professional firm: spot UV logo over soft-touch, or foil name on a heavy card
- Dealership or luxury brand brochures: spot UV on the cover image or logo over a matte laminate
- School certificates and diplomas: gold or silver foil with an embossed seal
- Letterhead and envelopes: a blind emboss or a small foil logo, kept away from the writing area
- Presentation folders and hotel materials: foil or emboss on the cover, which handles repeated use well
- Short run on a tight budget: spot UV, since it usually needs no die
- Long run that repeats every year: foil or embossing, since you reuse the same die
If you are unsure, send us the design and the quantity, and we will tell you which finish will look right on your stock before anything is made.`,
  },
  {
    slug: "envelope-sizes-10-vs-9-vs-6x9-vs-9x12",
    title: "#10 vs #9 vs 6 x 9 vs 9 x 12 envelopes: which envelope size should your business use?",
    description: "Standard business envelope sizes compared side by side (#10, #9, #6 3/4, A7, 6 x 9 and 9 x 12): what fits inside each, how size changes USPS postage, window envelope specs, and what paper and print setup matching letterhead and envelopes need.",
    date: '2026-12-08',
    keywords: ["business envelope sizes", "#10 envelope size", "#10 vs #9 envelope", "6x9 vs 9x12 envelope", "window envelope size", "letterhead and envelope printing los angeles"],
    shortAnswer: "Use a #10 envelope (4 1/8 x 9 1/2 inches) for letters, invoices and anything on 8.5 x 11 paper folded in thirds, a #9 (3 7/8 x 8 7/8 inches) as the reply envelope tucked inside a #10, a 6 x 9 for documents folded once or small booklets, and a 9 x 12 when papers must arrive flat. A #10 that stays under 1/4 inch thick and 3.5 oz mails at the letter rate, while a 9 x 12 always mails at the higher large-envelope (flat) rate.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer, postcard and direct mail printing in Los Angeles" },
      { href: "/guides/statement-printing-and-mailing-how-it-works", label: "Guide: how statement printing and mailing works" },
      { href: "/guides/postcard-sizes-4x6-vs-5x7-vs-6x9-vs-6x11", label: "Guide: postcard sizes for mailing" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size is a standard business envelope?", a: "The standard business envelope is the #10, which measures 4 1/8 x 9 1/2 inches and holds an 8.5 x 11 sheet folded in thirds." },
      { q: "Does a #9 envelope fit inside a #10?", a: "Yes, a #9 envelope is 3 7/8 x 8 7/8 inches, which is why it is the standard reply envelope enclosed with invoices and statements mailed in a #10." },
      { q: "What envelope fits 8.5 x 11 paper without folding?", a: "A 9 x 12 catalog envelope holds 8.5 x 11 sheets flat, and a 10 x 13 envelope fits a pocket folder or a thicker stack." },
      { q: "Is a 6 x 9 envelope a letter or a large envelope for postage?", a: "A 6 x 9 envelope can mail at the letter rate if it is no more than 1/4 inch thick and 3.5 oz, but thicker or heavier contents move it to large-envelope pricing." },
      { q: "Where is the window on a standard #10 window envelope?", a: "A standard #10 window is about 1 1/8 x 4 1/2 inches, positioned 7/8 inch from the left edge and 1/2 inch from the bottom, but always confirm the exact position before laying out your letter." },
    ],
    body: `Envelopes look simple until a letter does not fit, a reply envelope is too big to tuck inside, or a mailing costs twice what you planned because of its size. We print letterhead and envelopes as matching sets, along with the statements, invoices and mailers that go inside them, so here is the size guide we walk customers through.
## What are the standard business envelope sizes?
The standard business envelope is the #10 at 4 1/8 x 9 1/2 inches, and a handful of other sizes cover almost everything else a business mails. Commercial envelopes are named by number, announcement envelopes by an A size, and catalog and booklet envelopes by their dimensions in inches.
- #6 3/4: 3 5/8 x 6 1/2 inches, for remittance slips, checks and small reply mail
- #9: 3 7/8 x 8 7/8 inches, the reply envelope that fits inside a #10
- #10: 4 1/8 x 9 1/2 inches, for letters, invoices and statements on 8.5 x 11 folded in thirds
- A2: 4 3/8 x 5 3/4 inches, for 4.25 x 5.5 note cards and RSVP cards
- A7: 5 1/4 x 7 1/4 inches, for 5 x 7 invitations, cards and announcements
- 6 x 9: for 8.5 x 11 folded once, 5.5 x 8.5 booklets and small catalogs
- 9 x 12: for 8.5 x 11 sheets kept flat, certificates and reports
- 10 x 13: for pocket folders and thicker document sets
Pick the envelope after you know what goes inside and how it is folded, and allow about 1/4 inch of clearance on each side so inserting is easy, by hand or by machine.
## #10 vs #9 vs 6 x 9 vs 9 x 12: how do they compare side by side?
These four sizes cover most business mail, and each suits a different job. Here is how they compare.
- #10 (4 1/8 x 9 1/2 in). Best for: letters, invoices, statements, offers. Durability: good on 24 lb wove. Typical use: everyday correspondence and billing. Pros: lowest postage tier as a letter, machine-friendly, available with one or two windows. Cons: contents must be folded in thirds; holds only a few sheets before it gets too thick.
- #9 (3 7/8 x 8 7/8 in). Best for: return and reply mail. Durability: good. Typical use: payment envelopes inside invoices and statements. Pros: fits inside a #10 without folding. Cons: too small for a full letter.
- 6 x 9. Best for: documents folded once, booklets, small catalogs. Durability: good to high. Typical use: welcome packets, booklets, newsletters. Pros: more room than a #10 and stands out in the mailbox. Cons: heavier contents push it into large-envelope pricing.
- 9 x 12. Best for: documents that must stay flat. Durability: high, especially on 28 lb paper or with a clasp. Typical use: contracts, certificates, enrollment and closing packets. Pros: nothing gets creased. Cons: always mails as a flat, at a higher rate.
## How does envelope size change your postage?
Size and thickness decide the postage category, so the envelope you choose can matter more than the weight of the paper inside. USPS prices a letter-size piece lower than a large envelope, also called a flat, and the line between them is set by dimensions, thickness and weight.
- Letter: 3 1/2 to 6 1/8 inches high, 5 to 11 1/2 inches long, no more than 1/4 inch thick, and up to 3.5 oz at First-Class letter prices
- Large envelope (flat): bigger than letter size, up to 12 x 15 inches and 3/4 inch thick
- A #10 with a few folded sheets is a letter
- A 6 x 9 can still be a letter if it stays within the thickness and weight limits
- A 9 x 12 is always a flat, so expect a noticeably higher price per piece
- Square envelopes, rigid contents, clasps and lumpy items can add a nonmachinable surcharge
If a mailing is large, check a sample piece against current USPS rules before you print, and ask us about presort and address hygiene, which can lower the cost of letter mail.
## What paper and print setup do envelopes and letterhead need?
Matching letterhead and envelopes need the same paper color and a consistent logo position, and envelopes need room for USPS automation. Most business envelopes are 24 lb white wove, which runs well through printers and inserters; 28 lb feels more substantial for executive letters. Letterhead is usually 24 lb or 28 lb bond, or 70 lb text, chosen to work in the office laser printer.
- Put the return address in the upper left corner, starting about 3/8 inch from the top and left edges
- Keep the lower right corner clear: the barcode clear zone is the bottom 5/8 inch across the right 4 3/4 inches
- Keep the address area, the center of the envelope, free of logos and background patterns
- For window envelopes, lay out the letter so the address, and only the address, shows through the window
- Test letterhead in your own printer before a large run, especially with dark ink coverage
- Order letterhead and envelopes together so the paper shade and logo color match
## Which envelope should you choose for your business?
Choose the envelope from what goes inside and how much postage you can accept. For most offices, a #10 for outgoing mail and a #9 for replies covers most of what they send.
- Letters, invoices and offers: #10, with a single window if the address prints on the letter
- Statements with a payment stub: #10 double-window outer with a #9 reply envelope inside
- Checks and small remittances: #6 3/4
- Invitations, thank-you cards and event announcements: A7 or A2
- Welcome packets, booklets and newsletters: 6 x 9
- Contracts, certificates and enrollment packets: 9 x 12, or 10 x 13 with a pocket folder
Tell us what you are mailing and how many, and we will help you pick a size that fits the contents and the postage budget.`,
  },
  {
    slug: "paper-vs-vinyl-vs-bopp-vs-polyester-labels",
    title: "Paper vs vinyl vs BOPP vs polyester labels: which sticker material should you choose?",
    description: "A side-by-side comparison of paper, BOPP, vinyl and polyester label and sticker materials: water and outdoor durability, best uses, adhesives, gloss and matte laminates, die-cut vs kiss-cut, sheets vs rolls, and file setup for labels that print and peel cleanly.",
    date: '2026-12-08',
    keywords: ["vinyl vs paper stickers", "bopp vs vinyl labels", "best material for product labels", "waterproof labels", "custom labels and stickers los angeles", "die cut vs kiss cut stickers"],
    shortAnswer: "Choose paper labels for dry, indoor, short-life uses like mailing labels and box seals; BOPP (a polypropylene film) for product labels that must survive water, oil, fridges and bathrooms; vinyl for stickers that go outdoors or wrap around curved surfaces like bottles, laptops and windows; and polyester for asset tags and labels that face heat, chemicals or years of handling. Pick the adhesive to match: permanent for products, removable for temporary signage, and freezer-grade for cold storage.",
    related: [
      { href: "/services", label: "All printing services, including labels and stickers" },
      { href: "/guides/die-cut-vs-kiss-cut-vs-sheet-vs-roll-stickers", label: "Guide: die-cut vs kiss-cut vs sheet vs roll stickers" },
      { href: "/guides/print-ready-file-setup-bleed-safe-zone-300-dpi-cmyk", label: "Guide: how to set up a print-ready file" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Are vinyl stickers waterproof?", a: "Vinyl stickers are water resistant and hold up outdoors, especially with a laminate on top, which also protects the ink from scratches and fading." },
      { q: "What is BOPP label material?", a: "BOPP is biaxially oriented polypropylene, a thin plastic film that resists water, oil and moisture, which makes it a common choice for food, beverage and bath product labels." },
      { q: "What is the difference between die-cut and kiss-cut stickers?", a: "A die-cut sticker is cut through both the sticker and the backing to the shape of the design, while a kiss-cut sticker is cut through the sticker only, leaving a larger backing sheet around it." },
      { q: "Should labels come on sheets or rolls?", a: "Choose sheets for hand application and small runs, and rolls when labels go on by machine or you apply hundreds at a time from a dispenser." },
      { q: "How much bleed do labels need?", a: "Most label artwork needs about 1/16 inch of bleed beyond the cut line, with text and logos kept at least 1/16 to 1/8 inch inside it." },
    ],
    body: `A label that peels off in the fridge, smears when it gets wet or fades in a sunny window was almost always printed on the wrong material. We print labels and stickers in any size and quantity, and the first question we ask is not about the design but about where the label will live. Here is how the main materials compare.
## What is the difference between paper, BOPP, vinyl and polyester labels?
The difference is how well each material handles water, sun, temperature and flexing. Paper labels are the most affordable and the easiest to write on, but they absorb water and tear. BOPP, short for biaxially oriented polypropylene, is a thin plastic film that shrugs off water, oil and condensation, so it is the standard face stock for many food, beverage and bath product labels. Vinyl is a thicker, softer plastic that stretches slightly, conforms to curves and survives outdoor weather, which is why bumper, laptop and window stickers are vinyl. Polyester, often called PET, is a stiff film with strong resistance to heat, chemicals and abrasion, used for asset tags, equipment labels and anything expected to last for years. Any of these can be printed in full color, and most can take a gloss or matte overlaminate for extra protection.
## Paper vs BOPP vs vinyl vs polyester: how do they compare side by side?
Each material wins in a different setting. Here is how they compare.
- Paper (uncoated or semi-gloss). Best for: dry, indoor, short-life labels. Durability: low with water, fine indoors. Typical use: mailing and address labels, box seals, inventory, name badges. Pros: lowest cost, writable with pen or pencil, easy to recycle. Cons: smears, wrinkles and tears when wet.
- BOPP (white, clear or metallic). Best for: product labels that get handled or wet. Durability: high against water and oil. Typical use: jars, bottles, candles, cosmetics, refrigerated foods. Pros: water and oil resistant, smooth print surface, clear version gives a no-label look. Cons: not as flexible on tight curves; outdoor life is shorter than vinyl.
- Vinyl. Best for: outdoor and curved surfaces. Durability: high in sun and rain, especially laminated. Typical use: bumper, laptop, water bottle and window stickers, equipment decals. Pros: flexible, tough, weatherproof. Cons: costs more than paper or BOPP.
- Polyester (PET). Best for: long life and harsh conditions. Durability: very high. Typical use: asset tags, tool and equipment labels. Pros: heat and chemical resistance. Cons: stiff, and the most expensive of the four.
## Which adhesive and finish should you choose?
Choose the adhesive for the surface and how long the label needs to stay, and the finish for how it will be handled. The face material and the adhesive are separate choices, and a great material on the wrong adhesive still fails.
- Permanent adhesive: product labels, packaging seals, equipment decals; it is hard to remove cleanly
- Removable adhesive: temporary signage, promotional stickers, labels on reusable containers; peels without residue for a period of time
- Freezer-grade adhesive: frozen and refrigerated products; standard adhesive can lose grip in the cold
- High-tack adhesive: textured, powder-coated or slightly oily surfaces
- Gloss laminate: bright color, wipes clean, good for products on a shelf
- Matte laminate: a premium look with less glare, easier to read under store lighting
- No laminate: paper labels you need to write on, and short-life uses
Always test a label on the real container, at the real temperature, before a large run. Glass, plastic and coated cardboard all grip differently.
## Die-cut or kiss-cut, sheets or rolls: which format should you order?
Choose the cut and the format from how the labels will be applied. A die-cut sticker is cut through the sticker and its backing to the exact shape, which makes it a finished, handout-ready piece. A kiss-cut sticker is cut through the sticker only, leaving a larger backing around it, so it is easier to peel and you can print instructions or branding on the backing.
- Die-cut singles: handouts, giveaways, trade shows and event bags
- Kiss-cut on sheets: several labels per sheet for hand application, small runs and office printers
- Kiss-cut on rolls: product and packaging labels applied by hand from a dispenser or by an applicator machine
- Roll orders: tell us the core size, unwind direction and labels per roll if a machine applies them
- Shapes: circles, rectangles and rounded corners cut most efficiently; custom shapes need a custom cut path
## How should you set up artwork for labels and stickers?
Set up label artwork at the exact finished size, with bleed and a clear cut line. Most labels need about 1/16 inch of bleed beyond the cut line, and text and logos kept at least 1/16 to 1/8 inch inside it, because the cut can shift slightly on small pieces.
- Build the file at 100 percent size in CMYK, with images at 300 DPI
- Draw the cut line as a separate vector path, on its own layer, in a named spot color
- For clear BOPP or clear vinyl, include a white ink layer behind any area that should not be see-through
- Keep barcodes at full size with quiet space around them, printed in solid black
- Use type at 6 pt or larger for ingredients and fine print so it stays legible
- Ask for a printed sample on the real material when color matching to packaging matters
## Which label material should you choose for your use?
Match the material to the worst condition the label will face. If the label will ever get wet, go outdoors or wrap a tight curve, paper is the wrong choice.
- Mailing labels, inventory and box seals: paper
- Food jars, sauces, candles, cosmetics and drinks: BOPP, white or clear, with a gloss or matte laminate
- Refrigerated or frozen products: BOPP with freezer-grade adhesive
- Water bottles, laptops and promotional giveaways: laminated vinyl, die-cut
- Storefront and door window stickers: vinyl
- Asset tags and equipment labels: polyester
Tell us what the label goes on and where it will be used, and we will recommend the material, adhesive and format before you approve a proof.`,
  },
  {
    slug: "banner-sizes-grommets-vs-pole-pockets-vs-wind-slits",
    title: "What size banner do you need, and should it have grommets, pole pockets or wind slits?",
    description: "Standard vinyl banner sizes (2 x 4, 3 x 6, 4 x 8, 4 x 10 ft) matched to viewing distance and mounting spot, plus a side-by-side comparison of grommets, pole pockets, wind slits and hemmed edges so you order the right finishing the first time.",
    date: '2026-12-05',
    keywords: ["standard banner sizes", "what size banner do i need", "grommets vs pole pockets", "banner wind slits", "banner finishing options", "vinyl banner sizes los angeles"],
    shortAnswer: "Most businesses order a 3 x 6 ft banner for storefronts and events, a 2 x 4 ft banner for tables and indoor walls, and a 4 x 8 or 4 x 10 ft banner for fences and building fronts seen from the street. Choose grommets when you will tie or hook the banner to a fence, wall or frame, pole pockets when it slides onto a pole or street-light bracket, and wind slits only when a solid vinyl banner must hang in an exposed spot and mesh is not an option.",
    related: [
      { href: "/banner-printing-los-angeles", label: "Vinyl and mesh banner printing in Los Angeles" },
      { href: "/guides/vinyl-vs-mesh-banners-school-fences-sports-fields", label: "Guide: 13 oz vinyl vs mesh banners" },
      { href: "/guides/retractable-banner-vs-x-banner-vs-tabletop-vs-step-and-repeat", label: "Guide: retractable banner vs X-banner vs tabletop display" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the most common banner size?", a: "A 3 x 6 ft banner is the most common size for storefronts, grand openings and event booths because it reads from across a parking lot and still fits most walls and fences." },
      { q: "How far apart should grommets be on a banner?", a: "The usual spacing is one grommet every 2 feet along the edges plus one in each corner, which is how we finish our vinyl banners as standard." },
      { q: "Do wind slits stop a banner from tearing?", a: "Wind slits relieve some pressure on a solid vinyl banner, but they weaken the material and leave flaps in the graphic, so mesh vinyl is the better fix for a windy fence." },
      { q: "What size pole pocket do I need?", a: "Measure the outside diameter of your pole and add about an inch, so a 1 inch pole usually gets a 2 inch pocket and a 2 inch pole gets a 3 inch pocket." },
      { q: "What resolution should banner artwork be?", a: "Vector artwork is best; raster files should be about 100 DPI at full size, or 300 DPI at quarter scale, since banners are viewed from a distance." },
    ],
    body: `Banner orders go wrong in two places: the size was picked without thinking about distance, or the finishing does not match how the banner will be hung. We print 13 oz scrim vinyl, 18 oz heavy-duty vinyl and 8 oz mesh banners, finished with hemmed edges and grommets every 2 feet as standard, with pole pockets, wind slits and reinforced corners when the mounting calls for them.
## What are the standard vinyl banner sizes?
The standard sizes are 2 x 4 ft, 3 x 6 ft, 4 x 8 ft and 4 x 10 ft, and almost every business banner falls into one of them. They follow a 1:2 or 2:5 ratio, which suits a short headline plus a logo or phone number, and they cut efficiently from common vinyl roll widths, so they cost less per square foot than odd shapes.
- 2 x 4 ft: table fronts, indoor walls, classroom and lobby announcements
- 3 x 6 ft: storefront windows and awnings, grand openings, booths, school events
- 4 x 8 ft: fences, parking lot frontage, building walls viewed from the sidewalk
- 4 x 10 ft: sports field fences, construction fences, long building fronts
- Larger: we print custom widths up to 16 ft continuous, with bigger pieces seamed
Vertical banners use the same dimensions turned on end, such as 2 x 6 ft for light pole and doorway banners. If your space is an odd size, measure it and we will cut to fit rather than force a standard.
## How do you choose a banner size for viewing distance?
Start with how far away people will be when they read it, because letter height, not banner size, is what makes a banner readable. A common sign-industry rule of thumb is about 1 inch of letter height for every 10 feet of viewing distance for good readability.
- Read from 10 to 20 ft (a lobby, booth or table): 2 to 3 inch letters, so a 2 x 4 ft banner works
- Read from 30 to 50 ft (a parking lot or across a gym): 4 to 6 inch letters, so plan on 3 x 6 ft
- Read from 75 to 100 ft (a street or sports field): 8 to 10 inch letters, so plan on 4 x 8 ft or larger
- Read from a passing car: keep it to about 7 words or fewer and size up one step
Then check the mounting spot. Measure between the actual tie points, such as fence posts or wall anchors, and leave a few inches of slack on each side for ties. A banner that is a little smaller than the space hangs tighter and lasts longer than one squeezed in.
## Grommets vs pole pockets vs wind slits: what is the difference?
The difference is how the banner attaches and how it handles wind. Here is how the common finishing options compare side by side.
- Grommets: brass or nickel rings set in the hem. Best for fences, walls and frames with zip ties, bungees or rope. Durability is high when the hem is reinforced. Pros: fast to hang, works almost anywhere. Cons: wind loads concentrate at each ring.
- Pole pockets: a sewn or welded sleeve along the top, bottom or both. Best for pole banners, street-light brackets and A-frames. Durability is high, with wind spread across the whole edge. Pros: clean, flat display with no visible hardware. Cons: you need the right pole diameter.
- Wind slits: half-moon cuts through the graphic. Best for solid vinyl that must hang in a breezy spot. Durability is moderate. Pros: some pressure relief. Cons: flaps break up the image, and the vinyl is weaker.
- Hemmed edges: the edge folded and welded or sewn. Best for every outdoor banner. Pros: stops fraying and anchors grommets. Cons: none worth skipping it for.
## Which finishing should you choose for your banner?
Choose the finishing from where the banner will hang, not from the price. Most of our customers need grommets every 2 feet and nothing else, but a few mounting spots call for something different.
- Chain-link fence or sports field: grommets every 2 feet on 8 oz mesh, with zip ties at every grommet
- Building wall or under an awning: grommets in the corners and every 2 feet on 13 oz vinyl
- Light pole or street-light bracket: top and bottom pole pockets, usually on 18 oz vinyl for long outdoor use
- Indoor gym, lobby or stage: grommets or a top pole pocket with a dowel, on 13 oz vinyl
- Exposed spot where mesh will not work: 18 oz vinyl with wind slits and reinforced corners
- Long-term or permanent outdoor display: 18 oz heavy-duty vinyl with reinforced corners
If the banner goes on a fence that catches real wind, mesh is the better fix than wind slits. Mesh lets air pass through the whole banner instead of a few cuts, and the graphic stays intact.
## How should you set up artwork for a vinyl banner?
Set up the file at full size, or at an exact scale, with the finishing in mind. Vector artwork from Illustrator or a PDF with vector type is ideal because it scales without losing sharpness. For photos, about 100 DPI at full size is enough for a banner seen from a distance, or 300 DPI if you build the file at quarter scale.
- Keep text and logos at least 2 inches in from every edge so hems and grommets do not cut into them
- Add about 3 inches of clear space along any edge that gets a pole pocket, so the sleeve does not swallow the design
- Use high contrast, such as dark type on a light background or the reverse, for outdoor readability
- Convert fonts to outlines or embed them, and use CMYK color with Pantone references for brand colors
- Leave out fine script fonts and thin lines under about a quarter inch, which disappear at distance
Send what you have and we will tell you honestly whether it will hold up at size before anything prints.`,
  },
  {
    slug: "rack-cards-vs-brochures-vs-flyers",
    title: "Rack cards vs brochures vs flyers: which handout should you print?",
    description: "A side-by-side comparison of 4 x 9 rack cards, tri-fold brochures and 8.5 x 11 flyers: best uses, paper stocks, how they fit display racks and counters, and which to choose for hotels, clinics, restaurants, schools and dealerships.",
    date: '2026-12-05',
    keywords: ["rack cards vs brochures", "rack card vs flyer", "rack card size", "rack card printing los angeles", "brochure or flyer which is better", "lobby handouts"],
    shortAnswer: "Print rack cards when the piece will sit in a display rack or on a hotel, clinic or visitor counter and needs to sell one offer at a glance; print a tri-fold brochure when people need several sections of detail they will take home and read; print a flyer when you are posting, handing out or mailing a single announcement quickly and cheaply. A standard rack card is 4 x 9 inches, which is also the size of a folded 8.5 x 11 tri-fold brochure, so both fit the same racks.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer, rack card and direct mail printing in Los Angeles" },
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/guides/tri-fold-vs-bi-fold-vs-z-fold-vs-gate-fold-brochures", label: "Guide: tri-fold vs bi-fold vs Z-fold brochures" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size is a rack card?", a: "A standard rack card is 4 x 9 inches, sized to fit the pockets of common literature racks and the same size as a tri-fold brochure when folded." },
      { q: "What paper is best for rack cards?", a: "Rack cards are usually printed on 14 pt or 16 pt card stock, or 100 lb cover, so they stand upright in a rack without curling." },
      { q: "Will a tri-fold brochure fit in a rack card holder?", a: "Yes, an 8.5 x 11 sheet folded into a tri-fold finishes at about 3.67 x 8.5 inches, which fits a standard 4 x 9 rack pocket." },
      { q: "Is a flyer cheaper than a rack card?", a: "Usually yes per piece, because a flyer can run on lighter text stock with no folding, while a rack card needs thicker card stock to stand up in a rack." },
      { q: "Can a rack card be mailed?", a: "Yes, a 4 x 9 card on heavy stock can mail as a letter-size piece, but check thickness and USPS size rules with us before you design it for mail." },
    ],
    body: `Rack cards, brochures and flyers often carry the same message, but they work in very different places. Picking the wrong one means a brochure no one opens, or a flyer flopping over in a lobby rack. We print all three, including 4 x 9 rack cards on our flyer line and folded brochures on gloss, matte and uncoated stocks, so here is how we help customers choose.
## What is the difference between a rack card, a brochure and a flyer?
The difference is format and job. A rack card is a single, unfolded card built to stand in a display rack and sell at a glance. A brochure is folded into panels so it can carry more organized detail. A flyer is a single flat sheet meant to be posted, handed out or mailed.
- Rack card: 4 x 9 inches, one card, printed on one or both sides, on 14 pt to 16 pt stock or 100 lb cover
- Brochure: most often an 8.5 x 11 sheet tri-folded to about 3.67 x 8.5 inches, giving 6 panels, on 80 lb or 100 lb text
- Flyer: usually 8.5 x 11 or 5.5 x 8.5 inches, flat, on 70 lb or 100 lb text up to 100 lb cover
In short, a rack card earns the first look, a brochure answers the second round of questions, and a flyer spreads a single announcement as widely as possible.
## When should you choose a rack card?
Choose a rack card when the piece will be picked up from a display, not handed over by a person. The tall 4 x 9 shape is made for literature racks, so the top 3 inches do the selling: that is the part people see above the pocket.
- Best for: hotel lobbies, visitor centers, clinic and dental waiting rooms, dealership service desks, tour and attraction counters
- Typical use: one service, one offer, one event series, or a menu of services with a phone number and QR code
- Durability: high, since 14 pt or 16 pt card stock stands upright and survives handling
- Pros: stands out in a rack, quick to read, sturdy, works as a takeaway or a counter card
- Cons: limited space, roughly two short paragraphs or a few bullets a side, so detail gets cut
Put the logo and headline in the top third, keep the back for details and a call to action, and leave a little margin on the bottom since rack pockets hide the lower edge until someone pulls the card out.
## When should you choose a brochure?
Choose a brochure when the reader needs real detail and will take it home to decide. Folding gives the content structure: a cover, an inside spread for the main story, and a back panel for contact details and a map.
- Best for: patient education, service menus with pricing tiers, school enrollment, hotel amenities, contractor and B2B services
- Typical use: several services or steps, FAQs, photos with captions, a comparison table, a tear-off reply card
- Durability: medium, as text weight paper folds cleanly but creases with heavy handling; 100 lb text or a light cover stock helps
- Pros: room for 6 panels of content, feels more substantial, fits the same 4 x 9 racks as a rack card when tri-folded
- Cons: costs more per piece because of folding and scoring, and only works if the cover earns the open
Use a tri-fold for most racks and counters. A bi-fold or gate fold gives more space but no longer fits a 4 x 9 pocket, so match the fold to where it will be displayed.
## When should you choose a flyer?
Choose a flyer when speed, reach and cost per piece matter more than shelf life. A flat sheet is the cheapest and fastest of the three to print, which makes it the right tool for time-limited announcements.
- Best for: grand openings, sales, events, school notices, bulletin boards, door-to-door drops and mailers
- Typical use: one message, date, location and call to action, printed in larger quantities
- Durability: low to medium, as 70 lb or 100 lb text curls in a rack; 100 lb cover or 14 pt holds up better
- Pros: lowest cost per piece, simple to design, works posted, handed out or mailed
- Cons: flops over in racks, gets folded or tossed quickly, and looks less premium than card stock
If a flyer needs to sit on a counter, print it on 100 lb cover or 14 pt card stock instead of text weight. Or cut it down to a 4 x 9 rack card and keep the 8.5 x 11 version for posting.
## Which should you print for your business?
Pick by where the piece lives and how much the reader needs to know. Many of our customers end up printing two: a rack card or flyer that gets attention and a brochure for people who want details.
- Hotel or visitor counter: rack cards, one per attraction, offer or service
- Clinic or dental waiting room: tri-fold brochures for treatments and patient education, plus a rack card for new-patient offers
- Restaurant: flyers for events and catering, rack cards for the host stand and nearby hotel lobbies
- School front office: flyers for events and notices, brochures for enrollment and programs
- Dealership service desk: rack cards for service specials, brochures for warranty and financing details
- Neighborhood campaign: flyers or postcards, since they are the cheapest to distribute or mail
For racks, keep the key message in the top 3 inches whichever format you choose. For mail, ask us about size and thickness limits before you design, so the piece qualifies for the postage rate you expect.`,
  },
  {
    slug: "variable-data-printing-how-it-works",
    title: "What is variable data printing, and when is it worth it?",
    description: "How variable data printing personalizes names, addresses, numbers, codes and images on each printed piece, what data file and artwork setup it needs, and when it beats a single static version for mailers, tickets, badges and forms.",
    date: '2026-12-05',
    keywords: ["variable data printing", "what is variable data printing", "variable data printing examples", "personalized direct mail printing", "variable data printing los angeles", "numbered ticket printing"],
    shortAnswer: "Variable data printing (VDP) is digital printing where text, numbers, codes or images change from one piece to the next, pulled from a spreadsheet, so every postcard, letter, ticket or badge in a run can be different without slowing the press. It is worth it when each piece needs a unique address, name, number, QR or promo code, or a version for a specific location or audience.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer and direct mail printing in Los Angeles" },
      { href: "/guides/eddm-vs-targeted-direct-mail-which-to-choose", label: "Guide: EDDM vs targeted direct mail" },
      { href: "/guides/digital-vs-offset-printing-which-to-choose", label: "Guide: digital vs offset printing" },
      { href: "/guides/raffle-ticket-printing-size-numbering-perforated-stubs", label: "Guide: raffle ticket printing and numbering" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What file do I need for variable data printing?", a: "Send a spreadsheet, usually a CSV or Excel file, with one row per printed piece and one column per field, such as first name, address, ticket number or promo code." },
      { q: "Can variable data be printed on offset presses?", a: "Not directly, because offset plates print the same image every time, so variable data is added on a digital press, either for the whole piece or as an imprint on offset shells." },
      { q: "Does variable data printing cost more?", a: "It costs a little more than a static digital run for data setup and proofing, but it usually costs less than printing several separate versions and improves response on mailed pieces." },
      { q: "Is variable data the same as mail merge?", a: "It works on the same idea as a mail merge, but VDP software builds the print file at press speed and can change images, layouts and barcodes, not just text." },
    ],
    body: `Variable data printing lets one print run do the work of many. Instead of printing 1,000 identical postcards, you print 1,000 postcards that each carry a different name, address, code or offer. We handle variable data addressing, postal presorting and CASS certification for mailed campaigns, and we can talk through other variable data jobs when you request a quote.
## What is variable data printing?
Variable data printing is a digital printing method where some elements change on every printed piece while the rest of the design stays the same. The fixed parts, like your logo, photos and layout, form a template. The changing parts are pulled row by row from a data file.
- Static elements: brand artwork, headline, background, legal text
- Variable text: names, addresses, account numbers, appointment dates, salesperson names
- Variable numbers and codes: sequential numbers, unique promo codes, barcodes, QR codes with personal URLs
- Variable images: a photo or map that changes by neighborhood, store location or product interest
VDP runs on digital presses because they image each sheet fresh from a file, with no printing plates. That is why a run of 500 personalized letters can cost about the same per piece as 500 identical ones, once the data is set up.
## What are common examples of variable data printing?
The most common example is addressing a mailer, but the same method handles numbering, tracking and personalization across many jobs.
- Direct mail: addresses and postal barcodes printed straight on postcards, letters and self-mailers, no labels
- Personalized offers: the customer's name in the headline, or a different offer by past purchase or ZIP code
- Unique codes: one-time promo codes or QR codes that link to a landing page and show who responded
- Event materials: numbered tickets, raffle tickets, name badges, place cards and certificates with each recipient's name
- Business documents: statements, invoices and notices with account details for each customer
- Versioning: the same flyer printed with the address and phone of each of several locations
- Forms and records: sequential numbers on receipts, work orders and inspection sheets for tracking
Versioning alone can save money: one run with 4 store addresses replaces 4 separate small jobs.
## How do you set up a variable data print job?
You need two things: a print-ready template with the variable fields marked, and a clean spreadsheet. Most of the work, and most of the problems, are in the data.
- Data file: a CSV or Excel file with one row per piece and one column per field, with a header row such as FirstName, Address1, City, State, ZIP, Code
- Clean it first: remove duplicates and blank rows, fix ALL CAPS names, and split full names into first and last if you will greet people by first name
- Plan for long entries: size each text box for the longest value in the column, not the average
- Images: name each variable image file to match a column value exactly, such as westside.jpg
- Template: a PDF or InDesign file with 0.125 inch bleed, 300 DPI images and the variable areas left empty
- Proofs: approve a proof set showing several real records, including the longest name and a blank optional field
For mailing lists, we run the addresses through CASS certification to standardize them and presort them for postage, so bad addresses are caught before printing.
## Variable data vs static printing: which should you choose?
Choose variable data when each recipient or piece needs something unique. Choose a static run when every piece is truly identical. Here is how they compare side by side.
- Static digital or offset: best for flyers, posters, brochures and menus where every copy is the same. Cost: lowest per piece, and offset gets cheaper with volume. Pros: simplest setup and proofing. Cons: no tracking or personalization; addressing needs labels or a second pass.
- Variable data on a digital press: best for addressed mail, numbered tickets, badges, statements and coded offers. Cost: slightly higher for data setup and proofing. Pros: personal, trackable and printed in one pass. Cons: depends on clean data, and the press must be digital.
- Hybrid (offset shells plus digital imprint): best for large recurring jobs, where full-color shells are printed in bulk on offset and names or numbers are added later in small batches. Pros: offset color with variable flexibility. Cons: two production steps.
For most small and mid-size LA businesses, a fully digital variable run is the simplest choice under a few thousand pieces.
## When is variable data printing worth the extra setup?
Variable data is worth it when a unique element changes how people respond or how you track results. If every copy would say the same thing, keep it static and save the setup.
- Worth it: mailers to a customer list, where a name, local address or past-purchase offer lifts response
- Worth it: campaigns you need to measure, using unique codes or QR codes per recipient or per mailing list
- Worth it: numbered items, such as tickets, raffle stubs, vouchers and forms, where duplicates cause real problems
- Worth it: multi-location businesses that need the same piece with different addresses and phone numbers
- Not worth it: posters, menus, signage and handouts that go to anyone who walks in
- Not worth it: saturation mail to every address on a carrier route, where EDDM is cheaper
Start small. Test a personalized mailer against a plain version on part of your list, compare the response, and decide from your own numbers.`,
  },
  {
    slug: "coated-vs-uncoated-paper-gloss-vs-matte-vs-uncoated",
    title: "Coated vs uncoated paper: should you print on gloss, matte or uncoated stock?",
    description: "How gloss coated, matte or silk coated, and uncoated paper compare on color, glare, writability, laser and inkjet compatibility and feel, with a clear pick for flyers, brochures, letterhead, forms, postcards and menus.",
    date: '2026-12-03',
    keywords: ["coated vs uncoated paper", "gloss vs matte vs uncoated paper", "uncoated paper printing", "best paper finish for brochures", "can you write on coated paper"],
    shortAnswer: "Choose coated paper (gloss or matte) when color and photos matter most, because the coating holds ink on the surface for sharper, brighter images. Choose uncoated paper when people need to write on the piece, run it through an office laser printer or inkjet addresser, or you want a natural, non-glare feel, as with letterhead, forms, notepads and reply cards.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/flyer-printing-los-angeles", label: "Flyer, postcard and direct mail printing in Los Angeles" },
      { href: "/guides/best-paper-weight-for-flyers-text-vs-cover-stock", label: "Guide: what paper weight should a flyer be?" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Can you write on coated paper?", a: "You can write on matte or dull coated paper with a ballpoint pen, but gloss coated paper tends to smear ink and resists pencil, so anything people fill in by hand should be uncoated." },
      { q: "Is matte paper the same as uncoated paper?", a: "No, matte paper is a coated sheet with a low-sheen surface, while uncoated paper has no coating at all and feels softer and more absorbent." },
      { q: "Why do colors look darker on uncoated paper?", a: "Uncoated paper absorbs ink into its fibers, so dots spread and colors print slightly darker and less saturated, which is why Pantone publishes separate coated (C) and uncoated (U) swatches." },
      { q: "Which paper is best for letterhead?", a: "Letterhead is almost always uncoated, commonly 24 lb bond or 70 lb text, so it runs cleanly through office laser and inkjet printers and takes a signature." },
      { q: "Does a coating help a flyer last longer?", a: "Yes, coated stock with an aqueous or UV coating resists scuffing and fingerprints better than uncoated paper, which matters for pieces handled often or posted on counters." },
    ],
    body: `Paper finish changes how a printed piece looks, feels and works in someone's hand. We print on gloss text, matte text, cover stocks and uncoated papers, with aqueous, matte, gloss or UV coatings, so this is a question we help customers settle on almost every quote.
## What is the difference between coated and uncoated paper?
The difference is a thin layer on the surface. Coated paper has a mineral coating, usually clay or calcium carbonate, that fills the gaps between paper fibers so ink sits on top instead of soaking in. Uncoated paper has no coating, so ink absorbs into the fibers.
- Coated finishes: gloss (shiny), silk or satin (soft sheen), and matte or dull (low sheen)
- Uncoated finishes: smooth, vellum and textured sheets such as linen or felt, plus the familiar office bond
- Color: coated paper gives sharper dots and brighter, more saturated color; uncoated gives softer, slightly darker color
- Feel: coated is slick or smooth; uncoated is natural and slightly toothy
- Function: uncoated takes pen, pencil, laser toner and inkjet addressing easily; coated can smudge or resist them
Weight is a separate choice. A 100 lb text sheet can be gloss, matte or uncoated, and each will look and behave differently.
## When should you choose gloss coated paper?
Gloss coated paper is the right choice when the piece is mostly images and needs to grab attention. The shiny surface reflects light, which makes photos look deeper and colors more vivid.
- Best for: photo-heavy flyers, real estate and car dealership handouts, product sell sheets, posters and catalog covers
- Common stocks: 80 lb or 100 lb gloss text for flyers and brochure interiors, 100 lb gloss cover for covers and postcards
- Durability: good scuff resistance, especially with an aqueous or UV coating on top
- Pros: richest color and contrast, crisp fine detail, a polished retail look
- Cons: glare under bright lights, fingerprints show, hard to write on, and some office laser printers do not bond toner well to it
Gloss works against you on text-heavy pieces. Long paragraphs on a shiny sheet are tiring to read under overhead office or clinic lighting, so we usually suggest matte for anything people will read rather than glance at.
## When is matte or silk coated paper the better choice?
Matte or silk coated paper is the better choice when a piece mixes photos with a lot of reading. It keeps most of the color benefit of a coated sheet but cuts the glare, so text stays easy on the eyes.
- Best for: tri-fold brochures, patient education pieces, school handbooks, annual reports, menus with descriptions and premium flyers
- Common stocks: 80 lb or 100 lb matte text for interiors, 100 lb matte cover for covers and rack cards
- Durability: good, though dark solid areas on matte can show scuffs, so a matte coating or laminate is worth adding
- Pros: low glare, a modern, quieter look, and writable with a ballpoint pen in most cases
- Cons: photos look slightly less punchy than on gloss, and pencil still does not write well on it
Silk sits between the two, with a gentle sheen. If you cannot decide between gloss and matte for a brochure, a silk or matte sheet is the safer default, because readers forgive slightly softer photos more easily than glare.
## When should you print on uncoated paper?
Print on uncoated paper whenever someone will write on the piece or feed it through an office machine. Uncoated paper absorbs ink and toner, so pens, pencils, laser printers and inkjet addressing systems all work cleanly on it.
- Best for: letterhead and envelopes, notepads, sign-in sheets, appointment cards people write on, reply and survey cards, and many forms
- Common stocks: 24 lb bond or 60 to 70 lb text for letterhead and forms, 80 lb to 100 lb uncoated cover for cards, and thick uncoated card stock for a crafted feel
- Durability: lower scuff resistance than coated stock, and it absorbs moisture and fingerprints more
- Pros: writable with anything, no glare, a natural, premium tactile feel, and reliable in office printers
- Cons: colors print softer and darker, fine photo detail loses some sharpness, and large solid areas can look slightly mottled
Brand colors need care on uncoated stock. A Pantone color printed on uncoated paper is matched to the uncoated (U) swatch, which looks different from the coated (C) swatch most designers pick on screen.
## How do coated and uncoated paper compare side by side?
Coated and uncoated paper differ most in color, glare and writability. Here is how the three common choices compare:
- Color and photos: gloss is the most vivid; matte is slightly softer; uncoated is the softest and darkest
- Glare: gloss reflects the most light; matte and uncoated are low glare
- Writing by hand: gloss is poor; matte works with ballpoint; uncoated works with pen and pencil
- Office laser printers: uncoated runs reliably; matte usually works; gloss can have toner adhesion problems
- Inkjet addressing for mail: uncoated and aqueous coated sheets take it; UV coated areas can smear, so address panels are often left without UV coating
- Scuff and fingerprint resistance: gloss and matte with a coating are best; uncoated is weakest
- Feel: gloss is slick, matte is smooth and quiet, uncoated is natural and slightly textured
- Typical use: gloss for photo-led marketing, matte for read-heavy pieces, uncoated for anything written on or printed in an office
## Which paper should you choose for common print jobs?
Choose by what happens to the piece after it leaves our shop. If people will mostly look at it, pick coated. If they will write on it or print on it, pick uncoated. A quick guide by job:
- Photo-heavy flyers and sell sheets: 100 lb gloss text
- Brochures with a lot of reading: 80 lb or 100 lb matte text, with a matte or silk cover if it is a booklet
- Postcards and rack cards: 100 lb gloss or matte cover with a coating on the image side, leaving the address side suitable for inkjet addressing
- Letterhead and envelopes: uncoated, such as 24 lb bond or 70 lb text
- Appointment and loyalty cards people write on: uncoated or a writable matte stock
- Forms and sign-in sheets: uncoated text weight, or carbonless paper for multi-part sets
- Restaurant menus handled every day: coated stock with a laminate, or a synthetic sheet
If one piece has to do both jobs, such as a postcard with a photo front and a reply panel, ask us about a coating on one side only.`,
  },
  {
    slug: "custom-wallpaper-vs-wall-murals-vs-wall-decals-vs-mounted-prints",
    title: "Custom wallpaper vs wall murals vs vinyl wall decals vs mounted prints: which office wall graphic should you choose?",
    description: "How printed wallpaper, adhesive vinyl wall murals, cut vinyl decals and mounted prints on foam board, PVC, aluminum or acrylic compare on look, durability, removability, wall prep and typical use in offices, clinics, schools and showrooms.",
    date: '2026-12-03',
    keywords: ["custom office wall graphics", "custom wallpaper vs wall mural", "office wall art printing Los Angeles", "vinyl wall decals for offices", "printed wall murals for businesses"],
    shortAnswer: "Choose custom printed wallpaper or an adhesive vinyl wall mural to cover a whole wall with one image or pattern, vinyl wall decals or cut lettering for logos, values and wayfinding on a painted wall, and mounted prints on foam board, PVC, aluminum composite or acrylic when you want framed-style art you can move later. Murals and decals on removable adhesive suit leased spaces best.",
    related: [
      { href: "/large-format-printing-los-angeles", label: "Large format printing, wallpapers and wall murals in Los Angeles" },
      { href: "/guides/perforated-window-film-vs-vinyl-decals-vs-static-cling", label: "Guide: which window graphic should you choose?" },
      { href: "/guides/coroplast-vs-foam-board-vs-pvc-vs-aluminum-signs", label: "Guide: coroplast vs foam board vs PVC vs aluminum signs" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Can a wall mural be removed without damaging the wall?", a: "A mural printed on removable adhesive vinyl can usually come off a properly cured, painted wall without pulling paint, which is why it is the common choice for leased offices." },
      { q: "How long should new paint cure before a vinyl mural goes on?", a: "Paint manufacturers and vinyl makers commonly recommend letting fresh paint cure for at least a couple of weeks before applying adhesive vinyl, because uncured paint can trap gas and cause bubbles or poor adhesion." },
      { q: "What resolution does artwork need for a wall mural?", a: "For a wall people view up close, raster images should be about 100 to 150 DPI at the final printed size, and vector logos and type are always preferred." },
      { q: "Do you install wallpaper and wall murals?", a: "Yes, we install the wallpapers and wall murals we print, including surface prep and a post-install inspection." },
      { q: "What is the most durable option for a busy hallway?", a: "Commercial-grade printed wallcovering or a laminated vinyl mural holds up best in corridors, and an anti-graffiti or matte laminate makes the surface easier to clean." },
    ],
    body: `Printed walls turn a plain office, waiting room or classroom into a branded space, but the right product depends on the wall, the lease and how long the graphic needs to last. We print and install wallpapers and wall murals, cut vinyl graphics and mounted prints on rigid boards, so here is how the four options compare.
## What are the main options for printed office wall graphics?
There are four main ways to put printed graphics on a business wall, and they differ in how much of the wall they cover and how they attach.
- Custom printed wallpaper: a printed wallcovering hung in panels like traditional wallpaper, covering a full wall or room with a pattern or image
- Adhesive vinyl wall mural: a large image printed on self-adhesive vinyl, applied in tiled panels with matched seams, often over one feature wall
- Vinyl wall decals and cut lettering: individual shapes, logos, words or icons cut from vinyl and applied directly to the painted wall, with paint showing around them
- Mounted prints: a print on paper or vinyl mounted to foam board, PVC, aluminum composite or acrylic, then hung with standoffs, cleats or a frame
Full coverage means wallpaper or a mural. Accents and messaging mean decals. Art you may want to take with you means mounted prints.
## When does custom printed wallpaper make sense?
Custom printed wallpaper makes sense when you want a full wall or a whole room covered with a repeating pattern, a texture or a large image, and the graphic will stay for years. It reads as part of the architecture rather than a sign on the wall.
- Best for: lobbies, reception walls, conference rooms, restaurant dining rooms, hotel corridors and patient waiting areas
- Durability: commercial printed wallcoverings are made to be wiped clean and to handle hallway traffic
- Removability: designed as a long-term finish; peel-and-stick wallpaper versions are easier to remove
- Pros: seamless full-wall coverage, a finished interior look, and easy repeating patterns across long walls
- Cons: more surface prep, installation takes longer than decals, and it is harder to change than a mural or prints
Commercial buildings often require wall finishes in corridors and exits to meet a flame-spread rating, commonly Class A under ASTM E84. Ask your landlord or facilities team before ordering, and we will match the material to the requirement.
## When should you choose an adhesive vinyl wall mural?
Choose an adhesive vinyl wall mural when one wall should carry a single bold image, such as a city skyline, a photo of your team, a product scene or a school mascot. The image is printed on self-adhesive vinyl and applied panel by panel.
- Best for: feature walls, gyms and studios, school hallways, dealership showrooms, clinic waiting rooms and office break rooms
- Sizes: we print up to 60 inches wide on a roll, so larger walls are tiled into panels with matched seams
- Durability: a matte laminate cuts glare and protects the print; an anti-graffiti laminate suits schools and public areas
- Pros: dramatic full-image coverage, faster installation than traditional wallpaper, and removable adhesive options for leased spaces
- Cons: needs a smooth, cured painted wall; heavy texture, flat paint or fresh paint can reduce adhesion
Murals are viewed up close, so the image matters. Plan for raster artwork at about 100 to 150 DPI at final size, or vector artwork, and we check every file before printing.
## When are vinyl wall decals or cut lettering the better fit?
Vinyl wall decals or cut lettering are the better fit when you want messaging or a logo on the wall without covering the whole surface. Each letter or shape is cut from vinyl, so the wall color shows through and the graphic looks painted on.
- Best for: logos behind reception, mission and values statements, room names and directional arrows, motivational quotes in schools and gyms, and window-free branding
- Durability: long-lasting indoors; cast vinyl conforms to slight wall texture better than thinner calendered vinyl
- Removability: generally removable from cured paint, which makes decals popular for rented offices
- Pros: crisp, clean look, low cost for the impact, quick installation and easy updates
- Cons: works best with simple shapes and type, very fine detail and thin strokes are hard to cut and apply, and photos are not possible as cut vinyl
For a logo with photos or gradients, a printed and contour-cut decal gives the same on-the-wall look with full color.
## When are mounted prints on foam board, PVC, aluminum or acrylic best?
Mounted prints are best when you want art or information panels that look framed and can be moved, replaced or taken to a new office. The print is bonded to a rigid board, then hung on the wall.
- Foam board (3 mm or 6 mm): light and economical, good for indoor art and temporary displays
- PVC: stiffer and more moisture resistant than foam board, good for hallways and long-term indoor panels
- Aluminum composite: very flat and rigid, with a clean modern edge, suited to lobbies and showrooms
- Acrylic: a glossy, glass-like face that makes photos look rich, often hung on standoffs for a gallery look
- Pros: no wall prep, no adhesive on the wall, easy to rearrange, and each panel can be replaced on its own
- Cons: covers only part of the wall, and larger panels need secure hanging hardware
Mounted prints are the safest choice when a lease limits what can be applied to walls.
## How do the four wall graphic options compare side by side?
The four options differ most in coverage, removability and wall prep. Here is a quick comparison:
- Coverage: wallpaper and murals cover a full wall; decals cover only the shapes; mounted prints cover the panel area
- Look: wallpaper reads as an interior finish; murals as one large image; decals as painted-on lettering; mounted prints as framed art
- Removability: decals and removable-adhesive murals come off cured paint; wallpaper is longer term; mounted prints come down with the hardware
- Wall prep: wallpaper and murals need a smooth, clean, cured wall; decals need clean, cured paint; mounted prints need only solid anchors
- Durability in busy areas: commercial wallcovering and laminated murals are strongest; decals and mounted prints are durable at normal touch height
- Typical use: wallpaper for lobbies and corridors, murals for feature walls, decals for logos and wayfinding, mounted prints for art and information panels
## What should you measure and prepare before ordering?
Before ordering, measure the wall, note anything on it and check the surface. Good measurements are what make a wall graphic fit.
- Measure width and height in inches at several points, since walls are rarely perfectly square
- Note outlets, switches, thermostats, door frames and windows, with their positions
- Check the paint: a smooth eggshell or satin finish takes adhesive vinyl best; flat, textured or freshly painted walls need a test first
- Decide whether the graphic must be removable at the end of a lease
- Gather artwork: vector logos, and photos large enough for the final size
For larger installs we can measure the site, then send a proof showing exactly where seams, outlets and edges fall before production.`,
  },
  {
    slug: "patient-education-brochure-printing-guide",
    title: "How do you print patient education brochures for a medical practice? Size, paper, reading level and bilingual layout",
    description: "A practical guide for clinics, dental offices and hospitals on patient education brochure sizes and folds, paper and coatings, plain-language reading level and type size, English and Spanish layouts, HIPAA and how many to print.",
    date: '2026-12-03',
    keywords: ["patient education brochure printing", "medical brochure printing", "clinic brochure size and paper", "bilingual patient education materials", "healthcare brochure printing Los Angeles"],
    shortAnswer: "Most practices print patient education brochures as an 8.5 x 11 inch tri-fold on 80 lb or 100 lb matte text, which folds to about 3.67 x 8.5 inches and fits a standard 4 x 9 inch rack pocket. Write at about a 6th grade reading level or lower, set body text at 12 point or larger, and print one brochure per topic in English and Spanish versions so each can be updated on its own.",
    related: [
      { href: "/healthcare-printing-los-angeles", label: "Healthcare and medical printing in Los Angeles" },
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/guides/tri-fold-vs-bi-fold-vs-z-fold-vs-gate-fold-brochures", label: "Guide: which brochure fold should you choose?" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size brochure fits a standard waiting room rack?", a: "An 8.5 x 11 inch tri-fold folds to about 3.67 x 8.5 inches, which fits the standard 4 x 9 inch rack pocket used in most waiting rooms." },
      { q: "What reading level should patient materials be written at?", a: "The AHRQ Health Literacy Universal Precautions Toolkit recommends writing patient materials at about a 4th to 6th grade reading level, well below the 8th or 9th grade average for U.S. adults." },
      { q: "Do you need a BAA to print general patient brochures?", a: "No, a general education brochure contains no protected health information, so a business associate agreement is only needed when a job uses patient names, addresses or other PHI, such as personalized recall mailers." },
      { q: "Should English and Spanish be in one brochure or two?", a: "Two separate versions are usually easier to read and keep in stock, while a side-by-side or flip format works when you want one piece to serve every patient." },
      { q: "How many brochures should a practice print at once?", a: "Print about what you expect to hand out before the content is next reviewed, often a few hundred per topic with digital printing, so outdated pieces do not sit in storage." },
    ],
    body: `Patient education brochures do a lot of quiet work in a practice. They explain a procedure, a diagnosis or aftercare when the visit is over and the patient has questions. We print brochures, pamphlets and bilingual English and Spanish materials for hospitals, clinics, dental offices, hospices and home health agencies, and these are the decisions that make them useful.
## What should a patient education brochure include?
A patient education brochure should cover one topic and answer the questions patients ask after they leave. Trying to cover several conditions in one piece makes it longer and harder to follow.
- A clear title that names the condition, procedure or instruction in plain words
- What it is, in two or three short sentences
- What the patient should do, as numbered steps or a short checklist
- Warning signs and when to call the office or go to urgent care, set apart so they are easy to find
- Practice name, phone number, address and website, plus a QR code for longer information or videos
- A revision code or date on the back panel, such as Rev. 12/2026, so staff can spot outdated copies
Simple diagrams and photos help more than decorative images. A drawing of a wound dressing or a pill schedule table explains faster than a paragraph.
## What size and fold work best for a clinic brochure?
The most common choice is an 8.5 x 11 inch sheet folded into a tri-fold, which gives six panels and folds to about 3.67 x 8.5 inches. That finished size fits the 4 x 9 inch rack pockets found in most waiting rooms and exam rooms.
- 8.5 x 11 tri-fold: six panels, the standard for single-topic education and service overviews
- 8.5 x 14 tri-fold or 11 x 17 bi-fold: more room for detailed aftercare or a program overview
- 8.5 x 11 bi-fold: four larger panels, good for bigger type for older patients
- 4 x 9 rack card: a single card for a short topic, such as flu shot reminders or a new service
- Saddle-stitched booklet: for long material such as surgery preparation or a maternity guide, from 8 pages up
If a brochure needs to be mailed, check the folded size and tabbing requirements first, since self-mailers have specific postal rules.
## What paper should a patient brochure be printed on?
Most patient brochures print best on matte coated text stock, because it shows photos and diagrams clearly without the glare that makes reading hard under clinic lighting.
- 80 lb matte text: light and economical for high-volume handouts
- 100 lb matte or gloss text: a sturdier feel that holds up better in racks
- 100 lb cover: a heavier rack card or brochure that stands upright and survives repeated handling
- Uncoated stock: the best choice when patients or staff write on the piece, such as a medication log or appointment record
- Aqueous coating: a clear protective layer that reduces scuffing and fingerprints in busy waiting rooms
If patients write dates or doses on the brochure, keep that panel writable. Matte coated paper takes a ballpoint pen, but gloss tends to smear, and pencil works only on uncoated paper.
## How do you make a brochure easy for patients to read?
Make it easy to read by writing in plain language at a low reading level and setting the type large. The AHRQ Health Literacy Universal Precautions Toolkit notes that the average U.S. adult reads at an 8th or 9th grade level and recommends patient materials at about a 4th to 6th grade level.
- Use short sentences and everyday words, and explain any medical term the first time it appears
- Set body text at 12 point or larger, and larger still for older patients or vision-related topics
- Left-align text, leave generous white space, and avoid long blocks of all capital letters or italics
- Use clear headings phrased as questions patients ask, such as What should I do after my procedure?
- Keep strong contrast, such as dark text on a white or very light background, and avoid text over photos
- Put the most important action on the front or first inside panel, not at the end
Read the draft aloud or run it through a readability checker before printing. It is far cheaper to fix wording at proof than to reprint.
## How should a bilingual English and Spanish brochure be laid out?
A bilingual brochure works best when each language gets equal space and the same structure, so patients and staff can match sections easily. There are three common layouts:
- Separate versions: one English and one Spanish brochure with identical design, the clearest option and the easiest to stock by demand
- Side-by-side: English and Spanish columns on the same panels, which keeps both together but halves the space for each
- Flip format: English reads from one cover and Spanish from the other, which works well for booklets
Spanish text usually runs longer than the English original, so leave room in the layout instead of shrinking the type. Use a professional medical translation, and have a fluent staff member review it, since terms and reading level matter as much in Spanish as in English. We set dual-language layouts regularly and balance the typography so neither language looks secondary.
## Do patient brochures fall under HIPAA?
General patient education brochures do not fall under HIPAA, because they contain no protected health information. A brochure about knee replacement recovery or dental implants is the same for every patient, so it can be printed like any other marketing piece.
HIPAA applies when a print job uses patient data. That includes personalized recall and reminder mailers, statements, appointment letters with names and addresses, and any file that lists patients. For those jobs, your print vendor should sign a business associate agreement before receiving files, and data should be handled and destroyed securely. We sign BAAs before any work that involves PHI.
Keeping the two apart also simplifies ordering. Education brochures can be reordered quickly by staff, while PHI jobs follow your privacy procedures.
## How many brochures should you print, and how do you keep them current?
Print about what you expect to hand out before the content will next be reviewed. Medical guidance, phone numbers and services change, and a box of outdated brochures is a compliance risk as well as a waste.
- Short runs of a few hundred per topic are economical with digital printing, and our minimum is 100 pieces
- Larger runs in the thousands, such as a hospital service line overview, are often better value on offset presses
- Keep a simple list of every brochure with its revision code, owner and review date
- Review clinical content at least yearly, or whenever guidelines, providers or locations change
- Store print-ready files with us so reorders match the last approved version exactly
A small, current library of single-topic brochures serves patients better than one large piece that goes out of date.`,
  },
  {
    slug: "eddm-vs-targeted-direct-mail-which-to-choose",
    title: "EDDM vs targeted direct mail: which should a Los Angeles business use?",
    description: "How Every Door Direct Mail (EDDM) and addressed, list-based direct mail compare on targeting, piece size, postage class, list work and typical use, with a clear pick for restaurants, clinics, dealerships, schools and service businesses.",
    date: '2026-12-01',
    keywords: ["EDDM vs targeted direct mail", "every door direct mail vs mailing list", "EDDM Los Angeles", "saturation mail vs targeted mail", "direct mail postcards Los Angeles"],
    shortAnswer: "Use Every Door Direct Mail (EDDM) when you want to reach every household or business on chosen mail carrier routes around your location, with no mailing list and no names on the piece. Use targeted, addressed direct mail when you need to reach specific people, such as existing patients, past customers, new movers or a purchased list filtered by age, income or business type, because each piece carries a real name and address.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer, postcard and direct mail printing in Los Angeles" },
      { href: "/guides/statement-printing-and-mailing-how-it-works", label: "Guide: how statement printing and mailing works" },
      { href: "/guides/variable-data-printing-how-it-works", label: "Guide: what is variable data printing?" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Do I need a mailing list for EDDM?", a: "No, EDDM delivers to every address on the carrier routes you choose, so the piece is addressed to a generic line such as Local Postal Customer instead of a name." },
      { q: "Can I send EDDM to only houses or only businesses?", a: "On most routes you can choose residential addresses only or all addresses, but you cannot pick individual homes, which is what a targeted list is for." },
      { q: "What is the minimum quantity for a direct mail campaign?", a: "EDDM and USPS Marketing Mail mailings generally need at least 200 pieces, and presorted First-Class Mail needs at least 500 pieces, unless a whole small ZIP Code has fewer addresses." },
      { q: "Can a regular 4 x 6 postcard go out as EDDM?", a: "No, EDDM pieces must be flat-size, so the most common EDDM sizes are 6.25 x 9, 6.25 x 11, 8.5 x 11 and 9 x 12 inches." },
      { q: "Which is better for a new restaurant or clinic opening nearby?", a: "EDDM is usually the better first mailing for a grand opening, because the goal is to reach everyone within a few blocks or miles of the door." },
    ],
    body: `Direct mail still works well for local businesses in Los Angeles, as long as the mailing method matches who you want to reach. We print mailers and handle variable data addressing, postal presorting, CASS certification and the mail drop for addressed campaigns. These are the two approaches customers ask us to compare most.
## What is the difference between EDDM and targeted direct mail?
The difference is who receives the piece. Every Door Direct Mail, or EDDM, is a USPS program that delivers a mailer to every address on the carrier routes you select, without names. Targeted direct mail sends each piece to a specific person or business from a mailing list, with a full name and address printed on it.
- EDDM: you choose neighborhoods by carrier route, and the piece is addressed to a simplified line such as Local Postal Customer
- Targeted mail: you choose people, from your own customer list or a list rented from a list broker
- EDDM sizes: flat-size pieces, larger than a standard postcard
- Targeted sizes: postcards, letter-size pieces in envelopes, self-mailers and larger flats
Both can work for the same business. The question is whether your best prospects are defined by where they live or by who they are.
## When does Every Door Direct Mail make sense?
Every Door Direct Mail makes sense when your customers come from the streets around your location and almost every household nearby is a potential customer. Restaurants, urgent care and dental offices, auto service departments, gyms and home service businesses use it to saturate a few routes around their door.
- Best for: grand openings, new menus, seasonal promotions, open houses and community events
- Targeting: by carrier route, with route data on household counts and, on most routes, a residential-only option
- List work: none, because there are no names or addresses to clean
- Pros: simple setup, full coverage of a neighborhood, and no list cost
- Cons: you pay to reach households that will never buy, and you cannot exclude current customers or specific addresses
Each EDDM mailing generally needs at least 200 pieces, and through the retail option USPS limits drops to 5,000 pieces per day per ZIP Code. Larger campaigns go through a bulk mail entry unit.
## When is targeted, addressed direct mail the better choice?
Targeted, addressed direct mail is the better choice when the right audience is a specific group rather than a whole neighborhood. Because every piece carries a name and address, you can mail only existing patients due for a recall, past customers, new movers, a list of businesses by industry, or households filtered by age, income or home ownership.
- Best for: patient recall and reactivation, service reminders from dealerships, school enrollment, B2B prospecting and customer loyalty offers
- Targeting: as narrow as your list, down to one person per address
- List work: addresses are run through CASS certification so they match USPS records, and presorted First-Class mail also needs a move update such as NCOA
- Pros: less waste, personal greetings and variable offers, and easier tracking with unique codes per segment
- Cons: needs a clean list, and the cost per piece is usually higher than EDDM
Variable data printing lets each piece carry a different name, offer or code in the same run, which is how service and recall mailers stay personal.
## How do EDDM and targeted mail compare side by side?
EDDM and targeted mail differ most in targeting, list work and piece size. Here is how they compare for a typical local campaign:
- Targeting: EDDM reaches every address on a carrier route; targeted mail reaches only the names on your list
- Mailing list: EDDM needs none; targeted mail needs your own list or a rented one, cleaned with CASS and move updates
- Addressing: EDDM uses a simplified address line; targeted mail prints a full name and address, often with a personalized message
- Piece size: EDDM must be flat-size, such as 6.25 x 9 or 8.5 x 11 inches; targeted mail can be a 4 x 6 postcard, a letter or a flat
- Minimums: about 200 pieces for EDDM and Marketing Mail, and 500 for presorted First-Class
- Waste: EDDM reaches households that are not prospects; targeted mail reaches fewer people with more relevance
- Tracking: both can use QR codes and offer codes; targeted mail can give each segment its own code
Many businesses start with EDDM to build awareness, then mail targeted follow-ups to the customers who respond.
## Which should you choose for your business?
Choose by how you would describe your best customer. If the honest answer is everyone within a mile or two of the door, choose EDDM. If it is a specific group you can name or list, choose targeted mail. A quick guide by use case:
- New restaurant or cafe opening: EDDM on the routes around the location
- Dental or medical practice recall: targeted mail to your own patient list, handled under a business associate agreement when it uses patient data
- Dealership service department specials: targeted mail to past service customers, with EDDM for a new location launch
- School enrollment or open house: targeted mail to families in the attendance area if you have a list, EDDM if you do not
- B2B services such as office cleaning or catering: targeted mail to a list of businesses by industry and size
- Community events and grand openings: EDDM for broad local reach
If you are unsure, start small: one or two carrier routes, or one list segment, and measure the response with a unique offer code before rolling out.
## How should you design and set up a mailer for each method?
Design every mailer so the offer reads in two or three seconds, because most people decide at the mailbox whether to keep it. Then follow the size and layout rules for the method you choose.
- EDDM pieces: flat-size, at least one side over 6.125 inches tall, maximum 12 x 15 inches and 3.3 ounces, with space for the EDDM indicia and the simplified address block
- Targeted postcards: 4 x 6 inches for the First-Class postcard price, or letter sizes such as 5 x 7 and 6 x 9 inches, with the address area on the right half of the back
- Barcode clear zone: on addressed letter-size pieces, keep the bottom 5/8 inch of the address side, across the right 4.75 inches, free of print
- Stock: a 14 pt card or 100 lb cover so the piece survives sorting equipment
- File setup: 0.125 inch bleed, text at least 0.125 inch inside the trim, images at 300 DPI
- Call to action: one clear offer, a phone number, a short web address or QR code, and a deadline
Send your list as a CSV or Excel file with separate columns for name, address, city, state and ZIP, and we will merge it into the layout.`,
  },
  {
    slug: "postcard-sizes-4x6-vs-5x7-vs-6x9-vs-6x11",
    title: "4 x 6 vs 5 x 7 vs 6 x 9 vs 6 x 11 postcards: which size should you print and mail?",
    description: "How the four most common postcard sizes compare on USPS postage class, space for your message, stock, visibility in the mailbox and typical use, with a clear pick for reminders, promotions, menus, event invitations and real estate mailers.",
    date: '2026-12-01',
    keywords: ["postcard sizes", "4x6 vs 6x9 postcard", "best postcard size for direct mail", "USPS postcard size requirements", "postcard printing Los Angeles"],
    shortAnswer: "Choose a 4 x 6 inch postcard when you want the lowest postage, because it is the only one of these four sizes that qualifies for the First-Class postcard price. Choose 5 x 7 for invitations and short promotions that need a little more room, 6 x 9 for most marketing mailers, and 6 x 11 when you want the biggest piece that still mails at letter-size postage and stands out most in the mailbox.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer and postcard printing in Los Angeles" },
      { href: "/guides/eddm-vs-targeted-direct-mail-which-to-choose", label: "Guide: EDDM vs targeted direct mail" },
      { href: '/guides/patient-recall-reminder-postcards-dental-medical', label: 'Guide: dental and medical recall postcards' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the largest postcard that mails at the postcard price?", a: "The USPS First-Class postcard price applies only up to 4.25 x 6 inches and 0.016 inch thick, with a minimum of 3.5 x 5 inches and 0.007 inch thick." },
      { q: "Is a 6 x 9 postcard a letter or a flat?", a: "A 6 x 9 inch postcard is letter-size mail, because letters can be up to 6.125 x 11.5 inches and 0.25 inch thick." },
      { q: "What paper should a mailed postcard be printed on?", a: "A 14 pt card stock or 100 lb cover is the usual choice, stiff enough to survive postal sorting machines without bending." },
      { q: "Can I use a 6 x 9 or 6 x 11 postcard for EDDM?", a: "EDDM pieces must be flat-size with one side over 6.125 inches tall, so the common EDDM postcard sizes are 6.25 x 9 and 6.25 x 11 rather than 6 x 9 or 6 x 11." },
      { q: "How much blank space does the address side need?", a: "Leave roughly the right half of the back for the address, postage indicia and barcode, and keep the bottom 5/8 inch clear across the right 4.75 inches." },
    ],
    body: `Postcard size affects three things at once: how much you can say, how much attention the piece gets in the mailbox and which postage price applies. We print postcards from 4 x 6 and 5 x 7 inches up to larger custom sizes, and handle addressing and the mail drop for mailed campaigns. These are the four sizes customers compare most.
## What are the standard postcard sizes?
The four standard postcard sizes for marketing are 4 x 6, 5 x 7, 6 x 9 and 6 x 11 inches. They all print efficiently on standard press sheets, and they cover everything from appointment reminders to full-size promotional mailers.
- 4 x 6 inches: the classic postcard, and the only one of the four that qualifies for the First-Class postcard price
- 5 x 7 inches: the size of a greeting card, popular for invitations and save-the-dates
- 6 x 9 inches: the most common size for marketing mailers, with room for a photo, offer and map
- 6 x 11 inches: the largest common letter-size postcard, often called a jumbo postcard
USPS treats any card larger than 4.25 x 6 inches as a letter, up to 6.125 x 11.5 inches. Above that it becomes a flat, which is the class used for Every Door Direct Mail pieces such as 6.25 x 9 and 6.25 x 11 inches. Knowing which class your size falls into is the first step in budgeting a mailing.
## When is a 4 x 6 postcard the right choice?
A 4 x 6 postcard is the right choice when the message is short and postage cost matters most. It is the only one of these sizes that qualifies for the USPS First-Class postcard price, which is lower than the letter price, so it is the standard for reminders and frequent mailings.
- Best for: appointment and recall reminders, thank-you cards, change-of-address notices, short offers and loyalty mailings
- Postage: the postcard price applies between 3.5 x 5 and 4.25 x 6 inches, and between 0.007 and 0.016 inch thick
- Stock: 14 pt card is a safe choice; very thick stocks can push past the 0.016 inch limit
- Pros: lowest postage, easy to file on a fridge or desk, also works as a handout at the counter
- Cons: limited space, and it can be lost among larger mail
Keep the front to one image and one headline, and put the details, address and offer code on the back.
## When should you choose a 5 x 7 postcard?
Choose a 5 x 7 postcard when a 4 x 6 feels cramped but the piece is still personal rather than promotional. It is the standard size for invitations and announcements, and it fits A7 envelopes when you want to mail it sealed.
- Best for: event invitations, save-the-dates, open house and grand opening announcements, holiday cards from a business
- Postage: mailed as a letter, since it is larger than 4.25 x 6 inches
- Stock: 14 pt card or 100 lb cover, with a matte or uncoated finish if people will write on it
- Pros: about 46 percent more area than a 4 x 6, feels like a card rather than an ad, fits standard A7 envelopes
- Cons: pays letter postage without being much more visible than a 4 x 6 in the mailbox
For schools, clinics and hotels, a 5 x 7 is also a practical handout size for a front desk, with a calendar, map or QR code on the back.
## When are 6 x 9 and 6 x 11 postcards worth it?
Larger 6 x 9 and 6 x 11 postcards are worth it when the mailer has to compete for attention and carry a full offer. They pay the same letter-size postage as a 5 x 7, so the extra space and visibility cost only a little more in paper.
- 6 x 9 best for: restaurant and takeout promotions, service department specials, real estate listings, seasonal sales
- 6 x 11 best for: menus, multi-offer coupons, before-and-after photos, and campaigns where standing out matters most
- Postage: both are letter-size, within the 6.125 x 11.5 inch letter maximum
- Stock: 14 pt or 16 pt card, often with a gloss or UV coating on the front for strong photos
- Pros: more room for photos, maps and multiple offers, and a bigger presence in a stack of mail
- Cons: more paper per piece, and the address side still needs a large clear area
A 6 x 11 is usually the strongest letter-size choice for a single important mailing, such as a grand opening.
## How do the four sizes compare side by side?
The four sizes trade postage cost against space and visibility. Here is how they compare for a typical mailing:
- Postage class: 4 x 6 qualifies for the First-Class postcard price; 5 x 7, 6 x 9 and 6 x 11 mail as letters
- Usable area per side: 24 square inches for 4 x 6, 35 for 5 x 7, 54 for 6 x 9 and 66 for 6 x 11
- Mailbox visibility: lowest for 4 x 6, highest for 6 x 11
- Typical message: one reminder or offer on a 4 x 6; an invitation on a 5 x 7; a full promotion on a 6 x 9; several offers or a mini menu on a 6 x 11
- Typical stock: 14 pt card for all four, with 16 pt for a heavier feel on the larger sizes
- EDDM: none of the four qualifies as-is; use 6.25 x 9 or 6.25 x 11 for EDDM
Our quick recommendation: 4 x 6 for frequent reminders, 6 x 9 for most marketing, and 6 x 11 when one mailing has to make a big impression.
## How should you lay out a postcard for mailing?
Lay out a mailed postcard so the address side meets USPS rules and the front sells the offer at a glance. A good layout keeps the right half of the back for postal use and gives the front one clear message.
- Address area: the right half of the back, with the address block starting at least about 0.5 inch from the right edge
- Postage: the stamp or permit indicia in the top right corner
- Barcode clear zone: keep the bottom 5/8 inch clear across the right 4.75 inches, with no text, images or dark background color there
- Bleed and safe zone: 0.125 inch bleed on all sides, and text at least 0.125 inch inside the trim
- Images: 300 DPI at printed size, in CMYK
- Front: one headline, one image and one call to action such as a phone number, short web address or QR code
For addressed mailings, send the list as a CSV or Excel file with separate columns for each address line, and we will merge it into the layout.`,
  },
  {
    slug: "fsc-certified-vs-recycled-vs-standard-paper-printing",
    title: "FSC-certified vs recycled vs standard paper: what do eco-friendly print labels actually mean?",
    description: "How FSC-certified, post-consumer recycled and standard printing papers compare on sourcing, look, feel, print quality and labeling rules, with a clear pick for menus, brochures, business cards, stationery and school and healthcare print.",
    date: '2026-12-01',
    keywords: ["FSC certified paper printing", "recycled vs FSC paper", "post-consumer recycled paper printing", "eco-friendly printing Los Angeles", "FSC Mix vs FSC Recycled"],
    shortAnswer: "FSC-certified paper comes from forests and supply chains audited by the Forest Stewardship Council, while recycled paper is made partly or fully from used paper, measured as a percentage of post-consumer waste. Choose FSC-certified stock when you want verified responsible sourcing with the brightest, smoothest print surface, choose a high post-consumer recycled stock when reducing virgin fiber matters most, and remember that an FSC logo can only appear on the printed piece when the printer holds its own FSC chain-of-custody certification.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/hospitality-printing-los-angeles", label: "Hospitality printing in Los Angeles" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is FSC paper the same as recycled paper?", a: "No, FSC certification is about responsible sourcing through an audited supply chain, while recycled paper is about reusing fiber, though an FSC Recycled label covers paper that is 100 percent recycled." },
      { q: "What does post-consumer waste mean on a paper label?", a: "Post-consumer waste is fiber from paper that people already used and recycled, such as office paper and mail, as opposed to trimmings left over at the paper mill." },
      { q: "Does recycled paper print worse than new paper?", a: "Modern recycled stocks print well for most jobs, though high-recycled papers can be slightly less bright and less smooth, which shows mostly in large photos and solid color areas." },
      { q: "Can I put the FSC logo on my brochure?", a: "Only if the printer that produces it holds an FSC chain-of-custody certificate and the job uses eligible FSC paper, because each label carries that certificate's license code; otherwise you can describe the paper without the logo." },
      { q: "Is eco-friendly paper available for menus?", a: "Yes, FSC-certified and post-consumer recycled stocks are available for menus, brochures, stationery and most marketing pieces." },
    ],
    body: `More of our customers, from restaurants to schools and clinics, ask for eco-friendly paper, and the labels on paper can be confusing. We stock FSC-certified and post-consumer recycled paper options for menus, brochures, stationery and marketing materials. This is how we explain what the labels mean and how to choose.
## What is the difference between FSC-certified, recycled and standard paper?
The difference is where the fiber comes from and who verified it. FSC-certified paper is made from fiber tracked through a supply chain audited against Forest Stewardship Council standards. Recycled paper contains fiber from used paper, stated as a percentage. Standard paper is made from virgin fiber without a sourcing certification on the label.
- FSC-certified: sourcing verified by independent audits from the forest through the paper mill and merchant
- Recycled: contains a stated share of recycled fiber, such as 30 percent or 100 percent post-consumer waste
- Standard: virgin fiber paper, often with the brightest and smoothest surface at the lowest cost
- Overlap: a paper can be both FSC-certified and recycled, which is what the FSC Recycled and FSC Mix labels cover
None of these choices limits what we can print. Most stocks come in the same text and cover weights, coated and uncoated, so you can usually keep your design and just change the paper.
## What do the FSC 100%, FSC Mix and FSC Recycled labels mean?
The three FSC labels describe what the fiber in the product is made of. All three mean the material was tracked through FSC-certified companies, but each covers a different mix of fiber sources.
- FSC 100%: all fiber comes from FSC-certified forests
- FSC Mix: a combination of FSC-certified fiber, recycled fiber and controlled wood, which is virgin fiber checked to exclude illegally harvested and other unacceptable sources
- FSC Recycled: 100 percent recycled fiber, verified as genuinely recycled
- Most common for print: FSC Mix, which covers a large share of the coated and uncoated papers that commercial printers stock
To print the FSC logo on your piece, every company that takes ownership of the paper, including the printer, must hold an FSC chain-of-custody certificate, and the label carries that license code. If you need the logo on a job, tell us at quote time so we can confirm what can be labeled. If you only want responsibly sourced paper without the logo, you can choose an FSC stock and describe it in your own words, without the logo or a certification claim.
## What does post-consumer recycled paper mean?
Post-consumer recycled paper is made with fiber from paper that people already used and put in the recycling bin, such as office paper, mail and magazines. Labels state it as a percentage, for example 30 percent or 100 percent post-consumer waste, often written as PCW.
- Post-consumer waste: used paper collected after it reached a customer
- Pre-consumer waste: trimmings and offcuts from paper mills and converters, which some papers also count as recycled content
- Typical options: 10, 30, 50 and 100 percent post-consumer content in text and cover weights
- Look: higher recycled content can mean a slightly warmer white, a little less brightness and occasional small flecks, especially in uncoated stocks
- Best for: letterhead, envelopes, notepads, newsletters, school handouts, annual reports and any job where an uncoated, natural feel suits the brand
When a label says recycled without a percentage, ask for the actual post-consumer number, since that is the figure that matters most for reducing new fiber.
## How do FSC, recycled and standard papers compare side by side?
FSC-certified, recycled and standard papers differ most in sourcing verification, appearance and how the claim can be used. Here is how they compare for typical commercial printing:
- Sourcing: FSC is verified by audits; recycled is measured by fiber content; standard carries no sourcing claim
- Brightness and smoothness: FSC Mix and standard coated papers are the brightest and smoothest; high post-consumer stocks can be slightly warmer and softer
- Photos and solid colors: best on bright coated FSC or standard stocks; very good on most recycled coated stocks
- Writing and stamping: uncoated recycled stocks take pen, pencil and stamps well, which suits forms and notepads
- Labeling: FSC logo only with chain-of-custody certification at every step; recycled content can be stated as a percentage when it is accurate
- Availability: FSC-certified and recycled options exist in most common weights, from 70 lb text to 100 lb cover and heavier card stocks
Our quick recommendation: FSC Mix coated stock for photo-heavy brochures, and a 30 to 100 percent post-consumer uncoated stock for stationery and forms.
## Which paper should you choose for your print job?
Choose by what your customers will notice and what you want to say about the piece. A quick guide by use case:
- Brochures, catalogs and lookbooks with photos: FSC-certified coated stock, such as a 100 lb gloss or 80 lb matte text
- Restaurant menus and table tents: FSC-certified or post-consumer recycled stock; for menus that get handled all day, compare with synthetic paper
- Letterhead, envelopes and notepads: 30 to 100 percent post-consumer uncoated stock
- Business cards: an FSC-certified uncoated or cotton-look stock for a natural feel
- School newsletters, handbooks and flyers: recycled text stock, which is easy to read and takes pen notes
- Healthcare forms and handouts: recycled uncoated stock for anything patients write on
If you are not sure, send us the piece you print today. We can suggest the closest FSC-certified or recycled match to the look and feel you already use.
## How do you make honest eco claims on printed materials?
Make claims that are specific, accurate and limited to what you can document. Vague phrases such as eco-friendly or green paper are less useful to customers than a precise statement about the paper used.
- Be specific: say printed on paper with 30 percent post-consumer recycled content, rather than printed on eco paper
- Keep the FSC logo for certified jobs: use it only when the printer confirms the job can carry the label with its license code
- Avoid overstating: recycled paper does not make the whole piece recyclable if it has heavy lamination or foil
- Consider finishing: uncoated and aqueous-coated papers are generally easier to recycle than plastic laminated pieces
- Keep records: save the paper name and certification details from your quote for future reorders
The Federal Trade Commission Green Guides set out how environmental marketing claims should be qualified in the United States, and they are worth a quick read before printing claims on brochures, menus or ads.`,
  },
  {
    slug: "door-hanger-printing-size-paper-and-distribution",
    title: "How do you print door hangers? Sizes, card stock, die-cut and distribution rules",
    description: "A practical guide to door hanger printing: standard 3.5 x 8.5 and 4.25 x 11 inch sizes, 14 pt and 16 pt card stock, the die-cut hook, perforated tear-off coupons, file setup and the rules for distributing them, including why they never go in mailboxes.",
    date: '2026-12-01',
    keywords: ["door hanger printing", "door hanger size", "door hanger paper stock", "door hanger distribution rules", "door hangers Los Angeles"],
    shortAnswer: "Most door hangers are printed at 4.25 x 11 inches, or 3.5 x 8.5 inches for a smaller run, on 14 pt or 16 pt card stock with a die-cut hole that slips over a doorknob. Print full color on both sides, put the offer and phone number in the top half, add a perforated tear-off coupon if you want a keepsake, and hang them on doors only, never in or on a mailbox, because federal law reserves mailboxes for postage-paid mail.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer and door hanger printing in Los Angeles" },
      { href: "/guides/best-paper-weight-for-flyers-text-vs-cover-stock", label: "Guide: best paper weight for flyers" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the standard size of a door hanger?", a: "The most common door hanger size is 4.25 x 11 inches, with 3.5 x 8.5 inches as a smaller, lower-cost option." },
      { q: "What paper weight is best for door hangers?", a: "Use 14 pt or 16 pt card stock, which is stiff enough to stay on a doorknob without curling or falling off in wind." },
      { q: "Can I put door hangers in mailboxes?", a: "No, placing unstamped material in or on a mailbox violates federal law in the United States, so hang them on door handles or knobs instead." },
      { q: "How big is the door hanger hole?", a: "The die-cut hole is usually about 1.25 to 1.5 inches across, with a slit to the edge so it slips over a doorknob or lever handle." },
      { q: "Can a door hanger include a tear-off coupon?", a: "Yes, a perforation across the bottom third creates a tear-off coupon or business card the customer can keep after the hanger comes off the door." },
    ],
    body: `Door hangers are one of the few printed pieces that are almost guaranteed to be handled, because someone has to take them off the door. We print door hangers die-cut from card stock, a common choice for neighborhood service businesses and restaurant delivery promotions across Los Angeles. This is how we explain sizes, stock and distribution to customers.
## What size should a door hanger be?
Most door hangers should be 4.25 x 11 inches, which is the standard size and gives enough room for a strong headline, photo and offer on each side. A 3.5 x 8.5 inch hanger is the common smaller size and works for simple messages and larger quantities.
- 4.25 x 11 inches: the standard size, with room for a photo, an offer and a tear-off coupon
- 3.5 x 8.5 inches: the compact size, good for short reminders and lower paper cost
- Custom sizes: possible with a custom die, usually only worth it for large or repeat runs
- Hook: a die-cut hole near the top, about 1.25 to 1.5 inches wide, with a slit to the edge
The top 2 to 2.5 inches of the hanger is taken up by the hole and the area around it, so plan your layout below that line. On a 4.25 x 11 hanger that still leaves roughly 8.5 inches of height for your message on each side.
## What card stock should door hangers be printed on?
Door hangers should be printed on 14 pt or 16 pt card stock. Lighter papers curl, tear at the hook and blow off doors, while a stiff card stays put and survives being handled by the person who finds it.
- 14 pt card: the standard choice, sturdy and economical for neighborhood drops
- 16 pt card: a stiffer, more premium feel, good for real estate, dental and medical offices and upscale restaurants
- Gloss or UV coating: makes photos and food images pop and resists light moisture from morning dew or sprinklers
- Matte or uncoated: easier to write on, useful when your team handwrites a note such as sorry we missed you or the technician's name
- Printing: full color on both sides (4/4), since people often see the back first when they pull the hanger off
For outdoor distribution in hot weather, coated stocks hold up better than uncoated ones over a full day on the door.
## Should you add a tear-off coupon or perforation?
Add a tear-off coupon when you want the customer to keep part of the hanger after they throw the rest away. A perforation across the bottom third turns that section into a coupon, appointment card or magnet-size reminder with your phone number.
- Coupon: a discount, free add-on or first-visit offer with an expiration date and a unique code to track response
- Business card: a 3.5 x 2 inch section with your contact details that fits in a wallet
- Appointment reminder: a section for the date and time of the next service, common for lawn care, pest control and auto service
- Placement: keep the perforated section at the bottom, so the hook stays attached when the coupon is torn off
- Both sides: print the coupon terms on the back of the tear-off so they stay with the coupon
A tracked coupon code is also the simplest way to measure which neighborhoods respond, which helps you decide where to hang the next batch.
## What should a door hanger say?
A door hanger should answer three questions within seconds: who you are, what you are offering and how to respond. People read it standing at their door, so one clear offer works better than a list of every service.
- Top half: logo, a short headline and the main offer, readable from a few feet away
- Middle: two to four short benefit lines or a single strong photo
- Bottom: phone number, short web address or QR code, and the offer deadline
- Back: service area, hours, a short list of services, and the coupon terms
- Local proof: your neighborhood, street or cross streets, so it is clearly a local business
- Language: consider a bilingual English and Spanish version for many Los Angeles neighborhoods
Restaurants often use door hangers as a mini menu with a delivery or pickup offer, while service businesses use them to announce they are working on the street that week.
## How do you distribute door hangers legally?
Distribute door hangers by hand, hanging them on door handles, knobs or gates, and never placing them in or on a mailbox. In the United States, federal law (18 U.S.C. 1725) prohibits putting mailable matter without postage in a mailbox, which includes on the box, under the flag or inside the slot.
- Doors only: hang on the front door handle or knob, or a gate latch when the door is behind a locked gate
- Respect signs: skip homes and buildings posted with no solicitation or no handbills signs
- Apartment buildings: get permission from the property manager before entering a building or leaving hangers in common areas
- Local rules: some cities regulate handbill distribution, so check the rules where you plan to hang them
- Timing: avoid rainy or very windy days, and hang them in the morning or early evening when people are home to see them
- Coverage: plan routes by street so you can match responses to the neighborhoods you covered
If you want to reach every home without walking routes, a flat-size mailer through Every Door Direct Mail is the postal alternative.
## How do you set up a door hanger file for printing?
Set up a door hanger file at the finished size with bleed, and use the printer's die-line template so the hook and any perforation land in the right place. Artwork that ignores the die line is the most common reason a door hanger needs to be redone.
- Size: 4.25 x 11 or 3.5 x 8.5 inches, plus 0.125 inch bleed on every edge
- Die line: place the hook and slit from the template on a separate layer, set as a spot color, not printed
- Safe zone: keep text at least 0.125 to 0.25 inch inside the trim and away from the hook area
- Perforation: mark the perforation line on the die-line layer, and keep text at least 0.125 inch away from it
- Images: 300 DPI at printed size, in CMYK
- Quantities: common runs are 500, 1,000, 2,500 and 5,000 for neighborhood campaigns
Send a print-ready PDF with fonts embedded, and we will check the die line and bleed at preflight before your proof.`,
  },
  {
    slug: "pantone-vs-cmyk-spot-color-vs-process-printing",
    title: "Pantone vs CMYK: when do you need a spot color, and when is four-color process enough?",
    description: "How Pantone (PMS) spot colors and CMYK four-color process compare on color accuracy, range, consistency and the jobs each suits, with a clear pick for brochures, business cards, letterhead and forms.",
    date: '2026-11-28',
    keywords: ["pantone vs cmyk", "spot color vs process color", "PMS color matching printing", "brand color printing", "Pantone printing Los Angeles"],
    shortAnswer: "Use CMYK (four-color process) for anything with photos, gradients or many colors, which covers most brochures, flyers and catalogs. Use a Pantone (PMS) spot color when one or two brand colors must match exactly on every job, when the color is outside the CMYK range, such as metallics, fluorescents and many bright oranges, greens and blues, or when a one- or two-color job like letterhead, envelopes or carbonless forms is printed offset.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/guides/print-ready-file-setup-bleed-safe-zone-300-dpi-cmyk", label: "Guide: how to set up a print-ready file" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Can a digital press print Pantone colors?", a: "Most digital presses print with CMYK toner, so they simulate Pantone colors with the closest CMYK mix; many colors match closely, but metallics, fluorescents and some very bright colors need a real spot ink on an offset press." },
      { q: "What does the C or U after a Pantone number mean?", a: "C means the color is shown on coated paper and U means uncoated paper, and the same ink looks brighter on coated stock and softer and darker on uncoated stock." },
      { q: "Is printing with Pantone colors more expensive than CMYK?", a: "Adding a spot color to a full-color job adds an extra ink and plate, so it costs more, but on a one- or two-color offset job spot colors are often the more efficient way to print." },
      { q: "How do I find the Pantone number for my logo?", a: "Check your brand guidelines or the original logo files from your designer, and if you only have hex or RGB values we can show the closest Pantone and CMYK matches on a proof." },
      { q: "Why do my printed colors look different from my screen?", a: "Screens mix RGB light, which can show brighter colors than CMYK ink on paper, so vivid greens, blues and oranges usually print a little duller unless a spot color is used." },
    ],
    body: `Color is where print jobs most often disappoint, usually because a logo comes out slightly off from the brand color on screen. We do PMS color matching and calibrated proofing for brand work, and this is how we explain the choice between Pantone spot color and CMYK process color to customers.
## What is the difference between Pantone and CMYK?
CMYK and Pantone are two different ways of putting color on paper. CMYK, also called four-color process, builds every color from tiny overlapping dots of cyan, magenta, yellow and black ink. Pantone, also called PMS (Pantone Matching System), uses spot colors: inks mixed to a numbered formula before they go on press, so each color prints as one solid ink.
- CMYK: 4 inks combine to make thousands of colors, ideal for photos and full-color artwork
- Pantone spot color: each color is its own premixed ink, identified by a number such as PMS 286 C or PMS 485 C
- Coated vs uncoated: Pantone numbers end in C for coated paper or U for uncoated paper, and the same ink looks different on each
- Digital presses: most print CMYK toner, so a Pantone color is simulated with the closest CMYK build
The practical question is not which system is better. It is whether your job needs exact color on one specific element, or good color across a whole page of photos and graphics.
## When is CMYK the right choice?
CMYK is the right choice for nearly every full-color job: anything with photographs, gradients, illustrations or more than three or four colors. One set of four plates on offset, or one pass through a digital press, reproduces the entire image, so adding more colors to the design costs nothing extra.
- Best for: brochures, flyers, postcards, catalogs, menus, posters, booklets and full-color business cards
- Color accuracy: very good for photos and most everyday colors, though it can shift slightly between presses, papers and print runs
- Typical use: short and medium runs on digital presses, and long full-color runs on offset
- Pros: no extra ink cost per color, works on every press, reproduces photos and gradients
- Cons: cannot reach metallics, fluorescents or some saturated brand colors, and very small colored text built from 4 inks can look slightly soft
Set up files in CMYK, not RGB, with images at 300 DPI. Bright screen colors such as RGB greens and electric blues will look duller once converted, so judge color on your proof rather than your monitor.
## When do you need a Pantone spot color?
You need a Pantone spot color when a specific brand color must look the same on every piece and every reorder, or when the color simply cannot be built from CMYK. Because the ink is mixed to a formula, a spot color prints solid and consistent from the first sheet to the last.
- Best for: logos and brand colors, letterhead, envelopes, presentation folders, and one- or two-color forms
- Color accuracy: the closest match to a brand standard, especially on offset presses
- Typical use: 1-color and 2-color offset jobs, or 4-color process plus a fifth spot ink for the logo
- Pros: exact, repeatable color; access to metallic inks such as PMS 877 silver and PMS 871 gold and to fluorescent inks in the PMS 801 to 807 range; crisp solids and fine text
- Cons: each spot color adds a plate and an ink change on offset, and digital presses can only approximate most PMS colors
Manufacturer and franchise brand books, including the dealership brand books we print to, usually specify PMS numbers for exactly this reason: the logo has to match across every vendor.
## How do Pantone and CMYK compare side by side?
The main differences between Pantone and CMYK come down to color range, consistency and which jobs each suits. Here is how they line up for typical commercial print work:
- Color range: CMYK covers most photographic colors; Pantone adds metallics, fluorescents and very saturated colors CMYK cannot reach
- Consistency: Pantone holds a brand color tightly from run to run; CMYK can drift slightly between jobs and paper stocks
- Photos and gradients: CMYK reproduces them; spot colors on their own cannot reproduce a photograph
- Number of colors: CMYK prints unlimited colors with 4 inks; every Pantone color is one more ink
- Short full-color runs: CMYK on a digital press is usually the most economical route
- Long 1- or 2-color runs: Pantone on offset is often efficient, because only one or two inks are on press
- Proofing: CMYK proofs well on a calibrated digital proof; a critical Pantone match is best judged against a printed Pantone guide in good light
If your job has photos and a strict logo color, the answer can be both: 4-color process for the page and a fifth spot ink for the logo.
## Which should you choose for your print job?
Choose by what the piece contains and how strict your brand color is. A quick guide by use case:
- Brochure, flyer or menu with photos: CMYK
- Full-color business cards in a short run: CMYK on digital, with your brand color converted to its closest CMYK build
- Letterhead, #10 envelopes and notepads in one or two brand colors: Pantone spot color on offset
- NCR carbonless forms in one ink color: a single spot ink, often black or a dark blue
- Folders or signage where the logo color is non-negotiable: 4-color process plus a Pantone spot color
- Gold or silver accents: a metallic Pantone ink, or foil stamping when you want real shine
- Neon color for an event or promotion: a fluorescent Pantone ink
If you only know your brand colors as hex or RGB values, send those. We convert them and show the closest Pantone and CMYK options on a proof before anything is printed.
## How should you set up files for Pantone or CMYK printing?
Set up files in the color system you plan to print, and name spot colors exactly as they appear in the Pantone guide. RGB images and mismatched swatch names are the most common reasons color shifts at press.
- CMYK jobs: document color mode CMYK, images converted to CMYK at 300 DPI, a rich black such as 60 C, 40 M, 40 Y, 100 K for large black areas, and plain 100 K black for small text
- Spot color jobs: define each color as a spot swatch with its full Pantone name, such as PANTONE 286 C, and delete unused spot swatches
- Mixed jobs: keep photos in CMYK and put only the logo, rules or solid panels in the spot swatch
- Coated or uncoated: choose the C or U version that matches the paper you are printing on
- Ink coverage: keep total ink under about 300 percent so heavy areas dry properly
Export a print PDF with fonts embedded and 0.125 inch bleed. We check every file at preflight and flag RGB images or stray spot colors before your proof.`,
  },
  {
    slug: "perforated-window-film-vs-vinyl-decals-vs-static-cling",
    title: "Perforated window film vs vinyl decals vs static cling vs frosted vinyl: which window graphic should you choose?",
    description: "How perforated window film, cut and printed vinyl decals, static cling and frosted vinyl compare on visibility, durability, removal and typical use, with a clear pick for storefronts, offices, clinics and vehicles.",
    date: '2026-11-28',
    keywords: ["perforated window film vs vinyl", "storefront window graphics", "window cling vs decal", "frosted window vinyl for offices", "window graphics Los Angeles"],
    shortAnswer: "Choose perforated window film for a full printed graphic across a storefront or vehicle window that people inside can still see through. Choose cut or printed adhesive vinyl for long-lasting logos, store hours and lettering, static cling for short promotions you want to remove and reuse, and frosted vinyl when an office, clinic or conference room needs privacy while still letting light in.",
    related: [
      { href: "/large-format-printing-los-angeles", label: "Large format printing and window graphics in Los Angeles" },
      { href: "/guides/coroplast-vs-foam-board-vs-pvc-vs-aluminum-signs", label: "Guide: coroplast vs foam board vs PVC vs aluminum signs" },
      { href: "/guides/custom-wallpaper-vs-wall-murals-vs-wall-decals-vs-mounted-prints", label: "Guide: wallpaper vs murals vs wall decals vs mounted prints" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Can you see out of perforated window film?", a: "Yes, from inside you see through the tiny holes much like a mesh screen, while from outside the graphic reads as solid, though the view is a little darker and it is harder to see through at night when the inside is lit." },
      { q: "Should window graphics go on the inside or outside of the glass?", a: "Lettering and decals that face out are often applied to the inside of the glass to protect them from weather and cleaning, while perforated film is usually applied to the outside so the graphic is not dulled by the glass." },
      { q: "How long do vinyl window graphics last?", a: "Cast vinyl is the long-life option, rated around 5 years outdoors, while calendered vinyl, static cling and perforated film are usually chosen for shorter campaigns and are replaced more often." },
      { q: "Will window vinyl damage the glass or leave residue?", a: "Removable-adhesive vinyl and static cling come off clean glass without damage, while permanent-adhesive vinyl may leave residue that a glass cleaner or adhesive remover takes off." },
      { q: "Can window graphics be used on tinted or coated glass?", a: "Often yes, but some low-E and factory tinted glass has rules about applied films, so check with the glass manufacturer or your landlord before covering large areas." },
    ],
    body: `Storefront and office glass is some of the most visible space a business has, and the material you choose decides whether the graphic lasts weeks or years, and whether people inside can still see out. We print perforated window film and cut and printed vinyl for storefronts, offices and vehicles, and our team can install window graphics. These are the four materials customers compare most.
## What are the main types of window graphics?
The four most common window graphic materials are perforated window film, adhesive vinyl decals and lettering, static cling, and frosted vinyl. They differ in whether you can see through them, how they attach to glass and how long they last.
- Perforated window film: printed vinyl with thousands of small holes, solid from outside and see-through from inside
- Adhesive vinyl: cut lettering and logos, or full-color decals printed on white or clear vinyl, held on with adhesive
- Static cling: a thin flexible film that holds to clean glass without any adhesive
- Frosted vinyl: a translucent film that looks like etched or sandblasted glass
The fastest way to narrow the choice is to answer two questions. Does the window need to stay see-through from inside, and will the graphic stay up for a few weeks or a few years?
## When should you choose perforated window film?
Choose perforated window film when you want a full-color image across an entire window but still need daylight and a view out. The film is printed on one side and perforated with small holes, so the printed side reads as a solid image from outside while people inside look through the holes.
- Best for: storefront window takeovers, vehicle rear and side windows, lobby glass, seasonal promotions
- Durability: good for campaigns of months rather than years; an optically clear laminate helps outdoors by keeping rain and dirt out of the holes
- Typical use: common vinyl-to-hole ratios are 50/50 and 70/30, with more vinyl giving a stronger image and less see-through
- Pros: full-color coverage, keeps the view and some daylight, deters glare and adds privacy during the day
- Cons: reduces incoming light, fine detail and small text lose sharpness through the holes, and the view through it is harder at night when interiors are lit
Keep body text large, roughly 1 inch tall or more, and avoid hairline rules, because the perforations break up very thin shapes.
## When are vinyl decals and cut lettering the right choice?
Vinyl decals and cut lettering are the right choice for permanent or long-term graphics: your logo, business name, store hours, phone number and website. Cut vinyl is plotted from solid-color sheets so only the letters stay on the glass, while printed decals carry full-color artwork on white or clear vinyl.
- Best for: door and window lettering, store hours, logos, suite numbers, vehicle decals, safety and policy notices
- Durability: the longest-lasting option; cast vinyl is rated around 5 years outdoors and holds up to sun and cleaning
- Typical use: cut letters as small as about 1 inch tall on doors, up to large logos across a storefront
- Pros: crisp edges, clear glass around the letters, long life, available in many colors and in removable or permanent adhesive
- Cons: not see-through when printed on white vinyl, harder to reposition once applied, and permanent adhesive takes more effort to remove
For lettering that faces the street, it is often applied to the inside of the glass, reverse-printed or reverse-cut, so window washing and weather never touch it. Keep letter strokes at least about 1/8 inch thick so they cut and weed cleanly.
## When do static cling or frosted vinyl work better?
Static cling works better for short promotions you will remove and reuse, and frosted vinyl works better when a room needs privacy but should still feel bright. Static cling holds to clean glass without adhesive, while frosted vinyl is a translucent adhesive film that lets light through but blurs the view.
- Static cling best for: sale and holiday promotions, parking permits, temporary notices, graphics that move between locations
- Static cling pros: no adhesive, peels off clean, can often be stored on its backing and reapplied
- Static cling cons: applied to the inside of the glass only, can loosen in heat or direct sun, not meant for long-term use
- Frosted vinyl best for: clinic and dental office windows, exam rooms, conference rooms, glass office doors, bathroom windows
- Frosted vinyl pros: daytime privacy with natural light, clean etched-glass look, logos or patterns can be cut into it
- Frosted vinyl cons: gives no privacy at night when the room is lit and the outside is dark, and it is not opaque
A common privacy layout is a frosted band covering roughly 36 to 60 inches above the floor, which blocks the view of seated people while keeping the top of the glass clear.
## How do the four window graphic materials compare side by side?
The four materials trade see-through visibility against durability and permanence. Here is how they line up:
- See-through from inside: perforated film yes; clear vinyl and cut lettering yes around the letters; white decals no; static cling depends on the film; frosted vinyl translucent only
- Outdoor durability: cast vinyl longest, around 5 years; perforated film medium; static cling short and inside only; frosted vinyl long-lasting indoors
- Removal: static cling easiest and reusable; removable vinyl clean; permanent vinyl and perforated film take more work
- Full-color images: perforated film and printed vinyl yes; cut lettering solid colors only; frosted vinyl uses cut patterns rather than full color
- Privacy: frosted vinyl and perforated film by day; white vinyl full blockout
- Best placement: perforated film outside the glass; lettering often inside; static cling inside only; frosted vinyl usually inside
If you need two things at once, combine materials: frosted vinyl for privacy with cut vinyl lettering on top, or perforated film on the glass with cut vinyl hours on the door.
## Which window graphic should you choose?
Choose by how long the graphic stays up and whether the window must stay see-through. A quick guide by use case:
- Storefront window takeover for a season or campaign: perforated window film
- Business name, logo and store hours on the door: cut vinyl lettering
- Full-color logo decal on a glass door: printed vinyl on white or clear vinyl
- Weekend sale or holiday promotion: static cling
- Clinic, dental office or exam room privacy: frosted vinyl, with cut lettering for the practice name
- Vehicle rear window graphic: perforated window film
- Glass office walls or conference rooms: frosted vinyl band or a cut frosted pattern
Before ordering, measure the visible glass inside the frame, width first then height, and note whether the graphic goes on the inside or the outside. We confirm measurements before production and can site-measure larger installs.`,
  },
  {
    slug: "standard-poster-sizes-11x17-vs-18x24-vs-24x36",
    title: "What size should a poster be? 11 x 17 vs 18 x 24 vs 24 x 36 vs 27 x 40 compared",
    description: "Standard poster sizes compared: 11 x 17, 12 x 18, 18 x 24, 24 x 36, 27 x 40 and 36 x 48 inches, with viewing distance, paper and mounting options, file setup and a clear pick for events, storefronts, offices and theaters.",
    date: '2026-11-28',
    keywords: ["standard poster sizes", "11x17 vs 18x24 vs 24x36 poster", "27x40 poster size", "best poster size for events", "poster printing Los Angeles"],
    shortAnswer: "The most common poster sizes are 11 x 17, 18 x 24 and 24 x 36 inches. Choose 11 x 17 for bulletin boards and counters, 18 x 24 for indoor walls, waiting rooms and easels, 24 x 36 for storefront windows, lobbies and event signs read from across a room, and 27 x 40 for movie and theater one-sheets that go in standard poster cases.",
    related: [
      { href: "/large-format-printing-los-angeles", label: "Large format and poster printing in Los Angeles" },
      { href: "/guides/coroplast-vs-foam-board-vs-pvc-vs-aluminum-signs", label: "Guide: rigid sign and mounting materials compared" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the most common poster size?", a: "24 x 36 inches is the most common full-size poster, while 18 x 24 is the most common medium size and 11 x 17 is the standard small size." },
      { q: "Can I scale an 18 x 24 design to 24 x 36?", a: "Not without changes, because 18 x 24 is a 3:4 shape and 24 x 36 is a 2:3 shape, so a 24 x 36 design scales cleanly to 12 x 18 or 16 x 24 instead." },
      { q: "What size is a movie poster?", a: "A standard one-sheet movie poster is 27 x 40 inches, which is the size most theater and lobby poster cases are built for." },
      { q: "What resolution does a poster file need?", a: "Small posters viewed up close, such as 11 x 17, should be 300 DPI at final size, while large posters read from a distance print well at 100 to 150 DPI at final size." },
      { q: "Should a poster be mounted on foam board?", a: "Mount it on 3 mm or 6 mm foam board when it will stand on an easel or lean on a wall without a frame, and leave it unmounted when it goes in a frame, a poster case or a window." },
    ],
    body: `Choosing a poster size is really choosing how far away people will be when they read it. We print posters on photo satin, matte poster and backlit film on our in-house wide-format equipment up to 60 inches wide, and these are the sizes customers compare most, with the specs that matter for each.
## What are the standard poster sizes?
The standard US poster sizes are 11 x 17, 12 x 18, 18 x 24, 24 x 36 and 27 x 40 inches, with 36 x 48 for large displays. Standard sizes matter because ready-made frames, poster cases and snap frames are built to them, which saves you a custom frame.
- 11 x 17 inches (tabloid): bulletin boards, counters, break rooms, school hallways
- 12 x 18 inches: small posters and window signs, the same 2:3 shape as 24 x 36
- 18 x 24 inches: indoor walls, waiting rooms, easels, menu boards
- 24 x 36 inches: storefront windows, lobbies, event entrances, retail displays
- 27 x 40 inches: the movie one-sheet, sized for theater and lobby poster cases
- 36 x 48 inches: trade show and conference displays, large lobby signs
International A sizes are also common for files designed abroad: A2 is 16.5 x 23.4 inches and A1 is 23.4 x 33.1 inches. They are slightly narrower than US sizes, so check the size before you buy frames.
## When is an 11 x 17 or 12 x 18 poster the right size?
An 11 x 17 or 12 x 18 poster is the right size when people read it from about 3 to 6 feet away, such as on a bulletin board, a counter or a door. It is the most economical poster and the easiest to post in shared spaces with limited room.
- Best for: event announcements on community boards, classroom and hallway posters, break room notices, counter displays
- Durability: fine indoors; laminate it if it will be handled or posted for months
- Typical use: 100 lb gloss text for hanging, or 100 lb cover or 14 pt for stiffer counter signs
- Pros: lowest cost, fits standard frames and boards, prints on a digital press, easy to post in volume
- Cons: too small to read from across a room, limited space for detail
Keep the headline at least about 1 inch tall and limit text to what can be read in a few seconds. Because these sizes are close to sheet sizes, they print with normal bleed and trim like a flyer.
## When should you choose an 18 x 24 poster?
Choose an 18 x 24 poster for indoor walls and easels where people read it from about 5 to 10 feet away. It is large enough to stand out in a waiting room, lobby or classroom without overwhelming the wall.
- Best for: medical and dental waiting rooms, school offices, restaurant specials boards, open house easels, office wayfinding
- Durability: indoor use; laminate or mount it if it will stand on an easel or be touched
- Typical use: printed on matte poster or photo satin, framed or mounted to 3 mm foam board for an easel
- Pros: noticeable from across a room, fits widely available 18 x 24 frames, enough space for photos and a short message
- Cons: a 3:4 shape, so a design made for 24 x 36 does not scale to it without adjusting the layout
This size works well for patient education posters and school notices, because it is readable from a chair across the room while still leaving space on the wall.
## When do you need a 24 x 36 or larger poster?
You need a 24 x 36 or larger poster when it must be read from 10 feet or more away, through a window or across a lobby or event space. These are wide-format prints, and they often go in a poster case, a window or onto a rigid board.
- Best for: storefront windows, entrances and lobbies, event signage, retail displays, campus events, trade show walls
- Durability: indoor paper posters last for months; for windows and busy areas add a laminate, or print on adhesive vinyl or rigid board
- Typical use: 24 x 36 on photo satin or matte poster, 27 x 40 one-sheets for theater cases, 36 x 48 mounted to 6 mm foam board or PVC for displays
- Pros: readable from a distance, strong visual impact, standard 24 x 36 and 27 x 40 frames and cases are easy to find
- Cons: higher cost per piece, needs mounting or a frame to stay flat, and photos need enough resolution at full size
A common rule of thumb for signs is about 1 inch of letter height for every 10 feet of viewing distance, so a headline meant for 30 feet should be at least 3 inches tall.
## Which paper or material should you print a poster on?
Choose the poster material by where it hangs and how it is lit. Paper posters suit frames and short-term walls, while film, vinyl and rigid boards suit windows, backlit cases and freestanding displays.
- Photo satin: a smooth, slightly glossy finish with rich color, best for photos, retail and lobby posters
- Matte poster: no glare under bright lights or behind glass, best for text-heavy posters and framed pieces
- Backlit film: made to be lit from behind in lightboxes and illuminated poster cases
- Adhesive vinyl: sticks directly to walls, windows or boards, best for long-term placement
- Mounted to foam board: 3 mm for easels and light display, 6 mm for larger or freestanding pieces
- Mounted to PVC or aluminum composite: for rigid signs that need to survive heavy handling or outdoor use
Matte or gloss lamination adds scratch and moisture protection and is worth it for anything touched, posted for months or moved between events.
## How should you set up a poster file?
Set up the file at the exact final size, with 0.125 inch bleed on all sides and important text kept at least 0.5 inch inside the trim. Check the shape first, because poster sizes do not all share the same proportions.
- Proportions: 12 x 18, 16 x 24 and 24 x 36 are all 2:3; 18 x 24 is 3:4; 11 x 17 is its own shape, close to 2:3
- Resolution: 300 DPI at final size for small posters viewed up close, and 100 to 150 DPI at final size for large posters read from a distance
- Color: CMYK, with rich black for large dark backgrounds
- Text: headline sized for the viewing distance, and no body text smaller than about 0.25 inch tall on a large poster
- Mounted posters: tell us before layout, since mounted boards are trimmed flush and need artwork to run to the edge
- File format: a print PDF with fonts embedded, or vector artwork, which scales to any size
Vector art always scales perfectly. For photos, send the largest original you have and we check it at final size before printing, not after.`,
  },
  {
    slug: "saddle-stitch-vs-perfect-binding-vs-spiral-vs-wire-o",
    title: "Saddle stitch vs perfect binding vs spiral vs Wire-O: which booklet binding should you choose?",
    description: "How saddle stitch, perfect binding, spiral coil and Wire-O binding compare on page count, lay-flat use, durability and file setup, with a clear pick for programs, catalogs, handbooks and manuals.",
    date: '2026-11-26',
    keywords: ["saddle stitch vs perfect binding", "booklet binding types", "spiral vs wire-o binding", "perfect bound catalog printing", "booklet printing Los Angeles"],
    shortAnswer: "Choose saddle stitch for booklets of about 8 to 48 pages, such as programs, menus and newsletters, because it is the fastest and most economical binding. Choose perfect binding for catalogs, handbooks and reports of about 40 pages or more that need a printed spine, and spiral coil or Wire-O when the booklet must lie flat on a desk, such as a manual, workbook or calendar.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure and booklet printing in Los Angeles" },
      { href: "/guides/school-event-program-booklet-printing-guide", label: "Guide: school event and graduation programs" },
      { href: '/guides/catalog-printing-size-page-count-paper-binding', label: 'Guide: how to print a product catalog' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What is the difference between saddle stitch and perfect binding?", a: "Saddle stitch staples folded sheets through the spine fold, while perfect binding glues the pages into a wraparound cover with a flat, printable spine." },
      { q: "How many pages can be saddle stitched?", a: "Saddle stitching works from 8 pages up to about 48 to 64 pages depending on paper thickness, and the page count must be a multiple of 4." },
      { q: "What is the minimum page count for perfect binding?", a: "Perfect binding generally needs about 40 pages or more, because thinner books do not have enough spine for the glue to hold reliably." },
      { q: "Does a perfect bound book lie flat?", a: "No, a perfect bound book springs closed unless it is held open, so choose spiral coil or Wire-O for anything used hands-free." },
      { q: "Is Wire-O or spiral coil more durable?", a: "Plastic spiral coil is more forgiving because it springs back if crushed, while metal Wire-O looks more formal but can stay bent if it is crushed in a bag." },
    ],
    body: `The binding decides how a booklet opens, how long it survives and what it costs to produce. We saddle stitch booklets from 8 to 48 pages and perfect bind catalogs from 40 to 300 pages, and these are the four bindings customers compare most often, with the specs that matter for each.
## What are the main types of booklet binding?
The four most common booklet bindings are saddle stitch, perfect binding, spiral coil and Wire-O. Saddle stitch and perfect binding are permanent bindings made from folded or stacked sheets, while spiral and Wire-O are mechanical bindings that run through a row of punched holes.
- Saddle stitch: folded sheets nested together and stapled through the fold, usually 2 staples on a letter-size book
- Perfect binding: stacked pages glued into a wraparound cover with a square spine
- Spiral (plastic coil): a continuous plastic coil wound through round holes along the edge
- Wire-O (twin loop wire): a double metal wire closed through square or round holes
The quick way to narrow the choice is page count and how the booklet will be used. A 16-page program, a 120-page catalog and a 60-page training manual each point to a different binding, even at the same trim size.
## When is saddle stitching the right choice?
Saddle stitching is the right choice for most booklets under about 48 pages, because it is fast, economical and works on almost any trim size. Sheets are printed, folded in half, nested and stapled through the spine.
- Best for: event and graduation programs, menus, newsletters, small catalogs, promotional booklets
- Durability: good for short-term use, but covers can tear at the staples with heavy handling
- Typical use: 5.5 x 8.5 inch or 8.5 x 11 inch booklets on 80 or 100 lb text with an 80 or 100 lb cover
- Pros: lowest cost, quickest to produce, opens reasonably flat, no extra margin lost to the spine
- Cons: page count must be a multiple of 4, no printable spine, and thick books bulge at the fold
On longer saddle-stitched books the inner pages push outward, an effect called creep. Keep text at least 0.25 inch from the trim on the outside edge so nothing gets cut close after trimming.
## When should you choose perfect binding?
Choose perfect binding for books of about 40 pages or more that need a polished, bookstore look and a spine you can print a title on. The pages are stacked, roughened at the spine and glued into a single cover that wraps around them.
- Best for: course catalogs, student and employee handbooks, annual reports, product catalogs, yearbooks with soft covers
- Durability: strong for regular reading, though the spine can crack if the book is forced flat
- Typical use: 8.5 x 11 or 6 x 9 inch books on 60 to 80 lb text with a 10 to 14 pt cover
- Pros: printable spine, sits upright on a shelf, handles high page counts
- Cons: does not lie flat, needs a wider inside margin, and the spine width must be calculated before the cover is designed
Plan an inside (gutter) margin of at least 0.5 inch, because part of every page disappears into the glued spine. We confirm the exact spine width from the final page count and paper before you finish the cover file.
## When do spiral coil or Wire-O work better?
Spiral coil and Wire-O work better when the booklet must lie completely flat or fold back on itself while someone uses it. Both bind loose sheets through holes punched along one edge, so pages turn a full 360 degrees.
- Spiral coil best for: training manuals, workbooks, cookbooks, field guides, kitchen and lab reference books
- Spiral pros: lies flat, flexible plastic springs back if crushed, comes in many colors
- Wire-O best for: presentation books, proposals, wall and desk calendars, pricing books for sales teams
- Wire-O pros: crisp, formal look, pages stay aligned left to right when the book is open
- Cons for both: no printable spine, extra cost per book, and holes need a clear margin on the binding edge
Keep text and important graphics at least 0.5 inch from the binding edge, since the punched holes sit about 0.25 to 0.375 inch in from the edge. Wire-O can stay bent if it is crushed, so plastic coil is the safer pick for books that travel in backpacks or toolboxes.
## Which binding should you choose for your booklet?
Choose the binding by page count first, then by how the book will be handled. A quick guide by use case:
- Event program, menu or newsletter, 8 to 48 pages: saddle stitch
- Course catalog, handbook or annual report, 40 pages and up: perfect binding
- Training manual, workbook or cookbook used open on a desk: spiral coil
- Proposal, pricing book or calendar with a formal finish: Wire-O
- Short book that must survive daily handling, such as a dealership or clinic reference: spiral coil with a heavier cover or a clear cover sheet
- Long book on a tight schedule: saddle stitch if the page count and paper allow it
If a book falls between bindings, such as 44 or 48 pages, both saddle stitch and perfect binding can work. Thinner text paper keeps a saddle-stitched book flatter, while perfect binding gives you the spine and the more finished look.
## How should you set up a file for each binding?
Set up every booklet with 0.125 inch bleed on all sides and 300 DPI images in CMYK, then adjust margins for the binding. The binding changes the inside margin and how pages are counted, so tell us the binding before layout starts.
- Saddle stitch: total pages in a multiple of 4, including covers, with outside text at least 0.25 inch from the trim to allow for creep
- Perfect binding: inside margin of at least 0.5 inch, page count in even numbers, and a separate cover file with the spine width we confirm from your page count and paper
- Spiral and Wire-O: at least 0.5 inch clear on the binding edge for the holes, and pages supplied as single pages rather than printer spreads
- Covers: 10 to 14 pt or 80 to 100 lb cover stock, with matte or gloss lamination if the book will be handled often
Send a PDF with pages in reading order and we arrange the imposition. You get a proof showing page order and margins before anything is printed and bound.`,
  },
  {
    slug: "retractable-banner-vs-x-banner-vs-tabletop-vs-step-and-repeat",
    title: "Retractable banner vs X-banner vs tabletop display vs step-and-repeat: which event display should you choose?",
    description: "How retractable banner stands, X-banners, tabletop displays and step-and-repeat backdrops compare on size, setup, stability, materials and reuse, with file setup specs and a pick for trade shows, lobbies and events.",
    date: '2026-11-26',
    keywords: ["retractable banner vs x banner", "retractable banner stand size", "event display options", "step and repeat backdrop", "trade show banner Los Angeles"],
    shortAnswer: "Choose a retractable banner stand for trade shows, lobbies and events you will repeat, because it sets up in about a minute, stores the graphic in its base and is more stable than an X-banner. Choose an X-banner for a light, low-cost one-time display, a tabletop display when you only have a 6 or 8 foot table, and a step-and-repeat backdrop when people will be photographed in front of it.",
    related: [
      { href: "/banner-printing-los-angeles", label: "Banner printing in Los Angeles" },
      { href: "/large-format-printing-los-angeles", label: "Large format printing in Los Angeles" },
      { href: "/guides/conference-printing-checklist-badges-programs-signage", label: "Guide: conference printing checklist" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size is a standard retractable banner?", a: "The most common retractable banner sizes are 33 x 79 inches and 39 x 79 inches, roughly the height of a standing person." },
      { q: "Is a retractable banner better than an X-banner?", a: "For repeated use, yes, because the retractable base is heavier, protects the graphic in transport and sets up faster, while an X-banner costs less and weighs less for one-off use." },
      { q: "Can retractable banners be used outdoors?", a: "Most retractable and X-banner stands are made for indoor use and will tip in wind, so outdoor displays usually call for a weighted sign frame, a fence banner or a banner hung with grommets." },
      { q: "What size is a step-and-repeat backdrop?", a: "Step-and-repeat backdrops are commonly 8 x 8 feet or 8 x 10 feet, which covers a group photo with room for logos above and beside the guests." },
      { q: "Where should the main message go on a banner stand?", a: "Put the logo and main message in the top third, above table and crowd height, and keep the bottom few inches free of important content because the base covers part of it." },
    ],
    body: `Event displays look similar in a catalog, but they behave very differently on a show floor, in a school lobby or at a red carpet. We print retractable stands, vinyl banners and step-and-repeat backdrops for LA events, and these are the four formats customers compare most, with the specs for each.
## What are the main types of event display?
The four most common event displays are the retractable banner stand, the X-banner, the tabletop display and the step-and-repeat backdrop. They differ in footprint, how the graphic is held and how often the hardware can be reused.
- Retractable banner stand: a graphic that rolls into a spring-loaded base and is held up by a pole, commonly 33 x 79 or 39 x 79 inches
- X-banner: a lightweight frame of crossed flexible rods that hooks into grommets at the four corners, commonly about 24 x 63 or 32 x 71 inches
- Tabletop display: a small retractable or pop-up stand that sits on a table, usually under 3 feet tall
- Step-and-repeat: a large backdrop, commonly 8 x 8 or 8 x 10 feet, printed with a repeating grid of logos
All four fit in a car, but only the retractable stand protects its own graphic in transport. That one detail drives most repeat buyers toward it.
## When is a retractable banner stand the right choice?
A retractable banner stand is the right choice for any display you will set up more than a few times. The graphic rolls into an aluminum base, so setup is pulling it up, clipping it to the pole and walking away, usually in about a minute.
- Best for: trade show booths, school and clinic lobbies, dealership showrooms, registration tables, recurring events
- Durability: the base protects the print between uses, and a carry case is standard
- Typical use: 33 x 79 inch or 39 x 79 inch graphic on curl-resistant banner film or polyester fabric
- Pros: fastest setup, stable base, compact for storage, looks finished at any distance
- Cons: more expensive hardware than an X-banner, and the graphic is not meant to be swapped often on basic stands
For a booth or lobby, two 33 inch stands side by side often look better than one wide stand, because they can split a message or flank a table.
## When does an X-banner make more sense?
An X-banner makes more sense when the budget is tight, the display is for one event, or the stand has to be carried a long way. The graphic has grommets in each corner and hooks onto a frame of flexible rods shaped like an X behind it.
- Best for: one-day events, school fairs, pop-ups, temporary promotions, backup signage
- Durability: the graphic is exposed during transport and storage, so it can crease or scuff
- Typical use: about 24 x 63 or 32 x 71 inch vinyl or fabric graphic
- Pros: lowest hardware cost, very light, easy to replace the print for a new campaign
- Cons: visible rods behind the graphic, tips over more easily in a crowded room, slower to assemble than a retractable
Roll an X-banner graphic printed side out and store it in a tube between uses, which keeps the corners from curling the next time it is hung.
## When should you use a tabletop display or a step-and-repeat?
Use a tabletop display when your only space is a 6 or 8 foot table, and a step-and-repeat when people will be photographed in front of your brand. They solve opposite problems: one fits a tight space, the other fills a wall.
- Tabletop best for: career fairs, school open houses, vendor tables, check-in desks
- Tabletop pros: fits in a tote, keeps the floor clear, puts the logo at eye level for seated or standing visitors
- Tabletop cons: small, so it carries a logo and one short message at most
- Step-and-repeat best for: galas, grand openings, fundraisers, award nights, sponsor walls
- Step-and-repeat specs: 8 x 8 or 8 x 10 feet on matte vinyl or fabric, with logos repeated in a staggered grid
- Step-and-repeat cons: needs a frame or stand and more floor space, and takes two people to set up
Choose a matte material for a step-and-repeat, because glossy vinyl bounces camera flash back and creates glare in photos.
## Which event display should you choose?
Choose by how often you will use it, where it stands and who will see it. A quick guide by use case:
- Trade show or recurring event: retractable banner stand, two if the booth is 10 feet wide
- Lobby, showroom or reception area: retractable banner stand
- One-day event or tight budget: X-banner
- Vendor table, career fair or check-in desk: tabletop display plus a printed table cover if you have one
- Photo moments, sponsors and red carpets: step-and-repeat backdrop
- Outdoor events, fences and sports fields: a 13 oz vinyl or mesh banner with grommets rather than a stand
Most stands are made for indoor floors. In an LA parking lot or courtyard, even a light breeze can tip a retractable or X-banner, so outdoor displays need a hung banner or a weighted sign frame instead.
## How should you design and set up a banner stand file?
Design a banner stand for viewing from about 10 feet away. Put the logo and main message in the top third, where it sits above table height and above the heads of a crowd, and keep body text to a few short lines.
- Bleed: add the bleed your stand requires, usually 0.125 to 1 inch, and check whether extra length is needed at the bottom to roll into the base
- Bottom zone: keep the bottom few inches free of logos and text, since the base covers part of the graphic
- Top: leave about 1 inch clear under the top rail
- Text size: a common rule of thumb is about 1 inch of letter height for every 10 feet of viewing distance
- Resolution: 100 to 150 DPI at full size is usually enough for a graphic viewed from several feet
- Color: CMYK, with logos supplied as vector files
We check every banner file against the stand template and send a proof showing what the base and rail will cover before printing.`,
  },
  {
    slug: "school-printing-checklist-front-office-classrooms-events",
    title: "What does a school need printed? A checklist for the front office, classrooms, enrollment and events",
    description: "A practical printing checklist for K-12 schools, colleges and learning centers: front office forms, enrollment packets, handbooks and catalogs, classroom posters, certificates, banners and event pieces, with sizes and paper specs.",
    date: '2026-11-26',
    keywords: ["printing for schools", "school printing services", "school printing checklist", "education printing Los Angeles", "school forms printing"],
    shortAnswer: "Most schools need five groups of printed materials: front office forms and stationery, enrollment and admissions pieces, handbooks and catalogs, classroom and campus signage, and event and recognition items such as programs, banners and certificates. Plan the large annual pieces over the summer, keep approved files ready for reprints, and order bilingual and large-print versions at the same time as the English originals.",
    related: [
      { href: "/education-printing-los-angeles", label: "Education printing in Los Angeles" },
      { href: "/guides/school-event-program-booklet-printing-guide", label: "Guide: school event and graduation programs" },
      { href: '/guides/certificate-and-diploma-printing-paper-size-foil-seals', label: 'Guide: printing certificates and diplomas' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What printed forms does a school front office use most?", a: "The most common are emergency contact cards, enrollment and registration forms, attendance and tardy slips, visitor sign-in sheets and carbonless incident or referral forms." },
      { q: "When should schools order back-to-school printing?", a: "Order handbooks, enrollment packets and signage in early summer, so proofs and corrections are finished well before the first day of school." },
      { q: "What paper should a student handbook use?", a: "Most handbooks are 5.5 x 8.5 or 8.5 x 11 inches on 60 to 80 lb text with a heavier cover, saddle stitched under about 48 pages or perfect bound above that." },
      { q: "Should school materials be printed in English and Spanish?", a: "Many Los Angeles schools print family-facing materials in English and Spanish, either as separate versions or side by side, and both can be proofed and printed in the same order." },
      { q: "What size are school certificates and diplomas?", a: "Certificates are most often 8.5 x 11 inches on heavy cover stock, and many schools add gold or silver foil or embossing for diplomas and awards." },
    ],
    body: `A school prints more than most offices its size, and most of it is due at the same few points in the year. We print course catalogs, handbooks, forms, certificates and signage for schools and learning centers across Los Angeles, and this is the checklist we use when planning a school year with a client.
## What does a school front office need printed?
A school front office mainly needs forms, stationery and visitor materials that are used every day and reordered often. These are the pieces that run out at the worst time, so they are worth keeping on a reorder list.
- Emergency contact cards: commonly 5 x 8 or 4 x 6 inches on card stock so they survive filing and handling
- Registration, enrollment and change-of-address forms: 8.5 x 11 inches, often two-sided
- Attendance, tardy and early-release slips: small pads, often 4.25 x 5.5 inches with 50 or 100 sheets per pad
- Incident, nurse visit and discipline referral forms: 2 or 3 part carbonless so the office, teacher and family each keep a copy
- Visitor badges and sign-in sheets: printed sheets or badge inserts with the school logo
- Letterhead, #10 envelopes and report card envelopes: matched to the school colors and logo
Carbonless forms are usually numbered and padded or booked, which makes it easy to track every copy that leaves the office.
## What should be printed for enrollment and admissions?
Enrollment and admissions materials need to explain the school quickly and look good enough to compete with other schools a family is considering. They are usually printed in larger runs ahead of open house and enrollment season.
- Admissions brochures: an 8.5 x 11 inch tri-fold or a 5.5 x 8.5 inch booklet on 100 lb gloss or matte text
- Enrollment packets: forms and information sheets collated into a 9 x 12 inch pocket folder
- Postcards and mailers: 6 x 9 or 6 x 11 inch postcards on 14 or 16 pt cover stock for open house invitations
- Open house signage: retractable banner stands, A-frame inserts and 18 x 24 inch coroplast yard signs
- Bilingual versions: English and Spanish editions proofed and printed together
Keep one design system across all of these, with the same logo, colors and fonts, so a family recognizes the school from the mailbox to the front gate.
## What handbooks, catalogs and course materials do schools print?
Schools usually print student and staff handbooks, course catalogs and program guides once a year, with smaller updates during the year. These are the longest documents a school produces, so the binding and page count matter.
- Student and parent handbooks: 5.5 x 8.5 or 8.5 x 11 inches, saddle stitched up to about 48 pages
- Course catalogs: 8.5 x 11 inches, perfect bound for longer catalogs, often 40 pages and up
- Staff handbooks and training materials: spiral or perfect bound, depending on whether they need to lie flat
- Curriculum packets and workbooks: 8.5 x 11 inches, often collated and stapled or coil bound
- Large-print versions: body text commonly set at 18 pt or larger for students and families who need it
For larger school clients we keep approved files on hand and run an annual reprint schedule, so next year's handbook starts from this year's corrected file instead of from scratch.
## What signage and classroom materials do schools need?
Schools need signage that guides visitors, sets expectations and lasts more than one semester. Indoor signs and posters are usually reprinted when rules or rooms change, while outdoor signs need weather-resistant materials.
- Classroom and hallway posters: 18 x 24 or 24 x 36 inches, laminated if they will be touched or taped often
- Wayfinding and room signs: foam board or PVC indoors, aluminum for long-term exterior use
- Fence and field banners: 13 oz vinyl, or mesh where wind moves through the fence
- Pickup and drop-off signs: 18 x 24 inch coroplast with H-stakes for temporary use
- Safety and evacuation maps: 8.5 x 11 or 11 x 17 inches, laminated and posted in every room
Before ordering, walk the campus with a list of every location and the size each sign needs. Measuring first prevents reprints when a frame or wall space turns out to be smaller than expected.
## What printing do school events and graduation require?
School events need programs, tickets, banners and recognition pieces, often all due in the same week in spring. Graduation is the busiest single date of the school print calendar.
- Event and graduation programs: 5.5 x 8.5 or 8.5 x 11 inch saddle-stitched booklets
- Tickets: numbered tickets on card stock, with a perforated stub if you need to tear and track entries
- Certificates and diplomas: 8.5 x 11 inches on heavy cover stock, often with gold or silver foil or embossing
- Banners and backdrops: vinyl banners for stages and gyms, and a step-and-repeat backdrop for photos
- Awards night and sports materials: programs, rosters, posters and yard signs for senior recognition
Confirm names against the official roster on every proof. Misspelled names on certificates and programs are the most common and most painful event printing mistake.
## When should a school plan and order its printing?
Plan school printing around three peaks: back to school, the start of the second semester and graduation. Ordering ahead of each peak leaves time for proofs, corrections and approvals from more than one person.
- Early summer: handbooks, enrollment packets, emergency cards, front office forms and new signage
- Late fall: second-semester updates, winter event programs and enrollment mailers for the next year
- Early spring: graduation programs, certificates, diplomas, senior banners and award night pieces
- All year: reorders of forms, envelopes, letterhead and visitor materials
Build a shared checklist with item, size, quantity, language versions and the date each piece is needed. Then send it with your quote request, so the whole year can be scheduled at once instead of piece by piece.`,
  },
  {
    slug: "tri-fold-vs-bi-fold-vs-z-fold-vs-gate-fold-brochures",
    title: "Tri-fold vs bi-fold vs Z-fold vs gate fold brochures: which fold should you choose?",
    description: "How tri-fold, bi-fold, Z-fold, gate fold and roll fold brochures compare on panel count, folded size, rack and envelope fit, and best use, with file setup specs for each.",
    date: '2026-11-24',
    keywords: ["tri-fold vs bi-fold brochure", "z-fold vs tri-fold", "brochure fold types", "gate fold brochure", "brochure printing Los Angeles"],
    shortAnswer: "Choose a tri-fold for rack cards, mailers and patient or guest information, because an 8.5 x 11 inch tri-fold folds to about 3.7 x 8.5 inches and fits a #10 envelope and a standard 4 x 9 inch rack pocket. Choose a bi-fold when you need larger pages, such as a menu or program, a Z-fold for step-by-step content, and a gate fold for a product or event reveal.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure printing in Los Angeles" },
      { href: "/guides/digital-vs-offset-printing-which-to-choose", label: "Guide: digital vs offset printing" },
      { href: "/guides/rack-cards-vs-brochures-vs-flyers", label: "Guide: rack cards vs brochures vs flyers" },
      { href: '/guides/pamphlet-vs-brochure-vs-booklet-which-to-print', label: 'Guide: pamphlet vs brochure vs booklet' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size is a tri-fold brochure when folded?", a: "An 8.5 x 11 inch tri-fold folds to about 3.7 x 8.5 inches, which fits a #10 envelope and a standard 4 x 9 inch brochure rack pocket." },
      { q: "How many panels does a tri-fold brochure have?", a: "A tri-fold has six panels, three on each side of the sheet, while a bi-fold has four panels." },
      { q: "Why is one panel of a tri-fold narrower?", a: "The panel that folds inside is made about 1/16 inch narrower so it can tuck in without buckling against the fold." },
      { q: "What paper is best for a folded brochure?", a: "100 lb gloss or matte text is the most common brochure stock, and heavier cover stocks need to be scored before folding so the fold does not crack." },
      { q: "Can a brochure be mailed without an envelope?", a: "Yes, as a self-mailer, but USPS rules require folded self-mailers to be closed with tabs or wafer seals, so plan the address panel and tab positions before design." },
    ],
    body: `The fold decides how a brochure opens, how much room each message gets and whether it fits a rack, an envelope or a table. We score and fold brochures in-house, and these are the folds customers ask us about most, with the sizes and specs for each.
## What are the main brochure fold types?
The five most common brochure folds are the tri-fold, bi-fold, Z-fold, gate fold and roll fold. Each starts as one flat sheet, usually 8.5 x 11, 8.5 x 14 or 11 x 17 inches, and the fold pattern sets the panel count and finished size.
- Tri-fold (letter fold): 6 panels, 8.5 x 11 folds to about 3.7 x 8.5 inches
- Bi-fold (half fold): 4 panels, 8.5 x 11 folds to 5.5 x 8.5 inches, 11 x 17 folds to 8.5 x 11 inches
- Z-fold (accordion): 6 panels of equal width, 8.5 x 11 folds to about 3.7 x 8.5 inches
- Gate fold: 2 outer panels that meet in the middle over a wide center panel, 11 x 17 folds to 8.5 x 11 inches
- Roll fold: 4 or more panels that roll inward, each slightly narrower than the last
The tri-fold and Z-fold finish at the same size, so the real choice between them is how the reader moves through the content, not how the piece fits in a rack.
## When is a tri-fold brochure the right choice?
A tri-fold is the right choice for most rack, counter and mail brochures, because it is compact, familiar and cheap to fold at any quantity. The front cover leads to one inside flap, then opens to a three-panel spread.
- Best for: patient education, service menus, hotel and visitor information, school and program overviews
- Durability: the tucked panel protects the inside spread in racks and bags
- Typical use: 8.5 x 11 inch sheet on 100 lb gloss or matte text
- Pros: fits a #10 envelope and a 4 x 9 inch rack pocket, easy to read in order, lowest folding cost
- Cons: narrow panels of about 3.7 inches limit large photos and tables
Because the inside flap is about 1/16 inch narrower than the other panels, a tri-fold file is not three equal columns. We adjust panel widths on our side and send a folding proof before printing.
## When should you choose a bi-fold brochure?
Choose a bi-fold when content needs wider pages, such as a menu, price list, event program or a product sheet with large photos. One fold in the middle creates four panels that read like a small booklet.
- Best for: menus, event and graduation programs, sales sheets, presentation folder inserts
- Durability: a single fold on heavier stock stands up well on tables and counters
- Typical use: 11 x 17 inch sheet folded to 8.5 x 11, or 8.5 x 11 folded to 5.5 x 8.5
- Pros: widest panels of any fold, simple layout, works on text or cover stock
- Cons: an 8.5 x 11 finished bi-fold does not fit a 4 x 9 inch rack or a #10 envelope
A 5.5 x 8.5 inch bi-fold fits an A9 envelope, which measures 5.75 x 8.75 inches. If you need more than four pages, a saddle-stitched booklet is usually the next step up.
## When does a Z-fold work better than a tri-fold?
A Z-fold works better than a tri-fold when the content reads in a sequence, such as steps, a timeline or a map. It folds back and forth like an accordion, so all six panels are the same width and the reader can pull it open to see one long side at once.
- Best for: process steps, before and after instructions, maps, timelines, inserts that ship with a product
- Durability: no tucked panel, so the edges are more exposed in racks
- Typical use: 8.5 x 11 inch sheet with three equal panels of about 3.67 inches per side
- Pros: equal panels make layout simple, a full side can be read as one continuous strip, opens quickly
- Cons: no protected inside spread, and the front and back covers sit on different sides of the sheet
Z-folds also work well for patient discharge or aftercare instructions, where staff want to point to each step in order.
## What are gate folds and roll folds best for?
Gate folds are best for reveals and roll folds are best for packing a lot of content into a small piece. Both cost more to fold than a tri-fold, so they are used when the format adds something.
- Gate fold best for: product launches, real estate listings, invitations, hotel and venue packages
- Gate fold specs: an 11 x 17 inch sheet with outer panels of about 4.25 inches and a center panel of 8.5 inches, finishing at 8.5 x 11 inches
- Roll fold best for: detailed price lists, menus of services, reference cards with many sections
- Roll fold specs: an 8.5 x 14 inch sheet folds into 4 panels, with each inward panel made about 1/16 to 1/8 inch narrower
- Cons for both: higher folding cost and more careful file setup
On a gate fold, the two outer panels are trimmed slightly short of the center so they meet without overlapping or buckling.
## Which brochure fold should you choose?
Choose the fold by where the brochure lives and how people read it. A quick guide by use case:
- Brochure rack, counter display or #10 envelope: tri-fold
- Steps, maps or a timeline: Z-fold
- Menu, program or large photos: bi-fold on 11 x 17 inch stock
- Product or event reveal: gate fold
- Many sections in a pocket-sized piece: roll fold
- Bilingual English and Spanish content: bi-fold for side-by-side text, or a tri-fold printed as two language versions
If you are unsure, a printed folding dummy is the fastest way to decide. Holding the folded piece shows where the cover, the first flap and the main message actually land.
## How should you set up a folded brochure file?
Set up a folded brochure as one flat file with 0.125 inch bleed on every edge and panel widths that match the fold, not equal thirds. Keep text and logos at least 0.125 inch from the trim and from every fold line, so nothing disappears into the crease.
- Bleed: 0.125 inch on all four sides, so an 8.5 x 11 inch tri-fold file is 8.75 x 11.25 inches
- Tri-fold panels: about 3.6875, 3.6875 and 3.625 inches, with the narrow panel tucking inside
- Images: 300 DPI at final size, in CMYK
- Paper: 100 lb gloss or matte text folds cleanly, while 80 lb and 100 lb cover need scoring first
- Grain: folds run parallel to the paper grain where possible, which reduces cracking on heavy ink coverage
If you send equal panels, we correct the widths and send a proof showing how the panels break before anything is printed.`,
  },
  {
    slug: "best-paper-weight-for-flyers-text-vs-cover-stock",
    title: "What paper weight should a flyer be? 70 lb text vs 100 lb text vs 100 lb cover vs 14 pt",
    description: "How flyer paper weights compare, from 70 lb uncoated text to 100 lb gloss text, 100 lb cover and 14 pt card, with thickness, best uses and a recommendation for handouts, mailers and counter cards.",
    date: '2026-11-24',
    keywords: ["best paper weight for flyers", "100 lb text vs 100 lb cover", "flyer paper stock", "text weight vs cover weight", "flyer printing Los Angeles"],
    shortAnswer: "For most handout flyers, 100 lb gloss or matte text is the best paper weight: it feels substantial, shows color well and still folds cleanly. Use 70 lb uncoated text for budget handouts that people may write on, and step up to 100 lb cover or 14 pt card for flyers that are mailed as postcards, stand on a counter or need to last for weeks.",
    related: [
      { href: "/flyer-printing-los-angeles", label: "Flyer printing in Los Angeles" },
      { href: "/guides/digital-vs-offset-printing-which-to-choose", label: "Guide: digital vs offset printing" },
      { href: "/guides/postcard-sizes-4x6-vs-5x7-vs-6x9-vs-6x11", label: "Guide: which postcard size to mail" },
      { href: "/guides/coated-vs-uncoated-paper-gloss-vs-matte-vs-uncoated", label: "Guide: coated vs uncoated paper" },
      { href: '/guides/flyer-sizes-8-5x11-vs-5-5x8-5-vs-4x6-vs-11x17', label: 'Guide: which flyer size to print' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is 100 lb text heavier than 80 lb cover?", a: "No. Text and cover weights are measured on different base sheet sizes, so 80 lb cover is thicker and stiffer than 100 lb text." },
      { q: "What is 100 lb text in GSM?", a: "100 lb text is about 148 GSM, while 100 lb cover is about 270 GSM." },
      { q: "Can I mail a flyer as a postcard?", a: "Only on card stock thick enough for USPS rules, which require pieces larger than 4.25 x 6 inches to be at least 0.009 inch thick, so use 100 lb cover or 14 pt rather than text weight paper." },
      { q: "Is gloss or matte better for flyers?", a: "Gloss makes photos and bright colors pop, while matte reduces glare and is easier to read and write on, so text-heavy flyers usually look better on matte." },
      { q: "What is the cheapest flyer paper?", a: "70 lb uncoated text printed on one side is the most economical flyer configuration." },
    ],
    body: `Paper weight is the spec most flyer buyers guess at, and it changes how the flyer feels, how it handles and whether it can be mailed. Our standard flyer stocks are 70 lb text, 100 lb gloss text, 100 lb matte text, 14 pt card and 100 lb cover. Here is how they compare.
## What do text weight and cover weight mean?
Text weight and cover weight are two separate scales, so the numbers cannot be compared directly. Paper weight in pounds is the weight of 500 sheets at a base size, and text paper uses a larger base sheet than cover paper. That is why 80 lb cover is thicker than 100 lb text, even though 80 is the smaller number.
- 70 lb text: about 104 GSM, similar to a heavy copy paper
- 100 lb text: about 148 GSM, a firm sheet that still folds easily
- 80 lb cover: about 216 GSM, a light card
- 100 lb cover: about 270 GSM and roughly 0.011 inch thick, a stiff card
- 14 pt card: about 0.014 inch thick, measured in points (thousandths of an inch)
GSM, grams per square meter, is the one scale that works across all papers, so it is the most reliable way to compare a quote that lists weights in different units.
## When is 70 lb text the right flyer paper?
70 lb text is the right flyer paper when you need a large quantity at the lowest cost and the flyer has a short life. It is usually uncoated, so it feels like good office paper.
- Best for: event handouts, inserts, menus for delivery bags, internal notices, school take-home flyers
- Durability: creases easily and softens with handling, fine for a few days of use
- Typical use: 8.5 x 11 or 5.5 x 8.5 inches, printed one or both sides
- Pros: lowest cost, easy to write on, light to carry and mail inside an envelope
- Cons: some show-through when printed on both sides, colors look softer than on coated stock
For a school or community flyer that goes home in a backpack, 70 lb text is usually all you need.
## Why is 100 lb text the most popular flyer weight?
100 lb gloss or matte text is the most popular flyer weight because it balances feel, color and cost. It is noticeably heavier than copy paper, the coating makes photos and brand colors sharp, and it still folds cleanly into a half fold or tri-fold.
- Best for: promotional flyers, sales sheets, open house and grand opening handouts, price lists
- Durability: holds up through handling for a few weeks, resists curling
- Typical use: 8.5 x 11 inches full color both sides, or 11 x 17 inches folded
- Pros: professional feel, strong color on gloss, low glare and writable surface on matte
- Cons: too thin to mail as a postcard or to stand on its own
Gloss suits photo-heavy flyers. Matte is better for text-heavy pieces, menus and anything people will read under bright lights.
## When should a flyer be printed on 100 lb cover or 14 pt card?
Print a flyer on 100 lb cover or 14 pt card when it must stand up, be mailed without an envelope or last for weeks. At this weight the piece behaves like a card, not a sheet of paper.
- Best for: postcards and direct mail, counter cards, rack cards, door hangers, event cards people keep
- Durability: high, it resists bending and creasing in bags and mailboxes
- Typical use: 4 x 6, 5 x 7 or 6 x 9 inch mailers, 4 x 9 inch rack cards, 4.25 x 11 inch door hangers
- Pros: premium feel, meets USPS minimum thickness for postcard and letter mail, stands upright in holders
- Cons: costs more per piece, and folding requires scoring first to prevent cracking
USPS requires mail pieces larger than 4.25 x 6 inches to be at least 0.009 inch thick, so 100 lb cover and 14 pt are safe choices for 5 x 7 and 6 x 9 inch mailers.
## Which flyer paper weight should you choose?
Choose the lightest stock that survives how the flyer will be used. A quick guide by use case:
- Large handout runs, short life, lowest cost: 70 lb uncoated text
- Promotional flyers and sales sheets: 100 lb gloss text
- Text-heavy flyers, menus, anything read under lights: 100 lb matte text
- Folded flyers and small brochures: 100 lb text
- Postcards, door hangers and mailers without envelopes: 14 pt card or 100 lb cover
- Rack cards and counter display: 14 pt card
If you are comparing two stocks, ask for both on the quote. The price difference on a few hundred flyers is often small, and the heavier stock can change how long people keep the piece.
## How should you set up a flyer file for printing?
Set up a flyer file at the finished size plus 0.125 inch bleed on each edge, with images at 300 DPI and colors in CMYK. An 8.5 x 11 inch flyer file should be 8.75 x 11.25 inches, and a 4 x 6 inch postcard file should be 4.25 x 6.25 inches.
- Safe zone: keep text and logos at least 0.125 inch inside the trim line
- Images: 300 DPI at the size they print, not just at the size they appear on screen
- Color: CMYK for full color, with brand colors checked against a printed proof
- Mailers: leave the USPS address and indicia area clear of artwork on the back
- Fonts: embed or outline fonts in the final PDF
Send a PDF and tell us the stock you want, then check the proof for trim, color and spelling before approving it.`,
  },
  {
    slug: "hotel-printing-checklist-front-desk-rooms-events",
    title: "What does a hotel need printed? A checklist for the front desk, guest rooms, dining and events",
    description: "A practical hotel printing checklist: key card sleeves, registration cards, in-room directories, door hangers, room service menus, valet tickets, event signage and back-of-house forms, with common sizes and stocks.",
    date: '2026-11-24',
    updated: '2027-01-01',
    keywords: ["hotel printing checklist", "hotel printed materials", "key card sleeves printing", "hotel collateral printing", "hospitality printing Los Angeles", "hotel welcome guide printing", "hotel guest directory printing", "hotel compendium"],
    shortAnswer: "Most hotels need printed pieces in five areas: the front desk (key card sleeves, registration cards), guest rooms (welcome guides and directories, door hangers, room service menus, tent cards), dining (menus, table tents), meetings and events (banners, signage, programs) and back of house (numbered valet tickets and carbonless work orders). Print the high-turnover items in larger runs and keep anything with prices or hours on short, easy-to-reprint runs.",
    related: [
      { href: "/hospitality-printing-los-angeles", label: "Restaurant and hospitality printing in Los Angeles" },
      { href: "/guides/laminated-vs-synthetic-vs-paper-restaurant-menus", label: "Guide: laminated vs synthetic vs paper menus" },
      { href: "/guides/padded-vs-booked-vs-snap-set-carbonless-forms", label: "Guide: carbonless form formats" },
      { href: "/guides/saddle-stitch-vs-perfect-binding-vs-spiral-vs-wire-o", label: "Guide: booklet binding for guest directories" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size is a hotel key card sleeve?", a: "Key card sleeves are built to hold a standard 3.375 x 2.125 inch card, so the folded sleeve is usually about 2.5 x 3.5 inches." },
      { q: "What size is a hotel door hanger?", a: "Common door hanger sizes are 3.5 x 8.5 inches and 4.25 x 11 inches, die-cut from card stock with a hole that fits a standard door handle." },
      { q: "Should hotel menus be laminated?", a: "Room service and pool menus that get handled or wiped often last longer laminated or on synthetic paper, while menus that change often are cheaper on coated card stock reprinted as needed." },
      { q: "Why are valet tickets numbered?", a: "Matching numbers on the guest stub, the key tag and the hotel copy make each car traceable, so valet tickets are printed in sequence on multi-part or perforated stock." },
      { q: "What size should a hotel welcome guide be?", a: "Most hotel welcome guides are 5.5 x 8.5 or 8.5 x 11 inch saddle-stitched booklets of 8 to 24 pages, or 8.5 x 11 inch inserts in a branded binder." },
      { q: "How do you keep a printed guest directory up to date?", a: "Keep hours, prices and Wi-Fi details on a separate insert or behind a QR code, and print a small version date on the back cover so staff can spot old copies." },
      { q: "Can hotel print materials be bilingual?", a: "Yes. Directories, menus and signage are often set in English and Spanish, either side by side or as separate language versions." },
    ],
    body: `A hotel touches guests with print at almost every step, from the key card sleeve at check-in to the menu on the nightstand and the signs outside the ballroom. We print menus, collateral, signage and forms for LA hospitality clients, and this checklist covers what most properties need, grouped by where it is used.
## What does a hotel front desk need printed?
The front desk needs print that speeds up check-in and keeps every guest's details organized. These are high-turnover items, so they are worth ordering in larger runs once the design is final.
- Key card sleeves: hold a standard 3.375 x 2.125 inch key card, folded to about 2.5 x 3.5 inches, with room number and Wi-Fi fields on the inside
- Registration cards: 4 x 6 or 5.5 x 8.5 inches, often on writable uncoated stock
- Folio and receipt envelopes: #10 or 6 x 9 inch envelopes with the hotel logo
- Business cards for managers and sales staff
- Letterhead and envelopes for confirmations and group contracts
- Welcome cards and local area maps
Choose an uncoated or matte stock for anything staff or guests write on, because ballpoint ink smears on gloss. Keep Wi-Fi names, passwords and checkout times off the printed sleeve if they change often, and leave a blank field to fill in instead.
## What printed materials go in a hotel room?
A guest room usually needs a directory, door hangers, a room service menu and a few tent cards. These pieces sit in the room for months, so durability matters more than on front desk items.
- Guest services directory: a bi-fold, saddle-stitched booklet or binder inserts, commonly 5.5 x 8.5 or 8.5 x 11 inches
- Door hangers: 3.5 x 8.5 or 4.25 x 11 inches on 14 pt card or thicker, often with privacy on one side and a service request on the other
- Room service menu: card stock, laminated or synthetic paper, sized to sit on a desk or nightstand
- Tent cards: linen and towel reuse, amenities, breakfast hours, about 4 x 6 inches folded
- Notepads: 4 x 6 or 5.5 x 8.5 inch pads of 50 sheets
- Emergency evacuation maps: posted inside the room door, following your fire safety plan
Laminated and synthetic stocks survive cleaning sprays. Our menu guide compares them in detail, and the next section covers the guest directory itself.
## How should you print a hotel welcome guide or guest directory?
Print a hotel welcome guide as a saddle-stitched booklet when the content is stable and as binder inserts when pages change often. A booklet is usually 5.5 x 8.5 or 8.5 x 11 inches, 8 to 24 pages in multiples of 4, with 80 lb or 100 lb gloss or matte text inside and an 80 lb to 100 lb cover, laminated or soft-touch if it lives on a desk for a year. A binder or leather-look compendium with 8.5 x 11 inch inserts lets each department replace its own page. Organize the guide in the order guests ask: welcome letter, Wi-Fi and checkout, dining and room service, amenities and hours, housekeeping, local area and transport, and emergency information. Keep anything that changes, such as hours, prices and the Wi-Fi password, on a single insert or behind a QR code that opens a web page you can edit. Print a version date in small type on the back cover, and plan English and Spanish editions as separate guides rather than doubling every page.
## What does hotel dining and the bar need printed?
Hotel restaurants, bars and pool areas need menus and table pieces that can change with the season without wasting a large print run. The right stock depends on how often each piece is handled and wiped.
- Dining menus: single-page card menus, bi-folds or inserts for menu covers
- Bar and pool menus: synthetic or laminated, because they get wet
- Table tents: specials, happy hour and events, about 4 x 6 inches folded
- Wine lists and dessert cards: short runs on premium uncoated or cotton stock
- Stickers and labels for grab-and-go items
- Gift certificates for the restaurant or spa
Print items with prices in smaller quantities so a price change does not leave you with boxes of outdated menus. Permanent pieces, such as the menu cover or the table tent design, can be printed in larger runs.
## What do hotel meetings and events need printed?
Meetings, weddings and conferences need signage that guides guests and print that carries the event brand. Most of it is printed per event, so fast, accurate reprints matter more than large runs.
- Directional and welcome signs: 18 x 24 or 24 x 36 inches on foam board or PVC for easels
- Banners: 13 oz vinyl with grommets for walls, or retractable banner stands for registration tables
- Event programs and agendas: 5.5 x 8.5 inch bi-folds or saddle-stitched booklets
- Name badges and table numbers
- Meeting space brochures and wedding package folders for the sales team
- Floor plans and capacity sheets for planners
Foam board is light and inexpensive for single-event signs, while PVC holds up when the same signs are reused. Our sign materials guide compares the options side by side.
## What forms does the back of house need?
The back of house needs forms that create a record and travel between departments. Carbonless forms are the standard, because each copy goes to a different person without a printer or a screen.
- Valet tickets: numbered in sequence, with a guest stub, a key tag and a hotel copy, often on perforated card stock
- Maintenance work orders: 2 or 3 part carbonless, so engineering, the front desk and the requester each keep a copy
- Housekeeping checklists and room status sheets, padded in 50 sheets
- Lost and found tags and logs
- Banquet event orders and delivery receipts
- Incident and inspection reports
Number every form that needs to be accounted for. Booked forms keep a copy behind in the book, which is useful for valet and lost and found records.
## How should a hotel organize reorders?
Organize hotel printing by keeping one master list of every printed item with its size, stock, quantity and file version. That list turns reorders into a quick approval instead of a design project each time.
- Group items by department so each manager knows what they own
- Note which pieces include prices, hours or Wi-Fi details that change
- Set a reorder point, such as when a box of key card sleeves drops to one month of use
- Keep final print-ready PDFs in one shared folder, named by item and date
- Review all pieces when the brand, rates or amenities change
With free pickup and delivery across Los Angeles, small and frequent reprints stay practical for busy properties.`,
  },
  {
    slug: "print-ready-file-setup-bleed-safe-zone-300-dpi-cmyk",
    title: "How do you set up a print-ready file? Bleed, safe zone, 300 DPI, CMYK and fonts",
    description: "A plain checklist for print-ready files: 0.125 inch bleed, safe zones, 300 DPI images, CMYK and rich black, fonts, PDF export settings, and the extra rules for folded pieces and large format banners.",
    date: '2026-11-24',
    keywords: ["print ready file setup", "how to add bleed for printing", "300 dpi for print", "CMYK vs RGB for printing", "print ready PDF checklist"],
    shortAnswer: "A print-ready file is a PDF at the finished size plus 0.125 inch of bleed on every edge, with text kept at least 0.125 inch inside the trim, images at 300 DPI at the size they print, colors in CMYK and every font embedded or outlined. Large format banners and signs are the exception: they print well at 100 to 150 DPI at full size because they are viewed from a distance.",
    related: [
      { href: "/services", label: "All printing services" },
      { href: "/large-format-printing-los-angeles", label: "Large format printing in Los Angeles" },
      { href: "/guides/tri-fold-vs-bi-fold-vs-z-fold-vs-gate-fold-brochures", label: "Guide: brochure fold types" },
      { href: "/guides/pdf-vs-ai-vs-eps-vs-png-vs-jpg-best-file-format-for-printing", label: "Guide: which file format to send a printer" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "How much bleed do I need for printing?", a: "Add 0.125 inch of bleed to every edge, so an 8.5 x 11 inch flyer file is 8.75 x 11.25 inches." },
      { q: "Is 72 DPI good enough for print?", a: "No. A 72 DPI web image prints soft and pixelated on paper, so photos for flyers, brochures and cards should be 300 DPI at the size they print." },
      { q: "Should I send RGB or CMYK files?", a: "Send CMYK for printed pieces, because RGB colors are converted on press and bright screen colors such as vivid blues and greens can shift." },
      { q: "What is rich black?", a: "Rich black adds cyan, magenta and yellow under 100 percent black, such as 60 C, 40 M, 40 Y, 100 K, to make large black areas deeper, while small text should stay 100 percent black only." },
      { q: "What if my file is not print-ready?", a: "Send what you have and tell us the finished size; missing bleed, low-resolution images and font problems can usually be fixed, and the proof shows the result before printing." },
    ],
    body: `Most print delays start with the file, not the press. A missing bleed, a low-resolution logo or an RGB color can mean white slivers on the edge, blurry images or a brand color that looks wrong. This checklist covers what a printer needs, with exact measurements, so your file prints the way it looks on screen.
## What makes a file print-ready?
A file is print-ready when it can go to press without anyone changing it. In practice that means six things are correct: size, bleed, safe zone, image resolution, color mode and fonts.
- Size: the document is built at the finished trim size, such as 3.5 x 2 inches for a business card or 8.5 x 11 inches for a flyer
- Bleed: artwork that touches the edge extends 0.125 inch past the trim on every side
- Safe zone: text, logos and key details sit at least 0.125 inch inside the trim
- Resolution: photos and raster images are 300 DPI at the printed size
- Color: CMYK for full color work, with any Pantone spot colors named correctly
- Fonts: embedded in the PDF or converted to outlines
Export a PDF, ideally PDF/X-1a or PDF/X-4, with crop marks and bleed included. Those presets lock in most of these settings for you.
## How do bleed and safe zones work?
Bleed is extra artwork past the edge that gets trimmed off, and the safe zone is a margin inside the edge where nothing important should sit. Both exist because cutting a stack of paper is accurate to a small tolerance, not to the exact hairline.
- Bleed: 0.125 inch on every edge. A 3.5 x 2 inch card file is 3.75 x 2.25 inches, and a 4 x 6 inch postcard file is 4.25 x 6.25 inches
- Safe zone: keep text at least 0.125 inch inside the trim, and 0.25 inch is safer for small pieces
- Borders: avoid thin borders close to the edge, because any shift in the cut makes them look uneven; keep borders at least 0.25 inch wide or leave them out
- Backgrounds and photos: extend them fully into the bleed, never stop them at the trim line
Without bleed, a background that stops exactly at the edge can leave a thin white line when the sheet is trimmed.
## What resolution do images need for printing?
Images need 300 DPI at the size they will print for anything held in the hand, such as cards, flyers, brochures and forms. DPI is measured at the final size, so enlarging a 300 DPI photo to twice its size cuts it to 150 DPI.
- Small format print: 300 DPI at final size
- Posters up to about 24 x 36 inches: 150 to 300 DPI at final size
- Banners and large format signs: 100 to 150 DPI at full size is usually enough, because they are seen from several feet away
- Logos: vector files such as AI, EPS, SVG or a vector PDF print sharp at any size
- Web images: usually 72 DPI and too small, so avoid images saved from a website or social media
To check, divide the image's pixel width by the printed width in inches. A 1,050 pixel wide image printed 3.5 inches wide is exactly 300 DPI.
## Should print files be CMYK or RGB?
Print files should be CMYK, because presses print with cyan, magenta, yellow and black inks, not the red, green and blue light of a screen. RGB files are converted during printing, and some bright screen colors cannot be matched in ink.
- Convert to CMYK in your design software and review the colors before exporting
- Vivid RGB blues, greens and oranges are the colors most likely to shift
- Large black backgrounds: use rich black, such as 60 C, 40 M, 40 Y, 100 K, for a deep black
- Small text and fine lines: use 100 percent black only, so they stay sharp
- Brand colors: specify the Pantone number if exact matching matters
Screens are brighter than paper, so a printed proof is the only reliable way to judge color.
## How should fonts and text be handled?
Fonts must be embedded in the PDF or converted to outlines, or the printer's system may substitute a different font. A missing font can reflow text, break lines or drop special characters.
- Embed all fonts when exporting the PDF, which PDF/X presets do automatically
- Outline fonts in logos and headlines if you are sending an AI or EPS file
- Minimum text size: about 6 to 7 pt for legible small print, larger for reversed white text on a dark background
- Minimum line weight: 0.25 pt, since thinner lines can break up in print
- Spell check names, phone numbers, addresses and URLs on the proof, because they are the most common errors
Bilingual English and Spanish layouts need extra room, since Spanish text often runs longer than the English.
## What extra rules apply to folded pieces and banners?
Folded pieces and large format jobs each have their own setup rules on top of the basics. Planning them in the file avoids reprints.
- Tri-fold brochures: the tucked panel is about 1/16 inch narrower, so panels are not equal thirds
- Folds: keep text at least 0.125 inch away from every fold line
- Saddle-stitched booklets: page counts must be a multiple of 4, and inner pages shift outward slightly, so keep margins generous
- Banners: keep text and logos 1 to 2 inches in from the edge, clear of hems and grommets
- Carbonless forms: leave enough writing space in each field, and keep numbering areas clear
Send your PDF with the finished size and any fold or finishing notes, and review the proof carefully before approving it.`,
  },
  {
    slug: "padded-vs-booked-vs-snap-set-carbonless-forms",
    title: "Padded vs booked vs snap-set carbonless forms: which format should you order?",
    description: "How padded, booked, snap-set and loose carbonless forms differ, what each format is best for, and how to pick the right one for invoices, work orders, receipts and patient forms.",
    date: '2026-11-21',
    keywords: ["padded vs booked carbonless forms", "carbonless form books", "snap-set forms", "NCR form pads", "carbonless forms Los Angeles"],
    shortAnswer: "Order booked forms when a copy must stay behind as a permanent record, such as field receipts or delivery tickets. Order padded forms for counter or desk use where every copy of the set leaves the pad. Order snap-sets when one person fills out the form and the copies are split between departments right away.",
    related: [
      { href: "/carbonless-forms-printing-los-angeles", label: "Carbonless form printing in Los Angeles" },
      { href: "/automotive-printing-los-angeles", label: "Automotive printing in Los Angeles" },
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing in Los Angeles" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "How many sets come in a carbonless pad or book?", a: "Pads and books are most often made in 25 or 50 sets each, and 50 is the usual choice for forms used every day." },
      { q: "Why does my writing show up on the next set in a pad?", a: "Carbonless coating reacts to pressure, so writing on a set while it sits on the pad marks the set below; tear the set off first or slide a writing shield under it." },
      { q: "Can booked forms be numbered?", a: "Yes. Booked forms are almost always numbered in sequence across every book, so a missing receipt or ticket is easy to spot." },
      { q: "Can I run carbonless forms through my office laser printer?", a: "Only if they are made on laser-compatible carbonless stock and supplied as loose collated sets, because padding glue and book bindings will not feed through a printer." },
      { q: "Which format is cheapest?", a: "Padded and loose sets cost the least to finish, while books add a cover and binding step, so they cost a little more per set." },
    ],
    body: `Once you know how many parts your form needs, the next question is how the sets should be put together. The same 3-part invoice can arrive as a glued pad, a bound book, a snap-apart unit set or a box of loose sets, and each format changes how your staff fill it out and what record stays behind.
## What are the main carbonless form formats?
Carbonless forms come in four common formats: padded, booked, snap-set and loose. All four use the same coated paper, where pressure from a pen on the top sheet transfers to the sheets below, so the difference is only in how the sets are held together.
- Padded: sets stacked and glued along one edge, usually the top, with a chipboard backer. You tear off one complete set at a time.
- Booked: sets bound into a book with a cover, usually 25 or 50 sets per book. The top copies tear out on a perforation and the last copy stays in the book.
- Snap-set (also called a unit set): every part of a single set is joined at a narrow perforated stub, so the whole set snaps apart in one pull.
- Loose: individual collated sets in a box, with no glue or binding, often used with laser-compatible carbonless stock.
Each format suits a different workflow, so start with where and how the form gets filled out.
## When are padded carbonless forms the right choice?
Padded forms are the right choice when the form is filled out at a counter or desk and every copy of the set leaves the pad. A typical pad holds 50 sets glued at the top edge, with a chipboard back so it stands up to handling.
- Best for: front desk forms, order forms, internal requests, referral slips
- Durability: good on a desk, less sturdy in a truck or clipboard bag
- Typical use: 2-part order forms at 5.5 x 8.5 inches, office requests at 8.5 x 11 inches
- Pros: lowest finishing cost, easy to tear off a full set, simple to reorder
- Cons: no cover, so writing on a set while it is still on the pad marks the set below unless you tear it off first or use a writing shield
Padded forms work well when the office keeps its copy in a file rather than in the pad itself.
## When should you order booked carbonless forms?
Booked forms are the better choice when a copy must stay behind as a permanent, numbered record. The book has a wraparound cover that folds under the current set as a writing shield, so pressure does not mark the sets below.
- Best for: receipts, delivery tickets, field service tickets, cash logs, parking or valet tickets
- Durability: high, because the cover protects the sets in a vehicle, bag or toolbox
- Typical use: 2-part or 3-part receipts at 5.5 x 8.5 inches or smaller, 25 or 50 sets per book
- Pros: the last copy never leaves the book, sequential numbering shows any gaps, easy to audit
- Cons: costs a little more per set than pads, and the book takes more space to store
If a manager ever needs to check every ticket written in a week, booked forms make that a five-minute job.
## What are snap-set forms and who uses them?
Snap-sets are single sets where every part is attached to a narrow perforated stub, usually about half an inch to one inch wide, along the top or side edge. After the form is filled out, one pull on the stub separates all of the copies at once.
- Best for: forms one person completes and then splits between departments immediately
- Durability: each set is self-contained, so sets travel well in a folder or a tray
- Typical use: 3-part or 4-part work orders, purchase orders, inspection forms and repair orders at 8.5 x 11 inches
- Pros: fast to separate, keeps all parts aligned while writing, no pad to manage
- Cons: the stub is waste paper, and loose snap-sets need a clipboard or a hard surface under them
Snap-sets are common in service departments where the customer, office and technician each walk away with a different color copy.
## When do loose carbonless sets make sense?
Loose sets make sense when you want to fill in the form with a computer printer instead of a pen. The sheets are supplied collated in order, without glue or binding, and a laser printer prints the data on each sheet of the set in turn, so every part carries the typed information while signatures still transfer by pressure.
- Best for: forms that are typed or printed from software, such as invoices or bills of lading
- Durability: lowest as delivered, since nothing holds the sets together
- Typical use: 2-part or 3-part 8.5 x 11 inch forms printed on a laser printer
- Pros: no handwriting needed, works with existing software
- Cons: the stock must be laser-compatible carbonless, and your software has to print the page once for every part in the set
Ask before ordering, because not every carbonless paper is rated for laser printers. Older pin-fed continuous forms for dot matrix printers still exist, but most offices have moved on from them.
## Which carbonless format should you choose?
Choose the format based on who keeps the last copy and where the form gets filled out. A simple rule we use with customers:
- The record must stay with the person writing it: booked forms
- Every copy leaves the desk with someone: padded forms
- One person fills it out, then copies go to three places: snap-sets
- The form is filled in by software: loose laser-compatible sets
Two details apply to every format. First, add sequential numbering in red or black if you ever need to trace a set, and continue the numbers from your last order. Second, keep the most-used fields near the top of the layout, since writing transfers most clearly to lower parts when it is pressed on a firm surface. If you are still deciding how many copies you need, our guide to 2, 3 and 4-part forms covers the part count and standard paper colors.`,
  },
  {
    slug: "hipaa-print-vendor-business-associate-agreement",
    title: "Does your print vendor need a HIPAA business associate agreement?",
    description: "When a printer counts as a HIPAA business associate, which print jobs involve protected health information, and what to ask about BAAs, file transfer, spoilage and mail design.",
    date: '2026-11-21',
    keywords: ["HIPAA compliant printing", "print vendor business associate agreement", "HIPAA printing patient statements", "medical forms printing Los Angeles", "BAA for printing company"],
    shortAnswer: "Only when the printer will see protected health information. Printing blank intake forms, consent forms, appointment cards or brochures involves no patient data, so no business associate agreement is needed. Printing anything that pairs a patient's name with health or billing details, such as statements, reminders or personalized letters, makes the printer a business associate, and a signed BAA should be in place before any file is sent.",
    related: [
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing in Los Angeles" },
      { href: "/guides/dental-office-printed-forms-checklist", label: "Guide: dental office printing checklist" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is a printer a business associate under HIPAA?", a: "A printer is a business associate only when it creates, receives or handles protected health information for a covered entity, such as printing patient statements or personalized letters." },
      { q: "Do I need a BAA to print blank patient intake forms?", a: "No. Blank forms contain no patient information, so printing them does not involve protected health information." },
      { q: "Does the Postal Service need a BAA to carry patient mail?", a: "No. Carriers like the USPS that only transport information fall under what HHS calls the conduit exception, but the printer that prints and inserts the mail is not a conduit." },
      { q: "Can I email a spreadsheet of patient data to a printer?", a: "Send patient data only through an encrypted transfer method agreed in advance, such as a secure portal or SFTP, and never as a regular email attachment." },
      { q: "Does Artistic Printing sign BAAs?", a: "Yes. We offer a business associate agreement on request before any work that involves patient information begins." },
    ],
    body: `Practice managers ask us this question often, usually right after a compliance review. The answer depends on one thing: whether the print job contains protected health information. This guide explains where the line sits and what to ask any printer before patient data leaves your office. It is general information, so confirm the details with your own compliance officer or counsel.
## When does a printer become a HIPAA business associate?
A printer becomes a business associate when it creates, receives, maintains or transmits protected health information on behalf of a covered entity, such as a medical practice, dental office, hospital or health plan. Protected health information, or PHI, is health, treatment or payment information that can be tied to a specific person. A name and address alone on a generic mailer is a gray area, but a name paired with an account balance, a visit date, a provider or a diagnosis is clearly PHI. Once a printer handles that kind of data, HIPAA expects the practice to have a signed business associate agreement, or BAA, with the printer before the work starts. The agreement makes the printer responsible for protecting the data, reporting any breach and passing the same obligations to any subcontractor. Printing that never touches patient data, which is most of what a practice orders, does not create a business associate relationship at all.
## Which print jobs involve protected health information?
Jobs that merge patient data into each printed piece involve PHI, while jobs printed the same for everyone do not. A quick way to sort your print list:
- Involves PHI: patient statements and invoices, appointment reminder postcards or letters with names, recall notices, lab or test result letters, personalized welcome letters, collection letters
- No PHI: blank intake and medical history forms, consent forms, HIPAA notice of privacy practices handouts, appointment cards, referral pads, brochures, signage, business cards, letterhead and envelopes
The second list makes up the bulk of most practice print budgets, and those jobs can be ordered like any other commercial printing. Only the first list needs a BAA, secure file handling and the controls described below. If you are unsure about a specific job, ask whether the printer will ever see a patient's name next to anything about their care or their bill. If the answer is yes, treat it as PHI.
## What should a business associate agreement with a printer cover?
A BAA with a printer should spell out what data the printer may use, how it is protected and what happens if something goes wrong. Look for these points:
- Permitted use: the printer may use the data only to produce and mail the job you ordered
- Safeguards: administrative, physical and technical protections for files and printed pieces
- Breach reporting: how quickly the printer must tell you about a suspected breach
- Subcontractors: any mail house or partner that handles the data must agree to the same terms
- Return or destruction: what happens to data files and printed spoilage when the job is done
- Termination: your right to end the agreement if the terms are not met
Many practices use their own BAA template, and a printer that handles patient data regularly should be ready to review and sign it. We offer a BAA on request before any work begins.
## How should you send patient data files to a printer?
Send patient data only through an encrypted channel agreed in advance, never as a regular email attachment. Common options are a secure upload portal, SFTP or an encrypted file-sharing link with access limited to named people at the shop. Apply the minimum necessary standard, too: export only the fields the job needs. A statement run usually needs name, mailing address, account number, statement date, balance due and the line items, not a full chart or Social Security number. Use a consistent file format such as CSV or Excel with one row per patient and clear column headers, and send a short layout note that maps each field to where it prints. After the job mails, agree on how long the printer keeps the data file, usually just long enough to handle reprints, and confirm that it is deleted afterward.
## What happens to misprints and spoilage?
Every press run creates spoilage, meaning setup sheets, misfeeds and pieces pulled for quality checks, and any of those can carry patient data. Ask the printer how printed spoilage is stored during the job and how it is destroyed after. Cross-cut shredding or a bonded shredding service is the usual answer. Also ask who in the shop can see the job: access should be limited to the people producing it. Proofs deserve the same care. A live-data proof for a statement run should show only a handful of records, and it should come through the same secure channel as the data file rather than through ordinary email. These questions take two minutes to ask and say a lot about whether a printer has done this kind of work before.
## How can the mail piece itself protect patient privacy?
Design the envelope and the mail piece so nothing about a patient's care shows from the outside. Only the name and mailing address should be visible through the window of a #10 double-window envelope, so test the fold to make sure no balance, account detail or service description slides into view. Keep the return address simple: many practices print the practice or billing office name rather than a specialty that would hint at a condition. Postcards are open mail, so use them only for messages with no health details, such as a general reminder to call the office. For statement runs, presort and mail them from one secure location rather than handing stacks to multiple people. If you are planning a statement or reminder program, our guide to statement printing and mailing walks through formats, envelopes and postal steps.`,
  },
  {
    slug: "statement-printing-and-mailing-how-it-works",
    title: "How does statement printing and mailing work?",
    description: "A step-by-step look at statement printing and mailing: data files, statement layout, remittance stubs, double-window envelopes, CASS and NCOA address checks, presort and mail drop.",
    date: '2026-11-21',
    updated: '2026-12-29',
    keywords: ["statement printing and mailing", "statement insert printing", "print and mail statements", "outsource statement printing", "statement printing services Los Angeles", "patient statement printing", "invoice printing and mailing", "remittance stub printing"],
    shortAnswer: "You send a data file or print-ready statements, the printer merges each record onto your statement layout, prints and folds every page, inserts it with a return envelope into a #10 double-window envelope, checks and presorts the addresses for postal discounts, and drops the mail at the post office. Most monthly statement runs follow the same steps every cycle once the template is approved.",
    related: [
      { href: "/automotive-printing-los-angeles", label: "Automotive printing in Los Angeles" },
      { href: "/healthcare-printing-los-angeles", label: "Healthcare printing in Los Angeles" },
      { href: "/guides/hipaa-print-vendor-business-associate-agreement", label: "Guide: HIPAA and your print vendor" },
      { href: "/guides/envelope-sizes-10-vs-9-vs-6x9-vs-9x12", label: "Guide: #10 vs #9 vs 6x9 vs 9x12 envelopes" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What size should a statement insert be?", a: "Most statement inserts are about 3.5 x 8.5 inches, small enough to slide into a #10 envelope alongside a tri-folded statement and a #9 return envelope without catching on the windows." },
      { q: "Is it cheaper to print statements in-house or outsource them?", a: "For a few dozen statements a month in-house printing is usually simpler, while runs of several hundred or more often cost less to outsource once staff time, envelopes and presort postage savings are counted." },
      { q: "What file do I need to send for statement printing?", a: "Most runs start from a CSV or Excel export with one row per account, or from a PDF where each statement is already laid out as its own page." },
      { q: "What size envelope do statements go in?", a: "Most statements are 8.5 x 11 inch pages tri-folded into a #10 double-window envelope that measures 4.125 x 9.5 inches, with a #9 return envelope inside." },
      { q: "How many pieces do I need for presort postage?", a: "USPS requires at least 500 pieces in a mailing to qualify for presorted First-Class Mail prices." },
      { q: "What is a remittance stub?", a: "It is the perforated bottom section of a statement that the customer tears off and mails back with payment, usually about 3.5 inches tall so it fits a #9 return envelope." },
      { q: "Can patient statements be printed and mailed this way?", a: "Yes, but patient statements contain protected health information, so a HIPAA business associate agreement and secure file transfer should be in place first." },
    ],
    body: `Statement printing and mailing turns a list of accounts into sealed, addressed and postage-ready envelopes. Medical billing offices, dealership service departments, property managers, schools and membership organizations all use it for monthly or quarterly statements. Here is how the process works from file to mailbox.
## What happens in a statement printing and mailing run?
A statement run moves through the same steps every cycle: data, layout, proof, print, fold and insert, address processing, presort and mail drop. The first run takes the most time because the statement template, envelope and data mapping are set up and approved. After that, each cycle mostly means sending a new data file and approving a short proof.
- Data: you export the accounts that need a statement
- Layout: each record merges into a fixed statement design
- Proof: you check a handful of sample statements with real data
- Print: every page prints with its own name, address and balance
- Fold and insert: pages are folded and inserted with a return envelope
- Address processing: addresses are standardized and checked for moves
- Presort and mail: pieces are sorted for postal discounts and delivered to the post office
The steps below explain the decisions inside each one.
## What data file do you need to send?
Most statement runs start from a CSV or Excel export with one row per account and one column per field. Typical fields are account number, name, mailing address, statement date, previous balance, payments, new charges, amount due, due date, aging buckets such as 30, 60 and 90 days, and an optional message line. If your billing software already produces finished statements, a single PDF with each statement on its own page also works, as long as every page sits in the same position so the address lines up with the envelope window. Keep column names the same from month to month, so the template maps correctly every cycle without changes. Send only the fields the statement needs. For medical or dental statements, that data is protected health information, so it should travel through an encrypted transfer method covered by a business associate agreement.
## How should a statement and remittance stub be laid out?
Most statements print on an 8.5 x 11 inch sheet of 24 lb bond, which is sturdy enough to fold cleanly and accepts pen marks on the stub. The bottom section is a perforated remittance stub, usually about 3.5 inches tall, that the customer tears off and returns with payment. Lay the page out in thirds so it tri-folds evenly:
- Top third: your return address positioned for the upper envelope window, plus the customer's name and address block positioned for the lower window
- Middle third: account summary, line items, aging and messages
- Bottom third: the remittance stub with account number, amount due, an amount enclosed box and your remit-to address
Keep at least 0.25 inch of clear space around each address block so it shows fully through the window when the page shifts slightly in the envelope. Print the remit-to address on the stub so it shows through the window of the return envelope.
## Which envelopes do statements use?
Most statements mail in a #10 double-window envelope, which measures 4.125 x 9.5 inches. The upper window shows your return address and the lower window shows the customer's mailing address, so neither has to be printed on the envelope itself, and the same envelope stock works for every cycle. Inside goes a #9 return envelope, which measures 3.875 x 8.875 inches and slides into a #10 without folding. Return envelopes can be single-window, showing the remit-to address printed on the stub, or printed with your remit-to address directly. Security tint printed inside the envelopes keeps the contents from being read through the paper, which matters for balances and account numbers. If a statement can run to two or more pages, plan for it: multi-page statements are folded together and inserted as one set, which changes the weight and sometimes the postage.
## What are CASS, NCOA and presort?
CASS, NCOA and presort are the postal steps that make sure statements arrive and qualify for lower postage. CASS certification standardizes each address against the USPS database, correcting street suffixes, adding ZIP+4 codes and flagging addresses that do not exist. NCOA processing checks names against the National Change of Address file so mail follows customers who have moved; presorted First-Class Mail requires a move update check within 95 days before the mailing. Presort then groups the pieces by ZIP code and adds an Intelligent Mail barcode, which qualifies the mailing for discounted presorted First-Class Mail prices when it has at least 500 pieces. Smaller runs still mail at standard First-Class prices. Use First-Class Mail for statements, since billing information is not eligible for Marketing Mail. Address corrections from each run are worth feeding back into your billing system so the next cycle is cleaner.
## What inserts can you include with a statement?
Most statement envelopes can carry one or two small inserts along with the statement and the return envelope, and many businesses use that space for announcements, offers or required notices. The most common insert is a buckslip of about 3.5 x 8.5 inches, printed on 60 lb or 70 lb text so it adds little weight, which slides into a #10 envelope without folding. Typical uses include a new payment option or online portal, a change of office hours or address, a service reminder for dealerships, a privacy or policy notice, and a seasonal promotion. Keep inserts narrower and shorter than the #10 envelope interior and the folded statement, so they do not cover the address in the window. Watch the weight: First-Class letter postage rises above 1 ounce, and a #10 envelope, a #9 return envelope, a two page statement and an insert can approach that limit, so weigh a finished sample before the run. A statement plus one insert printed at the same time costs far less than mailing the same message separately.
## Should you print statements in-house or use a printing and mailing service?
In-house printing suits a small number of simple statements, and a printing and mailing service suits regular runs of a few hundred or more.
- In-house: best for a few dozen statements a month; uses your office printer, envelopes and stamps; pros are full control and same-day sending; cons are staff time to fold, stuff, seal and stamp every piece, toner and paper costs, and full First-Class postage with no presort discount
- Printing and mailing service: best for monthly or quarterly cycles of several hundred statements or more; pros are no staff time, consistent print quality, CASS and NCOA address checks, presorted First-Class prices once a mailing reaches 500 pieces, and a fixed mail date every cycle; cons are a setup step for the first cycle and a file handoff each month
- Hybrid: print statements in-house but order printed double-window and return envelopes and inserts from a printer, which improves the look without changing your process
Count staff hours as well as postage when you compare. For medical, dental or financial statements, choose a vendor willing to sign a business associate agreement and to receive files through a secure transfer.
## How long does a statement cycle take to set up?
The first cycle takes the most time, because the template, envelope order and data mapping are all new. Plan for an initial setup that includes a layout proof, a live-data proof of a few records and an envelope fit test before the first run. After that, recurring cycles follow a fixed calendar: you send the file on an agreed day, approve a short proof and the mail drops on schedule. Order envelopes in quantity ahead of time, because printed double-window envelopes are a separate production job and running out stalls a cycle. Keep a simple checklist for each cycle: file sent, proof approved, piece count matches the file, postage statement received. We handle variable data addressing, postal presorting and CASS certification, and we can drop the finished mailing at the postal facility, so a monthly run stays on one calendar.`,
  },
  {
    slug: "16pt-vs-18pt-vs-22pt-vs-32pt-business-cards",
    title: "16 pt vs 18 pt vs 22 pt vs 32 pt business cards: how thick should your card be?",
    description: "How 16 pt, 18 pt, 22 pt and 32 pt business card stocks compare on feel, writability, finishes and cost, with a recommendation for each type of business.",
    date: '2026-11-21',
    keywords: ["16pt vs 32pt business cards", "business card thickness", "thick business cards Los Angeles", "14pt vs 16pt business cards", "cotton business cards"],
    shortAnswer: "For most businesses, 16 pt is the right business card thickness: sturdy, affordable and compatible with matte, gloss and soft-touch finishes. Choose 18 pt uncoated or 22 pt cotton when people need to write on the card, and choose 32 pt when you want a card that feels premium in the hand and can carry a colored edge.",
    related: [
      { href: "/business-card-printing-los-angeles", label: "Business card printing in Los Angeles" },
      { href: "/guides/matte-vs-gloss-vs-soft-touch-business-cards", label: "Guide: matte vs gloss vs soft-touch cards" },
      { href: '/guides/business-card-sizes-standard-vs-square-vs-slim', label: 'Guide: standard vs square vs slim business card sizes' },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What does pt mean on business card stock?", a: "Pt means points, and one point is one thousandth of an inch, so a 16 pt card is about 0.016 inches thick." },
      { q: "Is 14 pt or 16 pt better for business cards?", a: "16 pt feels noticeably stiffer than 14 pt for a small difference in cost, which is why many printers use 16 pt as the standard card." },
      { q: "Can you write on thick business cards?", a: "You can write on uncoated and cotton stocks easily, while gloss and soft-touch coatings resist ballpoint ink, so choose 18 pt uncoated or 22 pt cotton for appointment cards." },
      { q: "What is a 32 pt business card?", a: "A 32 pt card is built by laminating layers of card stock together, which doubles the thickness of a 16 pt card and allows a colored layer that shows on the edges." },
      { q: "Do thick business cards fit in a card holder?", a: "They fit, but a holder or wallet slot fits about half as many 32 pt cards as 16 pt cards, so carry fewer at a time." },
    ],
    body: `Thickness is the first thing people notice when they take a business card, often before they read it. We print on 16 pt gloss, 16 pt matte, 18 pt uncoated, 22 pt cotton and 32 pt triple-layer stock, and here is how we help customers choose between them.
## What do business card thickness numbers mean?
Business card thickness is measured in points, and one point equals one thousandth of an inch. A 16 pt card is about 0.016 inches thick, and a 32 pt card is about 0.032 inches, twice as thick. Points measure caliper, the actual thickness, which is why card stocks are described in points rather than the lb weights used for text and cover paper. For comparison, many budget online cards are 14 pt, which feels flexible next to 16 pt. Thickness is only part of the feel: coating, paper fiber and finish all change how a card handles. A 22 pt cotton card feels softer and denser than a 22 pt coated card would. The standard US card is 3.5 x 2 inches at every thickness, so the layout rules stay the same: build your file at 3.75 x 2.25 inches to include 0.125 inch of bleed on each side, and keep text at least 0.125 inch inside the trim line.
## When is 16 pt the right business card stock?
16 pt is the right choice for most businesses, because it is stiff enough to feel professional and works with every common finish. It is the stock most people picture when they think of a standard business card.
- Best for: staff cards, sales teams, healthcare offices, dealerships, anyone ordering cards for many people
- Durability: holds its shape in a wallet and through normal handling
- Finishes: matte, gloss, soft-touch, spot UV and foil
- Pros: lowest cost of the thicker stocks, simplest to reorder, broadest finish options
- Cons: coated 16 pt resists ballpoint ink, and it will not stand out on thickness alone
If you are ordering for a team of ten or more, 16 pt matte or gloss keeps every card consistent and affordable. Our guide to matte, gloss and soft-touch finishes covers how each coating looks and feels.
## When should you choose 18 pt uncoated?
Choose 18 pt uncoated when people need to write on the card. Uncoated paper has no sealing layer on top, so pencil, ballpoint and gel ink all sit on the surface and dry quickly without smearing.
- Best for: appointment cards, loyalty and punch cards, cards where staff write a direct number or a next visit
- Durability: slightly thicker than 16 pt, with a natural paper texture that shows wear sooner than coated stock
- Finishes: works well with foil and with simple one or two color designs
- Pros: fully writable, natural look, a step up in thickness from 16 pt
- Cons: colors print slightly softer than on coated stock, and large solid areas look less saturated
Medical and dental offices often use 18 pt uncoated for appointment cards, with the logo on the front and a writable time and date grid on the back.
## When is 22 pt cotton worth it?
22 pt cotton is worth it when the card itself should say something about your business, such as craft, care or a premium service. Cotton stock is made from cotton fiber rather than wood pulp, which gives it a soft, slightly textured surface and a dense, substantial feel.
- Best for: designers, photographers, boutique hotels and restaurants, law and financial offices, wedding and event professionals
- Durability: very good, with a fiber that resists creasing
- Finishes: pairs especially well with foil and simple, spacious layouts
- Pros: premium feel, writable surface, distinctive texture people remember
- Cons: costs more than 16 pt or 18 pt, and fine photographic detail prints less crisply on the textured surface
Cotton rewards simple designs: a logo, a name and contact details with plenty of white space.
## When should you choose 32 pt business cards?
Choose 32 pt when you want the card to stand out on thickness alone. A 32 pt card is built by laminating layers of card stock together, so it is about twice as thick as 16 pt and feels rigid in the hand.
- Best for: real estate agents, creative studios, luxury retail, founders and executives, anyone handing out a few cards at a time to high-value contacts
- Durability: highest of any paper card, it does not bend in a pocket
- Finishes: a colored middle layer can show on all four edges, and foil works well on the face
- Pros: memorable feel, edge color adds a brand accent, very durable
- Cons: highest cost per card, and a holder or wallet slot fits about half as many cards
Because each card costs more, 32 pt is usually ordered in smaller quantities for the people who network most, while the rest of the team carries 16 pt.
## Which business card thickness should you choose?
Choose the thickness that matches how the card will be used, not just how thick it feels. A quick guide by use case:
- Large team, consistent cards, best value: 16 pt matte or gloss
- Staff or customers write on the card: 18 pt uncoated
- Premium, tactile brand with simple design: 22 pt cotton
- Make the strongest first impression, small quantity: 32 pt with colored edges
- Mixed needs: 16 pt for the whole team, 32 pt for owners or sales leads
Before you order, look at the design too. Thin hairlines and very small type read best on smooth coated stocks, while bold, simple layouts suit uncoated and cotton. Samples of each stock are available on request, and holding them side by side is the fastest way to decide.`,
  },
  {
    slug: "digital-vs-offset-printing-which-to-choose",
    title: "Digital vs offset printing: which is right for your print job?",
    description: "How digital and offset printing compare on quantity, color matching, paper choice and versioning, with a simple way to decide which method fits your next print run.",
    date: '2026-11-19',
    keywords: ["digital vs offset printing", "offset printing Los Angeles", "digital printing Los Angeles", "short run printing", "Pantone color matching"],
    shortAnswer: "Choose digital printing for short runs, fast changes and pieces that need names or numbers that change from piece to piece. Choose offset printing for long runs where a lower cost per piece, exact Pantone color matching or a special paper matters more than setup. For many jobs in the hundreds, either works, so ask your printer to quote both.",
    related: [
      { href: "/brochure-printing-los-angeles", label: "Brochure printing in Los Angeles" },
      { href: "/flyer-printing-los-angeles", label: "Flyer printing in Los Angeles" },
      { href: "/guides/pantone-vs-cmyk-spot-color-vs-process-printing", label: "Guide: Pantone vs CMYK color" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Is digital printing lower quality than offset?", a: "Not for most business print. Modern production digital presses produce sharp text and photos, and the main differences are in exact spot color matching and very large solid color areas, where offset still has the edge." },
      { q: "Why does offset printing cost more for small quantities?", a: "Offset needs printing plates and press setup before the first good sheet, and that fixed cost is spread across the run, so it only pays off when the quantity is large enough." },
      { q: "Can digital printing match a Pantone color?", a: "Digital presses simulate Pantone colors by mixing CMYK toner, which gets close for many colors but not all, so brand-critical colors are matched most reliably with an offset spot color ink." },
      { q: "Which method is better for personalized mailers?", a: "Digital, because each piece can carry a different name, address, offer code or image in the same run without any extra setup." },
      { q: "Do I need different files for digital and offset printing?", a: "No. The same press-ready PDF with 0.125 inch bleed, 300 DPI images and embedded fonts works for both, though offset jobs that use spot colors should keep those colors defined as Pantone swatches." },
    ],
    body: `Most commercial print today is produced on one of two kinds of press: a digital press, which works much like a very fast, very precise laser printer, or an offset press, which transfers ink from metal plates to paper. We run both, so here is how we help customers pick between them.
## What is the difference between digital and offset printing?
Digital printing puts toner or ink straight onto the sheet from a file, with no plates, so the first sheet off the press is a finished, sellable piece. Offset printing burns the image onto aluminum plates, one per ink color, then transfers ink from the plates to rubber blankets and onto paper. That setup takes time and material before the first good sheet, but once the press is running, every additional sheet costs very little. In practice this means digital is efficient for small quantities and anything that changes from piece to piece, while offset becomes more economical as the quantity grows. Both produce professional results on business cards, brochures, flyers and forms. The right choice comes down to four questions: how many pieces you need, whether a brand color must match exactly, what paper you want, and whether any content changes between pieces.
## When is digital printing the better choice?
Digital printing is the better choice when the quantity is small, the deadline is tight or each piece needs different information.
- Best for: short runs, proofs and samples, event materials, variable data mail, frequent reprints with small edits
- Typical quantities: from one piece up to a few hundred, and often up to a thousand or more for simple single-sheet jobs
- Color: four-color CMYK, with Pantone colors simulated from CMYK
- Pros: no plates, low setup, every piece can be personalized, easy to print only what you need now
- Cons: higher cost per piece on long runs, limited exact spot color matching, some specialty papers and very heavy stocks are not compatible
Digital is also the practical way to print a few versions of the same piece, such as flyers for several locations, without paying for separate plates.
## When is offset printing the better choice?
Offset printing is the better choice for long runs, exact brand colors and jobs where paper choice is part of the design.
- Best for: large brochure and catalog runs, letterhead and envelopes with a Pantone logo, forms printed by the thousand
- Typical quantities: from about a thousand pieces upward, though the crossover point depends on size, colors and paper
- Color: CMYK plus true Pantone spot color inks, and coatings such as aqueous or varnish
- Pros: lowest cost per piece at volume, exact spot color matching, consistent large solid areas, wide range of papers, including uncoated and textured stocks
- Cons: plate and setup cost make short runs expensive, every change requires new plates, and no per-piece personalization
If your logo is a specific Pantone color and the job is large, offset is usually the safer way to protect that color.
## How do I decide between digital and offset for my job?
Decide by starting with quantity, then checking color, paper and versioning. If you need fewer than a few hundred pieces, digital is almost always the answer. If you need several thousand identical pieces, offset usually wins on cost per piece. In the middle range, a few hundred to a few thousand, both methods can make sense, and the details decide it:
- A brand color that must match a Pantone swatch exactly points to offset
- Names, numbers, addresses or codes that change on each piece point to digital
- Uncoated, textured or very heavy paper often points to offset
- A file that will change again soon points to digital, because you can print smaller batches more often
When you request a quote, tell us the quantity, finished size, paper, number of colors and whether any content varies. That is enough for us to tell you which press fits the job and quote it accordingly.
## Does file setup change between digital and offset printing?
File setup is the same for both methods, which makes switching between them easy. Build the file at the finished size plus 0.125 inch bleed on every edge where color or images run off the page, and keep text and logos at least 0.125 to 0.25 inch inside the trim line. Use images at 300 DPI at the size they print, export a press-ready PDF and embed or outline all fonts. Set rich black (for example 60 percent cyan, 40 magenta, 40 yellow, 100 black) only for large black areas, and keep small text in plain 100 percent black so it stays crisp. If the job will run offset with a spot color, keep that color defined as a named Pantone swatch rather than converting it to CMYK. For digital jobs with variable data, send the list as a clean spreadsheet with one column per field, and we will merge it into the layout.`,
  },
  {
    slug: "coroplast-vs-foam-board-vs-pvc-vs-aluminum-signs",
    title: "Coroplast vs foam board vs PVC vs aluminum signs: which should you choose?",
    description: "A side-by-side comparison of corrugated plastic, foam board, PVC and aluminum composite signs: where each works, how long it lasts and the standard sizes and thicknesses.",
    date: '2026-11-19',
    keywords: ["coroplast vs foam board", "aluminum composite signs", "PVC signs", "yard sign printing Los Angeles", "rigid sign materials"],
    shortAnswer: "Use foam board for indoor signs and event displays, coroplast (corrugated plastic) for lightweight outdoor yard signs and short campaigns, PVC for indoor or covered outdoor signs that need a smooth, sturdy finish, and aluminum composite for permanent outdoor signs that must last for years.",
    related: [
      { href: "/large-format-printing-los-angeles", label: "Large format printing in Los Angeles" },
      { href: "/banner-printing-los-angeles", label: "Banner printing in Los Angeles" },
      { href: "/guides/standard-poster-sizes-11x17-vs-18x24-vs-24x36", label: "Guide: standard poster sizes compared" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Can foam board signs be used outside?", a: "Only briefly. Foam board warps and its paper facing absorbs moisture, so it should stay indoors or under cover; use coroplast or aluminum composite outdoors." },
      { q: "What size is a standard yard sign?", a: "The most common yard sign is 18 x 24 inches on 4 mm coroplast, mounted on a metal H-stake that slides into the flutes." },
      { q: "What is aluminum composite material (ACM)?", a: "ACM is two thin aluminum sheets bonded to a solid plastic core, usually 3 mm thick in total, which makes it rigid, flat and weather resistant for long-term outdoor signs." },
      { q: "Which sign material is cheapest?", a: "Coroplast and foam board are usually the lowest cost per sign, PVC is in the middle and aluminum composite costs the most, which is offset by its much longer life outdoors." },
      { q: "Is PVC or foam board better for indoor signs?", a: "PVC is better for indoor signs that are handled, wiped or kept for years because it is rigid and moisture resistant, while foam board is lighter and lower cost for short-term displays, posters and easel signs." },
    ],
    body: `Rigid signs cover a lot of ground: lobby signs, event easels, yard signs, parking signs and permanent building signs. Four materials handle almost all of them, and each one has a job it does best. We print on all four, and this is how we help customers choose.
## Which rigid sign material should I choose?
Choose the material by where the sign lives and how long it needs to last. Indoor signs that are seen up close, such as lobby, easel and presentation signs, look best on foam board or PVC. Outdoor signs that only need to last through a campaign, an open house, an election or a seasonal promotion are usually printed on coroplast, because it is light, waterproof and inexpensive. Outdoor signs that need to stay up for years, such as parking, address, wayfinding and storefront signs, belong on aluminum composite. Two more questions refine the choice. Will the sign be moved or carried? Foam board and coroplast are the lightest. Will it be mounted with screws or hardware? PVC and aluminum composite hold fasteners best. If you are unsure, tell us where the sign will hang, how it will be mounted and how long it should last, and we will recommend the material.
## When is coroplast (corrugated plastic) the right choice?
Coroplast is the right choice for lightweight outdoor signs that need to survive weather for a season, not for years.
- Best for: yard signs, real estate and open house signs, campaign signs, temporary directional and construction signs
- Common thickness: 4 mm, with 10 mm for larger, stiffer signs
- Common sizes: 18 x 24, 24 x 36 and 4 x 8 feet
- Durability: waterproof and weather resistant; typically lasts several months to about a year outside, depending on sun exposure
- Pros: low cost, very light, works with H-stakes slid into the flutes, can be printed on both sides
- Cons: visible flute texture up close, can bend in strong wind, fades and becomes brittle with long sun exposure
For H-stake yard signs, ask for the flutes to run vertically so the stake slides in from the bottom edge.
## When is foam board the right choice?
Foam board is the right choice for indoor signs that need to look clean and stay light.
- Best for: event easel signs, welcome and seating signs, trade show and presentation boards, retail displays, temporary lobby signs
- Common thickness: 3/16 inch for most signs, 1/2 inch for larger or freestanding signs
- Common sizes: 18 x 24, 24 x 36 and 36 x 48 inches
- Durability: indoor use; the paper facing dents and absorbs moisture, and the board can warp in humidity or sun
- Pros: very light, smooth print surface, low cost, easy to carry and set on an easel
- Cons: not for outdoor use, corners dent easily, cannot hold screws well
Foam board is the usual pick for events, where a sign is used for a day or a week and then retired.
## When should I use PVC or aluminum composite instead?
Use PVC for durable indoor signs and aluminum composite for long-term outdoor signs.
- PVC (expanded PVC board): best for office and lobby signs, menu boards, retail and wall signs; common in 3 mm and 6 mm; smooth, rigid and moisture resistant; holds screws and standoffs; can work outdoors under cover but can warp in direct heat and sun
- Aluminum composite (ACM): best for parking, address, wayfinding, storefront and building signs; common in 3 mm; two aluminum skins over a plastic core keep it flat, weatherproof and rigid; lasts for years outdoors, especially with a UV laminate; costs more than the other three
Both take drilled holes, standoffs, rivets and double-sided mounting tape, so they are the materials to choose when a sign will be permanently installed. For outdoor signs in direct sun, adding a UV-protective laminate over the print helps colors last longer.
## How should I set up artwork for a rigid sign?
Set up the file at the exact finished size, add 0.125 inch bleed on every edge where color runs to the edge and keep text and logos at least 1 inch inside the edges on larger signs so nothing feels cramped. Leave extra margin where holes, grommets or standoffs will go, usually 1 inch from each corner. Images should be at least 150 DPI at full printed size for large signs viewed from a few feet away, and 300 DPI for smaller signs read up close. Use large type: as a rough guide, each inch of letter height is readable from about 10 feet away for a quick glance, so a sign read from the street needs letters several inches tall. High contrast, such as dark text on a light background, reads best outdoors. Send a print-ready PDF with fonts embedded, and tell us how the sign will be mounted so we can drill or add hardware before it leaves the shop.`,
  },
  {
    slug: "car-dealership-printing-checklist",
    title: "What does a car dealership need printed? A checklist for sales, F&I and service",
    description: "A practical checklist of the printed materials car dealerships use in sales, finance and the service drive, with common sizes, paper types and part counts for each item.",
    date: '2026-11-19',
    keywords: ["printing for dealerships", "car dealership printing", "window addendum stickers", "repair order forms", "deal jackets"],
    shortAnswer: "Most dealerships need window addendum stickers, deal jackets and sales forms for the sales floor and F&I office, multi-part repair orders, key tags, mirror hangers and paper floor mats for the service drive, and brochures, mailers and banners for marketing. Keep a reorder list by department so nothing runs out on a busy weekend.",
    related: [
      { href: "/automotive-printing-los-angeles", label: "Automotive and dealership printing" },
      { href: "/carbonless-forms-printing-los-angeles", label: "Carbonless form printing in Los Angeles" },
      { href: "/guides/statement-printing-and-mailing-how-it-works", label: "Guide: statement printing and mailing" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Do dealerships print the window sticker on new cars?", a: "No. The federally required new-car price label, often called the Monroney sticker, comes from the manufacturer; dealers print a separate addendum sticker for dealer-installed options and adjustments." },
      { q: "What size is a window addendum sticker?", a: "Addendum stickers are commonly printed on narrow adhesive strips about 4 to 5 inches wide and 11 inches tall so they fit beside the factory label, though some dealers use full 8.5 x 11 inch labels." },
      { q: "How many parts should a repair order have?", a: "Most repair orders are 3 or 4 part carbonless sets, giving copies to the customer, the technician, the office and sometimes the parts or warranty department." },
      { q: "Are FTC Buyers Guides something a dealer can print?", a: "Yes, dealers can print Buyers Guides for used vehicles, but the form's wording and layout are set by the FTC Used Car Rule, so use the current official version without changes." },
      { q: "Can dealership forms be set up as templates for multiple rooftops?", a: "Yes. A master template with a space for each store's name, address and logo lets a dealer group reorder the same form for every location with consistent branding." },
    ],
    body: `A dealership runs on paper in more places than most people realize: on the windows of every car on the lot, in every deal jacket, and on the counter of the service drive. This checklist covers what each department typically orders, with the sizes and specs we see most often.
## What printed materials does a car dealership need?
A dealership needs printed materials in four areas: the lot and showroom, the sales and F&I office, the service drive, and marketing. On the lot, that means window addendum stickers, used-vehicle Buyers Guides, price and feature stickers and lot banners. In sales and F&I, it means deal jackets, worksheets, checklists and branded folders that hold the paperwork a customer takes home. The service drive uses carbonless repair orders, key tags, mirror hangers, paper floor mats and service reminder cards. Marketing covers brochures, direct mail postcards, event flyers and large format signs for sales events. The easiest way to manage it all is a single reorder list by department, with each item's size, part count and usual quantity, so a manager can reorder in one message instead of hunting for old files. Dealer groups with several rooftops benefit from master templates that change only the store name, address and logo.
## What does the sales floor and F&I office need?
The sales floor and F&I office need printed pieces that keep every deal organized and compliant.
- Window addendum stickers: adhesive strips, commonly about 4 to 5 inches by 11 inches, listing dealer-installed equipment next to the manufacturer's label
- Used-vehicle Buyers Guides: the FTC-required window form for used cars, printed using the current official wording and layout
- Deal jackets: envelope-style folders, commonly 9.5 x 12.5 or 10 x 13 inches, with a printed checklist on the front for every document in the deal
- Worksheets and credit applications: often 2-part carbonless so the customer and the store each keep a copy
- Presentation folders: 9 x 12 inch pocket folders with a business card slit, for the paperwork the buyer takes home
- Business cards for every salesperson, usually on 14 to 16 pt card stock
A printed deal jacket checklist sounds small, but it is one of the simplest ways to catch a missing signature before a deal goes to funding.
## What does the service department need printed?
The service department needs durable, high-volume items that are handled by technicians and customers all day.
- Repair orders: 3 or 4 part carbonless sets, commonly 8.5 x 11 inches, sequentially numbered so every job can be traced
- Key tags: numbered paper or plastic tags, often printed in sets that match the repair order numbers
- Mirror hangers: hang tags around 3.5 x 8.5 inches on heavy card stock with a die-cut hole, showing the RO number and promise time
- Paper floor mats: about 17 x 22 inches, printed with the dealership logo, to protect carpets during service
- Service reminder postcards: 4 x 6 or 6 x 9 inches, mailed for oil changes and scheduled maintenance
- Multi-point inspection forms: often 2-part carbonless with a checklist and a car diagram
Our guide to 2, 3 and 4 part carbonless forms explains how to decide how many copies a repair order really needs.
## What marketing print do dealerships use?
Dealership marketing print focuses on sales events, model launches and keeping service customers coming back.
- Model and sales brochures: often 8.5 x 11 inch trifolds or multi-page booklets on 100 lb gloss text with a heavier cover
- Direct mail: postcards from 6 x 9 to 6 x 11 inches for sales events, lease-end offers and service specials
- Lot and showroom banners: 13 oz vinyl with hemmed edges and grommets for sales events, and mesh for fences in windy spots
- Windshield and showroom signs: rigid foam board or PVC for inside the showroom, coroplast for temporary lot signs
- Event flyers and door hangers: for tent sales, community events and new model reveals
Most dealerships also follow a manufacturer brand book for logos, colors and fonts. Share it with your printer at the start so every piece, from a mirror hanger to a banner, uses the approved artwork and colors.
## How can a dealership keep print costs and reorders under control?
A dealership keeps print under control by standardizing items and tracking usage. Start by listing every printed item, the department that uses it, its size, paper, part count and how many you go through per month. Standardize sizes across stores where possible, because one repair order design reprinted for five rooftops is easier to manage than five different ones. Order numbered forms in quantities that last a few months, and note the last number used so the next order continues the sequence. Keep compliance forms, such as Buyers Guides and any state-required disclosures, on the official current version and review them when regulations change. Finally, assign one person to approve proofs so brand and legal details are checked consistently. We work with dealerships across Los Angeles and offer free pickup and delivery in LA, which makes regular reorders simple.`,
  },
  {
    slug: "school-event-program-booklet-printing-guide",
    title: "How do you print a school event or graduation program? Sizes, page counts and paper",
    description: "How to plan a printed program for a graduation, concert, play or awards night: common sizes, why booklet page counts come in multiples of 4, paper weights and file setup.",
    date: '2026-11-19',
    keywords: ["school event programs printing", "graduation program printing", "saddle stitch booklet", "concert program printing", "education printing Los Angeles"],
    shortAnswer: "Most school programs are printed at 5.5 x 8.5 inches (a letter sheet folded in half) or 8.5 x 11 inches (an 11 x 17 sheet folded), saddle stitched with staples on the fold. Because each folded sheet makes 4 pages, the page count must be a multiple of 4, such as 4, 8, 12 or 16. Use 80 to 100 lb text for the inside pages and a heavier cover stock if the program has more than 8 pages.",
    related: [
      { href: "/guides/saddle-stitch-vs-perfect-binding-vs-spiral-vs-wire-o", label: "Guide: booklet binding types compared" },
      { href: "/education-printing-los-angeles", label: "School and education printing" },
      { href: "/guides/vinyl-vs-mesh-banners-school-fences-sports-fields", label: "Guide: vinyl vs mesh banners for schools" },
      { href: "/guides/how-many-to-print-programs-brochures-business-cards-forms", label: "Guide: how many programs to print" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Why does a booklet need a page count divisible by 4?", a: "A saddle-stitched booklet is made from sheets folded in half, and each folded sheet creates 4 pages, so the total must be 4, 8, 12, 16 and so on." },
      { q: "How many programs should a school print?", a: "Count expected attendees, not graduates or performers, and add about 10 percent for families who want extra copies and for keepsakes." },
      { q: "Can a program include a ticket or donation tear-off?", a: "Yes. A perforated panel can be added to a folded program so guests can tear off a raffle ticket, donation slip or reply card." },
      { q: "What is the best paper for a graduation program?", a: "A 100 lb text weight in silk or matte for the inside pages, with an 80 to 100 lb cover, gives a keepsake feel that is still easy to fold and read." },
      { q: "How do I avoid misspelled student names?", a: "Collect names from the official roster in a spreadsheet, have a second person check each name against it on the final proof, and approve the proof only after that check." },
    ],
    body: `Programs are the one print piece families keep after a graduation, concert or play. They also tend to come together at the last minute, when the final list of names arrives. Planning the format early makes the final week much calmer.
## What size should a school event program be?
Most school programs are 5.5 x 8.5 inches, which is a standard letter sheet folded in half. That size fits comfortably in a hand or a purse, works for a single folded sheet or a small booklet, and is the most economical choice for most events. Larger events with long lists of names, such as a graduation with hundreds of graduates, often move up to 8.5 x 11 inches, made from 11 x 17 sheets folded in half, so names can run in two or three columns at a readable size. A third option is a tall, narrow program made by folding a letter or legal sheet into panels, which works for short concert or recital programs with a simple order of performance. Pick the size by the amount of text: if the names list would need type smaller than about 9 point at 5.5 x 8.5 inches, move up to the larger size rather than shrinking the type.
## How many pages can a printed program have?
A printed program can have as many pages as you need, but a stapled booklet must come in multiples of 4. Each sheet folded in half creates 4 pages: front, inside left, inside right and back. A single folded sheet is a 4-page program, two nested sheets make 8 pages, three make 12, and so on. If your content fills 10 pages, plan for 12 and use the extra 2 pages for sponsor thank-yous, notes, photos or a blank page for autographs. Saddle stitching, which staples the booklet through the fold, works well up to about 48 to 64 pages depending on paper weight. Above that, the booklet becomes thick at the spine and the inner pages push outward, an effect called creep, and a perfect bound (glued spine) booklet may be a better fit. For most school events, 4 to 16 pages covers the order of events, the names list, messages and acknowledgments.
## What paper should a school program be printed on?
School programs are usually printed on coated text paper inside and, for longer booklets, a heavier cover.
- Single folded sheet (4 pages): 80 to 100 lb cover stock gives a sturdy feel, or 100 lb text for a lighter, lower cost program
- 8 pages: 100 lb text throughout is common and folds cleanly
- 12 pages and up: 80 to 100 lb text inside with an 80 to 100 lb cover, often called plus cover
- Finish: silk or matte is easiest to read under stage lighting; gloss makes photos pop but can reflect light
- Color: full color for covers and photos, or black on the inside pages for long name lists to control cost
If guests will write in the program, such as autographs at a senior event, choose a matte or uncoated stock so pens do not smear.
## How should program files be set up for printing?
Program files should be built as single pages at the finished size, in reading order, and exported as a press-ready PDF. The printer arranges pages into printer spreads for the fold, so do not lay out pages side by side yourself unless asked. Add 0.125 inch bleed on every edge where color or photos run off the page, and keep text and page numbers at least 0.25 inch inside the trim, with a little more on the inside edge of thicker booklets to allow for creep. Photos should be 300 DPI at the size they print; phone photos are usually fine if they are not enlarged. Use body text of at least 9 to 10 point and a clear sans serif or serif font for names. Embed all fonts, and use school colors from the school's official values so the program matches signs and banners at the event.
## How far ahead should a school plan program printing?
Plan the program design several weeks ahead and leave a fixed window at the end for the final names. Most delays come from content, not printing: rosters change, sponsor logos arrive late and speeches are confirmed in the last week. Build the layout early with placeholder names, lock the cover, sponsor pages and order of events first, then drop in the final roster on a set date. Have two people check every name against the official list on the proof, since misspelled names are the most common and most painful program error. Count attendees, not graduates, when setting the quantity, and add about 10 percent for extras and keepsakes. If you also need banners, signs or tickets for the same event, order them together so colors match across everything guests see. Our guide to 13 oz vinyl vs mesh banners covers the banner side of school events.`,
  },
  {
    slug: "laminated-vs-synthetic-vs-paper-restaurant-menus",
    title: "Laminated vs synthetic vs paper menus: which should a restaurant print?",
    description: "How paper, laminated and synthetic (waterproof) menus compare on durability, cost to update and feel, with sizes and file specs for restaurant menu printing.",
    date: '2026-11-17',
    updated: '2026-12-17',
    keywords: ["restaurant menu printing Los Angeles", "laminated menus", "synthetic paper menus", "waterproof menus", "menu printing", "types of restaurant menus", "synthetic vs laminated menus cost"],
    shortAnswer: "Print on paper if your menu changes often or goes home with guests, laminate it if it stays the same for months and is handled at every table, and choose synthetic paper if you want a waterproof, wipeable menu that still folds and feels like paper. Many restaurants use a laminated or synthetic main menu with paper inserts for specials.",
    related: [
      { href: "/hospitality-printing-los-angeles", label: "Restaurant and hospitality printing" },
      { href: "/guides/a-frame-vs-tri-fold-table-tents-vs-acrylic-sign-holders", label: "Guide: which table tent should a restaurant use?" },
      { href: "/flyer-printing-los-angeles", label: "Flyer printing in Los Angeles" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What types of menus does a restaurant usually need?", a: "Most restaurants need a main dine-in menu, a take-out or delivery menu, and smaller pieces such as drink, dessert and kids menus, specials inserts and table tents." },
      { q: "Are synthetic menus cheaper than laminated menus over time?", a: "For a menu that stays the same for months, synthetic or laminated menus usually cost less over time than paper because they are replaced far less often, while for a menu that changes every few weeks paper is cheaper because each reprint costs less." },
      { q: "Can laminated menus be sanitized?", a: "Yes. A sealed laminated menu can be wiped with a damp cloth or a food-service sanitizer between seatings without damaging the print." },
      { q: "Is synthetic paper the same as laminated paper?", a: "No. Synthetic paper is a waterproof plastic-based sheet that is printed directly, while a laminated menu is regular paper sealed inside clear plastic film." },
      { q: "What thickness of lamination is best for menus?", a: "5 mil is the most common menu lamination because it is durable but still flexible; 10 mil is stiffer and suits single-page menus that are never folded." },
      { q: "What is the most common restaurant menu size?", a: "8.5 x 11 inches is the most common, followed by 8.5 x 14 inches and 11 x 17 inches folded to 8.5 x 11." },
      { q: "Can I fold a laminated menu?", a: "Thin 3 mil laminate can be folded, but thicker laminate cracks or springs open, so folded menus are usually printed on synthetic paper or heavy cover stock instead." },
    ],
    body: `Restaurant menus get handled, splashed, wiped and reread every shift, so the material matters as much as the design. Here is how the three common options compare and which one fits your dining room.
## Which menu material is right for my restaurant?
The right menu material depends on how often your menu changes and how hard it is handled. If prices or dishes change every week, print on paper and replace menus as needed, because nothing else is cheaper to update. If your menu stays the same for several months and guests handle it at every table, laminate it or print it on synthetic paper so it can be wiped down between seatings. Synthetic paper is the middle path: it is waterproof and tear-resistant like a laminated menu, but it stays thin, folds cleanly and feels closer to a printed sheet. Many restaurants mix materials, using a durable main menu for the dining room and paper inserts for specials, drinks or seasonal items. Before you choose, count how many menus you lose or throw away each month and how often you reprint for price changes. Those two numbers usually settle the decision.
## What types of restaurant menus can you print?
Most restaurants print several menu formats, each sized for where it is used. A main dine-in menu is usually 8.5 x 11 inches as a single sheet, 8.5 x 14 inches for a longer list, or 11 x 17 inches folded to 8.5 x 11 for a four-panel menu. Take-out and delivery menus are most often 8.5 x 11 or 8.5 x 14 inch tri-folds on 80 to 100 lb text, which fold small enough to go in a bag or a mailbox. Specials and seasonal inserts are commonly 4.25 x 11 or 4 x 9 inches, so they slip inside a larger menu or a menu cover. Drink, wine and dessert lists work well at 4.25 x 11 or 5.5 x 8.5 inches, and kids menus at 5.5 x 8.5 or 8.5 x 11 inches, often on heavier stock so they survive crayons. Table tents put specials and promotions in front of every seat; our table tent guide compares A-frame, tri-fold and acrylic holder styles. We print dinner and wine menus from single pages to multi-fold, plus table tents and specials, so one order can cover the whole set.
## How do paper, laminated and synthetic menus compare on cost over time?
The cheapest menu per piece is not always the cheapest menu over a year, because what you really pay for is how often you replace it. Paper costs the least per sheet, but a busy dining room may replace stained or torn paper menus every few weeks, and every price change means a new run anyway. Laminated menus cost more per piece because each sheet is printed and then sealed, but a menu that stays the same for months may last that whole time with daily wiping. Synthetic paper costs more per sheet than plain paper and usually lands near laminated menus per piece, without the separate laminating step, and it suits folded menus that laminate would crack. To compare honestly, estimate how many menus you go through per month and how many times a year prices or dishes change. If the menu changes more than every couple of months, paper or paper inserts usually win. If it stays put, laminated or synthetic menus usually cost less over time. We can quote all three for the same menu so you can see the difference.
## When are paper menus the best choice?
Paper menus are the best choice when your menu changes often, when menus go home with guests, or when you want the lowest cost per piece.
- Best for: daily or weekly specials, takeout and delivery menus, pop-ups, prix fixe and event menus
- Durability: low; paper absorbs spills and creases, so plan on replacing menus often
- Typical stock: 80 to 100 lb text for takeout and inserts, 100 to 130 lb cover for a sturdier table menu
- Pros: lowest cost per menu, easy to update, recyclable in most programs, prints sharp color
- Cons: stains and tears quickly, cannot be sanitized, looks worn after a few busy services
A coated matte or silk stock resists light spills better than uncoated paper and keeps text easy to read under dim restaurant lighting.
## When should you laminate a menu?
Laminate a menu when the content is stable for months and the menu is handled at every table. Lamination seals a printed sheet inside clear plastic film, so it can be wiped with a damp cloth or sanitizer.
- Best for: main dining room menus, kids menus, drink lists, counter and table menus that rarely change
- Durability: high; a sealed laminate protects against water, grease and fingerprints
- Typical thickness: 3 mil film is flexible, 5 mil is the common menu weight, 10 mil is stiff and rigid
- Pros: wipeable, long-lasting, glossy or matte film options, works with any paper menu design
- Cons: every price change means reprinting and relaminating, thick laminate does not fold well, and laminated paper is usually not accepted in curbside recycling
Sealed lamination leaves a clear border of about 1/8 to 1/4 inch around the sheet, so allow for that if the menu must fit a holder or sleeve.
## What are synthetic paper menus and when are they worth it?
Synthetic paper is a plastic-based printing sheet, usually polypropylene or polyester, that is waterproof and tear-resistant without lamination. It is worth it when you want laminated durability with a lighter, more natural feel.
- Best for: patio and poolside menus, bars, busy brunch service, folded menus that see heavy use
- Durability: very high; it resists water, grease and tearing, and can be wiped clean
- Typical thickness: about 8 to 14 mil, measured like plastic rather than in paper pounds
- Pros: thinner and lighter than a laminated menu, scores and folds cleanly, no sealed plastic border
- Cons: higher cost per sheet than plain paper, not recyclable with paper, and less suited to menus that change weekly
Ask for a proof on the actual synthetic stock, since some colors print slightly differently on plastic sheets than on coated paper.
## Which menu should I choose for my type of restaurant?
Most restaurants can match their menu to how they serve, using the material that fits each piece rather than one material for everything.
- Fast casual and takeout: paper menus for bags and delivery, a laminated or synthetic counter menu
- Full-service dining with a stable menu: laminated or synthetic main menus, paper inserts for specials
- Fine dining or a menu that changes nightly: heavy paper or cover stock printed in small runs, often slid into a reusable menu cover
- Bars, patios and pool areas: synthetic paper, since spills and outdoor moisture are constant
- Hotels and banquet events: paper for one-time event menus, laminated room service and in-room cards
If you are unsure, start with a short run on paper to test the layout with guests, then move the final version to a durable material once prices and dishes settle.
## What sizes and file specs should I send for menu printing?
The most common menu sizes are 8.5 x 11 inches, 8.5 x 14 inches (legal) and 11 x 17 inches folded to 8.5 x 11. Smaller formats such as 4.25 x 11 inches work well for drinks or desserts, and 5.5 x 8.5 inches suits kids and cocktail menus. Set up your file at final size with 0.125 inch of bleed on every edge if color or photos run to the edge, and keep all text at least 0.125 to 0.25 inch inside the trim line. Use photos at 300 DPI at the printed size, and keep menu item text at about 10 to 12 point or larger so guests can read it in dim lighting. Send a print-ready PDF with fonts embedded. If you plan to laminate, tell us before printing so the layout accounts for the sealed border, and if you plan to fold, mention it so we can score the sheet first.`,
  },
  {
    slug: "vinyl-vs-mesh-banners-school-fences-sports-fields",
    title: "13 oz vinyl vs mesh banners: which works on a school fence or sports field?",
    description: "When to choose mesh or 13 oz vinyl for school, sports and sponsor banners, plus common sizes, letter heights, grommet spacing and file setup.",
    date: '2026-11-17',
    keywords: ["school sports banners Los Angeles", "mesh vs vinyl banner", "13 oz vinyl banner", "fence banner printing", "school banner printing"],
    shortAnswer: "Use mesh for banners zip-tied to chain-link fences, scoreboards and open fields, because its open weave lets wind pass through. Use 13 oz vinyl for gym walls, hallways, stages and other sheltered spots, because it prints brighter and is fully opaque.",
    related: [
      { href: "/guides/retractable-banner-vs-x-banner-vs-tabletop-vs-step-and-repeat", label: "Guide: indoor event displays compared" },
      { href: "/banner-printing-los-angeles", label: "Banner printing in Los Angeles" },
      { href: "/education-printing-los-angeles", label: "Printing for schools" },
      { href: "/guides/banner-sizes-grommets-vs-pole-pockets-vs-wind-slits", label: "Guide: what size banner, and grommets or pole pockets?" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Do mesh banners need wind slits?", a: "No. Mesh already lets air pass through its open weave, which is why it is used on fences instead of cutting slits into vinyl." },
      { q: "How far apart should grommets be on a fence banner?", a: "Grommets are usually placed every 2 to 3 feet along the edges and at every corner, and every 2 feet is safer on windy fences." },
      { q: "Can a mesh banner be printed on both sides?", a: "Not well, because the open weave lets each side show through; a banner seen from both sides should be printed on blockout vinyl." },
      { q: "How long does an outdoor vinyl or mesh banner last?", a: "A well-hung banner commonly lasts a full season or more outdoors; tight mounting and hemmed edges matter more than the material for how long it lasts." },
      { q: "What kind of banner works best on a temporary fence at an outdoor sporting event?", a: "Mesh banners with hemmed edges and grommets every 2 feet work best on temporary chain-link fences, because wind passes through the weave instead of pulling the fence over." },
    ],
    body: `School banners have to survive wind, sun, zip ties and a full season on a fence. Choosing between 13 oz vinyl and mesh is the first decision, and it depends almost entirely on where the banner will hang.
## Should a school banner be vinyl or mesh?
A school banner should be mesh if it will hang on a chain-link fence, a scoreboard, a press box railing or any open spot where wind hits it directly. It should be 13 oz vinyl if it will hang on a gym wall, in a hallway, across a stage or anywhere sheltered from wind. The reason is simple: solid vinyl acts like a sail, so a large vinyl banner on an open fence pulls hard on its grommets and can tear or bend the fence fabric in a strong gust. Mesh has an open weave that lets air pass through, so it stays put with far less strain. The trade-off is appearance. Vinyl is fully opaque and prints brighter, sharper colors, while mesh looks slightly lighter up close because of the tiny holes. From the stands, most people cannot tell the difference, which is why mesh is the standard for outdoor athletic fences.
## What is 13 oz vinyl and when is it the right choice?
13 oz vinyl is the most common banner material: a PVC vinyl sheet with a polyester scrim inside, weighing about 13 ounces per square yard. It is the right choice for indoor and sheltered outdoor banners where color and sharpness matter most.
- Best for: gym walls, cafeterias, hallways, stage backdrops, open house and graduation banners
- Durability: strong and weather-resistant for a season or more outdoors when hung tight
- Typical use: single-sided banners with grommets every 2 to 3 feet and at each corner
- Pros: bright, saturated color, fully opaque, smooth surface for fine text and photos
- Cons: catches wind on open fences, heavier to ship and hang in very large sizes
For a banner that hangs in front of a bright window or needs printing on both sides, ask about a heavier blockout vinyl so light and the reverse image do not show through.
## What is mesh and when is it the right choice?
Mesh banner material is a vinyl-coated polyester with an open weave, usually around 8 to 9 ounces per square yard. It is the right choice for outdoor fences and open structures where wind is the main threat.
- Best for: chain-link fences around fields and courts, outfield fences, scoreboards, construction and campus perimeter fences
- Durability: very good outdoors; the open weave reduces wind load on grommets and the fence itself
- Typical use: sponsor banners, team and championship banners, field and campus wayfinding on fences
- Pros: lighter, handles wind better, less stress on fence posts and ties
- Cons: colors look slightly less dense up close, fine text below about 1 inch tall can lose crispness, and it is a single-sided material
Mesh suits bold designs: large team names, logos and short messages that are read from the bleachers or the parking lot.
## What size should a fence or gym banner be?
The right banner size depends on the space and how far away people will read it. Common banner sizes are 3 x 6 feet, 3 x 8 feet and 4 x 8 feet, and chain-link fences are commonly 4, 6 or 8 feet tall, so measure the fabric between the top and bottom rails before you choose a height. Leave a few inches of clearance at each post so the banner does not wrap around it. For lettering, a widely used sign guideline is about 1 inch of letter height for every 10 feet of viewing distance for basic legibility, so a sponsor name read from 100 feet away needs letters around 10 inches tall, and bigger is better at a glance. Keep each banner to one main message, a logo and at most one short line of supporting text. A row of matching sponsor banners looks far more polished when every sponsor gets the same size and layout template.
## How should a school banner be finished and hung?
Most fence and wall banners should have hemmed edges and metal grommets every 2 to 3 feet, plus one at each corner. Hemming folds and seals the edge so it resists fraying, and grommets give you strong attachment points. On fences, attach every grommet with UV-resistant zip ties or ball bungees, and pull the banner snug so it does not flap; a loose banner wears out its grommets quickly. Banners that hang from a pole or a stage truss work better with pole pockets sewn or welded along the top and bottom. For files, set up the banner at full size at about 100 to 150 DPI, or at half size at 200 to 300 DPI, and use vector logos where possible. Give us your school colors as Pantone numbers if you have them, so team colors stay consistent from one banner to the next and from season to season.
## Which banner should our school order?
Pick the material by location, then standardize sizes so banners can be reused and replaced easily.
- Chain-link fences around fields and courts: mesh, with grommets every 2 feet and zip ties at each one
- Gym walls, cafeterias and hallways: 13 oz vinyl for the brightest color
- Stage backdrops and graduation: 13 oz vinyl with pole pockets or grommets, sized to the stage
- Sponsor programs: mesh for outdoor fences, one shared template so every sponsor banner matches
- Banners seen from both sides: blockout vinyl printed on both sides
If you are replacing worn banners, measure the old ones and photograph how they are hung. That is usually the fastest way to get the next set right the first time.`,
  },
  {
    slug: "matte-vs-gloss-vs-soft-touch-business-cards",
    title: "Matte vs gloss vs soft-touch business cards: which finish should you choose?",
    description: "How matte, gloss and soft-touch business card finishes compare in look, feel, durability and writability, plus 14 pt vs 16 pt vs 32 pt stock and file setup.",
    date: '2026-11-17',
    keywords: ["soft touch business cards Los Angeles", "matte vs gloss business cards", "soft touch business cards", "business card finishes", "best finish for business cards"],
    shortAnswer: "Choose matte for a clean, readable card you can write on, gloss for photo-heavy cards where color should pop, and soft-touch for a premium card with a velvety feel people remember. Soft-touch pairs especially well with spot UV or foil on 16 pt or heavier stock.",
    related: [
      { href: "/business-card-printing-los-angeles", label: "Business card printing in Los Angeles" },
      { href: "/guides/dental-office-printed-forms-checklist", label: "Dental office printing checklist" },
      { href: "/guides/16pt-vs-18pt-vs-22pt-vs-32pt-business-cards", label: "Guide: business card thickness compared" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "Can you write on soft-touch business cards?", a: "Ballpoint pen usually works on soft-touch, but gel ink can smear, so test with the pen you use or keep a writable uncoated back." },
      { q: "Is matte or gloss more professional?", a: "Neither is more professional by default; matte reads as understated and modern, while gloss suits photo-driven brands that want vivid color." },
      { q: "What does 16 pt mean on a business card?", a: "It means the card stock is about 0.016 inch thick, slightly stiffer than the standard 14 pt card." },
      { q: "What is spot UV on a business card?", a: "Spot UV is a clear, glossy coating applied only to chosen areas such as a logo, creating a shiny contrast against a matte or soft-touch background." },
      { q: "Should I get glossy or matte business cards for a luxury feel?", a: "For a luxury feel choose matte or soft-touch, on 16 pt or heavier stock, and add spot UV or foil on the logo, since full gloss reads as bright and photographic rather than premium." },
    ],
    body: `The finish is the first thing people feel when you hand them a business card. Matte, gloss and soft-touch each change how a card looks, feels and holds up, and the right choice depends on your design and how the card will be used.
## Which business card finish should I choose?
Choose matte if you want a clean, modern card that is easy to read and easy to write on. Choose gloss if your card is built around photos or bright color and you want that color to pop. Choose soft-touch if you want a premium card with a smooth, velvety feel that people notice the moment they hold it. As a rule of thumb, healthcare offices, contractors and anyone who writes appointment times or notes on cards lean toward matte or uncoated stock. Real estate agents, photographers and restaurants with food photography often prefer gloss. Creative studios, hospitality brands, law firms and anyone positioning a premium service often choose soft-touch, sometimes with spot UV or foil accents. We print all three, along with spot UV and foil, so the decision really comes down to your design, your budget and how the card will be handled after you hand it over.
## What is a matte business card?
A matte business card has a low-sheen coating or laminate that reduces glare and gives the card a smooth, flat look.
- Best for: text-heavy cards, clean minimalist designs, appointment cards, cards you write on
- Durability: good; matte coatings resist fingerprints better than gloss, and matte laminate adds scuff protection
- Typical use: professional services, healthcare and dental offices, corporate teams
- Pros: no glare under office lights, easy to read, accepts pen better than gloss, pairs well with spot UV
- Cons: colors look slightly softer and less saturated than on gloss, dark solid backgrounds can show scuffs without a laminate
If people will write on the card, ask for a writable matte or an uncoated stock and test with the pen your staff actually uses, since some coatings smear gel ink.
## What is a gloss business card?
A gloss business card has a shiny coating, often a UV coating, that reflects light and makes colors look deeper and more vivid.
- Best for: photo-heavy cards, bright brand colors, food, real estate and product images
- Durability: good; UV gloss coating adds a hard protective layer against moisture and wear
- Typical use: real estate, photography, retail, restaurants and auto dealerships
- Pros: the most vivid color, crisp image detail, protective surface
- Cons: glare under bright light, shows fingerprints, and very hard to write on with most pens
A common approach is gloss on the photo side and a writable matte or uncoated back, so the card still works for appointment times or a handwritten note.
## What is a soft-touch business card?
A soft-touch business card is laminated with a special film that gives it a smooth, velvety texture, sometimes described as feeling like suede or a peach skin.
- Best for: premium brands, creative work, hospitality, boutique services, executive cards
- Durability: very good; the laminate adds stiffness and protects against moisture and tearing
- Typical use: cards with spot UV or foil accents, dark or rich brand colors, luxury positioning
- Pros: memorable feel, rich muted color, makes spot UV and foil stand out by contrast
- Cons: higher cost than standard coatings, colors print slightly darker and less saturated, dark solid colors can show scuffs or fingerprints with heavy handling
Soft-touch paired with spot UV on a logo is one of the most effective combinations for a card people keep: the logo feels raised and glossy against the soft background.
## Does card thickness matter: 14 pt, 16 pt or 32 pt?
Yes, thickness changes how solid a card feels, and it matters as much as the finish. Card stock thickness is measured in points, where 1 point equals 0.001 inch, so a 14 pt card is about 0.014 inch thick.
- 14 pt: the standard business card weight; sturdy enough for everyday cards and appointment cards
- 16 pt: noticeably stiffer; the most popular upgrade and a good match for matte, gloss or soft-touch
- 32 pt and heavier: a thick, luxury card often made by bonding sheets together, sometimes with a colored edge
Uncoated cards are often specified in pounds instead, such as 100 lb or 130 lb cover. For most businesses, 16 pt with the finish that fits your design gives the best balance of feel and cost. Reserve 32 pt for executive or brand-first cards where first impressions carry the most weight.
## How should I set up a business card file for printing?
A standard US business card is 3.5 x 2 inches. Set up your file at 3.75 x 2.25 inches to include 0.125 inch of bleed on every side if any color or image runs to the edge, and keep all text and logos inside a safe zone of 3.25 x 1.75 inches, at least 0.125 inch in from the trim. Use 300 DPI images at final size, build the file in CMYK, and keep small text at 7 point or larger so it stays readable. For spot UV or foil, supply a separate matching file or layer with the accent areas in solid 100 percent black vector shapes, and avoid very thin lines under about 0.5 point, since fine detail can fill in. Export a print-ready PDF with fonts embedded or outlined. If you are unsure which finish suits your design, ask for a proof or samples of matte, gloss and soft-touch stock before you order a full run.`,
  },
  {
    slug: "dental-office-printed-forms-checklist",
    title: "Which printed forms does a dental office need?",
    description: "A checklist of the intake forms, consent and lab forms, appointment cards, recall postcards, patient handouts and treatment folders most dental offices print, with sizes, paper, carbonless options and a reorder plan.",
    date: '2026-11-17',
    updated: '2026-12-19',
    keywords: ["dental office printing Los Angeles", "dental office forms printing Los Angeles", "dental post-op instruction sheets", "dental treatment plan folders", "dental patient forms", "dental intake forms printing", "dental lab prescription forms", "dental office printing"],
    shortAnswer: "Most dental offices print a new patient registration form, medical and dental history forms, a HIPAA notice of privacy practices acknowledgment, a financial policy, procedure consent forms and lab prescriptions, plus appointment cards and recall postcards. Clipboard forms usually print on 8.5 x 11 inch paper, and lab prescriptions work best as 2-part or 3-part carbonless sets.",
    related: [
      { href: "/healthcare-printing-los-angeles", label: "Healthcare and dental printing" },
      { href: "/carbonless-forms-printing-los-angeles", label: "Carbonless form printing in Los Angeles" },
      { href: "/guides/hipaa-print-vendor-business-associate-agreement", label: "Guide: HIPAA and your print vendor" },
      { href: "/guides/patient-education-brochure-printing-guide", label: "Guide: printing patient education brochures" },
      { href: "/guides/appointment-card-printing-size-stock-and-layout", label: "Guide: how to print appointment cards" },
      { href: "/guides/patient-intake-form-printing-layout-paper-bilingual", label: "Guide: how to lay out and print patient intake forms" },
      { href: "/guides/clinic-marketing-materials-what-to-print", label: "Guide: marketing materials a medical clinic should print" },
      { href: "/contact", label: "Request a quote" },
    ],
    faqs: [
      { q: "What does dental office printing usually include?", a: "Dental office printing usually covers intake and consent forms, lab prescriptions, appointment cards, recall postcards, post-op instruction sheets, treatment plan folders and office signage." },
      { q: "What paper should post-op instruction sheets be printed on?", a: "Post-op instruction sheets work well on 60 lb or 70 lb uncoated offset paper at 8.5 x 11 or 5.5 x 8.5 inches, padded so staff can tear one off at the chair." },
      { q: "What size are dental appointment cards?", a: "Dental appointment cards are usually 3.5 x 2 inches, the same size as a business card, printed on matte or uncoated stock so staff can write on them." },
      { q: "Should dental lab prescriptions be carbonless?", a: "Yes, most offices use 2-part carbonless lab prescriptions so the lab gets the original and the office keeps an identical copy for the chart." },
      { q: "What paper is best for patient intake forms?", a: "20 lb bond or 60 lb offset paper works well for clipboard forms, and 24 lb bond reduces show-through on two-sided forms." },
      { q: "How big can a dental recall postcard be?", a: "To mail at the USPS postcard rate, a card must be between 3.5 x 5 inches and 4.25 x 6 inches." },
      { q: "Who decides what goes on dental consent forms?", a: "The dentist and the practice compliance or legal advisor decide the wording; the printer handles layout, paper and consistent reprints." },
    ],
    body: `Dental office printing covers three things: the forms patients and staff fill in, the cards and postcards that bring patients back, and the handouts, folders and signs that explain care. Even offices that run digital intake still print these every month. This checklist covers what most practices order, the common sizes and paper, which pieces work best as carbonless sets, and how to keep reorders simple.
## Which printed forms does a dental office need?
Most dental offices need three groups of printed pieces: patient intake forms, clinical and lab forms, and patient communication pieces. Intake covers the new patient registration form, the medical history and dental history forms, the HIPAA notice of privacy practices acknowledgment, the financial policy and insurance information. Clinical and lab forms include procedure consent forms, treatment plans and estimates, lab prescriptions and referral slips to specialists. Patient communication covers appointment cards, recall and reminder postcards, and office brochures or welcome folders. The exact list depends on your specialty: an oral surgeon prints more consent forms, an orthodontist prints more treatment and financial agreements, and a pediatric office adds parent and guardian forms. Your dentist, office manager or compliance advisor decides what each form says. Our job is to make sure every form prints cleanly, reads easily on a clipboard and stays consistent each time you reorder.
## What does the new patient packet usually include?
A typical new patient packet includes four to six pages that a patient fills out at the first visit.
- Patient registration: contact details, emergency contact, responsible party and insurance information
- Medical history: conditions, medications, allergies and physician contact
- Dental history: past treatment, concerns and goals
- HIPAA acknowledgment: signature confirming the patient received your notice of privacy practices
- Financial policy: payment, insurance and cancellation terms with a signature line
- Consent to treat: general consent for examination and routine care
Most offices print these on 8.5 x 11 inch sheets, often two-sided to reduce the stack on the clipboard. Many practices in Los Angeles also keep matching English and Spanish versions, ideally with identical layouts so staff can find the same field on either version.
## Which dental forms should be printed as carbonless NCR?
Print a form as carbonless NCR whenever two or more people need an identical handwritten copy. In dental offices, the most common example is the lab prescription: the dentist fills it out once, the lab receives the top copy with the case, and the office keeps the second copy in the chart.
- Lab prescription forms: 2-part (white and canary), or 3-part if a second location or the billing office keeps a copy
- Referral slips to specialists: 2-part, one for the patient to bring and one for your records
- Handwritten treatment estimates or walkout receipts: 2-part, one for the patient and one for the office
Numbering each set makes lab cases and referrals easier to trace. For a full breakdown of part counts and colors, see our guide to choosing 2-part, 3-part or 4-part carbonless forms.
## What paper, size and binding work best for clipboard forms?
Clipboard forms work best on 8.5 x 11 inch paper in 20 lb bond or 60 lb offset, which takes ballpoint and gel pens well and copies or scans cleanly. Use 24 lb bond or 70 lb offset if you print two-sided and want less show-through. Ordering forms in pads of 50 or 100 sheets, glued at the top, keeps the front desk tidy and makes it easy to tear off one form at a time. Drilled three-hole forms suit offices that keep paper charts in binders. Keep generous writing lines, at least about 0.3 inch tall, and leave a clear signature and date block at the bottom of every page that needs one. Add a small form number and revision date in the footer, such as REG-01 rev 11/2026, so staff always know they are using the current version and can reorder the exact form by name.
## What about appointment cards, recall postcards and referral pads?
Appointment cards, recall postcards and referral pads are the pieces patients take home, so they carry your brand as much as your intake forms carry your workflow.
- Appointment cards: 3.5 x 2 inches, the same size as a business card, on matte or uncoated stock so staff can write times with a pen
- Recall postcards: commonly 4 x 6 inches; to qualify for USPS postcard rates a card must be at least 3.5 x 5 inches and no larger than 4.25 x 6 inches
- Referral pads: 4.25 x 5.5 or 5.5 x 8.5 inches, padded in 50 or 100 sheets, often 2-part carbonless
- Welcome folders: 9 x 12 inch pocket folders that hold the new patient packet and office information
Many practices print appointment cards with the office logo on the front and a writable grid on the back for two or three appointments. Our appointment card guide covers writable stocks and grid layouts, and our guide to matte, gloss and soft-touch business cards explains which finishes accept pen best.
## What patient handouts and folders should a dental office print?
Most dental offices print post-operative instruction sheets, home care handouts and a treatment plan folder, because patients remember far less of a chairside conversation than of a page they can take home.
- Post-op instruction sheets: extractions, implants, root canals, crowns and whitening; 8.5 x 11 or 5.5 x 8.5 inches on 60 lb or 70 lb uncoated offset, padded in 50 or 100 sheets so assistants can tear one off at the chair
- Home care handouts: brushing, flossing, night guards and aligner care; often a two-sided letter sheet or a 4 x 9 inch rack card
- Treatment option brochures: implants, orthodontics, sleep appliances or cosmetic care; tri-fold 8.5 x 11 inch brochures on 100 lb gloss or matte text
- Treatment plan folders: 9 x 12 inch pocket folders with a business card slit, so the estimate, financial policy and post-op sheet go home together
Write handouts in plain language at a short reading level, keep matching English and Spanish versions with identical layouts, and add a form number and revision date to every sheet. The clinical wording comes from the dentist; we make sure it prints clearly and reorders exactly. Our patient education brochure guide covers sizes, paper and reading level in more detail.
## What signage and marketing pieces do dental offices print?
Beyond forms and handouts, most practices print a small set of signs and marketing pieces: a front desk sign with hours and insurance information, operatory and restroom signs, a new patient welcome folder, referral cards for patients to share, and postcards for new movers or seasonal reminders. Interior signs for permanent rooms such as restrooms and exam rooms are covered by the ADA sign rules, which require tactile lettering and Braille in specific places; our ADA sign guide explains which signs need them. For outreach, a 4 x 6 inch postcard or a 5.5 x 8.5 inch flyer is usually enough, and our clinic marketing guide lists what to print by where patients see it, from the waiting room to the mailbox. Keep logos, colors and fonts the same across forms, cards, folders and signs, so the office looks consistent from the first postcard to the checkout desk.
## Can a commercial printer print dental prescription pads?
Prescription pads for controlled substances are a special case. In California, prescriptions for controlled substances must be written on tamper-resistant security prescription forms produced by a printer approved by the California Department of Justice, and each form carries a unique serial number. Order those pads through an approved security printer and follow the current requirements from the Department of Justice and the Dental Board of California. Everything else in this checklist, including intake forms, consent forms, lab prescriptions, referral slips, appointment cards and recall postcards, is standard commercial printing. It helps to keep a simple reorder sheet at the front desk that lists each form by name and form number, the quantity per order and the date of the last order. When a form starts running low, staff can reorder in one message instead of hunting for an old file.`,
  },
  {
    slug: 'ncr-carbonless-forms-how-many-parts',
    title: 'NCR carbonless forms: 2-part, 3-part or 4-part?',
    description:
      'How to choose the number of parts for carbonless forms, what each copy color is for, which sizes and paper are standard, and how numbering affects the order.',
    date: '2026-11-17',
    updated: '2026-11-21',
    keywords: ['NCR forms', 'carbonless forms', '3 part forms', 'carbonless form printing Los Angeles'],
    shortAnswer:
      'Choose one part for every person who needs to keep a copy. Two-part forms (white and canary) suit most invoices and receipts, three-part (white, canary, pink) suit work orders that go to a customer, the office and the field, and four-part adds a goldenrod copy for one more department.',
    related: [
      { href: '/guides/padded-vs-booked-vs-snap-set-carbonless-forms', label: 'Guide: padded vs booked vs snap-set forms' },
      { href: '/healthcare-printing-los-angeles', label: 'Healthcare printing in Los Angeles' },
      { href: '/automotive-printing-los-angeles', label: 'Automotive printing in Los Angeles' },
      { href: '/contact', label: 'Request a quote' },
    ],
    faqs: [
      { q: 'What does NCR stand for?', a: 'NCR stands for "no carbon required." Each sheet is coated so pressure from a pen transfers the writing to the sheets below without separate carbon paper.' },
      { q: 'What are the standard colors for carbonless forms?', a: 'The common order is white on top, then canary (yellow), pink and goldenrod. The top sheet usually goes to the customer.' },
      { q: 'Can carbonless forms be numbered?', a: 'Yes. Sequential numbering is printed on every part so each set can be tracked, which matters for invoices, work orders and patient forms.' },
      { q: 'How many parts can a carbonless form have?', a: 'Two to four parts covers almost every business form, and five or more parts is possible but the bottom copy gets lighter with each added sheet.' },
      { q: 'Should forms be padded or booked?', a: 'Pad forms when every copy leaves the desk, and book them when one copy must stay behind as a numbered record; our padded vs booked guide compares all four formats.' },
    ],
    body: `Carbonless forms are still the fastest way to give everyone in a transaction their own copy without a printer or a screen. The first decision is how many parts each set needs, and the answer comes from counting people, not pages.
## How do you decide how many parts a carbonless form needs?
Count the people or departments that need to keep their own copy, and order one part for each. If a customer and your office both need a record, you need two parts. If a technician in the field also keeps one, you need three. If billing or a second department files its own copy, you need four. Every extra part adds paper and cost to each set, and it makes the bottom copy a little lighter, because pen pressure has to pass through more sheets. So do not add a copy nobody actually files. A good test is to follow one completed form through a normal day: write down where each copy ends up, who reads it and how long it is kept. Copies that end up in a drawer nobody opens can be dropped, and the money saved can go toward numbering or a better binding format.
## What is each colored copy used for?
Each color is simply a way to tell copies apart at a glance, and the standard order is white, canary, pink, then goldenrod. Most businesses assign them like this:
- White (top): the original, usually handed to the customer or patient
- Canary (yellow): the office, accounting or billing copy
- Pink: the field, warehouse or department copy
- Goldenrod: a fourth copy for a second department or a permanent file
You can change the order or use other colors, but sticking with the standard sequence helps new staff, because many people already know that white goes to the customer and canary stays in the office. Print the destination at the bottom of each part, for example "Customer copy" or "Office copy," so nobody has to guess. That one line of text prevents most of the mix-ups we hear about.
## What sizes and paper are standard for carbonless forms?
The most common sizes are 8.5 x 11 inches (letter) and 5.5 x 8.5 inches (half letter), with 8.5 x 5.5 inch landscape and 4.25 x 5.5 inch receipt sizes close behind. Carbonless paper comes in three coatings that stack in a set: a coated-back top sheet (CB), coated front and back middle sheets (CFB) and a coated-front bottom sheet (CF). That is why the parts must stay in the order they were printed, since a reversed sheet will not transfer. Most business forms print in one or two ink colors, often black plus a red for numbering or headings. Full-color carbonless forms are possible, but one or two colors keep the cost down and the form easy to read on every part. Leave at least 0.25 inch of margin around the edges so glue, binding and perforations do not cut into fields.
## Should carbonless forms be numbered?
Yes, number any form that represents money, inventory or a legal record, such as invoices, receipts, work orders, repair orders and patient forms. Sequential numbering prints the same number on every part of a set, so the customer copy and the office copy can always be matched, and a missing number points straight to a lost or voided form. Numbers usually print in red in the top right corner, which keeps them easy to find. When you reorder, give the printer the last number you used so the new order continues the sequence without gaps or duplicates. If several locations use the same form, assign each location its own number range, for example 10001 to 20000 for one store and 20001 to 30000 for another. Numbering adds a small cost per set, but it is usually the cheapest internal control a business can buy.
## How should a carbonless form be laid out?
Lay out the form for real handwriting on a clipboard or counter, not for how it looks on a screen. Give each write-in line at least 0.33 inch of height, put the fields people fill in most often near the top and keep signature lines on the top sheet where pressure is firmest. Avoid fine print on the lower parts, since the transferred writing is lighter there and small text competes with it. Shaded boxes work, but keep the shade light so handwriting stays readable on every copy. If the form will be bound into a book or padded at the top, leave extra space on that edge for the binding. Ask for a proof that shows every part, not just the top sheet, since the part labels and colors are where most errors hide. When you are choosing between pads, books and snap-sets, our padded vs booked vs snap-set guide walks through which format fits each use.
## When should you reorder carbonless forms?
Reorder when you reach about one month of remaining supply, based on how many sets you use in a typical month. Specialty bindery such as numbering, booking and padding adds production steps, so carbonless forms take longer to produce than flat printing, and running out on a busy day is the problem to avoid. Keep a simple reorder sheet with the form name, part count, size, quantity per order, last number used and date of the last order. Store unused forms flat in their boxes, away from heat and direct sun, because carbonless coating can lose strength over time and in high temperatures. If you change the layout, mark the old stock clearly so it is used up first or recycled, rather than mixing two versions at the front desk.`,
  },
]

export const guideBySlug = (s: string) => guides.find((g) => g.slug === s)
