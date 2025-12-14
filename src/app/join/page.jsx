import Footer from "../Components/General/Footer";
import SignUp from "../Components/Business/SignUp";

export default function JoinPage() {
  return (
    <>
      <div className="min-h-screen bg-background transition-colors duration-300 flex flex-col justify-center items-center">
        <SignUp />
      </div>
      <Footer />
    </>
  );
}
