import {createElement} from "react";
import {LinearCommunicationPhoneSignal} from "../icons/LinearCommunicationPhoneSignal.js";
const styles={linear:LinearCommunicationPhoneSignal};
function PhoneSignal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneSignal};
