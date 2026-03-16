import { useLocation, useNavigate } from "react-router-dom";
import SuccessIcon from "../../assets/icon-success.svg";

const SuccessComponent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state.email;

  return (
    <section className="bg-[#242742] h-screen flex flex-col items-center justify-center">
      <div
        id="card"
        className="bg-white w-[80%]  md:w-[40%] lg:w-[27%]  md:flex md:items-center md:justify-center    md:mx-auto  p-7 rounded-2xl shadow-lg "
      >
        <div className="flex flex-col gap-4">
          <img src={SuccessIcon} className="size-8" />
          <p className="font-bold text-3xl">Thanks for Subscribing!</p>
          <p className="text-sm">
            A confirmation email has been sent to{" "}
            <span className="font-bold">{email}</span>. Please open it and click
            the button inside to confirm your subscription
          </p>
          <button
            type="button"
            className="bg-[#242742] cursor-pointer p-3 w-full rounded-md text-white text-xs font-medium tracking-wider hover:bg-linear-to-r hover:from-pink-600 hover:to-orange-400 hover:shadow-xl hover:inset-shadow-sm transition-colors  transform duration-300 ease-in-out "
            onClick={() => navigate("/", { replace: true })}
          >
            Dismiss Message
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessComponent;
