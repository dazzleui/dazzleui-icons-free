import {createElement} from "react";
import {LinearCommunicationMailLock} from "../icons/LinearCommunicationMailLock.js";
const styles={linear:LinearCommunicationMailLock};
function MailLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailLock};
