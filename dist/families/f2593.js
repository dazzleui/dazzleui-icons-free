import {createElement} from "react";
import {LinearEnergyCloudWired} from "../icons/LinearEnergyCloudWired.js";
const styles={linear:LinearEnergyCloudWired};
function CloudWired({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudWired};
