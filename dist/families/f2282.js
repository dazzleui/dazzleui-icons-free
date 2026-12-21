import {createElement} from "react";
import {LinearCommunicationPhoneXmarkAlt} from "../icons/LinearCommunicationPhoneXmarkAlt.js";
const styles={linear:LinearCommunicationPhoneXmarkAlt};
function PhoneXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneXmarkAlt};
