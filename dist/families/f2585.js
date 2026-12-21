import {createElement} from "react";
import {LinearEnergyCloudCheck} from "../icons/LinearEnergyCloudCheck.js";
const styles={linear:LinearEnergyCloudCheck};
function CloudCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudCheck};
