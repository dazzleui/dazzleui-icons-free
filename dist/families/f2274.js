import {createElement} from "react";
import {LinearCommunicationPhonePauseAlt} from "../icons/LinearCommunicationPhonePauseAlt.js";
const styles={linear:LinearCommunicationPhonePauseAlt};
function PhonePauseAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhonePauseAlt};
