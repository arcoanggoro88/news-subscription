import MobileIllustration from "../../assets/illustration-sign-up-mobile.svg";
import IconSuccess from "../../assets/icon-list.svg";
import DesktopIllustration from "../../assets/illustration-sign-up-desktop.svg";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const benefitsList = [
  {
    id: 1,
    benefit: "Product discovery and building what matters",
  },
  {
    id: 2,
    benefit: "Measuring to ensure updates are a success",
  },
  {
    id: 3,
    benefit: "And much more!",
  },
];

const HomeComponent = () => {
  const inEmailRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<boolean>(false);
  const navigate = useNavigate();
  const isEmailValid = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = () => {
    const email = inEmailRef.current?.value;
    if (!email) return;
    const checkedEmail = isEmailValid(email);
    if (!email || !checkedEmail) {
      setError(true);
      return;
    }
    navigate(`/success`, { state: { email }, replace: true });
  };
  return (
    <section className="bg-[#242742] md:h-screen flex flex-col items-center justify-center">
      <div
        id="card"
        className="bg-white md:flex md:items-center md:justify-center  lg:w-[55%] md:mx-auto md:rounded-xl md:p-5 shadow-lg "
      >
        <img src={MobileIllustration} className="w-full md:hidden" />
        <section className="p-5">
          <header className="pb-5">
            <h3 className="font-extrabold text-4xl">Stay Updated!</h3>
            <p className="mt-3 text-sm">
              Join 60,000+ product managers receiving monthly updates on:
            </p>
          </header>
          <main>
            <ul className="flex flex-col gap-3">
              {benefitsList.map((e, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs">
                  <img src={IconSuccess} className="size-4" />
                  <p>{e.benefit}</p>
                </li>
              ))}
            </ul>
            <div className="py-5 ">
              <div className="flex items-center justify-between mb-2">
                <p className="font-bold text-xs">Email Address</p>
                {error && (
                  <p className="text-red-500 text-[10px] font-medium">
                    Valid Email Required
                  </p>
                )}
              </div>
              <input
                ref={inEmailRef}
                type="email"
                required
                placeholder="current@mail.com"
                className={`h-10 w-full px-4 text-xs rounded-md border ${
                  error
                    ? "bg-red-400/20 border-red-500 outline-red-500"
                    : "border-gray-200 focus:outline-[#242742]"
                }`}
                onChange={() => setError(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSubmit();
                  }
                }}
              />
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="bg-[#242742] cursor-pointer p-4 w-full rounded-md text-white text-xs font-medium tracking-wider hover:bg-linear-to-r hover:from-pink-600 hover:to-orange-400 hover:shadow-lg transition-colors  transform duration-300 ease-in-out "
            >
              Subscribe to monthly newsletter
            </button>
          </main>
        </section>
        <img
          src={DesktopIllustration}
          className="md:w-56 lg:w-64 hidden md:block "
        />
      </div>
    </section>
  );
};

export default HomeComponent;
