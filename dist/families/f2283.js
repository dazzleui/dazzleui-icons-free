import {createElement} from "react";
import {LinearCommunicationPhoneXmark} from "../icons/LinearCommunicationPhoneXmark.js";
const styles={linear:LinearCommunicationPhoneXmark};
function PhoneXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneXmark};
