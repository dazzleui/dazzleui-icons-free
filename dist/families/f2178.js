import {createElement} from "react";
import {LinearCommunicationMailArrowUp} from "../icons/LinearCommunicationMailArrowUp.js";
const styles={linear:LinearCommunicationMailArrowUp};
function MailArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailArrowUp};
