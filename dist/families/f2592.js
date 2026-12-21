import {createElement} from "react";
import {LinearEnergyCloudSlash} from "../icons/LinearEnergyCloudSlash.js";
const styles={linear:LinearEnergyCloudSlash};
function CloudSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudSlash};
