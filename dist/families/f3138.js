import {createElement} from "react";
import {LinearSecurityFingerprintAlt} from "../icons/LinearSecurityFingerprintAlt.js";
const styles={linear:LinearSecurityFingerprintAlt};
function FingerprintAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FingerprintAlt};
