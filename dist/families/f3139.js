import {createElement} from "react";
import {LinearSecurityFingerprint} from "../icons/LinearSecurityFingerprint.js";
const styles={linear:LinearSecurityFingerprint};
function Fingerprint({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Fingerprint};
