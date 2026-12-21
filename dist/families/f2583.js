import {createElement} from "react";
import {LinearEnergyCloudArrowDownAlt} from "../icons/LinearEnergyCloudArrowDownAlt.js";
const styles={linear:LinearEnergyCloudArrowDownAlt};
function CloudArrowDownAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CloudArrowDownAlt};
