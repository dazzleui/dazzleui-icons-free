import {createElement} from "react";
import {LinearEnergyCloudQuestion} from "../icons/LinearEnergyCloudQuestion.js";
const styles={linear:LinearEnergyCloudQuestion};
function CloudQuestion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudQuestion};
