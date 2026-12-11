import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { weddingConfig as config } from "./config/wedding.config";
import { applyTheme } from "./utils/theme";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";

import EnvelopeIntro from "./components/EnvelopeIntro";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import OurStory from "./components/OurStory";
import EventDetails from "./components/EventDetails";
import Venue from "./components/Venue";
import Gallery from "./components/Gallery";
import RSVPForm from "./components/RSVPForm";
import GiftRegistry from "./components/GiftRegistry";
import QRSection from "./components/QRSection";
import Footer from "./components/Footer";
import MusicToggle from "./components/MusicToggle";
import ScrollProgress from "./components/ScrollProgress";
import DressCode from "./components/Dresscode";

// Apply colours + fonts before first paint
applyTheme(config.theme);

export default function App() {
  const [opened, setOpened] = useState(false);
  const [unsealed, setUnsealed] = useState(false);
  const music = useBackgroundMusic(config.music);

  // Lock page scroll while the envelope is on screen
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
  }, [opened]);

  const handleUnseal = useCallback(() => {
    setUnsealed(true);
    if (config.music.startOnUnseal) music.play();
  }, [music]);

  const handleComplete = useCallback(() => {
    window.scrollTo(0, 0);
    setOpened(true);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!opened && (
          <EnvelopeIntro
            key="envelope"
            onUnseal={handleUnseal}
            onComplete={handleComplete}
          />
        )}
      </AnimatePresence>

      <MusicToggle
        visible={opened && music.available}
        playing={music.playing}
        onToggle={music.toggle}
      />
      {opened && <ScrollProgress />}

      {/* The page renders behind the envelope so the hand-off is seamless */}
      <main aria-hidden={!opened}>
        <Hero ready={unsealed} />
        <Countdown />
        <OurStory />
        <EventDetails />
        <DressCode />
        <Venue />
        <Gallery />
        <RSVPForm />
        {/* <GiftRegistry /> */}
        <QRSection />
      </main>
      <Footer />
    </>
  );
}
