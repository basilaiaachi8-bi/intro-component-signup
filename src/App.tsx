import React from "react";
import { IntroSection } from "./features/IntroSection";
import { PromoBanner } from "./components/PromoBanner";
import { SignUpForm } from "./features/SignUpForm";
import "./styles/global.css";

const App: React.FC = () => {
  return (
    <div className="app-container">
      <IntroSection />
      <div>
        <PromoBanner />
        <SignUpForm />
      </div>
    </div>
  );
};

export default App;
