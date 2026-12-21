import {createElement} from "react";
import {LinearCommunicationPhoneIncoming} from "../icons/LinearCommunicationPhoneIncoming.js";
const styles={linear:LinearCommunicationPhoneIncoming};
function PhoneIncoming({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneIncoming};
