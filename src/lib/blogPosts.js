export const BLOG_POSTS = [
  {
    slug: "what-details-ready-requesting-tow",
    title: "What details should you have ready when requesting a tow?",
    description:
      "Having the right information on hand helps our team understand your request and explain the next steps.",
    image: "/images/blog/1.jpg",
    imageAlt: "Roadside assistance scene",
    body: [
      "When you contact Melbourne Towing about a tow, sharing clear details from the start makes it easier to assess your request. You do not need every answer perfect, but the more accurate the information, the smoother your enquiry will be.",
      "Be ready to describe your vehicle (make, model and whether it rolls or steers), your exact pick-up location and where you need it taken. Mention any access issues, such as a basement car park, narrow driveway or roadside position.",
      "If you have a preferred date or time, let us know. For breakdowns or accidents, share what happened in brief terms so we can discuss the right type of assistance.",
      "If anything is uncertain, tell us. Our team can talk you through what information is needed and how quote and booking requests are handled.",
    ],
  },
  {
    slug: "what-to-do-when-vehicle-breaks-down",
    title: "What should you do when your vehicle breaks down?",
    description:
      "Stay safe, note your location and contact us with your vehicle and trip details so we can help.",
    image: "/images/blog/2.jpg",
    imageAlt: "Vehicle recovery after a breakdown",
    body: [
      "A breakdown can be stressful. Where it is safe to do so, move your vehicle out of traffic, switch on hazard lights and exit the vehicle if remaining inside is unsafe.",
      "Note your location as precisely as you can: street name, nearest cross street, motorway exit or landmarks. This helps when arranging a tow or roadside assistance.",
      "Contact Melbourne Towing with your vehicle details, the problem you are experiencing and whether the vehicle can roll or needs winching. Share your pick-up point and intended destination if you already know it.",
      "Follow any instructions from our team about waiting in a safe place and what to expect when help arrives. If you are unsure whether towing is required, describe the situation and we will explain the options.",
    ],
  },
  {
    slug: "how-to-prepare-vehicle-transport",
    title: "How to prepare a vehicle for transport",
    description:
      "Simple preparation steps before pick-up so loading and transport can be arranged efficiently.",
    image: "/images/blog/3.jpg",
    imageAlt: "Vehicle ready for transport on a truck",
    body: [
      "Planned vehicle transport works best when pick-up and drop-off details are confirmed in advance. Share both addresses, vehicle make and model, and whether the vehicle starts and rolls freely.",
      "Remove personal valuables and anything loose inside the cabin or boot. Secure or remove external accessories if they could move during loading, and let us know about lowered suspension, wide tyres or other modifications.",
      "Ensure there is reasonable access for the truck at pick-up and delivery. If gates, height limits or tight spaces may apply, mention them when you enquire so we can plan accordingly.",
      "Have keys available at pick-up unless other arrangements have been agreed. If the vehicle is not at a residential address, tell us who will meet the driver and provide a contact number.",
    ],
  },
  {
    slug: "questions-before-booking-towing",
    title: "Questions to ask before booking a towing service",
    description:
      "Useful questions about coverage, timing and what information you will need to provide.",
    image: "/images/blog/4.jpg",
    imageAlt: "Car being prepared for towing",
    body: [
      "Before you confirm a towing booking, it helps to ask whether your pick-up and drop-off locations are within the service area. Share your suburbs and addresses so availability can be confirmed.",
      "Ask what details the business needs from you, such as vehicle condition, keys, and any damage or special handling requirements. For accident-related towing, ask about any authorisation or documentation required in Victoria.",
      "Clarify whether your request is a quote enquiry or a confirmed booking, and what happens after you submit the form or call. Melbourne Towing will review your information and contact you about next steps.",
      "If timing matters, discuss your preferred date and time and whether alternative arrangements may be needed. Keep a note of your reference details and stay reachable on the phone number you provide.",
    ],
  },
];

export function getAllBlogSlugs() {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}