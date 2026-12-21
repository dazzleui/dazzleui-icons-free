import {createElement} from "react";
import {LinearCommunicationPhonePlus} from "../icons/LinearCommunicationPhonePlus.js";
const styles={linear:LinearCommunicationPhonePlus};
function PhonePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhonePlus};
