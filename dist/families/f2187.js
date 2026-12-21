import {createElement} from "react";
import {LinearCommunicationMailNotification} from "../icons/LinearCommunicationMailNotification.js";
const styles={linear:LinearCommunicationMailNotification};
function MailNotification({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailNotification};
