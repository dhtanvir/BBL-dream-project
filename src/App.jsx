import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/homePages/Banner";
import Navbar from "./components/Navbar/Navbar";
import PlayersDetail from "./components/Players/PlayersDetail";
import Footer from "./components/Footer/Footer";
import { ToastContainer } from "react-toastify";

// const PlayersData = fetch("PlayersData.json").then((res) => res.json());
const PlayersData = async () => {
  const res = await fetch("/PlayersData.json");
  return res.json();
};

function App() {
  const PlayersPromise = PlayersData();
  const [coin, setCoin] = useState(5000);

  return (
    <>
      <header>
        <Navbar coin={coin} />
      </header>
      <main className="container mx-auto ">
        <Banner />
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <PlayersDetail
            PlayersPromise={PlayersPromise}
            setCoin={setCoin}
            coin={coin}
          />
        </Suspense>
      </main>
      <Footer />
      {/* react-toastify */}
      <ToastContainer />
    </>
  );
}

export default App;
