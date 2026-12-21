import {createElement} from "react";
import {LinearCommunicationPhoneCallAlt1} from "../icons/LinearCommunicationPhoneCallAlt1.js";
const styles={linear:LinearCommunicationPhoneCallAlt1};
function PhoneCallAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneCallAlt1};
