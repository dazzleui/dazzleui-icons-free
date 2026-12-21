import {createElement} from "react";
import {LinearEnergyFlipForwardEnergy} from "../icons/LinearEnergyFlipForwardEnergy.js";
const styles={linear:LinearEnergyFlipForwardEnergy};
function FlipForwardEnergy({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FlipForwardEnergy};
