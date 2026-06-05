import { BallCanvas } from "./canvas";
import { TECHNOLOGIES } from "../constants";
import { SectionWrapper } from "../hoc";

// Technologies
const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-10">
      {TECHNOLOGIES.map((technology) => (
        <div className="w-20 h-20 xs:w-24 xs:h-24 sm:w-28 sm:h-28" key={technology.name}>
          <BallCanvas icon={technology.icon} />
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
