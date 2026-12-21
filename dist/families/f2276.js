import {createElement} from "react";
import {LinearCommunicationPhonePlusAlt} from "../icons/LinearCommunicationPhonePlusAlt.js";
const styles={linear:LinearCommunicationPhonePlusAlt};
function PhonePlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhonePlusAlt};
