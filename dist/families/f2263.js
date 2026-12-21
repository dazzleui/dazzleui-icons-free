import {createElement} from "react";
import {LinearCommunicationPhoneCall} from "../icons/LinearCommunicationPhoneCall.js";
const styles={linear:LinearCommunicationPhoneCall};
function PhoneCall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneCall};
