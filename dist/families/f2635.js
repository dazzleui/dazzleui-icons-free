import {createElement} from "react";
import {LinearEnergyWind} from "../icons/LinearEnergyWind.js";
const styles={linear:LinearEnergyWind};
function Wind({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Wind};
