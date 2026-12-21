import {createElement} from "react";
import {LinearEnergyCirclePlugAlt} from "../icons/LinearEnergyCirclePlugAlt.js";
const styles={linear:LinearEnergyCirclePlugAlt};
function CirclePlugAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CirclePlugAlt};
