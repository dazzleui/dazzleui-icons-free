import {createElement} from "react";
import {LinearHalloweenHalloweenMailAlt} from "../icons/LinearHalloweenHalloweenMailAlt.js";
const styles={linear:LinearHalloweenHalloweenMailAlt};
function HalloweenMailAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HalloweenMailAlt};
