import {createElement} from "react";
import {LinearSecurityLightEmergency} from "../icons/LinearSecurityLightEmergency.js";
const styles={linear:LinearSecurityLightEmergency};
function LightEmergency({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LightEmergency};
