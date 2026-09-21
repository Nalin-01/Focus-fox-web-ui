import SocialCards, { CardItem } from "@/components/ui/card-fan-carousel";

const FOCUSFOX_MOBILE_CARDS: CardItem[] = [
  {
    imgUrl: "/chat_rooms.png",
    alt: "FocusFox Chat Rooms Screen",
  },
  {
    imgUrl: "/Screenshot_2026-08-06-23-57-45-91_ff5e4d1675f527072025bba05dab901e 1.png",
    alt: "FocusFox Subjects Screen",
  },
  {
    imgUrl: "/prep_zone.png",
    alt: "FocusFox Prep Zone Screen",
  },
  {
    imgUrl: "/utilities.png",
    alt: "FocusFox Utilities Screen",
  },
  {
    imgUrl: "/skulk.png",
    alt: "FocusFox Skulk Doubts Screen",
  },
];

export default function MobileExperienceSection() {
  return (
    <section className="py-20 px-6 relative overflow-hidden" id="showcase">
      <div className="max-w-[1240px] mx-auto">
        <div className="mb-10">
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-[#15191A] mb-3">
            Mobile Experience
          </h2>
          <p className="text-[#62594F] text-base md:text-lg font-medium max-w-xl">
            Take the power of Focus Fox wherever you go. Our native Android and iOS
            applications offer an uncompromising experience optimized for touch.
          </p>
        </div>

        {/* Integrated GSAP Card Fan Carousel */}
        <div className="w-full flex justify-center items-center">
          <SocialCards cards={FOCUSFOX_MOBILE_CARDS} />
        </div>
      </div>
    </section>
  );
}
