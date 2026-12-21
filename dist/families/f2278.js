import {createElement} from "react";
import {LinearCommunicationPhoneSignalAlt} from "../icons/LinearCommunicationPhoneSignalAlt.js";
const styles={linear:LinearCommunicationPhoneSignalAlt};
function PhoneSignalAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneSignalAlt};
