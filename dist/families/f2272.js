import {createElement} from "react";
import {LinearCommunicationPhoneOutgoingAlt} from "../icons/LinearCommunicationPhoneOutgoingAlt.js";
const styles={linear:LinearCommunicationPhoneOutgoingAlt};
function PhoneOutgoingAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneOutgoingAlt};
