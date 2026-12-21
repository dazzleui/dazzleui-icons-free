import {createElement} from "react";
import {LinearEnergyCloudPlus} from "../icons/LinearEnergyCloudPlus.js";
const styles={linear:LinearEnergyCloudPlus};
function CloudPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudPlus};
