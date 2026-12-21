import {createElement} from "react";
import {LinearEditingSignature} from "../icons/LinearEditingSignature.js";
const styles={linear:LinearEditingSignature};
function Signature({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Signature};
