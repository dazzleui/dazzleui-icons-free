import {createElement} from "react";
import {LinearEnergyCloudMinus} from "../icons/LinearEnergyCloudMinus.js";
const styles={linear:LinearEnergyCloudMinus};
function CloudMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudMinus};
