import Header from "./components/Header";
import Banner from "./components/Banner";
import DonationCards from "./components/DonationCards";
import Footer from "./components/Footer";

const App = () => {
  const donateFn = () => {
    alert("Thank You for donating us");
  };
  return (
    <div>
      <Header />
      <Banner />
      <DonationCards onDoanate={donateFn} />
      <Footer />
    </div>
  );
};

export default App;
