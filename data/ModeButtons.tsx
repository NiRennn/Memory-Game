import { Modes } from "@/types/Button.types";
import { GiCardJoker } from "react-icons/gi";
import { BsLightningCharge } from "react-icons/bs";
import { MdOutlinePalette } from "react-icons/md";
import { TbNumbers } from "react-icons/tb";

const modes: Modes[] = [
  {
    id: 1,
    name: "Classic",
    icon: <GiCardJoker />,
    description: "Match pairs of cards at your own pace. Relaxed and easygoing."
  },
  {
    id: 2,
    name: "Speed",
    icon: <BsLightningCharge />,
    description: "Race against the clock! Test how fast your memory is."
  },
  {
    id: 3,
    name: "Custom",
    icon: <MdOutlinePalette />,
    description: "Choose your own set of cards and difficulty. Personalize your game."
  },
  {
    id: 4,
    name: "Numbers",
    icon: <TbNumbers />,
    description: "Match numbers instead of images. Perfect for brain training."
  },
];

export default modes;
