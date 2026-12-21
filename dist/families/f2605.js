import {createElement} from "react";
import {LinearEnergyLinkSlash} from "../icons/LinearEnergyLinkSlash.js";
const styles={linear:LinearEnergyLinkSlash};
function LinkSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LinkSlash};
