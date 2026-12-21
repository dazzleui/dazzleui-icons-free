import {createElement} from "react";
import {LinearCommunicationPhoneLockAlt} from "../icons/LinearCommunicationPhoneLockAlt.js";
const styles={linear:LinearCommunicationPhoneLockAlt};
function PhoneLockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneLockAlt};
