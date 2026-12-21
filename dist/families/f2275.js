import {createElement} from "react";
import {LinearCommunicationPhonePause} from "../icons/LinearCommunicationPhonePause.js";
const styles={linear:LinearCommunicationPhonePause};
function PhonePause({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PhonePause};
