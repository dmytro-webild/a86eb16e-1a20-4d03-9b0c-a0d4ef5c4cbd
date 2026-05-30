"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Compass } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="inset"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Tours",
          id: "features",
        },
        {
          name: "Gallery",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Register",
          id: "contact",
        },
      ]}
      button={{
        text: "Book Now",
        href: "#contact",
      }}
      brandName="Wanderlust Journeys"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Your Next Adventure Awaits"
      description="Discover breathtaking destinations and unforgettable experiences with our expertly crafted tours and premium vehicle rentals."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@travellergal",
          testimonial: "Wanderlust Journeys made our dream vacation a reality! Every detail was perfect.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-sexy-romantic-couple-love-sunset-happy-summer-beach-together-having-fun-wearing-swim-suits_285396-6555.jpg",
        },
        {
          name: "Mark D.",
          handle: "@globetrotter",
          testimonial: "The best travel experience we've ever had. Highly recommend their unique itineraries.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/selfie-friends-party_23-2148231967.jpg",
        },
        {
          name: "Emily C.",
          handle: "@adventureseeker",
          testimonial: "Seamless planning and incredible adventures. Can't wait for our next trip!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-photographer-exploring-city-with-her-camera_23-2149186648.jpg",
        },
        {
          name: "David L.",
          handle: "@explorer_david",
          testimonial: "From start to finish, the team was amazing. Truly unforgettable memories.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/three-happy-cheerful-european-people-having-lunch-board-yacht-drinking-champagne-spending-fantastic-time-together-friends-arranged-surprise-party-boat-b-day-girl_176420-15424.jpg",
        },
        {
          name: "Jessica R.",
          handle: "@jetsetter_jess",
          testimonial: "Their attention to detail and personalized service exceeded all expectations. A class apart!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-sitting-wooden-pier-her-head-resting-shoulder-him_1157-1384.jpg",
        },
      ]}
      tag="Travel & Explore"
      buttons={[
        {
          text: "Explore Tours",
          href: "#features",
        },
        {
          text: "Rent a Car",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-wearing-hat_23-2148601980.jpg",
          alt: "Traveler Sarah",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-stylish-caucasian-man-with-backpack-travel-rice-plantation-making-self-portrai-memories_273443-3007.jpg",
          alt: "Traveler Mark",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-surfer-snapback-looking-smiling-cheerfully-after-winning-sports-contest-surfers-holding-his-white-surfboard-his-arm_273609-1551.jpg",
          alt: "Traveler Emily",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-with-backpack-map-camera_23-2147847022.jpg",
          alt: "Traveler David",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-good-looking-woman-traveler-orange-jumper-carries-rucksack-wears-headband_273609-25971.jpg",
          alt: "Happy traveler smiling",
        },
      ]}
      avatarText="Join 1000+ Happy Travelers"
      imageSrc="http://img.b2bpic.net/free-photo/parents-holds-little-son-their-arms-lying-tent_1304-4884.jpg"
      imageAlt="Scenic travel destination with people exploring"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="Unforgettable Journeys Since 2005"
      description="Wanderlust Journeys has been dedicated to curating exceptional travel experiences across the globe, ensuring every adventure is as unique as you are."
      subdescription="From serene landscapes to vibrant cityscapes, we ensure every trip is a memory in the making, handled with utmost care and expertise. Our passion for discovery drives us to create perfect itineraries."
      icon={Compass}
      imageSrc="http://img.b2bpic.net/free-photo/young-girl-looking-out-window-cafeteria_1157-1394.jpg"
      imageAlt="Couple enjoying a scenic view during travel"
      mediaAnimation="opacity"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Guided Expedition",
          description: "Embark on fully guided tours to iconic landmarks and hidden gems. Expert local guides provide rich insights and a hassle-free experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-people-traveling-together_23-2149012476.jpg",
          imageAlt: "Group on a guided jungle trek",
          buttonIcon: "Globe",
        },
        {
          title: "Luxury Escapes",
          description: "Indulge in opulent travel with our luxury packages, featuring 5-star accommodations, private transport, and exclusive experiences tailored for you.",
          imageSrc: "http://img.b2bpic.net/free-photo/long-range-shot-two-cars-parked-top-sand-dunes-with-clear-blue-sky-sunny-day_181624-2899.jpg",
          imageAlt: "Luxury yacht cruising at sunset",
          buttonIcon: "Sparkles",
        },
        {
          title: "Adventure Travel",
          description: "For the thrill-seekers, our adventure tours include everything from mountain trekking and white-water rafting to desert safaris.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-omelet-pan-man-cooks-omelet-pan-with-vegetables-spices_176474-2501.jpg",
          imageAlt: "People hiking on a mountain trail",
          buttonIcon: "Mountain",
        },
        {
          title: "Cultural Immersion",
          description: "Dive deep into local cultures with our immersive tours, offering authentic culinary experiences, traditional workshops, and community interactions.",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-photo-tram-yellow-tram-motion-urban-electric-transport_169016-68603.jpg",
          imageAlt: "People attending a traditional cooking class",
          buttonIcon: "BookOpen",
        },
      ]}
      title="Our Exclusive Tour Packages"
      description="Experience the world's wonders with our meticulously designed tours, offering unique itineraries and unparalleled service for every kind of traveler."
      tag="Explore More"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "car-1",
          name: "Luxury Sedan",
          price: "$120/day",
          imageSrc: "http://img.b2bpic.net/free-photo/road-trip-concept-with-young-couple_23-2148195697.jpg",
          imageAlt: "Luxury Sedan for rent",
        },
        {
          id: "car-2",
          name: "Family SUV",
          price: "$150/day",
          imageSrc: "http://img.b2bpic.net/free-photo/coins-with-car-calculator_181624-57585.jpg",
          imageAlt: "Family SUV for rent",
        },
        {
          id: "car-3",
          name: "Sports Convertible",
          price: "$180/day",
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-image-pretty-seductive-girl-sitting-red-modern-sport-convertible-car_273443-2731.jpg",
          imageAlt: "Sports Convertible for rent",
        },
        {
          id: "car-4",
          name: "Minivan (7-seater)",
          price: "$130/day",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-couple-sitting-car-trunk_23-2147828253.jpg",
          imageAlt: "7-seater Minivan for rent",
        },
        {
          id: "car-5",
          name: "Economy Car",
          price: "$70/day",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-blonde-sexy-fashion-woman-model-cap-all-black-with-bright-makeup-near-red-city-car_627829-1053.jpg",
          imageAlt: "Economy Car for rent",
        },
        {
          id: "car-6",
          name: "Premium Van (12-seater)",
          price: "$200/day",
          imageSrc: "http://img.b2bpic.net/free-photo/sport-cars-parade-race-highway_114579-4052.jpg",
          imageAlt: "12-seater Premium Van for rent",
        },
      ]}
      title="Our Fleet for Your Journey"
      description="Travel in ultimate comfort and style with our diverse selection of rental vehicles, perfect for any itinerary."
      tag="Premium & Reliable"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Olivia Smith",
          date: "May 2024",
          title: "An Unforgettable Mediterranean Cruise",
          quote: "Our Mediterranean cruise with Wanderlust Journeys was absolutely perfect. The itinerary was well-planned, the food was exquisite, and the service was impeccable. We made memories to last a lifetime!",
          tag: "Cruise",
          avatarSrc: "http://img.b2bpic.net/free-photo/beautiful-young-girl-with-laptop-summer-park_231208-4637.jpg",
          avatarAlt: "Olivia Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-enjoying-rural-surroundings_23-2149125455.jpg",
          imageAlt: "Olivia Smith on a cruise",
        },
        {
          id: "2",
          name: "Liam Johnson",
          date: "April 2024",
          title: "Thrilling Safari Adventure in Kenya",
          quote: "The Kenya safari organized by Wanderlust Journeys was beyond my wildest dreams. Seeing the wildlife up close was breathtaking, and our guide was incredibly knowledgeable. A truly authentic experience!",
          tag: "Safari",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-man-street_23-2148289283.jpg",
          avatarAlt: "Liam Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/girls-having-fun-yacht-hen-party_627829-8678.jpg",
          imageAlt: "Liam Johnson on a safari",
        },
        {
          id: "3",
          name: "Sophia Brown",
          date: "March 2024",
          title: "Romantic Getaway to Paris",
          quote: "Our romantic trip to Paris was flawlessly executed. From the charming boutique hotel to the private Seine River cruise, every moment felt magical. Thank you for such an enchanting experience!",
          tag: "City Break",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-smiling-young-european-woman-walks-outdoor-waves-hand-as-notices-friend-into-distance_273609-25946.jpg",
          avatarAlt: "Sophia Brown",
          imageSrc: "http://img.b2bpic.net/free-photo/rear-view-ramblers-walking-forest_23-2147628898.jpg",
          imageAlt: "Sophia Brown in Paris",
        },
        {
          id: "4",
          name: "Noah Williams",
          date: "February 2024",
          title: "Incredible Trekking in Patagonia",
          quote: "As an avid hiker, the Patagonia trek was everything I hoped for and more. The landscapes were stunning, and the organization was top-notch. A challenging yet incredibly rewarding adventure!",
          tag: "Trekking",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-bearded-guy-with-fashionable-hairstyle-beard_176420-15843.jpg",
          avatarAlt: "Noah Williams",
          imageSrc: "http://img.b2bpic.net/free-photo/romantic-couple-out-together-ferris-wheel-park_23-2149700579.jpg",
          imageAlt: "Noah Williams in Patagonia",
        },
        {
          id: "5",
          name: "Emma Jones",
          date: "January 2024",
          title: "Relaxing Beach Vacation in Maldives",
          quote: "The Maldives retreat was pure bliss. Pristine beaches, crystal-clear waters, and absolute tranquility. Wanderlust Journeys arranged every detail, making it the perfect escape.",
          tag: "Beach",
          avatarSrc: "http://img.b2bpic.net/free-photo/stylish-woman-summer-dress-vacation-beach-colorful-yellow-sunglasess-smiling-happy_285396-6633.jpg",
          avatarAlt: "Emma Jones",
          imageSrc: "http://img.b2bpic.net/free-photo/men-stand-watch-mountains-tropical-forests-with-backpacks-forest-adventure-traveling-climbing_1150-15248.jpg",
          imageAlt: "Emma Jones in Maldives",
        },
      ]}
      title="What Our Customers Say"
      description="Hear firsthand from our delighted clients about their amazing experiences and why they choose Wanderlust Journeys for their travel needs."
      tag="Happy Travelers"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "How do I book a tour or car rental?",
          content: "You can easily book a tour or car rental directly through our website by navigating to the 'Tours' or 'Products' section, selecting your desired option, and following the simple booking steps. Our team is also available by phone or email to assist you.",
        },
        {
          id: "faq-2",
          title: "What payment methods do you accept?",
          content: "We accept all major credit cards (Visa, MasterCard, American Express, Discover), as well as secure online payment options like PayPal. Bank transfers can be arranged for larger bookings upon request.",
        },
        {
          id: "faq-3",
          title: "Can I customize a tour package?",
          content: "Absolutely! Many of our tour packages are customizable. Please contact our travel experts with your specific requirements and preferences, and we'll create a tailored itinerary just for you.",
        },
        {
          id: "faq-4",
          title: "What is your cancellation policy?",
          content: "Our cancellation policy varies depending on the tour or car rental package. Detailed information regarding cancellation terms and refund eligibility is provided during the booking process and in your confirmation email.",
        },
        {
          id: "faq-5",
          title: "Are travel insurance options available?",
          content: "We strongly recommend purchasing travel insurance for all trips. We can provide recommendations for reputable travel insurance providers that offer comprehensive coverage for various travel scenarios.",
        },
        {
          id: "faq-6",
          title: "Do you offer group discounts?",
          content: "Yes, we offer special rates and packages for group bookings. Please get in touch with our sales team to discuss your group's needs and receive a personalized quote.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about booking, destinations, car rentals, and travel arrangements with Wanderlust Journeys."
      tag="Got Questions?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Ready for Your Next Adventure? Register with Us for Exclusive Deals and Updates!"
      buttons={[
        {
          text: "Register Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Press",
              href: "#",
            },
          ],
        },
        {
          title: "Destinations",
          items: [
            {
              label: "Europe",
              href: "#features",
            },
            {
              label: "Asia",
              href: "#features",
            },
            {
              label: "Americas",
              href: "#features",
            },
            {
              label: "Africa",
              href: "#features",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="&copy; 2024 Wanderlust Journeys. All rights reserved."
      bottomRightText="Powered by Webild."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
