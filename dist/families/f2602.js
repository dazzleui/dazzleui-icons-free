import {createElement} from "react";
import {LinearEnergyLinkAlt1} from "../icons/LinearEnergyLinkAlt1.js";
const styles={linear:LinearEnergyLinkAlt1};
function LinkAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LinkAlt1};
