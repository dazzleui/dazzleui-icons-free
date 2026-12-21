import {createElement} from "react";
import {LinearSecurityDiamondExclamation} from "../icons/LinearSecurityDiamondExclamation.js";
const styles={linear:LinearSecurityDiamondExclamation};
function DiamondExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiamondExclamation};
