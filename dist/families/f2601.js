import {createElement} from "react";
import {LinearEnergyLightbulb} from "../icons/LinearEnergyLightbulb.js";
const styles={linear:LinearEnergyLightbulb};
function Lightbulb({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Lightbulb};
