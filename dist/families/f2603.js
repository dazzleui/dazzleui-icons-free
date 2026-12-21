import {createElement} from "react";
import {LinearEnergyLinkAlt} from "../icons/LinearEnergyLinkAlt.js";
const styles={linear:LinearEnergyLinkAlt};
function LinkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LinkAlt};
