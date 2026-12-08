import { useEffect } from "react";
import { useLoading } from "../context/LoadingProvider";
import { setProgress } from "./Loading";
import { setAllTimeline } from "./utils/GsapScroll";
import "./styles/HeroPhoto.css";

const HeroPhoto = () => {
  const { setLoading } = useLoading();

  useEffect(() => {
    const progress = setProgress((value) => setLoading(value));
    const img = new Image();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      progress.loaded();
      document
        .querySelectorAll<HTMLElement>(".what-box-in")
        .forEach((el) => (el.style.display = "flex"));
      setAllTimeline();
    };
    img.onload = finish;
    img.onerror = finish;
    img.src = "/images/headshot.jpg";
    const fallback = setTimeout(finish, 4000);
    return () => clearTimeout(fallback);
  }, []);

  return (
    <div className="hero-photo">
      <div className="hero-photo-glow" />
      <img
        src="/images/headshot.jpg"
        alt="Raviteja Velanati"
        width={900}
        height={1115}
        fetchPriority="high"
      />
    </div>
  );
};

export default HeroPhoto;
