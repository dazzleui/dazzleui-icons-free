import {createElement} from "react";
import {LinearCommunicationPhoneFlip} from "../icons/LinearCommunicationPhoneFlip.js";
const styles={linear:LinearCommunicationPhoneFlip};
function PhoneFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneFlip};
