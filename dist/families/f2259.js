import {createElement} from "react";
import {LinearCommunicationPhoneAlt} from "../icons/LinearCommunicationPhoneAlt.js";
const styles={linear:LinearCommunicationPhoneAlt};
function PhoneAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneAlt};
