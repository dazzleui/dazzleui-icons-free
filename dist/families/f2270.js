import {createElement} from "react";
import {LinearCommunicationPhoneMissedAlt} from "../icons/LinearCommunicationPhoneMissedAlt.js";
const styles={linear:LinearCommunicationPhoneMissedAlt};
function PhoneMissedAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhoneMissedAlt};
