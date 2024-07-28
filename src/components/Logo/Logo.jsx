import Lottie from "lottie-react";
import CatLogo from "../../assets/catlogo.json";

const style = {
  height: 100,
};

export default function Logo() {
  return <Lottie animationData={CatLogo} style={style} />;
}
