import {createElement} from "react";
import {LinearEnergyLinkSlashAlt} from "../icons/LinearEnergyLinkSlashAlt.js";
const styles={linear:LinearEnergyLinkSlashAlt};
function LinkSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LinkSlashAlt};
