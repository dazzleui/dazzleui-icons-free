import {createElement} from "react";
import {LinearEnergyCloudXmark} from "../icons/LinearEnergyCloudXmark.js";
const styles={linear:LinearEnergyCloudXmark};
function CloudXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudXmark};
