import {createElement} from "react";
import {LinearCommunicationPhoneOutgoing} from "../icons/LinearCommunicationPhoneOutgoing.js";
const styles={linear:LinearCommunicationPhoneOutgoing};
function PhoneOutgoing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneOutgoing};
