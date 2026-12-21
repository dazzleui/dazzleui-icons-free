import {createElement} from "react";
import {LinearCommunicationPhoneMissed} from "../icons/LinearCommunicationPhoneMissed.js";
const styles={linear:LinearCommunicationPhoneMissed};
function PhoneMissed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneMissed};
