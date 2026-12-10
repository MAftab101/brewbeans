import {
  FaTruck,
  FaMoneyBillWave,
  FaShieldAlt,
  FaCoffee,
  FaHeadset,
  FaUndo,
} from "react-icons/fa";

const Marquee = () => {
  const features = [
    {
      icon: <FaMoneyBillWave />,
      text: "Cash on Delivery",
    },
    {
      icon: <FaTruck />,
      text: "Fast & Free Shipping",
    },
    {
      icon: <FaShieldAlt />,
      text: "Secure Payments",
    },
    {
      icon: <FaCoffee />,
      text: "Premium Quality Coffee",
    },
    {
      icon: <FaHeadset />,
      text: "24/7 Customer Support",
    },
    {
      icon: <FaUndo />,
      text: "Easy Returns",
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-[#3B2418]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...features, ...features].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-8 text-white whitespace-nowrap"
          >
            <span className="text-[#D9A066] text-xl">{item.icon}</span>

            <span className="text-sm md:text-base font-semibold tracking-wide">
              {item.text}
            </span>

            <span className="ml-6 text-[#D9A066]">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
