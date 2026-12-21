import {createElement} from "react";
import {LinearCommunicationMailArrowDown} from "../icons/LinearCommunicationMailArrowDown.js";
const styles={linear:LinearCommunicationMailArrowDown};
function MailArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailArrowDown};
