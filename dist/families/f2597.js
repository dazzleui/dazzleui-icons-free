import {createElement} from "react";
import {LinearEnergyHeat} from "../icons/LinearEnergyHeat.js";
const styles={linear:LinearEnergyHeat};
function Heat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Heat};
